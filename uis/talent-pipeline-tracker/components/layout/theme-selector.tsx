"use client";

import { useTheme } from "./theme-provider";

export function ThemeSelector() {
  const { preference, setPreference } = useTheme();
  return (
    <label className="flex items-center gap-2 text-sm text-muted">
      <span>Tema</span>
      <select aria-label="Preferencia de tema" value={preference}
        onChange={(event) => setPreference(event.target.value as "light" | "dark" | "system")}
        className="rounded-lg border border-border bg-surface px-3 py-2 text-foreground">
        <option value="light">Claro</option><option value="dark">Oscuro</option><option value="system">Sistema</option>
      </select>
    </label>
  );
}
