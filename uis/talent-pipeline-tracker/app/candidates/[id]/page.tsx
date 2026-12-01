import { Suspense } from "react";
import { CandidateDetail } from "@/components/candidates/candidate-detail";
import { Loading } from "@/components/ui/feedback";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <Suspense fallback={<div aria-busy="true"><Loading label="Cargando candidatura…" /></div>}>
    <CandidateDetail id={id} />
  </Suspense>;
}
