import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Providers } from "@/components/providers";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gallery Hub",
  description: "A personal project hub for work, side projects, and experiments.",
  icons: {
    icon: "/brand/gallery-app-icon-v1.png",
    shortcut: "/brand/gallery-app-icon-v1.png",
    apple: "/brand/gallery-app-icon-v1.png",
  },
};

type RootLayoutProps = Readonly<{
  children: ReactNode;
}>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
