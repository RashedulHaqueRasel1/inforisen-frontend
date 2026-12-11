"use client";

import { useId, useState, type ReactNode } from "react";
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
 * Figma "FAQ Container" (e.g. 1:11182). Single-open accordion:
 * - open item: orange gradient card, radius 16, 0.5px #8C8C8C bottom border,
 *   light 28px icon tile with a minus;
 * - closed item: 1px #8F542E bottom rule, orange 28px icon tile with a plus.
 */
export default function Accordion({ items, defaultOpen = 0, className }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpen);
  const baseId = useId();

  return (
    <div className={cn("flex w-full flex-col", className)}>
      {items.map((item, index) => {
        const open = openIndex === index;
        const panelId = `${baseId}-panel-${index}`;
        return (
          <div
            key={item.title}
            className={cn(
              "w-full transition-[background,border-radius] duration-300",
              open
                ? "rounded-2xl border-b-[0.5px] border-[#8c8c8c] bg-[linear-gradient(106.38deg,#ff8a3d_10.054%,#c63508_118.93%)]"
                : "border-b border-pill-border",
            )}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(open ? null : index)}
              aria-expanded={open}
              aria-controls={panelId}
              className={cn(
                "flex w-full cursor-pointer justify-between gap-5 px-5 text-left sm:px-8",
                open ? "items-start pt-6" : "items-center py-6",
              )}
            >
              <span className="text-lg leading-[1.5] font-semibold text-[#f7f2f2] sm:text-xl">
                {item.title}
              </span>
              <span
                aria-hidden="true"
                className={cn(
                  "flex size-7 shrink-0 items-center justify-center rounded-lg transition-colors duration-300",
                  open ? "bg-[#f7f2f2]" : "bg-accent",
                )}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={open ? "/images/common/minus.svg" : "/images/common/plus.svg"} alt="" className="size-4" />
              </span>
            </button>
            <div
              id={panelId}
              role="region"
              className={cn(
                "grid transition-[grid-template-rows,opacity] duration-300 ease-in-out",
                open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
              )}
            >
              <div className="overflow-hidden">
                <div className="px-5 pt-3 pb-6 pr-[68px] text-sm leading-[1.5] font-medium text-[#f7f2f2] sm:px-8 sm:pr-[80px]">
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
