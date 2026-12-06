import type { MetadataRoute } from "next";

import { getDictionary } from "@/lib/i18n";
import { site } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  const t = getDictionary("fr");
  return {
    name: t.meta.title,
    short_name: site.name,
    description: t.meta.description,
    start_url: "/",
    display: "standalone",
    background_color: "#e6e6e6",
    theme_color: "#111111",
    lang: "fr",
    icons: [
      { src: "/icon.svg", type: "image/svg+xml", sizes: "any" },
      { src: "/apple-icon", type: "image/png", sizes: "180x180" },
    ],
  };
}
