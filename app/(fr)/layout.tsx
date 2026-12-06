import type { ReactNode } from "react";

import "../globals.css";
import { RootDocument, siteViewport } from "@/components/RootDocument";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata("fr");
export const viewport = siteViewport;

export default function FrenchLayout({ children }: { children: ReactNode }) {
  return <RootDocument locale="fr">{children}</RootDocument>;
}
