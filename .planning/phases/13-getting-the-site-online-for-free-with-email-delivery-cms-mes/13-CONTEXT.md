# Phase 13: getting the site online for free with email delivery, cms, messaging etc. - Context

**Gathered:** 2026-06-06
**Status:** Ready for planning

<domain>
## Phase Boundary

Set up the project for deployment to Vercel (free tier), implement a local Git-based CMS for easily managing store merchandise, story events, and brewery specifications, configure Resend for email delivery (contact forms and newsletters), and integrate Crisp Chat/Tawk.to for live customer messaging.

</domain>

<decisions>
## Implementation Decisions

### Hosting & Deployment
- **D-01:** Deploy the Vite/React static site to Vercel using the free tier. Set up necessary environment variables and build scripts.

### Content Management System (CMS)
- **D-02:** Integrate a Git-based local CMS using local JSON/Markdown configuration files. This stores merch items, timeline story details, and specs. A clean, local data structure makes editing content as simple as updating a JSON/Markdown file.

### Email Delivery
- **D-03:** Integrate Resend to handle backend email notifications for the B2B contact form and newsletter signup form. Since the project is currently a frontend-only Vite application, we will set up a lightweight Vercel serverless function (API route) or use a direct secure configuration.

### Live Chat Messaging
- **D-04:** Embed a free Crisp Chat or Tawk.to live widget (configurable via script injection) to enable real-time messaging from visitors.

### the agent's Discretion
- Technical implementation details of the Vercel Serverless Function for Resend contact form submission.
- Design of the local JSON/Markdown schema files for the CMS configuration.

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Project Specifications
- [ROADMAP.md](file:///.planning/ROADMAP.md) — Main roadmap file containing milestones and phase history.
- [REQUIREMENTS.md](file:///.planning/REQUIREMENTS.md) — Overarching design goals and visual constraints.
- [design.md](file:///design.md) — Core brand identity, color tokens, and font stack specifications.

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- `src/components/MerchShop.tsx` — Product data is currently hardcoded; this needs to read from the Git-based CMS JSON.
- `src/components/StoryAndBrew.tsx` — Timeline timeline events should read from the local CMS JSON.
- `src/components/B2BPortal.tsx` — Form submission will need to trigger the email delivery API.
- `src/components/NewsletterSignup.tsx` — Form submission will need to trigger the email delivery API.

</code_context>

<specifics>
## Specific Ideas
- The live chat widget should load asynchronously to avoid delaying page load.
- Ensure email templates match the screen-print/brand aesthetic of Atzengold.

</specifics>

<deferred>
## Deferred Ideas
- Dynamic database storage for newsletter subscribers (currently handled by email notifications; db persistence deferred to a later database phase).

</deferred>

---

*Phase: 13-getting-the-site-online-for-free-with-email-delivery-cms-mes*
*Context gathered: 2026-06-06*
