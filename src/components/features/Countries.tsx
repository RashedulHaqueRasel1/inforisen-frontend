import SectionHeading from "@/components/ui/section-heading";
import Reveal from "@/components/common/Reveal";
import { cn } from "@/lib/utils";
import type { CSSProperties } from "react";

const DIR = "/images/countries";

/* Positions are Figma px inside the 1400px content box (frame x - 260). */
const COUNTRIES = [
  {
    heading: "Best SMM Panel in the USA",
    lines: [
      "YouTube dominates social media growth in the US market.",
      "covers subscribers, watch time, views, and live",
      "stream services, everything American creators and brands need",
      "to grow and monetise faster.",
    ],
    side: "left",
    top: 377,
  },
  {
    heading: "Best SMM Panel in India",
    lines: [
      "Indian users can deposit instantly using Visa, Mastercard, and all major international payment methods. inforisen delivers SMM services across Instagram, Facebook, TikTok, and YouTube, tailored for India's fast-growing creator and business market.",
    ],
    side: "right",
    top: 561,
  },
  {
    heading: "Best SMM Panel in Bangladesh",
    lines: [
      "bKash, Nagad, Rocket, and Upay all accepted. Bangladeshi resellers, creators, and businesses can instantly fund their accounts and place orders across all major platforms without payment friction.",
    ],
    side: "left",
    top: 745,
  },
  {
    heading: "Best SMM Panel in the UK",
    lines: [
      "Facebook remains the dominant platform for UK businesses and brands. provides page likes, followers, post reactions, live stream views, and ad engagement built for UK-based sellers and marketers running active Facebook campaigns.",
    ],
    side: "right",
    top: 929,
  },
] as const;

const FLAGS = [
  { src: `${DIR}/usa.webp`, alt: "United States flag" },
  { src: `${DIR}/india.webp`, alt: "India flag" },
  { src: `${DIR}/bangladesh.webp`, alt: "Bangladesh flag" },
  { src: `${DIR}/england.webp`, alt: "England flag" },
];

/* Figma radial glow (1:11585): orange in the top-left and bottom-right corners. */
const BG = `url("data:image/svg+xml;utf8,<svg viewBox='0 0 1920 1515' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(-192.7 -150.22 190.17 -407.22 1927 1502.2)'><stop stop-color='rgba(255,138,61,0.3)' offset='0'/><stop stop-color='rgba(128,69,31,0.15)' offset='0.25'/><stop stop-color='rgba(0,0,0,0)' offset='0.5'/><stop stop-color='rgba(128,69,31,0.15)' offset='0.75'/><stop stop-color='rgba(255,138,61,0.3)' offset='1'/></radialGradient></defs></svg>")`;

/* Figma "Best SMM Panel Provider By Countries" (1:11584): 1920x1515, cards laid
 * out absolutely around a timeline on desktop; stacked below lg. */
export default function Countries() {
  return (
    <section id="countries" className="relative mt-[150px] overflow-x-clip py-20 lg:h-[1515px] lg:py-0">
      <div aria-hidden="true" className="absolute inset-y-0 left-1/2 w-[1920px] -translate-x-1/2" style={{ backgroundImage: BG }} />

      <div className="relative mx-auto flex w-full max-w-[1464px] flex-col items-center gap-10 px-4 sm:px-6 lg:block lg:h-full lg:px-8">
        <Reveal className="w-full max-w-[885px] lg:absolute lg:top-20 lg:left-1/2 lg:-translate-x-1/2">
          <SectionHeading
            sparkles
            pill="SMM Panel Provider"
            title={
              <>
                Best SMM Panel Provider <span className="text-accent">By Countries</span>
              </>
            }
            description={
              <p>
                The best SMM panel provider by country varies based on specific needs and
                preferences, <br className="hidden md:block" />
                but several stand out in key regions
              </p>
            }
          />
        </Reveal>

        <div className="relative flex w-full flex-col gap-6 lg:absolute lg:inset-x-8 lg:top-0 lg:block lg:w-auto">
          {/* eslint-disable @next/next/no-img-element */}
          <img
            src={`${DIR}/timeline.svg`}
            alt=""
            className="pointer-events-none absolute top-[350px] left-[441px] z-10 hidden h-[808px] w-[518px] max-w-none lg:block"
          />
          {COUNTRIES.map((c) => (
            <div
              key={c.heading}
              className={cn(
                "w-full lg:absolute lg:top-[var(--top)] lg:w-[597px]",
                c.side === "left" ? "lg:left-0" : "lg:left-[803px]",
              )}
              style={{ "--top": `${c.top}px` } as CSSProperties}
            >
              <Reveal>
              <article
                className={cn(
                  "flex flex-col gap-2 rounded-2xl border border-[#fdf5a6] bg-white/5 p-6 sm:p-10",
                  c.side === "left" ? "lg:rounded-l-none" : "lg:rounded-r-none",
                  c.heading.endsWith("Bangladesh") && "lg:h-[202px]",
                )}
              >
                <h3 className="text-xl leading-[1.5] font-semibold text-accent">{c.heading}</h3>
                <p className="text-sm leading-[1.5] text-[#d2d2d2] lg:w-[494px]">
                  {c.lines.map((line, i) => (
                    <span key={i}>
                      {i > 0 && <br className="hidden lg:block" />}
                      {i > 0 && " "}
                      {line}
                    </span>
                  ))}
                </p>
              </article>
              </Reveal>
            </div>
          ))}
        </div>

        <Reveal className="w-full max-w-[888px] lg:absolute lg:top-[1235px] lg:left-1/2 lg:w-max lg:max-w-none lg:-translate-x-1/2">
          <div className="flex flex-col items-center gap-4 rounded-2xl bg-white/5 p-6 sm:p-8">
            <p className="text-center text-sm leading-[1.5] font-medium text-[#f7f2f2]">
              These providers excel in their respective countries by offering tailored solutions,
              understanding local dynamics, and delivering <br className="hidden lg:block" />
              results that meet the unique needs of businesses and individuals in the{" "}
              <span className="font-semibold text-accent">UK, USA, India, and Bangladesh.</span>
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {FLAGS.map((f) => (
                <img key={f.src} src={f.src} alt={f.alt} className="h-[58px] w-[100px] rounded object-cover" />
              ))}
            </div>
          </div>
        </Reveal>
        {/* eslint-enable @next/next/no-img-element */}
      </div>
    </section>
  );
}
