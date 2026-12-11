"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type RevealCallback = () => void;

const listeners = new WeakMap<Element, RevealCallback>();
let sharedObserver: IntersectionObserver | null = null;

function getObserver(): IntersectionObserver {
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight + 100) {
            const cb = listeners.get(entry.target);
            if (cb) {
              cb();
              listeners.delete(entry.target);
              sharedObserver?.unobserve(entry.target);
            }
          }
        }
      },
      { threshold: 0.01, rootMargin: "0px 0px 100px 0px" },
    );
  }
  return sharedObserver;
}

export interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Stagger delay in ms (for grids). */
  delay?: number;
}

/**
 * Fades + slides content up smoothly using a single shared IntersectionObserver.
 * Respects prefers-reduced-motion (see globals.css).
 */
export default function Reveal({ children, className, delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (el.getBoundingClientRect().top < window.innerHeight + 100) {
      setVisible(true);
      return;
    }

    const observer = getObserver();
    listeners.set(el, () => setVisible(true));
    observer.observe(el);

    return () => {
      listeners.delete(el);
      observer.unobserve(el);
    };
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${Math.min(delay, 120)}ms` }}
      className={cn("reveal", visible && "reveal-visible", className)}
    >
      {children}
    </div>
  );
}
