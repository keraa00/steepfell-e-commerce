import { cn } from "./cn";

export type ButtonVariant = "primary" | "accent" | "outline" | "ghost" | "light" | "outline-light";
export type ButtonSize = "sm" | "md" | "lg";

const base =
  "label inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-full transition-[background-color,color,border-color,box-shadow,transform] duration-300 ease-soft active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-ink text-card hover:bg-forest",
  accent: "bg-clay text-card hover:bg-clay-deep",
  outline: "border border-ink/70 text-ink hover:border-ink hover:bg-ink hover:text-card",
  ghost: "text-ink hover:bg-sand",
  light: "bg-card text-forest hover:bg-tan-light",
  "outline-light": "border border-tan-light/60 text-tan-light hover:border-tan-light hover:bg-tan-light hover:text-forest",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-11 px-5",
  md: "h-12 px-6",
  lg: "h-14 px-8",
};

export function buttonClasses(variant: ButtonVariant = "primary", size: ButtonSize = "md", className?: string) {
  return cn(base, variants[variant], sizes[size], className);
}
