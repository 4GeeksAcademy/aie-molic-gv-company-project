import { getApiBaseUrl } from "../config/env";

export type QueryValue = string | number | boolean | null | undefined;
export type QueryParams = Record<string, QueryValue>;

export class ApiError extends Error {
  readonly status?: number;
  constructor(message: string, status?: number, options?: ErrorOptions) {
    super(message, options);
    this.name = "ApiError";
    this.status = status;
  }
}

export interface RequestOptions extends Omit<RequestInit, "body"> {
  body?: unknown;
  query?: QueryParams;
}

export function buildApiUrl(endpoint: string, query?: QueryParams): string {
  const base = getApiBaseUrl();
  const path = endpoint.replace(/^\/+/, "");
  const url = new URL(`${base}/${path}`);
  for (const [key, value] of Object.entries(query ?? {})) {
    if (value !== undefined && value !== null) url.searchParams.set(key, String(value));
  }
  return url.toString();
}

export async function request<T>(endpoint: string, options: RequestOptions = {}): Promise<T> {
  const { query, body, headers, ...init } = options;
  const requestHeaders = new Headers(headers);
  if (body !== undefined && !requestHeaders.has("Content-Type")) {
    requestHeaders.set("Content-Type", "application/json");
  }
  let response: Response;
  try {
    response = await fetch(buildApiUrl(endpoint, query), {
      ...init,
      headers: requestHeaders,
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch (cause) {
    throw new ApiError("No se pudo conectar con el servicio.", undefined, { cause });
  }

  if (!response.ok) {
    let detail = "";
    try { detail = (await response.text()).trim(); } catch { /* response body unavailable */ }
    throw new ApiError(detail || `Error HTTP ${response.status}`, response.status);
  }
  if (response.status === 204) return undefined as T;

  const text = await response.text();
  if (!text.trim()) return undefined as T;
  try {
    return JSON.parse(text) as T;
  } catch (cause) {
    throw new ApiError("El servicio devolvió una respuesta JSON inválida.", response.status, { cause });
  }
}
