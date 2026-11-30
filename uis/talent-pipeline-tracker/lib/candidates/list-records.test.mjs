import assert from "node:assert/strict";
import { test } from "node:test";
import { readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
let source = await readFile(resolve(here, "list-records.ts"), "utf8");
let parserSource = await readFile(resolve(here, "../../types/api.ts"), "utf8");
parserSource = parserSource.replace(/^import .*;\s*/gm, "");
parserSource = parserSource.replace(/export type ObservedRecordListItem[\s\S]*?(?=export function isRecordOut)/, "");
parserSource = parserSource.replace(/const item = value as Record<string, unknown>;/g, "const item = value;");
parserSource = parserSource.replace(/export interface ObservedRecordList \{[\s\S]*?\n\}/, "");
parserSource = parserSource.replace(/export type ObservedRecordDetail = RecordOut;\s*/, "");
parserSource = parserSource.replace(/export interface ObservedNoteList \{[\s\S]*?\n\}/, "");
parserSource = parserSource.replace(/export type ObservedRecordListItem = RecordOut & \{[\s\S]*?\n\};\s*/, "");
parserSource = parserSource.replace(/export interface ObservedRecordListItem[\s\S]*?\n\}/, "");
parserSource = parserSource.replace(/export function parseObservedRecordDetail[\s\S]*?\n\}\s*/, "");
parserSource = parserSource.replace(/export function parseObservedNoteList[\s\S]*$/, "");
parserSource = parserSource.replace(/export function isRecordOut\(value: unknown\): value is RecordOut/, "function isRecordOut(value)");
parserSource = parserSource.replace(/export function parseObservedRecordList\(value: unknown\): ObservedRecordList/, "function parseObservedRecordList(value)");
parserSource = parserSource.replace(/return value as ObservedRecordList;/, "return value;");
const parser = `const RECORD_STATUSES = ["received", "in_progress", "selected", "discarded"]; const RECORD_STAGES = ["pending", "review", "personal_interview", "technical_interview", "offer_presented"];\n${parserSource}\nexport { parseObservedRecordList };`;
const { parseObservedRecordList } = await import(`data:text/javascript,${encodeURIComponent(parser)}`);
source = source.replace(/^import .*;\s*/gm, "");
source = source.replace(/parseObservedRecordList\(response\);/, "parseObservedRecordList(response);");
source = 'const request = async (endpoint, options) => { calls.push({ endpoint, options }); return globalThis.__response; }; const calls = []; const parseObservedRecordList = globalThis.__parseObservedRecordList;\n' + source;
source = source.replace(/export const RECORDS_PAGE_SIZE = 20;/, "const RECORDS_PAGE_SIZE = 20;");
source = source.replace(/export async function listRecords\(query: ExplorerQuery, signal\?: AbortSignal\): Promise<ObservedRecordList>/, "async function listRecords(query, signal)");
source = source.replace(/request<unknown>/, "request");
source += "\nexport { listRecords, calls };";
globalThis.__parseObservedRecordList = parseObservedRecordList;
const { listRecords, calls } = await import(`data:text/javascript,${encodeURIComponent(source)}`);

test("sends supported GET query with fixed page size and propagates signal", async () => {
  const controller = new AbortController();
  globalThis.__response = { data: [], total: 0, page: 2, limit: 20 };
  const result = await listRecords({ search: "Ana", status: "received", stage: "review", page: 2 }, controller.signal);
  assert.deepEqual(result, globalThis.__response);
  assert.equal(calls.at(-1).endpoint, "records");
  assert.equal(calls.at(-1).options.method, "GET");
  assert.deepEqual(calls.at(-1).options.query, { search: "Ana", status: "received", stage: "review", page: 2, limit: 20 });
  assert.equal(calls.at(-1).options.signal, controller.signal);
});

test("validates the observed list envelope and propagates parser errors", async () => {
  globalThis.__response = { data: [], total: 0, page: 1, limit: 20 };
  await listRecords({ search: "", status: "", stage: "", page: 1 });
  globalThis.__response = { data: "not-an-array", total: 0, page: 1, limit: 20 };
  await assert.rejects(listRecords({ search: "", status: "", stage: "", page: 1 }), /Respuesta de listado inválida/);
});

