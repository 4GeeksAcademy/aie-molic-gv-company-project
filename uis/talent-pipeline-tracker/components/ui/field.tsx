import type { InputHTMLAttributes, ReactNode } from "react";

export function Field({ id, label, hint, error, children, ...inputProps }: InputHTMLAttributes<HTMLInputElement> & { label: string; hint?: string; error?: string; children?: ReactNode }) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  return <div className="grid gap-1.5">
    <label htmlFor={id} className="text-sm font-medium">{label}</label>
    {children ?? <input {...inputProps} id={id} aria-invalid={error ? true : undefined} aria-describedby={[hintId, errorId].filter(Boolean).join(" ") || undefined} className={`min-h-11 rounded-lg border bg-surface px-3 text-foreground ${error ? "border-red-700" : "border-border"}`} />}
    {hint && <p id={hintId} className="text-sm text-muted">{hint}</p>}
    {error && <p id={errorId} role="alert" className="text-sm font-medium text-red-700">{error}</p>}
  </div>;
}
