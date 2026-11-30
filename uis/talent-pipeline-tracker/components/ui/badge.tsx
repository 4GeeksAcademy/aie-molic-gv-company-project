import type { ReactNode } from "react";

export function Badge({ children, tone = "neutral" }: { children: ReactNode; tone?: "neutral" | "success" | "warning" | "danger" | "info" }) {
  const tones = { neutral: "border-border bg-surface-raised text-foreground", success: "border-emerald-700 bg-emerald-50 text-emerald-900", warning: "border-amber-700 bg-amber-50 text-amber-950", danger: "border-red-700 bg-red-50 text-red-900", info: "border-blue-700 bg-blue-50 text-blue-950" };
  return <span className={`inline-flex items-center rounded-md border px-2.5 py-1 text-xs font-semibold ${tones[tone]}`}>{children}</span>;
}
