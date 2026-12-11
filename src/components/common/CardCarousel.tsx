"use client";

import { useRef } from "react";
import SliderControls from "@/components/ui/slider-controls";

export interface CarouselCard {
  title: string;
  text: string;
  icon: string;
  /** Rendered icon size inside the 80px icon tile (Figma varies per card). */
  iconWidth: number;
  iconHeight: number;
}

/**
 * Figma "card" row (e.g. 1:10771): 446px cards, gap 31, #231F20 fill, 4px
 * #8F542E border, radius 20, padding 32. Scrolls horizontally when the cards
 * don't fit; the slider arrows scroll by one card.
 */
export default function CardCarousel({ cards, label }: { cards: CarouselCard[]; label: string }) {
  const track = useRef<HTMLDivElement>(null);
  const scroll = (dir: 1 | -1) =>
    track.current?.scrollBy({ left: dir * (446 + 31), behavior: "smooth" });

  return (
    <div className="flex w-full flex-col items-center gap-[60px]">
      <div
        ref={track}
        className="flex w-full snap-x snap-mandatory items-stretch gap-[31px] overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {cards.map((card) => (
          <article
            key={card.title}
            className="flex w-[min(446px,85vw)] shrink-0 snap-start items-start rounded-[20px] border-4 border-pill-border bg-primary-black p-8 drop-shadow-[0_4px_2px_rgba(0,0,0,0.25)]"
          >
            <div className="flex flex-col items-start gap-8">
              <div className="relative flex size-20 shrink-0 items-center justify-center overflow-clip rounded-2xl border-4 border-pill-border bg-primary-black">
                {/* eslint-disable @next/next/no-img-element */}
                <img
                  src="/images/features/icon-abstract.svg"
                  alt=""
                  className="absolute top-[calc(50%-0.5px)] left-[calc(50%+0.33px)] h-[253px] w-[342px] max-w-none -translate-x-1/2 -translate-y-1/2"
                />
                <img
                  src={card.icon}
                  alt=""
                  className="relative max-w-none shrink-0 object-cover"
                  style={{ width: card.iconWidth, height: card.iconHeight }}
                />
                {/* eslint-enable @next/next/no-img-element */}
                <span className="pointer-events-none absolute -inset-1 rounded-[inherit] shadow-[inset_16px_12px_9px_2px_rgba(255,255,255,0.1)]" />
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="text-xl leading-[1.5] font-semibold text-accent">{card.title}</h3>
                <p className="text-sm leading-[1.5] font-medium text-[#d2d2d2]">{card.text}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
      <SliderControls label={label} onPrev={() => scroll(-1)} onNext={() => scroll(1)} />
    </div>
  );
}
