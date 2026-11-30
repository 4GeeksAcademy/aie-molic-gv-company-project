import { RECORD_STAGES, type RecordStage } from "@/lib/domain/stage";
import { RECORD_STATUSES, type RecordStatus } from "@/lib/domain/status";

export interface ExplorerQuery {
  search: string;
  status: RecordStatus | "";
  stage: RecordStage | "";
  page: number;
}

export const DEFAULT_EXPLORER_QUERY: ExplorerQuery = {
  search: "",
  status: "",
  stage: "",
  page: 1,
};

function first(params: URLSearchParams, key: string): string | null {
  const values = params.getAll(key);
  return values.length === 1 ? values[0] : null;
}

export function parseExplorerQuery(params: URLSearchParams): ExplorerQuery {
  const rawSearch = first(params, "search");
  const rawStatus = first(params, "status");
  const rawStage = first(params, "stage");
  const rawPage = first(params, "page");
  const page = rawPage && /^[1-9]\d*$/.test(rawPage) ? Number(rawPage) : 1;

  return {
    search: rawSearch?.trim() ?? "",
    status: RECORD_STATUSES.includes(rawStatus as RecordStatus) ? rawStatus as RecordStatus : "",
    stage: RECORD_STAGES.includes(rawStage as RecordStage) ? rawStage as RecordStage : "",
    page: Number.isSafeInteger(page) ? page : 1,
  };
}

export function serializeExplorerQuery(query: ExplorerQuery): URLSearchParams {
  const params = new URLSearchParams();
  if (query.search.trim()) params.set("search", query.search.trim());
  if (query.status) params.set("status", query.status);
  if (query.stage) params.set("stage", query.stage);
  if (query.page > 1) params.set("page", String(query.page));
  return params;
}

export function normalizeExplorerSearch(search: string): string {
  const normalized = serializeExplorerQuery(parseExplorerQuery(new URLSearchParams(search)));
  return normalized.toString();
}

export function isCanonicalExplorerSearch(search: string): boolean {
  const source = search.startsWith("?") ? search.slice(1) : search;
  return normalizeExplorerSearch(source) === source;
}

export function updateExplorerQuery(current: ExplorerQuery, patch: Partial<ExplorerQuery>): ExplorerQuery {
  const next = { ...current, ...patch };
  if (patch.search !== undefined || patch.status !== undefined || patch.stage !== undefined) next.page = 1;
  return { ...next, page: Math.max(1, Number.isSafeInteger(next.page) ? next.page : 1) };
}

export function buildExplorerReturnTo(query: ExplorerQuery): string {
  const serialized = serializeExplorerQuery(query).toString();
  return serialized ? `/?${serialized}` : "/";
}

export function validateExplorerReturnTo(value: string | null | undefined): string {
  if (!value || !value.startsWith("/") || value.startsWith("//") || value.includes("\\")) return "/";
  try {
    const url = new URL(value, "https://trackflow.invalid");
    if (url.origin !== "https://trackflow.invalid" || url.pathname !== "/") return "/";
    const normalized = normalizeExplorerSearch(url.search);
    return normalized ? `/?${normalized}` : "/";
  } catch {
    return "/";
  }
}
