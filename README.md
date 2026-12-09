# Inforisen — SMM Panel Landing Page

Pixel-perfect recreation of the Inforisen SMM Panel landing page, built from the
Figma design file as the **Frontend Developer Intern task** for Inforisen.

> **Status: built.** All 15 sections are implemented from the Figma design
> (desktop-first, then responsive), with interactive platform tabs, both
> accordions and the testimonial carousel working. Design-token values are
> still approximate (observed visually); exact hex codes and font families
> from Figma Dev Mode / Inspect will replace them when available.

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

Header · Hero · #1 Global Growth Platform · Stats · SMM Panel Services · How to Use (5 steps) ·
Payment Methods · Story · Advantages · Key Features · Who Can Benefit ·
Affiliate & Child Panel · Why Choose Us · Client Feedback (testimonials) ·
Countries · FAQ · Blogs · Payments strip · Footer

## Design

- Dark theme (near-black background), vivid orange gradient accent.
- Design tokens live in `src/app/globals.css` as CSS variables — **exact
  values read from the Figma Properties panel (09 Dec 2026)**: page
  background #000000, Primary-Black #231F20, accent orange #FF8A3D,
  button gradient #FF8A3D → #FE6511, border gradient #FDF5A6 → #FF8A3D,
  body text #D2D2D2, Dark-White #F7F2F2, pill border #8F542E.
  Fonts (next/font/google): Poetsen One (H1), Geist (body/nav/buttons),
  Geist Mono (section headings), Inter (logo).
- Still unknown (Figma Dev Mode is gated): gradient angles and the H1 fill
  hex — left-to-right gradients and a solid #FF8A3D H1 span are used.
  Card fill #141414 and general border #262626 were not shown in the
  Properties panel and remain the only unconfirmed values.
- Figma file: `inforisen frontend task ( intern)`

## Deployment

Deploy on [Vercel](https://vercel.com) — import this repository and deploy
with the default Next.js settings. No environment variables are required.
