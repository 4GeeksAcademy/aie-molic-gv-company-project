import { Suspense } from "react";
import { NewCandidateContent } from "./new-candidate-content";

export default function NewCandidatePage() {
  return <Suspense fallback={<p role="status">Cargando formulario…</p>}><NewCandidateContent /></Suspense>;
}
