import type { NoteOut } from "./notes";
import type { RecordOut } from "./records";

/** GET shapes recorded from API-REFERENCE observations; these are not official schemas. */
export interface ObservedRecordList {
  data: RecordOut[];
  total: number;
  page: number;
  limit: number;
}

export type ObservedRecordDetail = RecordOut;

export interface ObservedNoteList {
  data: NoteOut[];
  meta: { total: number };
}

export type ObservedRecordListItem = RecordOut & {
  notes?: NoteOut[];
}

export function isRecordOut(value: unknown): value is RecordOut {
  if (typeof value !== "object" || value === null) return false;
  const item = value as Record<string, unknown>;
  return (typeof item.id === "number" || typeof item.id === "string") && typeof item.full_name === "string" &&
    typeof item.email === "string" && typeof item.phone === "string" &&
    typeof item.position === "string" && typeof item.experience_years === "number" &&
    (typeof item.linkedin_url === "string" || item.linkedin_url === null) &&
    (typeof item.cv_url === "string" || item.cv_url === null) &&
    typeof item.notes_count === "number" && typeof item.applied_at === "string" &&
    typeof item.updated_at === "string" && typeof item.status === "string" && typeof item.stage === "string";
}

export function parseObservedRecordList(value: unknown): ObservedRecordList {
  if (typeof value !== "object" || value === null) throw new TypeError("Respuesta de listado inválida");
  const item = value as Record<string, unknown>;
  if (!Array.isArray(item.data) || !item.data.every(isRecordOut) ||
      typeof item.total !== "number" || typeof item.page !== "number" || typeof item.limit !== "number") {
    throw new TypeError("Respuesta de listado inválida");
  }
  return value as ObservedRecordList;
}

export function parseObservedRecordDetail(value: unknown): ObservedRecordDetail {
  if (!isRecordOut(value)) throw new TypeError("Respuesta de detalle inválida");
  return value as ObservedRecordDetail;
}

export function parseObservedNoteList(value: unknown): ObservedNoteList {
  if (typeof value !== "object" || value === null) throw new TypeError("Respuesta de notas inválida");
  const item = value as Record<string, unknown>;
  const meta = item.meta as Record<string, unknown> | null;
  if (!Array.isArray(item.data) || !item.data.every((note) => typeof note === "object" && note !== null &&
      (typeof (note as Record<string, unknown>).id === "number" || typeof (note as Record<string, unknown>).id === "string") &&
      typeof (note as Record<string, unknown>).content === "string" &&
      (typeof (note as Record<string, unknown>).record_id === "number" || typeof (note as Record<string, unknown>).record_id === "string") &&
      typeof (note as Record<string, unknown>).created_at === "string") ||
      !meta || typeof meta.total !== "number") throw new TypeError("Respuesta de notas inválida");
  return value as ObservedNoteList;
}
