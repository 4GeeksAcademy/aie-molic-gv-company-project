import { ApiError, request } from "@/lib/api/http";
import { parseObservedRecordDetail } from "@/types/api";
import type { RecordOut } from "@/types/records";

export async function fetchRecord(id: number | string, signal?: AbortSignal): Promise<RecordOut> {
  const result: unknown = await request<unknown>(`records/${encodeURIComponent(String(id))}`, { method: "GET", signal });
  try {
    return parseObservedRecordDetail(result);
  } catch (cause) {
    throw new ApiError("El servicio devolvió un detalle de candidatura inválido.", undefined, { cause });
  }
}
