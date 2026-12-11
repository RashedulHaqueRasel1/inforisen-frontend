# Inforisen — SMM Panel Landing Page

A responsive, modern recreation of the **Inforisen SMM Panel** landing page built from Figma as a **Frontend Developer** project using Next.js 15, React 19, TypeScript, and Tailwind CSS v4.

**Live Demo:** [https://inforisen-frontend-task-chi.vercel.app/](https://inforisen-frontend-task-chi.vercel.app/)

---

## Highlights

- **Full Figma-to-Code Implementation:** All landing page sections built with dark-mode glassmorphism aesthetics, orange gradient accents (`#FF8A3D` → `#FE6511`), and responsive layouts across mobile, tablet, and desktop viewports.
- **Interactive UI Components:**
  - Responsive mobile drawer navbar with backdrop blur overlay
  - Animated hero visual with rotating dot-matrix globe and fluted light strips
  - Animated `CountUp` metrics and lightweight scroll-triggered `Reveal` transitions
  - Interactive platform tabs (`Facebook`, `Instagram`, `YouTube`, `TikTok`, etc.) in Services
  - Smooth physical card-swap carousels with touch swipe and active arrow controls (`CardCarousel` & `SliderControls`)
  - Expandable accordions for onboarding steps and FAQs
- **Strict Type Safety & Accessibility:** Semantic landmarks, keyboard/ARIA attributes (`aria-pressed`, `aria-label`, `aria-roledescription`), `motion-reduce` support, and strict TypeScript checking.

---

## Tech Stack

| Category   | Technology                                                                     |
| ---------- | ------------------------------------------------------------------------------ |
| Framework  | [Next.js 15](https://nextjs.org/) (`^15.1.0`, App Router)                      |
| Library    | [React 19](https://react.dev/) (`^19.0.0`)                                     |
| Language   | [TypeScript](https://www.typescriptlang.org/) (`^5.7.0`, strict mode)          |
| Styling    | [Tailwind CSS v4](https://tailwindcss.com/) (`^4.0.0`, `@tailwindcss/postcss`) |
| Typography | `next/font/google` — **Geist**, **Geist Mono**, **Poetsen One**, **Inter**     |
| Linting    | ESLint (`^9.0.0`, `eslint-config-next`)                                        |
| Deployment | [Vercel](https://vercel.com/)                                                  |

---

## Getting Started

### Prerequisites

- **Node.js** 18.18+ (or 20+)
- **npm**

### Local Setup

```bash
# Clone the repository
git clone https://github.com/RashedulHaqueRasel1/inforisen-frontend.git
cd inforisen-frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

```bash
npm run dev          # Start local development server
npm run build        # Create production build
npm run start        # Run production server locally
npm run lint         # Run ESLint checks
npx tsc --noEmit     # Run TypeScript type checking
```

---

## Project Structure

```text
src/
├── app/
│   ├── globals.css          # Theme variables, custom animations & Tailwind v4 @theme tokens
│   ├── layout.tsx           # Root metadata & Google Fonts setup
│   ├── not-found.tsx        # Custom 404 page
│   └── page.tsx             # Landing page composition
├── components/
│   ├── common/              # Shared interactive wrappers (CardCarousel, CountUp, Reveal)
│   ├── features/            # Landing page sections (Hero, Growth, Stats, Services, etc.)
│   ├── shared/              # Global chrome (Header, Footer)
│   └── ui/                  # Reusable UI primitives (Accordion, Button, Container, Pill, SliderControls)
└── lib/
    └── utils.ts             # Utility helpers (cn class-name merger)
```

---

## Landing Page Sections

`Header` · `Hero` · `Growth (#1 Global Growth Platform)` · `Stats` · `Services` · `Steps (How to Use)` · `Payments` · `Features` · `Story` · `Advantages` · `Benefits` · `Affiliate` · `Reviews (Why Choose Us)` · `Key Features` · `Testimonials` · `Countries` · `FAQ` · `Blogs` · `PaymentStrip` · `Footer`

---

## Design Tokens

Design variables are centralized in [`src/app/globals.css`](src/app/globals.css):

- **Background / Surfaces:** `#000000` (`--background`), `#231F20` (`--primary-black`), `#141414` (`--card`)
- **Accent & Gradients:** `#FF8A3D` (`--accent`), `#FE6511` (`--accent-deep`), `#FFB558` (`--accent-light`), `#FF7700` (`--divider-orange`)
- **Text & Borders:** `#F7F2F2` (`--foreground`), `#D2D2D2` (`--muted`), `#8F542E` (`--pill-border`), `#262626` (`--border`)
- **Fonts:** `Poetsen One` (Hero H1), `Geist` (UI & body), `Geist Mono` (Section headings), `Inter` (Brand wordmark)

---

## Deployment

Deployed live on **Vercel** at [https://inforisen-frontend-task-chi.vercel.app/](https://inforisen-frontend-task-chi.vercel.app/).
