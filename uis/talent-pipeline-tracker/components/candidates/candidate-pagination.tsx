import { Button } from "@/components/ui/button";

interface Props { page: number; total: number; limit: number; onPageChange: (page: number) => void; disabled?: boolean }

export function CandidatePagination({ page, total, limit, onPageChange, disabled = false }: Props) {
  const pageCount = Math.max(1, Math.ceil(total / limit));
  const first = total === 0 ? 0 : (page - 1) * limit + 1;
  const last = Math.min(page * limit, total);
  return <nav aria-label="Paginación de candidaturas" className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-4 py-4">
    <p className="text-sm text-muted" aria-live="polite">Mostrando {first}–{last} de {total}</p>
    <div className="flex items-center gap-2">
      <Button variant="secondary" disabled={disabled || page <= 1} onClick={() => onPageChange(page - 1)} aria-label="Página anterior">Anterior</Button>
      <span className="px-2 text-sm" aria-current="page">Página {page} de {pageCount}</span>
      <Button variant="secondary" disabled={disabled || page >= pageCount} onClick={() => onPageChange(page + 1)} aria-label="Página siguiente">Siguiente</Button>
    </div>
  </nav>;
}
