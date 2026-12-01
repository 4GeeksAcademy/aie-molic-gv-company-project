import type { ReactNode } from "react";

export function Loading({ label = "Cargando" }: { label?: string }) {
  return <p role="status" className="flex items-center gap-3 text-muted"><span aria-hidden="true" className="size-4 animate-spin rounded-full border-2 border-current border-r-transparent" />{label}</p>;
}

export function Feedback({ children, tone = "info" }: { children: ReactNode; tone?: "info" | "success" | "warning" | "error" }) {
  const styles = { info: "border-blue-700 bg-blue-50 text-blue-950", success: "border-emerald-700 bg-emerald-50 text-emerald-950", warning: "border-amber-700 bg-amber-50 text-amber-950", error: "border-red-700 bg-red-50 text-red-950" };
  return <div role={tone === "error" ? "alert" : "status"} className={`rounded-lg border p-4 ${styles[tone]}`}>{children}</div>;
}

export function EmptyState({ title, children }: { title: string; children?: ReactNode }) {
  return <section className="rounded-xl border border-dashed border-border bg-surface p-8 text-center">
    <h2 className="text-lg font-semibold">{title}</h2>{children && <div className="mt-2 text-sm text-muted">{children}</div>}
  </section>;
}
