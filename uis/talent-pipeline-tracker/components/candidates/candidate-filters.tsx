"use client";

import { Field } from "@/components/ui/field";
import { RECORD_STAGES, RECORD_STAGE_LABELS } from "@/lib/domain/stage";
import { RECORD_STATUSES, RECORD_STATUS_LABELS } from "@/lib/domain/status";
import type { ExplorerQuery } from "@/lib/candidates/explorer-query";

interface Props {
  query: ExplorerQuery;
  searchDraft: string;
  onSearchDraftChange: (value: string) => void;
  onSearchCommit: () => void;
  onFilterChange: (patch: Partial<ExplorerQuery>) => void;
  onClear: () => void;
  pending: boolean;
}

export function CandidateFilters({ query, searchDraft, onSearchDraftChange, onSearchCommit, onFilterChange, onClear, pending }: Props) {
  return <section aria-label="Filtros de candidaturas" className="rounded-xl border border-border bg-surface p-4 sm:p-5">
    <div className="grid min-w-0 grid-cols-1 items-start gap-4 sm:grid-cols-2 xl:grid-cols-[minmax(16rem,2fr)_minmax(12rem,1fr)_minmax(12rem,1fr)]">
      <Field id="candidate-search" label="Buscar candidatura" hint="Por nombre o correo electrónico">
        <input id="candidate-search" type="search" value={searchDraft} onChange={(event) => onSearchDraftChange(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter") onSearchCommit(); }} placeholder="Nombre o correo" className="min-h-11 w-full min-w-0 rounded-lg border border-border bg-surface px-3 text-foreground placeholder:text-muted" />
      </Field>
      <Field id="candidate-status" label="Estado">
        <select id="candidate-status" value={query.status} onChange={(event) => onFilterChange({ status: event.target.value as ExplorerQuery["status"] })} className="min-h-11 w-full min-w-0 rounded-lg border border-border bg-surface px-3 text-foreground">
          <option value="">Todos los estados</option>
          {RECORD_STATUSES.map((status) => <option key={status} value={status}>{RECORD_STATUS_LABELS[status]}</option>)}
        </select>
      </Field>
      <Field id="candidate-stage" label="Etapa">
        <select id="candidate-stage" value={query.stage} onChange={(event) => onFilterChange({ stage: event.target.value as ExplorerQuery["stage"] })} className="min-h-11 w-full min-w-0 rounded-lg border border-border bg-surface px-3 text-foreground">
          <option value="">Todas las etapas</option>
          {RECORD_STAGES.map((stage) => <option key={stage} value={stage}>{RECORD_STAGE_LABELS[stage]}</option>)}
        </select>
      </Field>
    </div>
    <div className="mt-4 flex flex-wrap items-center gap-3">
      <button type="button" onClick={onClear} className="min-h-10 rounded-lg border border-border px-4 font-medium hover:bg-surface-raised">Limpiar filtros</button>
      {pending && <span role="status" className="text-sm text-muted">Actualizando búsqueda…</span>}
    </div>
  </section>;
}
