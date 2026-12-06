import { Suspense } from "react";

import { Footer } from "@/components/Footer";
import { MobileHeader } from "@/components/nav/MobileHeader";
import { QuickNav } from "@/components/nav/QuickNav";
import type { NavSection } from "@/components/nav/types";
import { About } from "@/components/sections/About";
import { BuildTogether } from "@/components/sections/BuildTogether";
import { Contact } from "@/components/sections/Contact";
import { Exploring } from "@/components/sections/Exploring";
import { Gallery } from "@/components/sections/Gallery";
import { Hero } from "@/components/sections/Hero";
import { Journey } from "@/components/sections/Journey";
import { Vision } from "@/components/sections/Vision";
import { Sidebar } from "@/components/Sidebar";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { photos } from "@/lib/gallery";
import { getDictionary, localePath, locales, type Locale } from "@/lib/i18n";
import { jsonLdString, structuredData } from "@/lib/seo";
import { site, whatsappLink } from "@/lib/site";
import { visibleTimeline } from "@/lib/timeline";

export function Portfolio({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const otherLocale = locales.find((l) => l !== locale)!;
  const timeline = visibleTimeline();
  const whatsappHref = whatsappLink(t.contact.whatsappMessage);
  const language = {
    href: localePath(otherLocale),
    code: otherLocale,
    label: t.nav.switchLanguage,
    short: t.nav.switchLanguageShort,
  };

  const sections: NavSection[] = [
    { id: "home", label: t.nav.home, icon: "home" },
    { id: "about", label: t.nav.about, icon: "user" },
    ...(timeline.length ? [{ id: "journey", label: t.nav.journey, icon: "route" } as const] : []),
    { id: "gallery", label: t.nav.gallery, icon: "image" },
    { id: "vision", label: t.nav.vision, icon: "globe" },
    { id: "exploring", label: t.nav.exploring, icon: "sparkles" },
    { id: "contact", label: t.nav.contact, icon: "send" },
  ];

  const sidebarPhotoAlt = photos.find((p) => p.id === "portrait-badge")?.alt[locale] ?? site.name;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(structuredData(locale)) }} />

      <a
        href="#main"
        className="fixed top-2 left-2 z-[60] -translate-y-20 rounded bg-ink px-4 py-2 text-sm font-bold text-white focus:translate-y-0"
      >
        {t.nav.skipToContent}
      </a>

      {/* Suspense boundaries let React hydrate each interactive island in its own task. */}
      <Suspense>
        <MobileHeader
          sections={sections}
          languageHref={language.href}
          languageCode={language.code}
          whatsappHref={whatsappHref}
          tagline={site.signatureTagline}
          labels={{
            openMenu: t.nav.openMenu,
            closeMenu: t.nav.closeMenu,
            mainNav: t.nav.mainNav,
            switchLanguage: t.nav.switchLanguage,
            switchLanguageShort: t.nav.switchLanguageShort,
            whatsappCta: t.build.ctaWhatsapp,
          }}
        />
      </Suspense>
      <Suspense>
        <QuickNav sections={sections} label={t.nav.quickNav} />
      </Suspense>

      <main id="main">
        <Hero t={t} />
        <div className="lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] xl:grid-cols-[17rem_minmax(0,1fr)]">
          <Sidebar sections={sections} navLabel={t.nav.mainNav} photoAlt={sidebarPhotoAlt} language={language} />
          <div className="min-w-0">
            <About t={t} />
            {timeline.length > 0 && <Journey t={t} locale={locale} entries={timeline} />}
            <Gallery t={t} locale={locale} />
            <Vision t={t} />
            <Exploring t={t} />
            <BuildTogether t={t} />
            <Contact t={t} locale={locale} />
          </div>
        </div>
      </main>

      <Footer t={t} />
      <WhatsAppFab href={whatsappHref} label={t.whatsappFab.label} tooltip={t.whatsappFab.tooltip} />
    </>
  );
}
