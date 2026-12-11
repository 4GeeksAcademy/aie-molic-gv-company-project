"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CandidateForm } from "@/components/candidates/candidate-form";
import { validateExplorerReturnTo } from "@/lib/candidates/explorer-query";

export function NewCandidateContent() {
  const returnTo = validateExplorerReturnTo(useSearchParams().get("returnTo"));
  return <div className="grid gap-6">
    <nav aria-label="Ruta de navegación" className="flex gap-2 text-sm"><Link className="text-brand underline" href={returnTo}>Candidaturas</Link><span aria-hidden="true">/</span><span aria-current="page">Nueva candidatura</span></nav>
    <header><h2 className="text-2xl font-semibold sm:text-3xl">Nueva candidatura</h2><p className="mt-1 text-muted">Completa los datos para registrar una candidatura.</p></header>
    <CandidateForm mode="create" returnTo={returnTo} cancelHref={returnTo} />
  </div>;
}
