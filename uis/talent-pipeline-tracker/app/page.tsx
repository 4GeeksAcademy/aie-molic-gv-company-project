import { Suspense } from "react";
import { CandidateExplorer } from "@/components/candidates/candidate-explorer";
import { Loading } from "@/components/ui/feedback";

export default function Home() {
  return <Suspense fallback={<Loading label="Cargando candidaturas…" />}>
    <CandidateExplorer />
  </Suspense>;
}
