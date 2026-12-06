import { Suspense } from "react";

import Image from "next/image";

import { LanguageSwitch } from "@/components/nav/LanguageSwitch";
import { SideNav } from "@/components/nav/SideNav";
import type { NavSection } from "@/components/nav/types";
import { sidebarPhoto, sidebarPhotoCropBottom } from "@/lib/gallery";

/** Desktop sticky sidebar: portrait on top, yellow navigation below (reference template). */
export function Sidebar({
  sections,
  navLabel,
  photoAlt,
  language,
}: {
  sections: NavSection[];
  navLabel: string;
  photoAlt: string;
  language: { href: string; code: string; label: string; short: string };
}) {
  return (
    <aside className="sticky top-0 hidden h-svh flex-col lg:flex">
      <div
        className="relative w-full shrink-0 overflow-hidden bg-ink"
        style={{ aspectRatio: `${sidebarPhoto.width} / ${sidebarPhoto.height - sidebarPhotoCropBottom}` }}
      >
        <Image
          src={sidebarPhoto}
          alt={photoAlt}
          fill
          sizes="(min-width: 1280px) 17rem, 15rem"
          quality={60}
          placeholder="blur"
          className="object-cover object-top grayscale"
        />
        <LanguageSwitch
          href={language.href}
          hrefLang={language.code}
          label={language.label}
          short={language.short}
          className="absolute top-3 left-3 bg-white/90 text-ink shadow hover:bg-brand"
        />
      </div>
      <div className="flex min-h-0 flex-1 flex-col bg-brand">
        <Suspense>
          <SideNav sections={sections} label={navLabel} />
        </Suspense>
      </div>
    </aside>
  );
}
