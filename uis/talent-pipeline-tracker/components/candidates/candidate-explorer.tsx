"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { EmptyState, Feedback, Loading } from "@/components/ui/feedback";
import { CandidateFilters } from "@/components/candidates/candidate-filters";
import { CandidateList } from "@/components/candidates/candidate-list";
import { CandidatePagination } from "@/components/candidates/candidate-pagination";
import { buildExplorerReturnTo, isCanonicalExplorerSearch, parseExplorerQuery, serializeExplorerQuery, updateExplorerQuery } from "@/lib/candidates/explorer-query";
import { listRecords } from "@/lib/candidates/list-records";
import { isLatestRequest, scheduleDebouncedSearch } from "@/lib/candidates/explorer-async";
import type { ObservedRecordList } from "@/types/api";

export function CandidateExplorer() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawSearch = searchParams.toString();
  const query = useMemo(() => parseExplorerQuery(new URLSearchParams(rawSearch)), [rawSearch]);
  const canonical = serializeExplorerQuery(query).toString();
  const [draftState, setDraftState] = useState({ search: query.search, value: query.search });
  const draft = draftState.search === query.search ? draftState.value : query.search;
  const [pendingSearch, setPendingSearch] = useState("");
  const debouncing = draft.trim() !== query.search && pendingSearch === draft.trim();
  const [result, setResult] = useState<ObservedRecordList | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const sequence = useRef(0);
  const controller = useRef<AbortController | null>(null);
  const cancelDebounce = useRef<(() => void) | null>(null);
  const priorSearch = useRef(query.search);

  const navigate = useCallback((nextQuery: typeof query, replace = false) => {
    const serialized = serializeExplorerQuery(nextQuery).toString();
    const href = serialized ? `${pathname}?${serialized}` : pathname;
    if (replace) router.replace(href, { scroll: false });
    else router.push(href, { scroll: false });
  }, [pathname, router]);

  const scheduleSearch = useCallback((value: string) => {
    cancelDebounce.current?.();
    setDraftState({ search: query.search, value });
    setPendingSearch(value.trim());
    if (value.trim() === query.search) { setPendingSearch(""); return; }
    cancelDebounce.current = scheduleDebouncedSearch(value.trim(), (search) => {
      const latest = parseExplorerQuery(new URLSearchParams(window.location.search));
      navigate(updateExplorerQuery(latest, { search }), true);
    });
  }, [navigate, query.search]);

  useEffect(() => {
    if (priorSearch.current !== query.search) {
      priorSearch.current = query.search;
      setPendingSearch("");
    }
    if (cancelDebounce.current && draft === query.search) cancelDebounce.current();
  }, [draft, query.search]);

  useEffect(() => {
    if (!isCanonicalExplorerSearch(rawSearch)) router.replace(canonical ? `${pathname}?${canonical}` : pathname, { scroll: false });
  }, [canonical, pathname, rawSearch, router]);

  const handlePopState = useCallback(() => {
    cancelDebounce.current?.();
    const restored = parseExplorerQuery(new URLSearchParams(window.location.search));
    priorSearch.current = restored.search;
    setDraftState({ search: restored.search, value: restored.search });
    setPendingSearch("");
  }, []);

  useEffect(() => {
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [handlePopState]);

  useEffect(() => {
    const id = ++sequence.current;
    controller.current?.abort();
    const nextController = new AbortController();
    controller.current = nextController;
    queueMicrotask(() => {
      if (isLatestRequest(id, sequence.current)) { setLoading(true); setError(null); }
    });
    listRecords(query, nextController.signal).then((data) => {
      if (isLatestRequest(id, sequence.current)) setResult(data);
    }).catch((reason: unknown) => {
      if (isLatestRequest(id, sequence.current) && !nextController.signal.aborted) setError(reason instanceof Error ? reason.message : "No se pudieron cargar las candidaturas.");
    }).finally(() => {
      if (isLatestRequest(id, sequence.current)) setLoading(false);
    });
    return () => nextController.abort();
  }, [canonical, query]);

  const retry = () => {
    controller.current?.abort();
    const id = ++sequence.current;
    const nextController = new AbortController();
    controller.current = nextController;
    setError(null);
    setLoading(true);
    listRecords(query, nextController.signal).then((data) => {
      if (isLatestRequest(id, sequence.current)) setResult(data);
    }).catch((reason: unknown) => {
      if (isLatestRequest(id, sequence.current) && !nextController.signal.aborted) setError(reason instanceof Error ? reason.message : "No se pudieron cargar las candidaturas.");
    }).finally(() => { if (isLatestRequest(id, sequence.current)) setLoading(false); });
  };
  const clear = () => {
    cancelDebounce.current?.();
    if (priorSearch.current !== "") priorSearch.current = "";
    setDraftState({ search: query.search, value: "" });
    setPendingSearch("");
    navigate({ search: "", status: "", stage: "", page: 1 }, true);
  };
  const commitSearch = () => {
    cancelDebounce.current?.();
    const latest = parseExplorerQuery(new URLSearchParams(window.location.search));
    navigate(updateExplorerQuery(latest, { search: draft.trim() }), true);
    setPendingSearch("");
  };
  return <section className="grid gap-6" aria-labelledby="candidate-heading">
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div><p className="text-sm font-semibold text-brand">TrackFlow Talent</p><h2 id="candidate-heading" className="mt-1 text-2xl font-semibold sm:text-3xl">Candidaturas</h2><p className="mt-1 text-sm text-muted">Consulta y filtra las candidaturas registradas.</p></div>
      <Link href={`/candidates/new?returnTo=${encodeURIComponent(buildExplorerReturnTo(query))}`} className="inline-flex min-h-10 items-center justify-center rounded-lg bg-brand px-4 py-2 font-medium text-white hover:opacity-90">Nueva candidatura</Link>
    </div>
    <CandidateFilters query={query} searchDraft={draft} onSearchDraftChange={scheduleSearch} onSearchCommit={commitSearch} pending={debouncing} onFilterChange={(patch) => { cancelDebounce.current?.(); setPendingSearch(""); navigate(updateExplorerQuery(parseExplorerQuery(new URLSearchParams(window.location.search)), patch)); }} onClear={clear} />
    {error && <Feedback tone="error"><div className="flex flex-wrap items-center justify-between gap-3"><p>No se pudieron cargar las candidaturas. {error}</p><Button variant="secondary" onClick={retry}>Reintentar</Button></div></Feedback>}
    {loading && !result ? <div className="rounded-xl border border-border bg-surface p-6" aria-busy="true"><Loading label="Cargando candidaturas…" /></div> : null}
    {loading && result && <p role="status" className="text-sm text-muted">Actualizando candidaturas…</p>}
    {!error && result && result.data.length === 0 && (query.search || query.status || query.stage ? <EmptyState title="No se encontraron candidaturas con estos filtros"><button onClick={clear} className="mt-3 font-semibold text-brand underline">Limpiar búsqueda y filtros</button></EmptyState> : <EmptyState title="No hay candidaturas disponibles" />)}
    {!error && result && result.data.length > 0 && <div className="grid gap-0 rounded-xl"><CandidateList records={result.data} busy={loading} /><CandidatePagination page={result.page} total={result.total} limit={result.limit} disabled={loading} onPageChange={(page) => navigate(updateExplorerQuery(parseExplorerQuery(new URLSearchParams(window.location.search)), { page }))} /></div>}
  </section>;
}
