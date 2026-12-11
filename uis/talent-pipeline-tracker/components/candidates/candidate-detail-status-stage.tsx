"use client";

import { Badge } from "@/components/ui/badge";
import { Feedback, Loading } from "@/components/ui/feedback";
import { RECORD_STAGES, RECORD_STAGE_LABELS, type RecordStage } from "@/lib/domain/stage";
import { RECORD_STATUSES, RECORD_STATUS_LABELS, type RecordStatus } from "@/lib/domain/status";
import type { RecordOut, RecordPatch } from "@/types/records";

function statusTone(status: string): "info" | "warning" | "success" | "neutral" {
  if (status === "received") return "info";
  if (status === "in_progress") return "warning";
  if (status === "selected") return "success";
  return "neutral";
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

export function CandidateDetailStatusStage({ record, updating, message, onChange }: {
  record: RecordOut;
  updating: boolean;
  message: { tone: "success" | "error"; text: string } | null;
  onChange: (patch: RecordPatch) => void;
}) {
  const statusLabel = RECORD_STATUS_LABELS[record.status] ?? "Estado no reconocido";
  const stageLabel = RECORD_STAGE_LABELS[record.stage] ?? "Etapa no reconocida";
  return <section className="grid gap-5 rounded-xl border border-border bg-surface p-5 sm:p-6" aria-labelledby="pipeline-title" aria-busy={updating}>
    <h2 id="pipeline-title" className="text-lg font-semibold">Estado del proceso</h2>
    <div className="flex flex-wrap gap-2"><Badge tone={statusTone(record.status)}>{statusLabel}</Badge><Badge tone={stageTone(record.stage)}>{stageLabel}</Badge></div>
    <div className="grid gap-4 sm:grid-cols-2">
      <label className="grid gap-2 text-sm font-medium">Estado
        <select className="min-h-11 rounded-lg border border-border bg-surface px-3 text-foreground disabled:opacity-60" value={RECORD_STATUSES.includes(record.status as RecordStatus) ? record.status : ""} disabled={updating} onChange={(event) => onChange({ status: event.target.value as RecordStatus })}>
          {RECORD_STATUSES.map((status) => <option key={status} value={status}>{RECORD_STATUS_LABELS[status]}</option>)}
        </select>
      </label>
      <label className="grid gap-2 text-sm font-medium">Etapa
        <select className="min-h-11 rounded-lg border border-border bg-surface px-3 text-foreground disabled:opacity-60" value={RECORD_STAGES.includes(record.stage as RecordStage) ? record.stage : ""} disabled={updating} onChange={(event) => onChange({ stage: event.target.value as RecordStage })}>
          {RECORD_STAGES.map((stage) => <option key={stage} value={stage}>{RECORD_STAGE_LABELS[stage]}</option>)}
        </select>
      </label>
    </div>
    {updating && <Loading label="Guardando cambios…" />}
    {message && <Feedback tone={message.tone}>{message.text}</Feedback>}
  </section>;
}
