type ClassValue = string | undefined | null | false;

/** Minimal class-name joiner (no extra dependency for the scaffold). */
export function cn(...inputs: ClassValue[]): string {
  return inputs.filter(Boolean).join(" ");
}
