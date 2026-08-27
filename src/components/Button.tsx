import type { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  children: ReactNode;
}

const base =
  "inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-medium tracking-wide uppercase transition-all duration-300 focus-visible:outline-offset-4 disabled:opacity-50 disabled:pointer-events-none";

const variants: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary:
    "bg-copper-500 text-charcoal-950 hover:bg-copper-400 active:bg-copper-600 shadow-[0_8px_30px_-8px_rgba(193,127,78,0.55)]",
  secondary:
    "border border-ivory/30 text-ivory hover:border-copper-400 hover:text-copper-300 hover:bg-ivory/5",
  ghost: "text-ivory/80 hover:text-copper-300",
};

export function Button({
  variant = "primary",
  className = "",
  children,
  ...rest
}: ButtonProps) {
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...rest}>
      {children}
    </button>
  );
}
