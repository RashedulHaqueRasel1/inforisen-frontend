import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

/**
 * Buttons per the Figma spec:
 * - Primary: 206x56, radius 12px, Button-Gradient #FF8A3D -> #FE6511,
 *   label Geist SemiBold 600 16px #F7F2F2, shadows #FF8A3D 16%
 *   (0 4px 4px) and 20% (0 24.72px 32.26px).
 * - Secondary (outline): 200x56, radius 12px, border gradient
 *   #FDF5A6 -> #FF8A3D, no fill.
 * Widths are left flexible (labels vary); the hero applies the exact
 * 206px / 200px widths where Figma fixes them.
 */
const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-gradient-to-r from-accent to-accent-deep text-[#f7f2f2] shadow-[0_4px_4px_rgba(255,138,61,0.16),0_24.72px_32.26px_rgba(255,138,61,0.2)] hover:opacity-90",
  outline:
    "border-gradient-gold text-foreground hover:opacity-90",
  ghost: "bg-transparent text-foreground hover:bg-card",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-10 px-4 text-sm",
  md: "h-14 px-6 text-base",
  lg: "h-14 px-8 text-base",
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
        "inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl text-base leading-[1.5] font-semibold transition-all duration-200",
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
