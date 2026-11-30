import type { Metadata } from "next";
import { AppShell } from "@/components/layout/app-shell";
import { ThemeProvider } from "@/components/layout/theme-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "TrackFlow Talent", template: "%s | TrackFlow Talent" },
  description: "Gestión de candidaturas de TrackFlow Talent.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es" suppressHydrationWarning>
    <body><ThemeProvider><AppShell>{children}</AppShell></ThemeProvider></body>
  </html>;
}
