import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface SectionHeadingProps {
  pill: string;
  title: ReactNode;
  description?: string;
  align?: "center" | "left";
  className?: string;
}

/**
 * Section heading per the Figma spec:
 * - Pill: Geist SemiBold 600, 12px, letter-spacing 15%, #FF8A3D;
 *   fill #231F20, border 1px #8F542E, radius 8px, padding 6px 16px.
 * - H2: Geist Mono Medium 500, 28px, line-height 140%,
 *   letter-spacing -4%, centred.
 * - Body: Geist Medium 500, 16px, line-height 150-160%, #D2D2D2.
 */
export default function SectionHeading({
  pill,
  title,
  description,
  align = "center",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className,
      )}
    >
      <span className="inline-flex items-center rounded-lg border border-pill-border bg-primary-black px-4 py-1.5 text-xs font-semibold tracking-[0.15em] text-accent uppercase">
        {pill}
      </span>
      <h2 className="max-w-3xl font-mono text-[28px] leading-[1.4] font-medium tracking-[-0.04em] text-foreground">
        {title}
      </h2>
      {description ? (
        <p className="max-w-2xl text-base leading-[1.6] text-muted">
          {description}
        </p>
      ) : null}
    </div>
  );
}
