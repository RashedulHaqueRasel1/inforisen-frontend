"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export interface CountUpProps {
  target: number;
  decimals?: number;
  locale?: "en-US" | "en-IN";
  prefix?: string;
  suffix?: string;
  duration?: number;
  /** Start counting immediately on mount (for above-the-fold Hero numbers). */
  immediate?: boolean;
  className?: string;
}

function formatValue(
  value: number,
  decimals: number,
  locale: "en-US" | "en-IN",
  prefix: string,
  suffix: string,
): string {
  const formatted = new Intl.NumberFormat(locale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
  return `${prefix}${formatted}${suffix}`;
}

/**
 * Smoothly counts from 0 up to `target` at a calm pace as soon as the element
 * approaches the viewport (or immediately for Hero metrics). Respects reduced motion.
 */
export default function CountUp({
  target,
  decimals = 0,
  locale = "en-US",
  prefix = "",
  suffix = "",
  duration = 2400,
  immediate = false,
  className,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(0);
  const [started, setStarted] = useState(immediate);

  useEffect(() => {
    if (immediate) return;
    const el = ref.current;
    if (!el) return;

    if (el.getBoundingClientRect().top <= window.innerHeight + 220) {
      setStarted(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight + 220) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0, rootMargin: "0px 0px 220px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [immediate]);

  useEffect(() => {
    if (!started) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(target);
      return;
    }

    let rafId = 0;
    const startTime = performance.now();
    const factor = 10 ** decimals;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - (1 - progress) ** 2;
      const next = Math.round(target * eased * factor) / factor;
      setValue(progress >= 1 ? target : next);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [started, target, decimals, duration]);

  const finalLabel = formatValue(target, decimals, locale, prefix, suffix);

  return (
    <span
      ref={ref}
      aria-label={finalLabel}
      className={cn("tabular-nums", className)}
    >
      {formatValue(value, decimals, locale, prefix, suffix)}
    </span>
  );
}
