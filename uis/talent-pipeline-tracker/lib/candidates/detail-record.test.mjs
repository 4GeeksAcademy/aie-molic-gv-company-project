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
let detail = await readFile(resolve(here, "detail-record.ts"), "utf8");
detail = detail.replace(/^import .*;\s*/gm, "").replace(/export async function fetchRecord\(id: number \| string, signal\?: AbortSignal\): Promise<RecordOut>/, "async function fetchRecord(id, signal)").replace(/const result: unknown = /, "const result = ").replace(/request<unknown>/, "request");
const code = `${http}\n${domain}\n${parser}\n${detail}\nexport { fetchRecord, ApiError };`;
const { fetchRecord, ApiError } = await import(`data:text/javascript,${encodeURIComponent(code)}`);
const originalFetch = globalThis.fetch;
const valid = { id: 12, full_name: "A", email: "a@example.test", phone: "1", position: "Role", experience_years: 2, status: "received", stage: "review", linkedin_url: null, cv_url: null, notes_count: 0, applied_at: "2026-01-01", updated_at: "2026-01-02" };

test("GET detail encodes ID, parses record, and propagates signal", async () => {
  let url, init;
  globalThis.fetch = async (input, options) => { url = input; init = options; return Response.json(valid); };
  const controller = new AbortController();
  try {
    assert.deepEqual(await fetchRecord("id/12", controller.signal), valid);
    assert.equal(new URL(url).pathname, "/api/records/id%2F12");
    assert.equal(init.method, "GET");
    assert.equal(init.signal, controller.signal);
  } finally { globalThis.fetch = originalFetch; }
});

test("GET detail handles HTTP 404 and invalid payload", async () => {
  globalThis.fetch = async () => new Response("not found", { status: 404 });
  try { await assert.rejects(fetchRecord(12), (error) => error instanceof ApiError && error.status === 404); }
  finally { globalThis.fetch = originalFetch; }
  globalThis.fetch = async () => Response.json({ id: 12 });
  try { await assert.rejects(fetchRecord(12), /detalle de candidatura inválido/); }
  finally { globalThis.fetch = originalFetch; }
});
