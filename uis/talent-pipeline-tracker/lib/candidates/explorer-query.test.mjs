import assert from "node:assert/strict";
import { test } from "node:test";
import { readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
let source = await readFile(resolve(here, "explorer-query.ts"), "utf8");
source = source.replace(/^import .*;\s*/gm, "");
source = 'const RECORD_STATUSES = ["received", "in_progress", "selected", "discarded"]; const RECORD_STAGES = ["pending", "review", "personal_interview", "technical_interview", "offer_presented"];\n' + source;
source = source.replace(/export interface ExplorerQuery \{[\s\S]*?\n\}/, "");
source = source.replace(/export const DEFAULT_EXPLORER_QUERY:[\s\S]*?\n\};/, "");
source = source.replace(/\(params: URLSearchParams, key: string\)/, "(params, key)");
source = source.replace(/\(params: URLSearchParams\)/, "(params)");
source = source.replace(/\(query: ExplorerQuery\): URLSearchParams/, "(query)");
source = source.replace(/\(search: string\): string/, "(search)");
source = source.replace(/\(current: ExplorerQuery, patch: Partial<ExplorerQuery>\): ExplorerQuery/, "(current, patch)");
source = source.replace(/\(value: string \| null \| undefined\): string/, "(value)");
source = source.replace(/: ExplorerQuery/g, "").replace(/: Partial<ExplorerQuery>/g, "");
source = source.replace(/ as RecordStatus/g, "").replace(/ as RecordStage/g, "");
source = source.replace(/ as RecordStatus \| ""/g, "").replace(/ as RecordStage \| ""/g, "");
source = source.replace(/: string \| null/g, "").replace(/: string/g, "");
source = source.replace(/: number/g, "").replace(/: boolean/g, "");
const { parseExplorerQuery, serializeExplorerQuery, normalizeExplorerSearch, updateExplorerQuery, buildExplorerReturnTo, validateExplorerReturnTo } = await import(`data:text/javascript,${encodeURIComponent(source)}`);

test("normalizes invalid, repeated, empty, and unsupported URL parameters", () => {
  assert.deepEqual(parseExplorerQuery(new URLSearchParams("search=%20Ana%20&status=unknown&stage=review&page=0&limit=99")), { search: "Ana", status: "", stage: "review", page: 1 });
  assert.equal(normalizeExplorerSearch("search=Ana&search=Bob&page=2&limit=20"), "page=2");
  assert.equal(normalizeExplorerSearch("search=&status=received&page=1"), "status=received");
});

test("serializes only effective state and applies filters with page reset", () => {
  assert.equal(serializeExplorerQuery({ search: " Ana ", status: "received", stage: "", page: 3 }).toString(), "search=Ana&status=received&page=3");
  assert.deepEqual(updateExplorerQuery({ search: "", status: "", stage: "", page: 4 }, { status: "selected" }), { search: "", status: "selected", stage: "", page: 1 });
});

test("return context is restricted to normalized internal listing URLs", () => {
  const query = { search: "Ana", status: "received", stage: "", page: 2 };
  const returnTo = buildExplorerReturnTo(query);
  assert.equal(returnTo, "/?search=Ana&status=received&page=2");
  assert.equal(validateExplorerReturnTo(returnTo), returnTo);
  assert.equal(validateExplorerReturnTo("//evil.example/path"), "/");
  assert.equal(validateExplorerReturnTo("https://evil.example"), "/");
  assert.equal(validateExplorerReturnTo("/?search=Ana&page=2&limit=1"), "/?search=Ana&page=2");
});
