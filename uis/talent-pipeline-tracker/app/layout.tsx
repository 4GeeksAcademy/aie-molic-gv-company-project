import type { Metadata } from "next";
import { AppShell } from "@/components/layout/app-shell";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { Suspense } from "react";
import { Loading } from "@/components/ui/feedback";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "TrackFlow Talent", template: "%s | TrackFlow Talent" },
  description: "Gestión de candidaturas de TrackFlow Talent.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es" suppressHydrationWarning>
    <body><ThemeProvider><Suspense fallback={<Loading label="Cargando interfaz…" />}><AppShell>{children}</AppShell></Suspense></ThemeProvider></body>
  </html>;
}
