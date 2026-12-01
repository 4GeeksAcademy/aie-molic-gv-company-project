import type { RecordOut } from "@/types/records";
import { CandidateDetailLinks } from "@/components/candidates/candidate-detail-links";

function formatDate(value: string): string {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "No indicada" : new Intl.DateTimeFormat("es", { dateStyle: "long", timeStyle: "short" }).format(date);
}

export function CandidateDetailInfo({ record }: { record: RecordOut }) {
  const fields = [
    ["Correo electrónico", record.email], ["Teléfono", record.phone],
    ["Puesto", record.position], ["Experiencia", `${record.experience_years} años`],
    ["Fecha de aplicación", formatDate(record.applied_at)], ["Última actualización", formatDate(record.updated_at)],
  ];
  return <div className="grid gap-6 lg:grid-cols-2">
    <section className="rounded-xl border border-border bg-surface p-5 sm:p-6" aria-labelledby="personal-title">
      <h2 id="personal-title" className="mb-5 text-lg font-semibold">Datos de la candidatura</h2>
      <dl className="grid gap-5 sm:grid-cols-2">{fields.map(([label, value]) => <div key={label} className="min-w-0">
        <dt className="text-sm text-muted">{label}</dt><dd className="mt-1 break-words font-medium">{value}</dd>
      </div>)}</dl>
    </section>
    <section className="rounded-xl border border-border bg-surface p-5 sm:p-6" aria-labelledby="links-title">
      <h2 id="links-title" className="mb-5 text-lg font-semibold">Enlaces profesionales</h2>
      <CandidateDetailLinks linkedin={record.linkedin_url} cv={record.cv_url} />
    </section>
  </div>;
}
