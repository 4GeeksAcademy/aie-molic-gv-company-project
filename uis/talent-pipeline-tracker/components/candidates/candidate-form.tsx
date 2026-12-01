"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Feedback } from "@/components/ui/feedback";
import { createRecord, replaceRecord, toRecordCreate, validateCandidateDraft } from "@/lib/candidates/save-record";
import type { CandidateDraft, CandidateValidationErrors } from "@/lib/candidates/save-record";
import type { RecordOut } from "@/types/records";

const empty: CandidateDraft = { full_name: "", email: "", phone: "", position: "", experience_years: "", linkedin_url: "", cv_url: "" };
type Props = { mode: "create" | "edit"; initialRecord?: RecordOut; id?: string; returnTo: string; cancelHref: string };

export function CandidateForm({ mode, initialRecord, id, returnTo, cancelHref }: Props) {
  const router = useRouter();
  const [draft, setDraft] = useState<CandidateDraft>(initialRecord ? {
    full_name: initialRecord.full_name, email: initialRecord.email, phone: initialRecord.phone,
    position: initialRecord.position, experience_years: String(initialRecord.experience_years),
    linkedin_url: initialRecord.linkedin_url ?? "", cv_url: initialRecord.cv_url ?? "",
  } : empty);
  const [errors, setErrors] = useState<CandidateValidationErrors>({});
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const inFlight = useRef(false);
  const update = (key: keyof CandidateDraft, value: string) => {
    setDraft((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
    setMessage(null);
  };
  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (inFlight.current) return;
    const validation = validateCandidateDraft(draft);
    setErrors(validation);
    if (Object.keys(validation).length) return;
    let payload;
    try { payload = toRecordCreate(draft); } catch { return; }
    inFlight.current = true;
    setSaving(true);
    setMessage(null);
    try {
      const saved = mode === "create" ? await createRecord(payload) : await replaceRecord(id!, payload);
      router.push(`/candidates/${saved.id}?returnTo=${encodeURIComponent(returnTo)}`);
    } catch {
      setMessage(mode === "create"
        ? "No se pudo confirmar si la candidatura fue creada. Para evitar duplicados no se reintentó el envío; verifica el listado antes de volver a crearla."
        : "No se pudieron confirmar los cambios. Tus datos siguen en el formulario; vuelve a intentarlo cuando el servicio esté disponible.");
    } finally {
      inFlight.current = false;
      setSaving(false);
    }
  };
  const input = (key: keyof CandidateDraft, label: string, required = false, type = "text", extra: { min?: number; step?: number; inputMode?: "numeric" } = {}) => <Field id={key} label={`${label}${required ? " *" : ""}`} error={errors[key]} required={required} type={type} value={draft[key] ?? ""} onChange={(event) => update(key, event.target.value)} {...extra} />;

  return <form onSubmit={submit} noValidate className="grid gap-6">
    {message && <Feedback tone="error"><p>{message}</p></Feedback>}
    <section className="grid gap-4 rounded-xl border border-border bg-surface p-5 sm:grid-cols-2 sm:p-6" aria-labelledby="personal-title">
      <h2 id="personal-title" className="text-lg font-semibold sm:col-span-2">Datos personales y contacto</h2>
      {input("full_name", "Nombre completo", true)}{input("email", "Correo electrónico", true, "email")}
      {input("phone", "Teléfono", true, "tel")}{input("position", "Puesto", true)}
    </section>
    <section className="grid gap-4 rounded-xl border border-border bg-surface p-5 sm:grid-cols-2 sm:p-6" aria-labelledby="experience-title">
      <h2 id="experience-title" className="text-lg font-semibold sm:col-span-2">Experiencia y enlaces</h2>
      {input("experience_years", "Años de experiencia", true, "number", { min: 0, step: 1, inputMode: "numeric" })}
      {input("linkedin_url", "URL de LinkedIn", false, "url")}{input("cv_url", "URL del CV", false, "url")}
    </section>
    <div className="flex flex-wrap justify-end gap-3"><Link href={cancelHref} className="inline-flex min-h-11 items-center rounded-lg border border-border bg-surface px-4 font-medium hover:bg-surface-raised">Cancelar</Link><Button type="submit" disabled={saving}>{saving ? "Guardando…" : mode === "create" ? "Crear candidatura" : "Guardar cambios"}</Button></div>
  </form>;
}
