import { getDictionary } from "@/lib/i18n";
import { ogSize, renderOgImage } from "@/lib/og";

export const alt = getDictionary("fr").meta.ogImageAlt;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage("fr");
}
