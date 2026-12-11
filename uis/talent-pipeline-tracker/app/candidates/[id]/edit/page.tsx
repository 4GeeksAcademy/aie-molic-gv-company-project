"use client";

import { useEffect, useState } from "react";
import { Suspense } from "react";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import { CandidateForm } from "@/components/candidates/candidate-form";
import { EmptyState, Loading } from "@/components/ui/feedback";
import { fetchRecord } from "@/lib/candidates/detail-record";
import { validateExplorerReturnTo } from "@/lib/candidates/explorer-query";
import type { RecordOut } from "@/types/records";

function EditCandidateContent() {
  const params = useParams<{ id: string }>();
  const id = params.id;
  const returnTo = validateExplorerReturnTo(useSearchParams().get("returnTo"));
  const [record, setRecord] = useState<RecordOut | null>(null);
  const [error, setError] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    fetchRecord(id, controller.signal).then(setRecord).catch(() => { if (!controller.signal.aborted) setError(true); });
    return () => controller.abort();
  }, [id]);
  if (error) return <EmptyState title="No se pudo cargar la candidatura"><p>Vuelve al detalle e inténtalo de nuevo.</p><Link className="mt-4 inline-block text-brand underline" href={`/candidates/${id}?returnTo=${encodeURIComponent(returnTo)}`}>Volver al detalle</Link></EmptyState>;
  if (!record) return <div aria-busy="true" className="rounded-xl border border-border bg-surface p-6"><Loading label="Cargando candidatura…" /></div>;
  const detailHref = `/candidates/${id}?returnTo=${encodeURIComponent(returnTo)}`;
  return <div className="grid gap-6"><nav aria-label="Ruta de navegación" className="flex flex-wrap gap-2 text-sm"><Link className="text-brand underline" href={returnTo}>Candidaturas</Link><span aria-hidden="true">/</span><Link className="text-brand underline" href={detailHref}>Detalle</Link><span aria-hidden="true">/</span><span aria-current="page">Editar candidatura</span></nav><header><h2 className="text-2xl font-semibold sm:text-3xl">Editar candidatura</h2><p className="mt-1 text-muted">Actualiza los datos de {record.full_name}.</p></header><CandidateForm mode="edit" initialRecord={record} id={id} returnTo={returnTo} cancelHref={detailHref} /></div>;
}

export default function EditCandidatePage() {
  return <Suspense fallback={<p role="status">Cargando formulario…</p>}><EditCandidateContent /></Suspense>;
}