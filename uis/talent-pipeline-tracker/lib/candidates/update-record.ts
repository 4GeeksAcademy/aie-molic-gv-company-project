import { request } from "@/lib/api/http";
import { parseObservedRecordDetail } from "@/types/api";
import type { RecordOut, RecordPatch } from "@/types/records";

export async function updateRecord(id: number | string, data: RecordPatch, signal?: AbortSignal): Promise<RecordOut> {
  if (Object.keys(data).length !== 1 || (!('status' in data) && !('stage' in data))) {
    throw new TypeError("La actualización debe modificar únicamente un campo de estado o etapa.");
  }
  const result: unknown = await request<unknown>(`records/${encodeURIComponent(String(id))}`, {
    method: "PATCH", body: data, signal,
  });
  return parseObservedRecordDetail(result);
}
