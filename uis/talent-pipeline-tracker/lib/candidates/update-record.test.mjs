import assert from "node:assert/strict";
import { test } from "node:test";
import { readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
let http = await readFile(resolve(here, "../api/http.ts"), "utf8");
http = http.replace(/^import .*;\s*/gm, "").replace(/export interface RequestOptions[\s\S]*?\n}\n/, "").replace(/export type [^;]+;\s*/g, "").replace(/readonly status\?: number;/, "").replace(/\(message: string, status\?: number, options\?: ErrorOptions\)/, "(message, status, options)").replace(/\(endpoint: string, query\?: QueryParams\): string/, "(endpoint, query)").replace(/async function request<T>\(endpoint: string, options: RequestOptions = \{\}\): Promise<T>/, "async function request(endpoint, options = {})").replace(/let response: Response;/, "let response;").replace(/ as T/g, "").replace("const base = getApiBaseUrl();", 'const base = "https://mock.invalid/api"').replace("export class ApiError", "class ApiError");
let parser = await readFile(resolve(here, "../../types/api.ts"), "utf8");
parser = parser.slice(parser.indexOf("export function isRecordOut"));
parser = parser.replace(/const item = value as Record<string, unknown>;/g, "const item = value;").replace(/export function isRecordOut\(value: unknown\): value is RecordOut/, "function isRecordOut(value)").replace(/export function parseObservedRecordDetail\(value: unknown\): ObservedRecordDetail/, "function parseObservedRecordDetail(value)").replace(/return value as ObservedRecordDetail;/, "return value;");
parser = parser.replace(/export function parseObservedRecordList\(value: unknown\): ObservedRecordList \{[\s\S]*?\n\}\n/, "");
parser = parser.replace(/export function parseObservedNoteList[\s\S]*$/, "");
const domain = 'const RECORD_STATUSES=["received","in_progress","selected","discarded"]; const RECORD_STAGES=["pending","review","personal_interview","technical_interview","offer_presented"];';
let update = await readFile(resolve(here, "update-record.ts"), "utf8");
update = update.replace(/^import .*;\s*/gm, "").replace(/export async function updateRecord\(id: number \| string, data: RecordPatch, signal\?: AbortSignal\): Promise<RecordOut>/, "export async function updateRecord(id, data, signal)").replace(/const result: unknown = /, "const result = ").replace(/request<unknown>/, "request");
let detail = await readFile(resolve(here, "detail-record.ts"), "utf8");
detail = detail.replace(/^import .*;\s*/gm, "").replace(/export async function fetchRecord\(id: number \| string, signal\?: AbortSignal\): Promise<RecordOut>/, "export async function fetchRecord(id, signal)").replace(/const result: unknown = /, "const result = ").replace(/request<unknown>/, "request");
const code = `${http}\n${domain}\n${parser}\n${update}\n${detail}\n`;
const sourceUrl = `data:text/javascript,${encodeURIComponent(code)}`;
const { updateRecord, fetchRecord } = await import(sourceUrl);
const originalFetch = globalThis.fetch;
const record = { id: 12, full_name: "A", email: "a@example.test", phone: "1", position: "Role", experience_years: 2, status: "received", stage: "review", linkedin_url: null, cv_url: null, notes_count: 0, applied_at: "2026-01-01", updated_at: "2026-01-02" };

test("PATCH sends an independent status body", async () => {
  let init;
  globalThis.fetch = async (_url, options) => { init = options; return Response.json({ ...record, status: "selected" }); };
  try {
    const result = await updateRecord(12, { status: "selected" });
    assert.deepEqual(JSON.parse(init.body), { status: "selected" });
    assert.equal(init.method, "PATCH");
    assert.equal(result.status, "selected");
  } finally { globalThis.fetch = originalFetch; }
});

test("PATCH sends an independent stage body", async () => {
  let init;
  globalThis.fetch = async (_url, options) => { init = options; return Response.json({ ...record, stage: "technical_interview" }); };
  try {
    const result = await updateRecord(12, { stage: "technical_interview" });
    assert.deepEqual(JSON.parse(init.body), { stage: "technical_interview" });
    assert.equal(result.stage, "technical_interview");
  } finally { globalThis.fetch = originalFetch; }
});

test("PATCH rejects multiple fields and supports GET reconciliation after ambiguous errors", async () => {
  await assert.rejects(updateRecord(12, { status: "selected", stage: "review" }), /únicamente un campo/);
  const calls = [];
  globalThis.fetch = async (_url, init) => {
    calls.push(init.method);
    if (init.method === "PATCH") throw new TypeError("connection reset");
    return Response.json({ ...record, status: "selected" });
  };
  try {
    await assert.rejects(updateRecord(12, { status: "selected" }), /No se pudo conectar/);
    const current = await fetchRecord(12);
    assert.deepEqual(calls, ["PATCH", "GET"]);
    assert.equal(current.status, "selected");
  } finally { globalThis.fetch = originalFetch; }
});

test("PATCH propagates HTTP error", async () => {
  globalThis.fetch = async () => new Response("server error", { status: 503 });
  try { await assert.rejects(updateRecord(12, { stage: "review" }), /server error/); }
  finally { globalThis.fetch = originalFetch; }
});
