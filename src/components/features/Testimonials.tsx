"use client";

import { useCallback, useEffect, useState } from "react";
import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";
import Reveal from "@/components/common/Reveal";
import { cn } from "@/lib/utils";

interface Testimonial {
  quote: string;
  name: string;
  role: string;
  initials: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "I've been using Inforisen's SMM panel services for a few months now, and the results blow me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!",
    name: "Zin Min Khant",
    role: "Business Owner",
    initials: "ZK",
  },
  {
    quote:
      "Fast delivery, honest pricing and support that actually replies. Our agency runs all client orders through this panel now — it just works, every single time.",
    name: "Emily",
    role: "Social Media Influencer",
    initials: "EM",
  },
  {
    quote:
      "I was sceptical about SMM panels after being burned before, but Inforisen is different. Orders start within minutes, the dashboard is simple, and my TikTok views doubled in a week.",
    name: "Arif Hossain",
    role: "Content Creator",
    initials: "AH",
  },
  {
    quote:
      "As a reseller, margins matter. Wholesale pricing, mass ordering and the free API let me serve my own customers profitably. The refund policy is real — I have used it twice and was credited within hours.",
    name: "Sara Mitchell",
    role: "Agency Owner",
    initials: "SM",
  },
  {
    quote:
      "Customer support answered me at 2am in under five minutes. That alone is why I stayed — and the delivery speed keeps my clients happy.",
    name: "Tanvir Rahman",
    role: "Digital Marketer",
    initials: "TR",
  },
];

function Stars() {
  return (
    <p className="text-lg tracking-[0.2em] text-accent" aria-label="5 out of 5 stars">
      ★★★★★
    </p>
  );
}

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = TESTIMONIALS.length;

  const goTo = useCallback(
    (next: number) => setIndex(((next % total) + total) % total),
    [total],
  );

  // Gentle auto-advance; pauses while the user hovers the carousel.
  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => goTo(index + 1), 6000);
    return () => clearInterval(timer);
  }, [index, paused, goTo]);

  const current = TESTIMONIALS[index];

  return (
    <section className="relative overflow-hidden py-[75px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-accent/5 blur-3xl"
      />
      <Container>
        <Reveal>
          <SectionHeading
            pill="Testimonial"
            title={
              <>
                Client feedback on our{" "}
                <span className="text-accent">Cheap SMM Panel</span> Services
              </>
            }
            description="Nothing speaks louder than the voices of satisfied customers."
          />
        </Reveal>

        <Reveal delay={120}>
          <div
            className="relative mx-auto mt-12 max-w-3xl"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <figure
              key={index}
              className="animate-[fadeIn_0.5s_ease] rounded-[2rem] border border-border bg-card p-8 text-center shadow-2xl shadow-black/40 sm:p-12"
            >
              <Stars />
              <blockquote className="mt-6 text-lg leading-relaxed text-foreground sm:text-xl">
                &ldquo;{current.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-8 flex items-center justify-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-accent-light to-accent-deep text-sm font-bold text-white">
                  {current.initials}
                </span>
                <span className="text-left">
                  <span className="block font-semibold text-foreground">
                    {current.name}
                  </span>
                  <span className="block text-sm text-muted">{current.role}</span>
                </span>
              </figcaption>
            </figure>

            {/* Arrows */}
            <div className="mt-8 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => goTo(index - 1)}
                aria-label="Previous testimonial"
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-border bg-card text-foreground transition-all hover:border-accent hover:text-accent"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => goTo(index + 1)}
                aria-label="Next testimonial"
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-border bg-card text-foreground transition-all hover:border-accent hover:text-accent"
              >
                →
              </button>
            </div>

            {/* Gradient progress bar */}
            <div className="mx-auto mt-6 max-w-xs">
              <div className="relative h-1.5 overflow-hidden rounded-full bg-border">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#22c55e] via-[#a3e635] to-accent transition-all duration-500"
                  style={{ width: `${((index + 1) / total) * 100}%` }}
                />
              </div>
              <div className="mt-3 flex justify-center gap-2">
                {TESTIMONIALS.map((t, i) => (
                  <button
                    key={t.name}
                    type="button"
                    onClick={() => goTo(i)}
                    aria-label={`Go to testimonial ${i + 1}`}
                    className={cn(
                      "h-2 cursor-pointer rounded-full transition-all duration-300",
                      i === index
                        ? "w-6 bg-accent"
                        : "w-2 bg-border hover:bg-muted",
                    )}
                  />
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </Container>

      {/* Local keyframes for the card crossfade */}
      <style>{`@keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }`}</style>
    </section>
  );
}
