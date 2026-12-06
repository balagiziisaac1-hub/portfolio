"use client";

import Image from "next/image";
import { useState } from "react";
import { flushSync } from "react-dom";

import { Icon } from "@/components/icons";
import type { Category } from "@/lib/gallery";

import { Lightbox } from "./Lightbox";
import type { AlbumPhoto, LightboxLabels } from "./types";

const PAGE_SIZE = 12;
const THUMB_SIZES = "(min-width: 1280px) 25vw, (min-width: 1024px) 35vw, 48vw";

type Labels = {
  all: string;
  filterLabel: string;
  featuredKicker: string;
  featuredTitle: string;
  loadMore: string;
  openPhoto: string;
  photoCount: string;
  categories: Record<Category, string>;
  lightbox: LightboxLabels;
};

type Filter = "all" | Category;

/** Runs a state update inside a View Transition when supported (and motion is allowed). */
function withTransition(update: () => void) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!document.startViewTransition || reduce) {
    update();
    return;
  }
  document.startViewTransition(() => flushSync(update));
}

export function PhotoAlbum({ photos, labels }: { photos: AlbumPhoto[]; labels: Labels }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [viewer, setViewer] = useState<{ list: AlbumPhoto[]; index: number } | null>(null);

  // Only categories that actually contain photos are offered as filters.
  const available = (Object.keys(labels.categories) as Category[]).filter((c) =>
    photos.some((p) => p.category === c),
  );
  const filtered = filter === "all" ? photos : photos.filter((p) => p.category === filter);
  const shown = filtered.slice(0, visible);
  const featured = photos.filter((p) => p.featured).slice(0, 3);

  const categoryLabel = (p: AlbumPhoto) => labels.categories[p.category];

  function selectFilter(next: Filter) {
    if (next === filter) return;
    withTransition(() => {
      setFilter(next);
      setVisible(PAGE_SIZE);
    });
  }

  return (
    <>
      {/* Featured Moments */}
      {featured.length > 0 && (
        <div className="reveal mb-16">
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold tracking-[0.28em] text-muted uppercase">{labels.featuredKicker}</p>
              <h3 className="mt-1 text-2xl font-extrabold sm:text-3xl">{labels.featuredTitle}</h3>
            </div>
            <span aria-hidden className="mb-2 hidden h-1 w-24 bg-brand sm:block" />
          </div>
          <ul className="-mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:h-[clamp(26rem,48vw,38rem)] sm:grid-cols-3 sm:grid-rows-2 sm:overflow-visible sm:px-0 sm:pb-0">
            {featured.map((photo, i) => (
              <li
                key={photo.id}
                className={`relative w-[78%] shrink-0 snap-center sm:w-auto ${
                  i === 0 ? "aspect-[3/4] sm:col-span-2 sm:row-span-2 sm:aspect-auto" : "aspect-[3/4] sm:aspect-auto"
                }`}
              >
                <PhotoButton
                  photo={photo}
                  label={labels.openPhoto}
                  sizes={i === 0 ? "(min-width: 640px) 50vw, 78vw" : "(min-width: 640px) 25vw, 78vw"}
                  onOpen={() => setViewer({ list: photos, index: photos.indexOf(photo) })}
                  fill
                  transitionName={`featured-${photo.id}`}
                  categoryLabel={categoryLabel(photo)}
                />
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Category filters (as in the reference template: ALL / categories) */}
      <div
        role="group"
        aria-label={labels.filterLabel}
        className="-mx-5 mb-8 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0"
      >
        {(["all", ...available] as Filter[]).map((key) => {
          const count = key === "all" ? photos.length : photos.filter((p) => p.category === key).length;
          const active = filter === key;
          return (
            <button
              key={key}
              type="button"
              aria-pressed={active}
              onClick={() => selectFilter(key)}
              className={`flex min-h-11 shrink-0 items-center gap-2 rounded-full px-4 text-xs font-bold tracking-[0.12em] uppercase transition-colors ${
                active ? "bg-ink text-brand" : "bg-white text-ink hover:bg-brand"
              }`}
            >
              {key === "all" ? labels.all : labels.categories[key]}
              <span
                className={`rounded-full px-1.5 py-0.5 text-[0.65rem] tabular-nums ${
                  active ? "bg-brand text-ink" : "bg-paper text-muted"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Masonry grid: columns follow each photo's natural proportions. */}
      <ul className="masonry">
        {shown.map((photo, i) => (
          <li key={photo.id}>
            <PhotoButton
              photo={photo}
              label={labels.openPhoto}
              sizes={THUMB_SIZES}
              onOpen={() => setViewer({ list: filtered, index: i })}
              transitionName={`grid-${photo.id}`}
              categoryLabel={categoryLabel(photo)}
            />
          </li>
        ))}
      </ul>

      {filtered.length > visible && (
        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={() => setVisible((v) => v + PAGE_SIZE)}
            className="inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-ink px-6 text-sm font-bold tracking-[0.12em] uppercase transition-colors hover:bg-ink hover:text-white"
          >
            {labels.loadMore}
            <span className="text-muted">({filtered.length - visible})</span>
          </button>
        </div>
      )}

      {viewer && (
        <Lightbox
          photos={viewer.list}
          index={viewer.index}
          labels={labels.lightbox}
          categoryLabel={categoryLabel}
          onIndexChange={(index) => setViewer((v) => (v ? { ...v, index } : v))}
          onClose={() => setViewer(null)}
        />
      )}
    </>
  );
}

function PhotoButton({
  photo,
  label,
  sizes,
  onOpen,
  fill,
  transitionName,
  categoryLabel,
}: {
  photo: AlbumPhoto;
  label: string;
  sizes: string;
  onOpen: () => void;
  fill?: boolean;
  transitionName: string;
  categoryLabel: string;
}) {
  const { width, height } = photo.src;
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`${label} — ${photo.caption}`}
      aria-haspopup="dialog"
      // Grid items keep each photo's natural proportions (minus any bottom crop).
      style={{
        viewTransitionName: transitionName,
        ...(fill ? {} : { aspectRatio: `${width} / ${height - photo.cropBottom}` }),
      }}
      className={`group relative block w-full overflow-hidden rounded-md bg-ink/10 text-left shadow-sm ${
        fill ? "h-full" : ""
      }`}
    >
      <Image
        src={photo.src}
        alt={photo.alt}
        sizes={sizes}
        quality={60}
        placeholder="blur"
        fill
        className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.045] group-focus-visible:scale-[1.045]"
      />
      <span
        aria-hidden
        className={`absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-linear-to-t from-black/75 via-black/25 to-transparent text-white transition-opacity duration-300 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-focus-visible:opacity-100 ${
          fill ? "p-3 pt-12" : "p-2 pt-10 sm:p-3 sm:pt-12"
        }`}
      >
        {/* On small grid thumbnails only the icon is shown; the caption appears in the viewer. */}
        <span className={`min-w-0 ${fill ? "" : "max-sm:hidden"}`}>
          <span className="block text-[0.6rem] font-bold tracking-[0.18em] text-brand uppercase">{categoryLabel}</span>
          <span className="mt-0.5 block text-sm leading-snug font-semibold">{photo.caption}</span>
        </span>
        <span
          className={`grid shrink-0 place-items-center rounded-full bg-brand text-ink ${
            fill ? "size-9" : "ml-auto size-8 sm:size-9"
          }`}
        >
          <Icon name="expand" size={15} />
        </span>
      </span>
    </button>
  );
}
