import type { StaticImageData } from "next/image";

import type { Category } from "@/lib/gallery";

/** Photo already localized on the server (only serializable data goes to the client). */
export type AlbumPhoto = {
  id: string;
  src: StaticImageData;
  category: Category;
  caption: string;
  alt: string;
  featured: boolean;
  cropBottom: number;
};

export type LightboxLabels = {
  label: string;
  close: string;
  prev: string;
  next: string;
  zoomIn: string;
  zoomOut: string;
  hint: string;
};
