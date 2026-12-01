import { request, ApiError } from "@/lib/api/http";
import { parseObservedRecordDetail } from "@/types/api";
import type { RecordCreate, RecordOut } from "@/types/records";

export type CandidateDraft = Omit<RecordCreate, "experience_years"> & { experience_years: string };
export type CandidateValidationErrors = Partial<Record<keyof CandidateDraft, string>>;

export function validateCandidateDraft(draft: CandidateDraft): CandidateValidationErrors {
  const errors: CandidateValidationErrors = {};
  if (!draft.full_name.trim()) errors.full_name = "Ingresa el nombre completo.";
  if (!draft.email.trim()) errors.email = "Ingresa el correo electrónico.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email.trim())) errors.email = "Ingresa un correo electrónico válido.";
  if (!draft.phone.trim()) errors.phone = "Ingresa el teléfono.";
  if (!draft.position.trim()) errors.position = "Ingresa el puesto.";
  if (!draft.experience_years.trim()) errors.experience_years = "Ingresa los años de experiencia.";
  else if (!/^\d+$/.test(draft.experience_years.trim())) errors.experience_years = "Ingresa un número entero válido.";
  return errors;
}

export function toRecordCreate(draft: CandidateDraft): RecordCreate {
  const errors = validateCandidateDraft(draft);
  if (Object.keys(errors).length) throw new Error("Revisa los campos obligatorios y sus formatos.");
  return {
    full_name: draft.full_name,
    email: draft.email,
    phone: draft.phone,
    position: draft.position,
    experience_years: Number(draft.experience_years),
    linkedin_url: draft.linkedin_url?.trim() || null,
    cv_url: draft.cv_url?.trim() || null,
  };
}

async function save(endpoint: string, method: "POST" | "PUT", payload: RecordCreate, signal?: AbortSignal): Promise<RecordOut> {
  const result: unknown = await request<unknown>(endpoint, { method, body: payload, signal });
  try { return parseObservedRecordDetail(result); }
  catch { throw new ApiError("El servidor respondió con datos de candidatura no válidos."); }
}

export function createRecord(payload: RecordCreate, signal?: AbortSignal): Promise<RecordOut> {
  return save("/records", "POST", payload, signal);
}

export function replaceRecord(id: number | string, payload: RecordCreate, signal?: AbortSignal): Promise<RecordOut> {
  return save(`/records/${encodeURIComponent(String(id))}`, "PUT", payload, signal);
}