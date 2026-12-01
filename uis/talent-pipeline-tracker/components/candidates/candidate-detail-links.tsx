function safeExternalUrl(value: string | null): string | null {
  if (!value?.trim()) return null;
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.toString() : null;
  } catch {
    return null;
  }
}

export function CandidateDetailLinks({ linkedin, cv }: { linkedin: string | null; cv: string | null }) {
  const links = [
    ["LinkedIn", safeExternalUrl(linkedin)],
    ["Currículum", safeExternalUrl(cv)],
  ] as const;
  return <dl className="grid gap-4 sm:grid-cols-2">
    {links.map(([label, href]) => <div key={label}>
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="mt-1 break-all font-medium">{href ? <a className="text-brand underline underline-offset-4" href={href} target="_blank" rel="noopener noreferrer">Abrir {label.toLowerCase()}</a> : "No indicado"}</dd>
    </div>)}
  </dl>;
}
