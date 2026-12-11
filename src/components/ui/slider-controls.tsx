"use client";

/**
 * Figma "Slider": white left chevron, 30x4 orange bar, orange right chevron,
 * gap 24. Each chevron gets a 24px hit area.
 */
export default function SliderControls({
  onPrev,
  onNext,
  label,
}: {
  onPrev: () => void;
  onNext: () => void;
  label: string;
}) {
  return (
    <div className="flex items-center gap-6">
      <button
        type="button"
        onClick={onPrev}
        aria-label={`Previous ${label}`}
        className="-m-2 flex size-9 cursor-pointer items-center justify-center rounded transition-opacity hover:opacity-70 sm:-m-[5px] sm:size-6"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/common/chevron-left-white.svg" alt="" className="size-3.5" />
      </button>
      <span className="h-1 w-[30px] rounded-xl bg-accent" aria-hidden="true" />
      <button
        type="button"
        onClick={onNext}
        aria-label={`Next ${label}`}
        className="-m-2 flex size-9 cursor-pointer items-center justify-center rounded transition-opacity hover:opacity-70 sm:-m-[5px] sm:size-6"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/common/chevron-left-orange.svg" alt="" className="size-3.5 rotate-180" />
      </button>
    </div>
  );
}
