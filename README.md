# Inforisen — SMM Panel Landing Page

Pixel-perfect recreation of the Inforisen SMM Panel landing page, built from the
Figma design file as the **Frontend Developer Intern task** for Inforisen.

> **Status: scaffold / in progress.** The project structure, design tokens and
> section shells are in place. Sections are being built out one by one from the
> Figma design, with exact colours, typography and spacing taken from Figma
> Dev Mode / Inspect.

## Stack

- **Next.js 15** (App Router) + **React 19**
- **TypeScript** (strict)
- **Tailwind CSS v4** (via `@tailwindcss/postcss`)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in the browser.

Other scripts:

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # run ESLint
```

## Folder structure

```
src/
  app/                  # App Router — layout, page, globals.css, not-found
  components/
    ui/                 # Reusable primitives (Button, SectionHeading, Container)
    features/           # One component per landing-page section
    shared/             # Header, Footer
    common/             # Shared helpers used across features
  hooks/                # Custom React hooks
  lib/                  # Utilities (cn() class-name helper)
```

## Sections

Header · Hero · Stats · SMM Panel Services · How to Use (5 steps) ·
Payment Methods · Story · Advantages · Key Features · Who Can Benefit ·
Affiliate & Child Panel · Why Choose Us · Client Feedback (testimonials) ·
Countries · FAQ · Blogs · Payments strip · Footer

## Design

- Dark theme (near-black background), vivid orange gradient accent.
- Design tokens live in `src/app/globals.css` as CSS variables. The values
  there are approximate (observed visually); exact hex codes and font families
  are being read from Figma Inspect and will replace them.
- Figma file: `inforisen frontend task ( intern)`

## Deployment

Deploy on [Vercel](https://vercel.com) — import this repository and deploy
with the default Next.js settings. No environment variables are required.
