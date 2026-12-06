import type { Viewport } from "next";
import type { ReactNode } from "react";

import { montserrat } from "@/lib/fonts";
import { htmlLang, type Locale } from "@/lib/i18n";

export const siteViewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#111111",
  colorScheme: "light",
};

export function RootDocument({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html lang={htmlLang[locale]} className={`${montserrat.variable} antialiased`}>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
