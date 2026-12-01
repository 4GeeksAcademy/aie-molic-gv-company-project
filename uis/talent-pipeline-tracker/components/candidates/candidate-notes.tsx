"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { EmptyState, Feedback, Loading } from "@/components/ui/feedback";
import { createNote, deleteNote, fetchNotes } from "@/lib/candidates/notes-record";
import type { NoteOut } from "@/types/notes";

export function CandidateNotes({ recordId }: { recordId: string }) {
  const [notes, setNotes] = useState<NoteOut[]>([]);
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [writing, setWriting] = useState(false);
  const [message, setMessage] = useState<{ tone: "success" | "error"; text: string } | null>(null);
  const [pendingDelete, setPendingDelete] = useState<NoteOut | null>(null);
  const [confirming, setConfirming] = useState(false);
  const sequence = useRef(0);
  const writeLock = useRef(false);
  const deleteTriggerId = useRef<NoteOut["id"] | null>(null);
  const refresh = useCallback(async (signal?: AbortSignal) => {
    const seq = ++sequence.current;
    setLoading(true);
    setLoadError(false);
    try {
      const result = await fetchNotes(recordId, signal);
      if (seq === sequence.current && !signal?.aborted) setNotes(result.data);
      return true;
    } catch {
      if (seq === sequence.current && !signal?.aborted) setLoadError(true);
      return false;
    } finally {
      if (seq === sequence.current && !signal?.aborted) setLoading(false);
    }
  }, [recordId]);

  useEffect(() => {
    const controller = new AbortController();
    const timer = window.setTimeout(() => void refresh(controller.signal), 0);
    return () => { window.clearTimeout(timer); controller.abort(); sequence.current += 1; };
  }, [refresh]);

  useEffect(() => {
    if (pendingDelete) document.querySelector<HTMLButtonElement>("[data-confirm-note-delete]")?.focus();
    else if (deleteTriggerId.current !== null) {
      const triggerId = deleteTriggerId.current;
      deleteTriggerId.current = null;
      if (typeof triggerId === "string" || typeof triggerId === "number") {
        const trigger = document.querySelector<HTMLButtonElement>(`[data-note-delete="${CSS.escape(String(triggerId))}"]`);
        trigger?.focus();
      }
    }
  }, [pendingDelete]);

  const reconcileWrite = async (kind: "created" | "deleted", writeSucceeded: boolean) => {
    setMessage(writeSucceeded
      ? { tone: "success", text: kind === "created" ? "Nota añadida correctamente." : "Nota eliminada correctamente." }
      : { tone: "error", text: "No se pudo confirmar la escritura. Se consultan las notas del servidor; no se reenvió la operación." });
    const refreshed = await refresh();
    if (writeSucceeded) {
      setMessage(refreshed
        ? { tone: "success", text: kind === "created" ? "Nota añadida correctamente." : "Nota eliminada correctamente." }
        : { tone: "success", text: `La nota se ${kind === "created" ? "añadió" : "eliminó"}, pero no se pudo actualizar la lista. Intenta actualizar las notas.` });
    } else {
      setMessage(refreshed
        ? { tone: "error", text: "No se pudo confirmar la escritura. Se muestran las notas actuales del servidor; no se reenvió la operación." }
        : { tone: "error", text: "No se pudo confirmar la escritura ni actualizar las notas. No se reenvió la operación; vuelve a cargar para comprobar el estado." });
    }
  };

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (writeLock.current || !content.trim()) return;
    writeLock.current = true;
    setWriting(true);
    setMessage(null);
    try {
      await createNote(recordId, { content });
      setContent("");
      await reconcileWrite("created", true);
    } catch {
      await reconcileWrite("created", false);
    } finally {
      writeLock.current = false;
      setWriting(false);
    }
  };

  const remove = async () => {
    if (!pendingDelete || writeLock.current) return;
    const note = pendingDelete;
    writeLock.current = true;
    setConfirming(true);
    setMessage(null);
    try {
      await deleteNote(recordId, note.id);
      setPendingDelete(null);
      await reconcileWrite("deleted", true);
    } catch {
      setPendingDelete(null);
      await reconcileWrite("deleted", false);
    } finally {
      writeLock.current = false;
      setConfirming(false);
    }
  };

  return <section className="grid gap-4 rounded-xl border border-border bg-surface p-5 sm:p-6" aria-labelledby="notes-title" aria-busy={loading || writing}>
    <div><h2 id="notes-title" className="text-lg font-semibold">Notas internas</h2><p className="mt-1 text-sm text-muted">Las notas son visibles únicamente en este detalle.</p></div>
    {message && <Feedback tone={message.tone}><p>{message.text}</p>{loadError && !loading && <Button variant="secondary" className="mt-3" onClick={() => void refresh()}>Actualizar notas</Button>}</Feedback>}
    {loading ? <Loading label="Cargando notas…" /> : loadError ? <Feedback tone="error"><p>No se pudieron cargar las notas.</p><Button variant="secondary" className="mt-3" onClick={() => void refresh()}>Reintentar</Button></Feedback> : notes.length === 0 ? <EmptyState title="Todavía no hay notas"><p>Añade una nota interna para esta candidatura.</p></EmptyState> : <ul className="grid gap-3" aria-label="Notas de la candidatura">{notes.map((note) => <li key={note.id} className="grid gap-3 rounded-lg border border-border bg-surface-raised p-4 sm:grid-cols-[1fr_auto] sm:items-start"><div className="min-w-0"><p className="whitespace-pre-wrap break-words">{note.content}</p>{note.created_at && isValidDate(note.created_at) && <time className="mt-2 block text-sm text-muted" dateTime={note.created_at}>{formatDate(note.created_at)}</time>}</div><Button variant="destructive" data-note-delete={note.id} onClick={() => { deleteTriggerId.current = note.id; setPendingDelete(note); }} disabled={writing}>Eliminar</Button></li>)}</ul>}
    <form onSubmit={submit} className="grid gap-3 border-t border-border pt-4">
      <label htmlFor="new-note" className="font-medium">Añadir nota</label>
      <textarea id="new-note" value={content} onChange={(event) => setContent(event.target.value)} rows={4} className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring" aria-describedby="note-help" disabled={writing} />
      <p id="note-help" className="text-sm text-muted">El contenido no puede estar vacío.</p>
      <div className="flex justify-end"><Button type="submit" disabled={writing || !content.trim()}>{writing ? "Guardando…" : "Añadir nota"}</Button></div>
    </form>
    {pendingDelete && <div className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget && !confirming) setPendingDelete(null); }}><section role="alertdialog" aria-modal="true" aria-labelledby="delete-note-title" aria-describedby="delete-note-description" className="w-full max-w-md rounded-xl border border-border bg-surface p-6 shadow-xl"><h3 id="delete-note-title" className="text-lg font-semibold">¿Eliminar esta nota?</h3><p id="delete-note-description" className="mt-2 break-words text-sm text-muted">Esta acción eliminará la nota seleccionada.</p><div className="mt-5 flex justify-end gap-3"><Button variant="secondary" disabled={confirming} onClick={() => setPendingDelete(null)}>Cancelar</Button><Button data-confirm-note-delete variant="destructive" disabled={confirming} onClick={() => void remove()}>{confirming ? "Eliminando…" : "Eliminar nota"}</Button></div></section></div>}
  </section>;
}

function formatDate(value: string): string {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : new Intl.DateTimeFormat("es", { dateStyle: "medium", timeStyle: "short" }).format(date);
}

function isValidDate(value: string): boolean {
  return !Number.isNaN(new Date(value).getTime());
}
