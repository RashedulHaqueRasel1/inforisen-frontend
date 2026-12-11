import { cn } from "@/lib/utils";

/** Figma "Div top / Div bottom": 1px, transparent -> #FF7700 -> transparent, glow #C8A15D. */
export default function Divider({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "h-px w-full bg-gradient-to-r from-transparent via-[#ff7700] to-transparent shadow-[0_4px_16px_0_#c8a15d]",
        className,
      )}
    />
  );
}
