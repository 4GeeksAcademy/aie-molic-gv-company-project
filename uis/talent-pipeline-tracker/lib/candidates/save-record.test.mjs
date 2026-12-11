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
parser = parser.replace(/const item = value as Record<string, unknown>;/g, "const item = value;").replace(/export function isRecordOut\(value: unknown\): value is RecordOut/, "function isRecordOut(value)").replace(/export function parseObservedRecordDetail\(value: unknown\): ObservedRecordDetail/, "function parseObservedRecordDetail(value)").replace(/return value as ObservedRecordDetail;/, "return value;").replace(/export function parseObservedRecordList[\s\S]*?\n}\n/, "").replace(/export function parseObservedNoteList[\s\S]*$/, "");
let save = await readFile(resolve(here, "save-record.ts"), "utf8");
save = save.replace(/^import .*;\s*/gm, "").replace(/export type CandidateDraft = .*;/, "").replace(/export type CandidateValidationErrors = .*;/, "").replace(/export function validateCandidateDraft\(draft: CandidateDraft\): CandidateValidationErrors/, "function validateCandidateDraft(draft)").replace(/export function toRecordCreate\(draft: CandidateDraft\): RecordCreate/, "function toRecordCreate(draft)").replace(/: CandidateValidationErrors/g, "").replace(/export async function /g, "async function ").replace(/async function save\(endpoint: string, method: "POST" \| "PUT", payload: RecordCreate, signal\?: AbortSignal\): Promise<RecordOut>/, "async function save(endpoint, method, payload, signal)").replace(/\): Promise<RecordOut>/g, ")").replace(/: RecordCreate/g, "").replace(/: AbortSignal/g, "").replace(/: number \| string/g, "").replace(/: unknown =/g, " =").replace(/request<unknown>/g, "request").replace(/signal\?/g, "signal").replace(/^function validateCandidateDraft/m, "export function validateCandidateDraft").replace(/^function toRecordCreate/m, "export function toRecordCreate").replace(/^function createRecord/m, "export function createRecord").replace(/^function replaceRecord/m, "export function replaceRecord");
const code = `${http}\nconst RECORD_STATUSES=["received","in_progress","selected","discarded"]; const RECORD_STAGES=["pending","review","personal_interview","technical_interview","offer_presented"];\n${parser}\n${save}\n`;
const { createRecord, replaceRecord, validateCandidateDraft, toRecordCreate } = await import(`data:text/javascript,${encodeURIComponent(code)}`);
const originalFetch = globalThis.fetch;
const record = { id: 8, full_name: "Candidate", email: "candidate@example.test", phone: "555", position: "Engineer", experience_years: 4, status: "received", stage: "pending", linkedin_url: null, cv_url: null, notes_count: 0, applied_at: "2026-01-01", updated_at: "2026-01-01" };
const draft = { full_name: "Candidate", email: "candidate@example.test", phone: "555", position: "Engineer", experience_years: "4", linkedin_url: "", cv_url: "" };

test("form validation rejects blank and fractional experience; never coerces blank to zero", () => {
  assert.match(validateCandidateDraft({ ...draft, experience_years: "" }).experience_years, /Ingresa/);
  assert.match(validateCandidateDraft({ ...draft, experience_years: "1.5" }).experience_years, /entero/);
  assert.equal(toRecordCreate(draft).experience_years, 4);
  assert.throws(() => toRecordCreate({ ...draft, experience_years: "" }));
  assert.equal(toRecordCreate(draft).linkedin_url, null);
});

test("POST uses one request and sends only RecordCreate fields", async () => {
  let calls = 0; let init;
  globalThis.fetch = async (_url, options) => { calls += 1; init = options; return Response.json(record, { status: 201 }); };
  try {
    const result = await createRecord(toRecordCreate(draft));
    assert.equal(calls, 1); assert.equal(init.method, "POST");
    assert.deepEqual(Object.keys(JSON.parse(init.body)).sort(), ["cv_url", "email", "experience_years", "full_name", "linkedin_url", "phone", "position"]);
    assert.equal(result.id, 8);
  } finally { globalThis.fetch = originalFetch; }
});

test("ambiguous POST failure is not retried", async () => {
  let calls = 0;
  globalThis.fetch = async () => { calls += 1; throw new TypeError("connection reset"); };
  try { await assert.rejects(createRecord(toRecordCreate(draft))); assert.equal(calls, 1); }
  finally { globalThis.fetch = originalFetch; }
});

test("PUT sends all editable values unchanged and excludes status and stage", async () => {
  let init;
  globalThis.fetch = async (_url, options) => { init = options; return Response.json(record); };
  try {
    const payload = toRecordCreate({ ...draft, full_name: "Updated", phone: "555", linkedin_url: "https://example.test/profile" });
    await replaceRecord(8, payload);
    assert.equal(init.method, "PUT");
    const body = JSON.parse(init.body);
    assert.equal(body.full_name, "Updated"); assert.equal(body.email, draft.email); assert.equal(body.phone, "555");
    assert.equal("status" in body, false); assert.equal("stage" in body, false);
    assert.deepEqual(Object.keys(body).sort(), ["cv_url", "email", "experience_years", "full_name", "linkedin_url", "phone", "position"]);
  } finally { globalThis.fetch = originalFetch; }
});
