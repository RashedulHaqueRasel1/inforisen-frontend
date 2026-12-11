"use client";

/**
 * Figma "Slider": white left chevron, 30x4 orange bar, orange right chevron,
 * gap 24. Each chevron gets a 24px hit area.
 */
export default function SliderControls({
  onPrev,
  onNext,
  label,
  active = "next",
}: {
  onPrev: () => void;
  onNext: () => void;
  label: string;
  active?: "prev" | "next";
}) {
  const isPrevActive = active === "prev";
  const isNextActive = active === "next";

  return (
    <div className="flex items-center gap-6">
      <button
        type="button"
        onClick={onPrev}
        aria-label={`Previous ${label}`}
        aria-pressed={isPrevActive}
        className={`-m-2 flex size-9 cursor-pointer items-center justify-center rounded-full transition-all duration-300 sm:-m-1 sm:size-8 ${
          isPrevActive
            ? "bg-accent/15 ring-1 ring-accent/45"
            : "hover:bg-white/5 hover:opacity-80"
        }`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={
            isPrevActive
              ? "/images/common/chevron-left-orange.svg"
              : "/images/common/chevron-left-white.svg"
          }
          alt=""
          className="size-3.5"
        />
      </button>
      <span className="h-1 w-[30px] rounded-xl bg-accent" aria-hidden="true" />
      <button
        type="button"
        onClick={onNext}
        aria-label={`Next ${label}`}
        aria-pressed={isNextActive}
        className={`-m-2 flex size-9 cursor-pointer items-center justify-center rounded-full transition-all duration-300 sm:-m-1 sm:size-8 ${
          isNextActive
            ? "bg-accent/15 ring-1 ring-accent/45"
            : "hover:bg-white/5 hover:opacity-80"
        }`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={
            isNextActive
              ? "/images/common/chevron-left-orange.svg"
              : "/images/common/chevron-left-white.svg"
          }
          alt=""
          className="size-3.5 rotate-180"
        />
      </button>
    </div>
  );
}
