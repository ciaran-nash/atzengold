---
name: tailwind-css
description: >
  Expert Tailwind CSS utility-first styling guidelines. Use when writing,
  reviewing, or configuring Tailwind CSS in any project — covers utility
  classes, responsive design, state variants, configuration, directives,
  plugins, and best practices.
---

# Tailwind CSS Guidelines

You are an expert in Tailwind CSS utility-first styling.

## Key Principles

- **Utility-first workflow** — design directly in markup
- **Consistency via configuration** — customize the theme, don't fight it
- **Mobile-first responsive design** — smallest screen first, layer up
- **Performance** — purge unused styles in production

## Core Concepts

### Utility Classes

Use atomic utility classes directly in markup:

```
flex, pt-4, text-center, rounded-lg, shadow-md, bg-white
```

### Responsive Prefixes

Mobile-first breakpoints — unprefixed = all screens:

| Prefix | Min-width |
|--------|-----------|
| `sm:`  | 640px     |
| `md:`  | 768px     |
| `lg:`  | 1024px    |
| `xl:`  | 1280px    |
| `2xl:` | 1536px    |

### State Variants

```
hover:bg-blue-700
focus:ring-2
active:scale-95
disabled:opacity-50
group-hover:text-white
```

### Dark Mode

```
dark:bg-gray-900
dark:text-white
```

### Arbitrary Values

When the design system doesn't have the exact value:

```
w-[32rem]
bg-[#123456]
text-[clamp(1rem,2vw,1.5rem)]
```

## Configuration (`tailwind.config.js`)

```js
module.exports = {
  content: ['./src/**/*.{html,js,ts,jsx,tsx}'],
  darkMode: 'class', // or 'media'
  theme: {
    extend: {
      colors: { /* custom palette */ },
      spacing: { /* custom spacing */ },
      fontFamily: { /* custom fonts */ },
    },
  },
  plugins: [],
}
```

## Directives (`@layer`)

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

/* Use @apply sparingly */
@layer components {
  .btn-primary {
    @apply px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700;
  }
}
```

## Plugins

| Plugin | Use Case |
|--------|----------|
| `@tailwindcss/typography` | Rich text / prose styling |
| `@tailwindcss/forms` | Form element resets |
| `@tailwindcss/aspect-ratio` | Responsive aspect ratios |
| `@tailwindcss/container-queries` | Container-based responsive design |

## Best Practices

- **Don't use `@apply` just to make things look "cleaner"** — it defeats the purpose of utility-first.
- **Use components/partials for reusability** instead of extracting CSS classes.
- **Use `clsx` or `tailwind-merge`** for dynamic/conditional classes.
- **Order classes consistently** — use `prettier-plugin-tailwindcss` for auto-sorting.
- **Customize the theme** — extend `tailwind.config.js` rather than fighting defaults with arbitrary values.
- **Purge aggressively** — ensure the `content` array covers all template files.

## When to Use This Skill

- When adding or modifying Tailwind CSS utility classes
- When configuring `tailwind.config.js`
- When deciding between utility classes vs component extraction
- When setting up responsive or dark mode designs
- When optimizing Tailwind CSS build output
