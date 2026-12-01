import type { ButtonHTMLAttributes } from "react";

type ButtonVariant = "primary" | "secondary" | "destructive";
export function Button({ variant = "primary", className = "", ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant }) {
  const style = variant === "primary" ? "bg-brand text-white hover:opacity-90" : variant === "destructive" ? "bg-red-700 text-white hover:bg-red-800" : "border border-border bg-surface text-foreground hover:bg-surface-raised";
  return <button {...props} className={`inline-flex min-h-10 items-center justify-center rounded-lg px-4 py-2 font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${style} ${className}`} />;
}
