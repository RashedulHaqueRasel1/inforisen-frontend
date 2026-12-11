import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "outline" | "secondary" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

/**
 * Buttons per Figma ("Button-DarkMode", node 1:9378):
 * - Primary: h 56, radius 12, 1px white border, vertical gradient
 *   #FF8A3D -> #FE6511, noise texture (plus-lighter, 40%), inset glow
 *   #FFEDDB, drop shadows #FF8A3D 20% / 16%.
 * - Outline: h 56, radius 12, 1px #FDF5A6 border, same noise texture.
 * Label: Geist SemiBold 16 / 150%, #F7F2F2; icon gap 8px.
 */
const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "border border-white bg-gradient-to-b from-accent to-accent-deep drop-shadow-[0_24.721px_16.129px_rgba(255,138,61,0.2)] shadow-[inset_0_1px_16px_0_#ffeddb,inset_0_1px_4px_0_#ffeddb] hover:brightness-110",
  outline: "border border-[#fdf5a6] hover:bg-white/5",
  /* Outline with orange label and no texture (step cards, Figma 1:10574). */
  secondary: "border border-[#fdf5a6] !text-accent hover:bg-white/5",
  ghost: "bg-transparent hover:bg-white/5",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-10 px-4 text-sm",
  md: "h-14 px-6 text-base",
  lg: "h-14 px-7 text-base",
};

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

export default function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "relative isolate inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl leading-[1.5] font-semibold whitespace-nowrap text-[#f7f2f2] transition-[filter,background-color] duration-200",
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
      {...props}
    >
      {variant === "primary" || variant === "outline" ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 rounded-xl bg-[url(/images/common/button-noise.png)] bg-[length:307.2px_307.2px] bg-top-left opacity-40 mix-blend-plus-lighter"
        />
      ) : null}
      {children}
    </button>
  );
}

/** 16px arrow (tabler:arrow-up-right) used on CTA buttons. */
export function ArrowUpRight() {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src="/images/common/arrow-up-right.svg" alt="" width={16} height={16} className="size-4" />
  );
}

/** 16px lock icon used on Sign In / Sign Up. */
export function LockIcon() {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src="/images/common/lock.svg" alt="" width={16} height={16} className="size-4" />
  );
}
