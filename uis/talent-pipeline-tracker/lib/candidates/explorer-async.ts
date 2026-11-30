export const SEARCH_DEBOUNCE_MS = 300;

export function scheduleDebouncedSearch(
  value: string,
  onCommit: (value: string) => void,
): () => void {
  const timer = setTimeout(() => onCommit(value), SEARCH_DEBOUNCE_MS);
  return () => clearTimeout(timer);
}

export function isLatestRequest(sequence: number, currentSequence: number): boolean {
  return sequence === currentSequence;
}
