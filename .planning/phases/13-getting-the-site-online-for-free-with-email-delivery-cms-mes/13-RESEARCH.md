# Phase 13: getting the site online for free with email delivery, cms, messaging etc. - Research

## Technical Architecture & Feasibility

### 1. Hosting & Deployment on Vercel
Vercel is the premier platform for deploying frontend applications, offering a robust free tier with automatic Git integration, SSL, global CDN, and Serverless Functions support.
- **Build Configuration**:
  - Build Command: `npm run build`
  - Output Directory: `dist`
  - Install Command: `npm install`
- **Routing**: Since it's a single-page app (SPA) built with Vite, we should configure client-side routing fallbacks if needed, though the app currently uses hash routing or single-page sections. If clean paths are added in the future, a `vercel.json` rewrite configuration will be required:
  ```json
  {
    "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
  }
  ```

### 2. Vercel Serverless Functions (API Routes)
Since Vite is a static client-side bundler, we cannot safely store secret API keys (like the Resend API key) in client-side code. Doing so would allow anyone to extract the key and send unauthorized emails.
- **Solution**: Use Vercel Serverless Functions.
  - Create a root-level `api/` directory. Vercel automatically deploys any files in this directory as serverless endpoints (e.g., `api/send-email.ts` becomes `https://<domain>/api/send-email`).
  - These functions run in a Node.js environment, allowing secure access to `process.env.RESEND_API_KEY`.
- **Function Code Pattern**:
  ```typescript
  import type { VercelRequest, VercelResponse } from '@vercel/node';
  
  export default async function handler(req: VercelRequest, res: VercelResponse) {
    if (req.method !== 'POST') {
      return res.status(405).json({ error: 'Method Not Allowed' });
    }
    // Handle Resend API delivery
  }
  ```

### 3. Resend Email Delivery Integration
Resend is a modern, developer-friendly email API with a generous free tier of 3,000 emails per month (100 per day), which is perfect for contact forms and newsletter signups.
- **API Call**: We can use standard `fetch` inside our Vercel serverless function to communicate with the Resend API without needing to install heavy dependencies:
  ```typescript
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.RESEND_API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      from: 'Atzengold Portal <onboarding@resend.dev>',
      to: 'founders@atzengold.de', // or user email for confirmation
      subject: 'New B2B Portal Inquiry',
      html: '<p>...</p>'
    })
  });
  ```
- **Newsletter Subscription**: We will set up a separate endpoint or request type that either notifies the founders of a new signup, or sends a welcome email.

### 4. Git-Based Local CMS (JSON Schema)
To keep the site 100% free and simple, we will structure content into local JSON files:
- **Merch JSON (`src/data/merch.json`)**:
  ```json
  [
    {
      "id": "1",
      "name": "Atzengold Traditional Stein",
      "price": 18.90,
      "image": "/images/stein.jpg",
      "description": "0.5L traditional ceramic beer mug with custom hand-stamped logo."
    }
  ]
  ```
- **Timeline Stories JSON (`src/data/timeline.json`)**:
  ```json
  [
    {
      "year": "2024",
      "title": "Berlin Inspiration",
      "description": "Founders discover Upper Franconian brewing craft..."
    }
  ]
  ```
- By importing these JSON files in `src/components/MerchShop.tsx` and `src/components/StoryAndBrew.tsx`, the content is completely separated from the component logic, enabling easy updates via Git commits.

### 5. Crisp Chat Widget Integration
Crisp is a free-tier live chat solution that provides a simple HTML/JS snippet.
- **Integration Pattern**:
  To prevent slowing down the initial page load, we should load the script dynamically in `src/App.tsx` inside a `useEffect` hook, or place the initialization script at the end of `index.html`:
  ```typescript
  useEffect(() => {
    window.$crisp = [];
    window.CRISP_WEBSITE_ID = "YOUR-CRISP-WEBSITE-ID";
    const d = document;
    const s = d.createElement("script");
    s.src = "https://client.crisp.chat/l.js";
    s.async = 1;
    d.getElementsByTagName("head")[0].appendChild(s);
  }, []);
  ```
  This loads Crisp asynchronously without impacting the lighthouse score.

## Validation Architecture
- **Vercel API Routes**: Test locally using the Vercel CLI (`vercel dev`) to run serverless functions alongside the Vite dev server.
- **Email Delivery**: Test the contact form flow and verify email delivery in the Resend dashboard.
- **Local CMS**: Ensure all UI elements render dynamically from the CMS JSON files.
- **Chat Widget**: Confirm the Crisp chat bubble appears in the bottom right corner of the page.
