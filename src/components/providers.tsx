"use client";

import type { ReactNode } from "react";
import { ThemeProvider } from "next-themes";
import { PwaInstallProvider } from "@/components/pwa-install";

type ProvidersProps = {
  children: ReactNode;
};

export function Providers({ children }: ProvidersProps) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
      <PwaInstallProvider>{children}</PwaInstallProvider>
    </ThemeProvider>
  );
}
