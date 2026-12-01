"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CandidateDetailInfo } from "@/components/candidates/candidate-detail-info";
import { CandidateDetailStatusStage } from "@/components/candidates/candidate-detail-status-stage";
import { Button } from "@/components/ui/button";
import { EmptyState, Loading } from "@/components/ui/feedback";
import { fetchRecord } from "@/lib/candidates/detail-record";
import { updateRecord } from "@/lib/candidates/update-record";
import { validateExplorerReturnTo } from "@/lib/candidates/explorer-query";
import type { RecordOut, RecordPatch } from "@/types/records";

export function CandidateDetail({ id }: { id: string }) {
  const searchParams = useSearchParams();
  const returnTo = validateExplorerReturnTo(searchParams.get("returnTo"));
  const [record, setRecord] = useState<RecordOut | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [message, setMessage] = useState<{ tone: "success" | "error"; text: string } | null>(null);
  const sequence = useRef(0);
  const inFlight = useRef(false);

  const load = useCallback(async () => {
    const current = ++sequence.current;
    setLoading(true);
    setLoadError(false);
    try {
      const data = await fetchRecord(id);
      if (current === sequence.current) setRecord(data);
    } catch {
      if (current === sequence.current) setLoadError(true);
    } finally {
      if (current === sequence.current) setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    const controller = new AbortController();
    const current = ++sequence.current;
    fetchRecord(id, controller.signal).then((data) => {
      if (current === sequence.current) setRecord(data);
    }).catch(() => {
      if (current === sequence.current && !controller.signal.aborted) setLoadError(true);
    }).finally(() => {
      if (current === sequence.current) setLoading(false);
    });
    return () => { controller.abort(); sequence.current += 1; };
  }, [id]);

  const change = async (patch: RecordPatch) => {
    if (!record || inFlight.current) return;
    inFlight.current = true;
    setUpdating(true);
    setMessage(null);
    try {
      const updated = await updateRecord(id, patch);
      setRecord(updated);
      setMessage({ tone: "success", text: "Cambios guardados correctamente." });
    } catch {
      setMessage({ tone: "error", text: "No se pudo confirmar el cambio. Se está comprobando el estado actual." });
      try {
        const reconciled = await fetchRecord(id);
        setRecord(reconciled);
        setMessage({ tone: "error", text: "La actualización no pudo confirmarse. Se muestra el estado actual del servidor; puedes volver a intentarlo." });
      } catch {
        setMessage({ tone: "error", text: "No se pudo guardar ni comprobar el estado actual. Vuelve a intentarlo." });
      }
    } finally {
      inFlight.current = false;
      setUpdating(false);
    }
  };

  if (loading && !record) return <div aria-busy="true" className="rounded-xl border border-border bg-surface p-6"><Loading label="Cargando candidatura…" /></div>;
  if (loadError || !record) return <EmptyState title="No se encontró la candidatura"><p>No se pudo cargar la candidatura solicitada.</p><div className="mt-5 flex justify-center gap-3"><Button variant="secondary" onClick={() => void load()}>Reintentar</Button><Link className="inline-flex min-h-11 items-center rounded-lg bg-brand px-4 font-semibold text-white" href={returnTo}>Volver al listado</Link></div></EmptyState>;

  return <div className="grid gap-6">
    <nav aria-label="Ruta de navegación" className="flex flex-wrap items-center gap-2 text-sm"><Link className="font-medium text-brand underline underline-offset-4" href={returnTo}>Candidaturas</Link><span aria-hidden="true">/</span><span aria-current="page">Detalle de candidatura</span></nav>
    <header className="flex flex-wrap items-start justify-between gap-4">
      <div className="min-w-0"><h2 className="break-words text-2xl font-semibold sm:text-3xl">{record.full_name}</h2><p className="mt-1 break-words text-muted">{record.position}</p><p className="mt-2 break-all text-sm">{record.email}</p></div>
      <div className="flex flex-wrap gap-3"><Link href={`/candidates/${encodeURIComponent(String(record.id))}/edit?returnTo=${encodeURIComponent(returnTo)}`} className="inline-flex min-h-11 items-center rounded-lg bg-brand px-4 font-semibold text-white hover:opacity-90">Editar candidatura</Link><Link href={returnTo} className="inline-flex min-h-11 items-center rounded-lg border border-border bg-surface px-4 font-semibold hover:bg-surface-raised">Volver al listado</Link></div>
    </header>
    <CandidateDetailStatusStage record={record} updating={updating} message={message} onChange={(patch) => void change(patch)} />
    <CandidateDetailInfo record={record} />
    <section className="grid gap-2 rounded-xl border border-border bg-surface p-5 sm:p-6" aria-labelledby="notes-title"><h2 id="notes-title" className="text-lg font-semibold">Notas internas</h2><p className="text-sm text-muted">La gestión de notas estará disponible próximamente.</p></section>
  </div>;
}
