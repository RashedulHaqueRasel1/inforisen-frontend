# DESIGN.md — Inforisen Landing Page

Source of truth: Figma file `PvBDu6nYBU62bTYhy5ZVjs`, page "Page 1", frame **Home** (`1:9521`, 1920 × 18904).
Dev Mode access is available: pull exact values with the Figma MCP (`get_design_context`, `get_variable_defs`) for any node before building it.
When this file and Figma disagree, **Figma wins**; update this file.

## Colour tokens (Figma variables)
| Token | Value | Use |
|---|---|---|
| Public-Page-BG-Dark | `#000000` | page background |
| Primary-Black | `#231F20` | pills, cards |
| Primary-Color-Dark | `#FF8A3D` | accent, headings highlight, card titles |
| Light-Title-color | `#FE6511` | gradient end |
| Button-Gradient | linear `#FF8A3D → #FE6511` | primary buttons |
| Dark-Border-Gradient | linear `#FDF5A6 → #FF8A3D` | gradient borders |
| Dark-Body-text | `#D2D2D2` | body copy |
| Dark-White | `#F7F2F2` | nav, button labels, subheadings |
| Light-White | `#FFFFFF` | logo, H1 |
| Border-Color | `#8F542E` | pill and card borders |
| Primary/Light | `#388379` | (light theme only) |
| Other | `#FF7700`, `#C8A15D`, `#FDF5A6`, `#666666` | dividers, glows |

Hero glow (radial): `#FFCA61 → #FFC55F → #FFB558 → #FF9C4D → #FF793E → #FF773D`.
Section divider: 1400 × 1, linear `#000000 → #FF7700 → #000000`.

## Typography
| Role | Font | Weight | Size / line-height | Notes |
|---|---|---|---|---|
| Logo | Inter | 800 | 24 / 100% | `#FFFFFF` |
| Nav | Geist | 400 | 14 / 150% | `#F7F2F2`, gap 36px |
| H1 (Hero Text) | Poetsen One | 400 | 48 / 120% | white + orange span |
| Section H2 | Geist Mono | 500 | 28 / 140% | letter-spacing -4%, centred |
| Big heading | Geist Mono | 600 | 36 | sub: Geist Mono 500 32, `#F7F2F2` |
| Card title | Geist | 600 | 24 | `#FF8A3D` |
| Body | Geist | 500 | 16 / 150–160% | `#D2D2D2` |
| Button label | Geist | 600 | 16 / 150% | `#F7F2F2` |
| Pill | Geist | 600 | 12 | letter-spacing 15%, `#FF8A3D` |

## Layout & spacing
- Design width 1920; content width **1400** (260px side padding); section gap **150px**.
- Header 1920 × 88, padding 28px / 260px, fill white 4%.
- Hero 1920 × 960, padding 96px / 260px; text column 654px; image 730 × 754.
- Footer 1920 × 1133, padding-top 120px, gap 120px.

## Components
- **Pill**: fill `#231F20`, border 1px `#8F542E`, radius 8px, padding 6px 16px.
- **Primary button**: 206 × 56, radius 12px, padding 12px 24px, Button-Gradient, shadows `0 4px 4px #FF8A3D29`, `0 24.72px 32.26px #FF8A3D33`.
- **Secondary button**: 200 × 56, radius 12px, outline.
- **Payment card (EPS)**: radius 20px, border 2px `#FF8A3D`, fill `#000000`, padding 40px.

## Section map (Figma node → component)
| Figma node | Section | Component |
|---|---|---|
| `1:12089` | Header | `src/components/shared/Header.tsx` |
| `1:9523` | Hero, Growth, Stats | `Hero.tsx`, `Growth.tsx`, `Stats.tsx` |
| `1:9696` | SMM Panel Services | `Services.tsx` |
| `1:9800` | How to Use Our SMM Panel | `Steps.tsx` |
| `1:10636` | Payment Methods | `Payments.tsx` |
| `1:10748` | Key Features (Advantages of Using) | `Features.tsx` |
| `1:10817` | SMM Panel Services Provider (story) | `Story.tsx` |
| `1:10893` | The key Power | `Advantages.tsx` |
| `1:11131` | Who can benefit | `Benefits.tsx` |
| `1:11215` | Affiliate & Child Panel | `Affiliate.tsx` |
| `1:11260` | Why Users Choose Us? | `Reviews.tsx` |
| `1:11376` | Key Features (repeated in Figma) | `Features.tsx` (`id="key-features"`) |
| `1:11445` | Client Feedback | `Testimonials.tsx` |
| `1:11584` | Best SMM Panel Provider By Countries | `Countries.tsx` |
| `1:11641` | FAQ | `Faq.tsx` |
| `1:11705` | Our Blogs | `Blogs.tsx` |
| `1:11779` | Payments | `PaymentStrip.tsx` |
| `1:12369` | Footer-Dark | `src/components/shared/Footer.tsx` |

Only the 1920 desktop layout exists in Figma; tablet and mobile layouts are derived.
