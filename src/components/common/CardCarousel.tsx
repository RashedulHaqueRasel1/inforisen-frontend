"use client";

import { useRef, useState } from "react";
import SliderControls from "@/components/ui/slider-controls";
import { cn } from "@/lib/utils";

export interface CarouselCard {
  title: string;
  text: string;
  icon: string;
  iconWidth: number;
  iconHeight: number;
}

export default function CardCarousel({ cards, label }: { cards: CarouselCard[]; label: string }) {
  const track = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);
  const [dir, setDir] = useState<1 | -1>(1);
  const [swapTick, setSwapTick] = useState(0);

  const ordered = cards.map((_, i) => cards[(i + offset) % cards.length]);

  const swap = (delta: 1 | -1) => {
    setOffset((prev) => (prev + delta + cards.length) % cards.length);
    setDir(delta);
    setSwapTick((t) => t + 1);
    track.current?.scrollTo({ left: 0, behavior: "smooth" });
  };

  return (
    <div className="flex w-full flex-col items-center gap-[60px]">
      <div
        ref={track}
        className="flex w-full snap-x snap-mandatory items-stretch gap-[31px] overflow-x-auto py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {ordered.map((card, index) => {
          const staggerMs =
            swapTick > 0
              ? (dir === 1 ? index : ordered.length - 1 - index) * 55
              : 0;
          return (
            <article
              key={`${card.title}-${swapTick}`}
              style={swapTick > 0 ? { animationDelay: `${staggerMs}ms` } : undefined}
              className={cn(
                "flex w-[min(446px,85vw)] shrink-0 snap-start items-start rounded-[20px] border-4 border-pill-border bg-primary-black p-8 drop-shadow-[0_4px_2px_rgba(0,0,0,0.25)] transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-accent/60",
                swapTick > 0 && (dir === 1 ? "animate-swap-next" : "animate-swap-prev"),
              )}
            >
            <div className="flex flex-col items-start gap-8">
              <div className="relative flex size-20 shrink-0 items-center justify-center overflow-clip rounded-2xl border-4 border-pill-border bg-primary-black">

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
                <span className="pointer-events-none absolute -inset-1 rounded-[inherit] shadow-[inset_16px_12px_9px_2px_rgba(255,255,255,0.1)]" />
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="text-xl leading-[1.5] font-semibold text-accent">{card.title}</h3>
                <p className="text-sm leading-[1.5] font-medium text-[#d2d2d2]">{card.text}</p>
              </div>
              </div>
            </article>
          );
        })}
      </div>
      <SliderControls label={label} onPrev={() => swap(-1)} onNext={() => swap(1)} />
    </div>
  );
}
