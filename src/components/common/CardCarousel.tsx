"use client";

import { useRef, useState, type CSSProperties } from "react";
import SliderControls from "@/components/ui/slider-controls";
import { cn } from "@/lib/utils";

export interface CarouselCard {
  title: string;
  text: string;
  icon: string;
  iconWidth: number;
  iconHeight: number;
}

function FeatureCard({ card }: { card: CarouselCard }) {
  return (
    <article className="flex h-full w-full items-start rounded-[20px] border-4 border-pill-border bg-primary-black p-8 drop-shadow-[0_4px_2px_rgba(0,0,0,0.25)] transition-colors duration-300 hover:border-accent/60">
      <div className="flex flex-col items-start gap-8">
        <div className="relative flex size-20 shrink-0 items-center justify-center overflow-clip rounded-2xl border-4 border-pill-border bg-primary-black">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/features/icon-abstract.svg"
            alt=""
            className="absolute top-[calc(50%-0.5px)] left-[calc(50%+0.33px)] h-[253px] w-[342px] max-w-none -translate-x-1/2 -translate-y-1/2"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={card.icon}
            alt=""
            className="relative max-w-none shrink-0 object-cover"
            style={{ width: card.iconWidth, height: card.iconHeight }}
          />
          <span className="pointer-events-none absolute -inset-1 rounded-[inherit] shadow-[inset_16px_12px_9px_2px_rgba(255,255,255,0.1)]" />
        </div>
        <div className="flex flex-col gap-2">
          <h3 className="text-xl leading-[1.5] font-semibold text-accent">{card.title}</h3>
          <p className="text-sm leading-[1.5] font-medium text-[#d2d2d2]">{card.text}</p>
        </div>
      </div>
    </article>
  );
}


export default function CardCarousel({ cards, label }: { cards: CarouselCard[]; label: string }) {
  const [offset, setOffset] = useState(0);
  const [activeControl, setActiveControl] = useState<"prev" | "next">("next");
  const [wrappingCard, setWrappingCard] = useState<string | null>(null);
  const touchStartX = useRef<number | null>(null);
  const total = cards.length;

  const swap = (delta: 1 | -1) => {
    const wrapIndex = delta === 1 ? offset % total : (offset - 1 + total) % total;
    setWrappingCard(cards[wrapIndex]?.title ?? null);
    setActiveControl(delta === 1 ? "next" : "prev");
    setOffset((prev) => (prev + delta + total) % total);
  };

  const onTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const onTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = touchStartX.current - endX;
    touchStartX.current = null;
    if (Math.abs(diff) > 40) {
      swap(diff > 0 ? 1 : -1);
    }
  };

  return (
    <div className="flex w-full flex-col items-center gap-[60px]">
      <div
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        aria-roledescription="carousel"
        aria-label={label}
        className="relative w-full overflow-hidden py-1 [--cols:1] sm:[--cols:2] lg:[--cols:3]"
      >

        <div aria-hidden="true" className="pointer-events-none invisible grid">
          {cards.map((card) => (
            <div
              key={card.title}
              className="col-start-1 row-start-1"
              style={{ width: "calc((100% - (var(--cols) - 1) * 31px) / var(--cols))" }}
            >
              <FeatureCard card={card} />
            </div>
          ))}
        </div>

  
        {cards.map((card, index) => {
          const slot = ((index - offset) % total + total) % total;
          const isWrapping = wrappingCard === card.title;
          return (
            <div
              key={card.title}
              className={cn(
                "absolute top-1 bottom-1 left-0 will-change-transform transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                isWrapping ? "z-10" : "z-20",
              )}
              style={
                {
                  width: "calc((100% - (var(--cols) - 1) * 31px) / var(--cols))",
                  transform: `translateX(calc(${slot} * (100% + 31px)))`,
                } as CSSProperties
              }
            >
              <FeatureCard card={card} />
            </div>
          );
        })}
      </div>

      <SliderControls
        label={label}
        active={activeControl}
        onPrev={() => swap(-1)}
        onNext={() => swap(1)}
      />
    </div>
  );
}
