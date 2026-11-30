import { Badge } from "@/components/ui/badge";
import type { RecordOut } from "@/types/records";
import { RECORD_STATUS_LABELS } from "@/lib/domain/status";
import { RECORD_STAGE_LABELS } from "@/lib/domain/stage";

function statusLabel(status: string): string {
  return status in RECORD_STATUS_LABELS ? RECORD_STATUS_LABELS[status as keyof typeof RECORD_STATUS_LABELS] : "Estado no reconocido";
}
function stageLabel(stage: string): string {
  return stage in RECORD_STAGE_LABELS ? RECORD_STAGE_LABELS[stage as keyof typeof RECORD_STAGE_LABELS] : "Etapa no reconocida";
}
function statusTone(status: string): "info" | "warning" | "success" | "neutral" {
  switch (status) {
    case "received": return "info";
    case "in_progress": return "warning";
    case "selected": return "success";
    default: return "neutral";
  }
}
function stageTone(stage: string): "neutral" | "info" | "violet" | "cyan" | "success" {
  switch (stage) {
    case "review": return "info";
    case "personal_interview": return "violet";
    case "technical_interview": return "cyan";
    case "offer_presented": return "success";
    default: return "neutral";
  }
}
function appliedDate(value: string): string {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "No indicada" : new Intl.DateTimeFormat("es", { dateStyle: "medium" }).format(date);
}

export function CandidateList({ records, busy = false }: { records: RecordOut[]; busy?: boolean }) {
  return <div aria-busy={busy} className="overflow-hidden rounded-xl border border-border bg-surface">
    <div className="hidden max-w-full overflow-x-auto md:block">
      <table className="w-full min-w-[760px] border-collapse text-left">
        <thead className="bg-surface-raised text-sm"><tr>
          <th scope="col" className="px-5 py-4 font-semibold">Candidato</th><th scope="col" className="px-5 py-4 font-semibold">Puesto</th><th scope="col" className="px-5 py-4 font-semibold">Estado</th><th scope="col" className="px-5 py-4 font-semibold">Etapa</th><th scope="col" className="px-5 py-4 font-semibold">Fecha de aplicación</th><th scope="col" className="px-5 py-4 font-semibold">Acción</th>
        </tr></thead>
        <tbody className="divide-y divide-border">{records.map((record) => <tr key={record.id} className="align-top hover:bg-surface-raised/60">
          <td className="px-5 py-4"><p className="font-semibold">{record.full_name}</p><p className="break-all text-sm text-muted">{record.email}</p></td>
          <td className="max-w-56 break-words px-5 py-4">{record.position}</td><td className="px-5 py-4"><Badge tone={statusTone(record.status)}>{statusLabel(record.status)}</Badge></td><td className="px-5 py-4"><Badge tone={stageTone(record.stage)}>{stageLabel(record.stage)}</Badge></td><td className="whitespace-nowrap px-5 py-4">{appliedDate(record.applied_at)}</td>
          <td className="px-5 py-4"><button type="button" disabled title="Disponible próximamente" className="min-h-10 rounded-lg border border-border px-3 text-sm font-medium opacity-60" aria-label={`Ver detalle de ${record.full_name} (disponible próximamente)`}>Ver detalle</button></td>
        </tr>)}</tbody>
      </table>
    </div>
    <ul className="min-w-0 divide-y divide-border md:hidden">{records.map((record) => <li key={record.id} className="grid min-w-0 gap-3 p-4">
      <div><p className="font-semibold">{record.full_name}</p><p className="break-all text-sm text-muted">{record.email}</p></div>
      <p className="break-words"><span className="font-medium">Puesto: </span>{record.position}</p>
      <div className="flex flex-wrap gap-2"><Badge tone={statusTone(record.status)}>{statusLabel(record.status)}</Badge><Badge tone={stageTone(record.stage)}>{stageLabel(record.stage)}</Badge></div>
      <p className="text-sm text-muted">Fecha de aplicación: {appliedDate(record.applied_at)}</p>
      <button type="button" disabled title="Disponible próximamente" className="min-h-10 w-full rounded-lg border border-border px-3 text-sm font-medium opacity-60" aria-label={`Ver detalle de ${record.full_name} (disponible próximamente)`}>Ver detalle</button>
    </li>)}</ul>
  </div>;
}
