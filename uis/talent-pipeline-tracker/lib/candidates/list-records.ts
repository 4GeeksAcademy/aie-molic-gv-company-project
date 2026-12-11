import { request } from "@/lib/api/http";
import { parseObservedRecordList, type ObservedRecordList } from "@/types/api";
import type { ExplorerQuery } from "./explorer-query";

export const RECORDS_PAGE_SIZE = 20;

export async function listRecords(query: ExplorerQuery, signal?: AbortSignal): Promise<ObservedRecordList> {
  const response = await request<unknown>("records", {
    method: "GET",
    signal,
    query: {
      search: query.search || undefined,
      status: query.status || undefined,
      stage: query.stage || undefined,
      page: query.page,
      limit: RECORDS_PAGE_SIZE,
    },
  });
  return parseObservedRecordList(response);
}
