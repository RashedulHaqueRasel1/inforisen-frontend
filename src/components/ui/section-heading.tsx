import type { ReactNode } from "react";
import Pill from "@/components/ui/pill";
import { cn } from "@/lib/utils";

export interface SectionHeadingProps {
  pill: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "center" | "left";
  /** Row of five sparkles above the pill (Figma "sparkling"). */
  sparkles?: boolean;
  className?: string;
  descriptionClassName?: string;
}

const SPARKLES = [10, 20, 30, 20, 10];

export function Sparkles() {
  return (
    <div className="flex items-center gap-0.5" aria-hidden="true">
      {SPARKLES.map((size, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={i}
          src={`/images/common/sparkle-${size}.svg`}
          alt=""
          width={size}
          height={size}
          style={{ width: size, height: size }}
        />
      ))}
    </div>
  );
}

/**
 * Section heading per Figma ("Text" blocks, e.g. 1:9703):
 * sparkles + tag (gap 8), then H2 Geist Mono Medium 28 / 140%, tracking
 * -1.12px, #F7F2F2, then body Geist Medium 14 / 150%, #D2D2D2 (gap 16).
 */
export default function SectionHeading({
  pill,
  title,
  description,
  align = "center",
  sparkles = false,
  className,
  descriptionClassName,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-2",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className,
      )}
    >
      <div className={cn("flex flex-col gap-2", align === "center" ? "items-center" : "items-start")}>
        {sparkles ? <Sparkles /> : null}
        <Pill>{pill}</Pill>
      </div>
      <div className={cn("flex flex-col gap-4", align === "center" ? "items-center" : "items-start")}>
        <h2 className="font-mono text-[22px] leading-[1.4] font-medium tracking-[-0.04em] text-[#f7f2f2] sm:text-[28px]">
          {title}
        </h2>
        {description ? (
          <div
            className={cn(
              "text-sm leading-[1.5] font-medium text-[#d2d2d2]",
              descriptionClassName ?? "max-w-[800px]",
            )}
          >
            {description}
          </div>
        ) : null}
      </div>
    </div>
  );
}
