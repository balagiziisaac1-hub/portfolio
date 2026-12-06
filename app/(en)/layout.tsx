import type { ReactNode } from "react";

import "../globals.css";
import { RootDocument, siteViewport } from "@/components/RootDocument";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata("en");
export const viewport = siteViewport;

export default function EnglishLayout({ children }: { children: ReactNode }) {
  return <RootDocument locale="en">{children}</RootDocument>;
}
