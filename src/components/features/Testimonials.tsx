"use client";

import { useEffect, useState, type CSSProperties } from "react";
import SectionHeading from "@/components/ui/section-heading";
import Reveal from "@/components/common/Reveal";
import { cn } from "@/lib/utils";

const DIR = "/images/testimonials";

const QUOTE =
  "I've been using inforisen's SMM panel services for a few months now, and the results blow me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!";

const EMILY = { name: "Emily", role: "Social Media Influencer" };
const ZIN = { name: "Zin Min Khant", role: "Business Owner" };

/* Figma "Client Feedback" (1:11445) shows four cards, all with the same quote,
 * over a six-step progress bar; the six slides cycle those people. */
const TESTIMONIALS = [
  { ...ZIN, avatar: `${DIR}/avatar-3.webp` },
  { ...EMILY, avatar: `${DIR}/avatar-1.webp` },
  { ...ZIN, avatar: `${DIR}/avatar-1.webp` },
  { ...EMILY, avatar: `${DIR}/avatar-2.webp` },
  { ...ZIN, avatar: `${DIR}/avatar-3.webp` },
  { ...EMILY, avatar: `${DIR}/avatar-2.webp` },
];
const TOTAL = TESTIMONIALS.length;
/** Figma's frame shows the third step active. */
const START = 2;
/** Figma spaces the steps 240px apart on the 1400px bar (the last one is shorter). */
const STEP = (240 / 1400) * 100;
const mod = (n: number) => ((n % TOTAL) + TOTAL) % TOTAL;

function Card({ item }: { item: (typeof TESTIMONIALS)[number] }) {
  return (
    <figure className="flex w-full flex-col gap-3">
      <div className="flex h-[280px] flex-col">
        <div className="relative flex h-[257px] flex-col gap-6 overflow-hidden rounded-[20px] border border-[#fdf5a6] px-6 py-10 sm:px-10 sm:py-12">
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a] from-[29.71%] to-[rgba(26,26,26,0)] to-[75.895%]" />
          {/* eslint-disable @next/next/no-img-element */}
          <img src="/images/reviews/card-noise.png" alt="" className="absolute inset-0 size-full object-cover opacity-20 mix-blend-overlay" />
          <div role="img" aria-label="5 out of 5 stars" className="relative flex w-fit gap-1 rounded-lg bg-[#1a1a1a] px-2.5 py-2">
            {Array.from({ length: 5 }, (_, i) => (
              <img key={i} src={`${DIR}/star.svg`} alt="" className="size-4 p-[1.2px]" />
            ))}
          </div>
          <blockquote className="relative text-sm leading-[1.5] text-[#d2d2d2]">{QUOTE}</blockquote>
        </div>
        <img src={`${DIR}/tail.svg`} alt="" className="h-[23px] w-[78px]" />
      </div>
      <figcaption className="flex items-center gap-3.5 pl-2">
        <img
          src={item.avatar}
          alt=""
          className="size-[70px] shrink-0 rounded-full border-2 border-accent object-cover"
        />
        {/* eslint-enable @next/next/no-img-element */}
        <div className="flex flex-col gap-2">
          <p className="text-base leading-[1.5] font-semibold text-accent">{item.name}</p>
          <p className="text-sm leading-[1.5] text-[#d2d2d2]">{item.role}</p>
        </div>
      </figcaption>
    </figure>
  );
}

/**
 * Carousel: two active 510px cards centred, with faded neighbours cut off at
 * the screen edges (one active card below lg). Cards are keyed by an unbounded
 * position so moving forward always slides left, including the wrap-around.
 */
export default function Testimonials() {
  const [pos, setPos] = useState(START);
  const [paused, setPaused] = useState(false);
  const index = mod(pos);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => setPos((p) => p + 1), 6000);
    return () => clearInterval(timer);
  }, [paused]);

  const slots = Array.from({ length: 6 }, (_, i) => pos - 2 + i);

  return (
    <section id="testimonials" className="mt-[150px] flex flex-col items-center gap-[60px] overflow-x-clip py-2.5 lg:min-h-[732px]">
      <Reveal className="w-full px-4">
        <SectionHeading
          sparkles
          pill="Testimonial"
          title={
            <>
              Client feedback on our <br />
              <span className="text-accent">Cheap SMM Panel Services</span>
            </>
          }
          description={
            <p>
              Nothing speaks louder than the voices of satisfied customers. At inforisen, we pride
              ourselves on <br className="hidden md:block" />
              the positive impacts we&apos;ve made on our clients.
            </p>
          }
        />
      </Reveal>

      <div
        className="relative h-[362px] w-full [--card:min(510px,calc(100vw-48px))] [--offset:calc(var(--card)/2)] [--step:calc(var(--card)+30px)] lg:[--offset:calc(var(--card)+15px)]"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        aria-roledescription="carousel"
        aria-label="Client testimonials"
      >
        {slots.map((p) => {
          const rel = p - pos;
          return (
            <div
              key={p}
              aria-hidden={rel === 0 || rel === 1 ? undefined : true}
              className={cn(
                "absolute top-0 left-1/2 w-[var(--card)] transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
                rel === 0 ? "opacity-100" : rel === 1 ? "opacity-30 lg:opacity-100" : "opacity-30",
              )}
              style={{ transform: `translateX(calc(-1 * var(--offset) + ${rel} * var(--step)))` } as CSSProperties}
            >
              <Card item={TESTIMONIALS[mod(p)]} />
            </div>
          );
        })}
      </div>

      {/* Figma "Progress bar": 1400x24, six steps with a tick between each. */}
      <div className="w-full max-w-[1464px] px-4 sm:px-6 lg:px-8">
        <div className="relative h-6 w-full">
          <div className="absolute inset-x-0 top-[7px] h-2.5 rounded-[5px] bg-[#8c8c8c]/25" />
          <div
            className="absolute top-2 left-0 h-2 rounded-[4px] bg-[linear-gradient(90deg,#4bf2b7,#ff8a3d_42%,#fdf5a6_96%)] transition-[width] duration-700"
            style={{ width: `${index * STEP}%` }}
          />
          {Array.from({ length: TOTAL - 1 }, (_, i) => (
            <span
              key={i}
              aria-hidden="true"
              className="absolute top-[3px] h-[18px] w-px bg-[#f1f1f1]"
              style={{ left: `${(i + 1) * STEP}%` }}
            />
          ))}
          <span
            aria-hidden="true"
            className="absolute top-0 size-6 -translate-x-1/2 rounded-full border-4 border-transparent transition-[left] duration-700"
            style={{
              left: `${index * STEP}%`,
              background: "linear-gradient(#000,#000) padding-box, linear-gradient(98deg,#ff7700,#7f60f9) border-box",
            }}
          />
          <div className="absolute inset-0 flex">
            {TESTIMONIALS.map((t, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setPos(pos + (i - index))}
                aria-label={`Show testimonial ${i + 1} of ${TOTAL}`}
                aria-current={i === index ? "true" : undefined}
                className="h-full flex-1 cursor-pointer rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
