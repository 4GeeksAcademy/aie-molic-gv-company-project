"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ThemeSelector } from "./theme-selector";

const links = [{ label: "Candidaturas", href: "/" }, { label: "Nueva candidatura", href: null }];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const activeLabel = pathname === "/" ? "Candidaturas" : pathname.startsWith("/candidates/") ? "Detalle de candidatura" : "Inicio";
  const nav = (mobile = false) => (
    <nav aria-label="Navegación principal" className="grid gap-2">
      {links.map((link) => link.href ? <a key={link.label} href={link.href}
        className={`rounded-lg px-4 py-3 text-sm ${pathname === link.href ? "bg-white/15 text-white" : "text-slate-200"}`}>
        <span aria-current={pathname === link.href ? "page" : undefined}>{link.label}</span>
      </a> : <span key={link.label} title={`${link.label}: disponible próximamente`}
        className="rounded-lg px-4 py-3 text-sm text-slate-400" aria-disabled="true">{link.label}<span className="sr-only">, disponible próximamente</span></span>)}
      {mobile && <button className="mt-2 rounded-lg border border-white/30 px-4 py-2 text-left text-white" onClick={() => setMenuOpen(false)}>Cerrar menú</button>}
    </nav>
  );

  return <div className="min-h-screen md:grid md:grid-cols-[240px_1fr]">
    <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-surface focus:p-3">Saltar al contenido</a>
    <aside className="hidden min-h-screen bg-nav p-6 text-white md:block">
      <Image src="/trackflow-horizontal-light.svg" alt="TrackFlow" width={176} height={38} priority className="mb-10 h-auto w-44" />
      {nav()}
      <p className="mt-8 text-xs text-slate-300">Módulos disponibles próximamente</p>
    </aside>
    <div className="min-w-0">
      <header className="flex min-h-20 items-center justify-between gap-4 border-b border-border bg-surface px-4 sm:px-8">
        <div className="flex items-center gap-3">
          <button className="rounded-lg border border-border px-3 py-2 text-sm md:hidden" aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen((open) => !open)}>Menú</button>
          <div><p className="text-xs text-muted">TrackFlow Talent</p><h1 className="text-lg font-semibold">{activeLabel}</h1></div>
        </div>
        <ThemeSelector />
      </header>
      {menuOpen && <div id="mobile-navigation" className="bg-nav p-4 text-white md:hidden">{nav(true)}</div>}
      <main id="contenido" tabIndex={-1} className="mx-auto w-full max-w-7xl p-4 sm:p-8">{children}</main>
    </div>
  </div>;
}
