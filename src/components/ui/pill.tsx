import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Figma "tag": fill #231F20, 1px #8F542E border, radius 8, padding 6/16,
 * Geist SemiBold 12, letter-spacing 1.8px, #FF8A3D. Text case as written.
 */
export default function Pill({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-lg border border-pill-border bg-primary-black px-4 py-1.5 text-center text-xs leading-normal font-semibold tracking-[1.8px] whitespace-nowrap text-accent",
        className,
      )}
    >
      {children}
    </span>
  );
}
