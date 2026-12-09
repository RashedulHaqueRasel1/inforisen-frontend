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
 * Section heading with the pill / eyebrow label used across the landing page:
 * small uppercase orange text on a dark pill with a thin orange border,
 * above a large centred heading.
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
      <span className="inline-flex items-center rounded-full border border-accent/40 bg-card px-4 py-1.5 text-xs font-semibold tracking-widest text-accent uppercase">
        {pill}
      </span>
      <h2 className="max-w-3xl font-mono text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="max-w-2xl text-base text-muted sm:text-lg">{description}</p>
      ) : null}
    </div>
  );
}
