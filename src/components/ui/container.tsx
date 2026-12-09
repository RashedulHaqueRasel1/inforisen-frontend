import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface ContainerProps {
  children: ReactNode;
  className?: string;
}

/**
 * Centred content column used by every section.
 * Matches the Figma desktop frame: 1920px wide with ~260px side padding,
 * i.e. a ~1400px content column.
 */
export default function Container({ children, className }: ContainerProps) {
  return (
    <div
      className={cn("mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8", className)}
    >
      {children}
    </div>
  );
}
