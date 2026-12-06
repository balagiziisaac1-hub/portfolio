import Image from "next/image";

import { Icon } from "@/components/icons";
import { ButtonLink } from "@/components/ui";
import { heroPhoto } from "@/lib/gallery";
import type { Dictionary } from "@/lib/i18n";
import { site } from "@/lib/site";

export function Hero({ t }: { t: Dictionary }) {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative grid bg-white lg:min-h-svh lg:grid-cols-2"
    >
      {/* Photo: first on mobile, right half on desktop (reference layout). */}
      <div className="relative h-[min(62svh,36rem)] overflow-hidden bg-paper lg:order-2 lg:h-auto">
        <Image
          src={heroPhoto}
          alt={t.hero.photoAlt}
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          loading="eager"
          fetchPriority="high"
          placeholder="blur"
          className="object-cover object-[50%_18%] grayscale-[0.85] contrast-[1.05]"
        />
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-white to-transparent lg:hidden"
        />
      </div>

      <div className="relative flex flex-col justify-center px-6 pt-2 pb-14 sm:px-12 lg:order-1 lg:px-16 lg:py-20 xl:px-24">
        <p className="animate-fade-in text-lg font-extrabold tracking-[0.08em] sm:text-xl">{t.hero.greeting}</p>
        <h1
          id="hero-title"
          className="mt-2 text-[clamp(2.6rem,9vw,5.25rem)] leading-[0.95] font-extrabold tracking-tight"
        >
          <span className="text-[0.55em] tracking-wide">{t.hero.iam} </span>
          <span className="marker">{site.firstName.toUpperCase()}</span>
          <br />
          {site.lastName.toUpperCase()}
        </h1>
        <p className="mt-5 w-fit bg-brand px-2.5 py-1 text-[0.7rem] font-extrabold tracking-[0.2em] sm:text-xs">
          {site.signatureTagline}
        </p>
        <p className="mt-6 max-w-lg text-[0.95rem] leading-relaxed text-muted sm:text-base">{t.hero.intro}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="#about">{t.hero.ctaPrimary}</ButtonLink>
          <ButtonLink href="#contact" variant="outline">
            {t.hero.ctaSecondary}
          </ButtonLink>
        </div>

        <a
          href="#about"
          className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-[0.65rem] font-bold tracking-[0.3em] text-muted uppercase lg:flex"
        >
          {t.hero.scroll}
          <Icon name="arrowDown" size={16} className="motion-safe:animate-bounce" />
        </a>
      </div>
    </section>
  );
}
