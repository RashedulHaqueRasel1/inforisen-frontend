"use client";

import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface AccordionItem {
  title: string;
  content: ReactNode;
}

export interface AccordionProps {
  items: AccordionItem[];
  /** Index open on first render. */
  defaultOpen?: number;
  className?: string;
}

/**
 * Single-open accordion: clicking an item expands it and collapses the rest.
 * The open item is highlighted in orange, matching the Figma design.
 */
export default function Accordion({
  items,
  defaultOpen = 0,
  className,
}: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpen);

  return (
    <div className={cn("space-y-3", className)}>
      {items.map((item, index) => {
        const open = openIndex === index;
        return (
          <div
            key={item.title}
            className={cn(
              "overflow-hidden rounded-2xl border transition-colors duration-300",
              open
                ? "border-accent/50 bg-card shadow-lg shadow-accent/5"
                : "border-border bg-card hover:border-accent/30",
            )}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(open ? null : index)}
              aria-expanded={open}
              className="flex w-full cursor-pointer items-center justify-between gap-4 p-5 text-left"
            >
              <span
                className={cn(
                  "font-semibold transition-colors",
                  open ? "text-accent" : "text-foreground",
                )}
              >
                {item.title}
              </span>
              <span
                aria-hidden="true"
                className={cn(
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-lg leading-none transition-all duration-300",
                  open
                    ? "rotate-45 border-accent bg-accent text-white"
                    : "border-border text-muted",
                )}
              >
                +
              </span>
            </button>
            <div
              className={cn(
                "grid transition-all duration-300 ease-in-out",
                open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
              )}
            >
              <div className="overflow-hidden">
                <div className="px-5 pb-5 text-sm leading-relaxed text-muted">
                  {item.content}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
