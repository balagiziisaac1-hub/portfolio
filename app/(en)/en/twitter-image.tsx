import { getDictionary } from "@/lib/i18n";
import { ogSize, renderOgImage } from "@/lib/og";

export const alt = getDictionary("en").meta.ogImageAlt;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage("en");
}
