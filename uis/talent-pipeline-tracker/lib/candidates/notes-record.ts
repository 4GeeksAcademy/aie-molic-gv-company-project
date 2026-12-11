import { request } from "@/lib/api/http";
import { parseObservedNoteList, type ObservedNoteList } from "@/types/api";
import type { NoteCreate } from "@/types/notes";

export async function fetchNotes(recordId: string, signal?: AbortSignal): Promise<ObservedNoteList> {
  const data: unknown = await request<unknown>(`/records/${encodeURIComponent(recordId)}/notes`, { signal });
  return parseObservedNoteList(data);
}

export async function createNote(recordId: string, payload: NoteCreate): Promise<void> {
  await request<unknown>(`/records/${encodeURIComponent(recordId)}/notes`, { method: "POST", body: payload });
}

export async function deleteNote(recordId: string, noteId: string | number): Promise<void> {
  await request<void>(`/records/${encodeURIComponent(recordId)}/notes/${encodeURIComponent(String(noteId))}`, { method: "DELETE" });
}
