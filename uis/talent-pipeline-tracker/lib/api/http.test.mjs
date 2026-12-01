import assert from "node:assert/strict";
import { test } from "node:test";
import { readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
let source = await readFile(resolve(here, "http.ts"), "utf8");
source = source.replace(/^import .*;\s*/m, "");
source = source.replace(/export interface RequestOptions[\s\S]*?\n}\n/, "");
source = source.replace(/export type [^;]+;\s*/g, "");
source = source.replace(/readonly status\?: number;/, "");
source = source.replace(/\(message: string, status\?: number, options\?: ErrorOptions\)/, "(message, status, options)");
source = source.replace(/\(endpoint: string, query\?: QueryParams\): string/, "(endpoint, query)");
source = source.replace(/async function request<T>\(endpoint: string, options: RequestOptions = \{\}\): Promise<T>/, "async function request(endpoint, options = {})");
source = source.replace(/let response: Response;/, "let response;");
source = source.replace(/ as T/g, "");
source = source.replace("const base = getApiBaseUrl();", 'const base = "https://playground.4geeks.com/tracker/api/v1";');
const { ApiError, buildApiUrl, request } = await import(`data:text/javascript,${encodeURIComponent(source)}`);

const originalFetch = globalThis.fetch;

test("preserves API prefix for leading slash and encodes query", () => {
  const url = new URL(buildApiUrl("/records", { search: "Ana & Bob", page: 2, omitted: undefined }));
  assert.equal(url.pathname, "/tracker/api/v1/records");
  assert.equal(url.searchParams.get("search"), "Ana & Bob");
  assert.equal(url.searchParams.get("page"), "2");
  assert.equal(url.searchParams.has("omitted"), false);
});

test("returns parsed JSON", async () => {
  globalThis.fetch = async () => new Response('{"ok":true}', { status: 200 });
  try { assert.deepEqual(await request("records"), { ok: true }); }
  finally { globalThis.fetch = originalFetch; }
});

test("returns undefined for empty and 204 responses", async () => {
  globalThis.fetch = async () => new Response(null, { status: 204 });
  try { assert.equal(await request("records"), undefined); }
  finally { globalThis.fetch = originalFetch; }
  globalThis.fetch = async () => new Response("", { status: 200 });
  try { assert.equal(await request("records"), undefined); }
  finally { globalThis.fetch = originalFetch; }
});

test("normalizes HTTP, network, and invalid JSON errors", async () => {
  globalThis.fetch = async () => new Response("not found", { status: 404 });
  try { await assert.rejects(request("records"), (error) => error instanceof ApiError && error.status === 404); }
  finally { globalThis.fetch = originalFetch; }
  globalThis.fetch = async () => { throw new TypeError("offline"); };
  try { await assert.rejects(request("records"), /No se pudo conectar/); }
  finally { globalThis.fetch = originalFetch; }
  globalThis.fetch = async () => new Response("{bad", { status: 200 });
  try { await assert.rejects(request("records"), /JSON inválida/); }
  finally { globalThis.fetch = originalFetch; }
});
