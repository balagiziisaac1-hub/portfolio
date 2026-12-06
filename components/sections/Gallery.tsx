import { Suspense } from "react";

import { PhotoAlbum } from "@/components/gallery/PhotoAlbum";
import type { AlbumPhoto } from "@/components/gallery/types";
import { SectionHeading } from "@/components/ui";
import { photos } from "@/lib/gallery";
import type { Dictionary, Locale } from "@/lib/i18n";

export function Gallery({ t, locale }: { t: Dictionary; locale: Locale }) {
  const localized: AlbumPhoto[] = photos.map((p) => ({
    id: p.id,
    src: p.src,
    category: p.category,
    caption: p.caption[locale],
    alt: p.alt[locale],
    featured: Boolean(p.featured),
    cropBottom: p.cropBottom ?? 0,
  }));

  const g = t.gallery;

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="section-px py-16 lg:py-24">
      <SectionHeading id="gallery-title" intro={g.intro}>
        {g.title}
      </SectionHeading>
      <div className="mx-auto max-w-6xl">
        <Suspense>
          <PhotoAlbum
            photos={localized}
            labels={{
              all: g.all,
              filterLabel: g.filterLabel,
              featuredKicker: g.featuredKicker,
              featuredTitle: g.featuredTitle,
              loadMore: g.loadMore,
              openPhoto: g.openPhoto,
              photoCount: g.photoCount,
              categories: g.categories,
              lightbox: g.lightbox,
            }}
          />
        </Suspense>
      </div>
    </section>
  );
}
