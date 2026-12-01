import assert from "node:assert/strict";
import { test } from "node:test";
import { readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
let http = await readFile(resolve(here, "../api/http.ts"), "utf8");
http = http.replace(/^import .*;\s*/gm, "").replace(/export interface RequestOptions[\s\S]*?\n}\n/, "").replace(/export type [^;]+;\s*/g, "").replace(/readonly status\?: number;/, "").replace(/\(message: string, status\?: number, options\?: ErrorOptions\)/, "(message, status, options)").replace(/\(endpoint: string, query\?: QueryParams\): string/, "(endpoint, query)").replace(/async function request<T>\(endpoint: string, options: RequestOptions = \{\}\): Promise<T>/, "async function request(endpoint, options = {})").replace(/let response: Response;/, "let response;").replace(/ as T/g, "").replace("const base = getApiBaseUrl();", 'const base = "https://mock.invalid/api"').replace("export class ApiError", "class ApiError");
const parser = `function parseObservedNoteList(value) { if (!value || typeof value !== "object" || !Array.isArray(value.data) || !value.meta || typeof value.meta.total !== "number") throw new Error("Respuesta de notas inválida"); for (const note of value.data) if (!note || (typeof note.id !== "number" && typeof note.id !== "string") || typeof note.content !== "string" || (typeof note.record_id !== "number" && typeof note.record_id !== "string") || typeof note.created_at !== "string") throw new Error("Respuesta de notas inválida"); return value; }`;
let moduleSource = await readFile(resolve(here, "notes-record.ts"), "utf8");
moduleSource = moduleSource.replace(/^import .*;\s*/gm, "").replace(/export async function fetchNotes\(recordId: string, signal\?: AbortSignal\): Promise<ObservedNoteList>/, "async function fetchNotes(recordId, signal)").replace(/export async function createNote\(recordId: string, payload: NoteCreate\): Promise<void>/, "async function createNote(recordId, payload)").replace(/export async function deleteNote\(recordId: string, noteId: string \| number\): Promise<void>/, "async function deleteNote(recordId, noteId)").replace(/const data: unknown = /, "const data = ").replace(/request<unknown>/g, "request").replace(/request<void>/g, "request");
const code = `${http}\n${parser}\n${moduleSource}\nexport { fetchNotes, createNote, deleteNote, ApiError };`;
const { fetchNotes, createNote, deleteNote, ApiError } = await import(`data:text/javascript,${encodeURIComponent(code)}`);
const originalFetch = globalThis.fetch;
const valid = { data: [{ id: "n/1", content: "Check references", record_id: 12, created_at: "2026-01-02T10:00:00Z" }], meta: { total: 1 } };

test("GET notes encodes record ID, parses payload, and propagates signal", async () => {
  let url, init;
  globalThis.fetch = async (input, options) => { url = input; init = options; return Response.json(valid); };
  const controller = new AbortController();
  try {
    assert.deepEqual(await fetchNotes("id/12", controller.signal), valid);
    assert.equal(new URL(url).pathname, "/api/records/id%2F12/notes");
    assert.equal(init.method, undefined);
    assert.equal(init.signal, controller.signal);
  } finally { globalThis.fetch = originalFetch; }
});

test("POST note sends exactly one request with original content", async () => {
  let calls = 0, url, init;
  globalThis.fetch = async (input, options) => { calls++; url = input; init = options; return new Response(null, { status: 201 }); };
  try {
    await createNote("12", { content: "  important  " });
    assert.equal(calls, 1);
    assert.equal(new URL(url).pathname, "/api/records/12/notes");
    assert.equal(init.method, "POST");
    assert.deepEqual(JSON.parse(init.body), { content: "  important  " });
  } finally { globalThis.fetch = originalFetch; }
});

test("DELETE note encodes IDs and accepts 204", async () => {
  let calls = 0, url, init;
  globalThis.fetch = async (input, options) => { calls++; url = input; init = options; return new Response(null, { status: 204 }); };
  try {
    await deleteNote("rec/12", "note/3");
    assert.equal(calls, 1);
    assert.equal(new URL(url).pathname, "/api/records/rec%2F12/notes/note%2F3");
    assert.equal(init.method, "DELETE");
  } finally { globalThis.fetch = originalFetch; }
});

test("GET notes rejects invalid response and write failures do not retry", async () => {
  let calls = 0;
  globalThis.fetch = async () => { calls++; return Response.json({ data: [], meta: { total: "0" } }); };
  try { await assert.rejects(fetchNotes("12"), /Respuesta de notas inválida/); }
  finally { globalThis.fetch = originalFetch; }
  globalThis.fetch = async () => { calls++; return new Response("failure", { status: 500 }); };
  try { await assert.rejects(createNote("12", { content: "hello" }), (error) => error instanceof ApiError && error.status === 500); assert.equal(calls, 2); }
  finally { globalThis.fetch = originalFetch; }
});
