import { Icon } from "@/components/icons";
import { ButtonLink } from "@/components/ui";
import type { Dictionary } from "@/lib/i18n";
import { whatsappLink } from "@/lib/site";

export function BuildTogether({ t }: { t: Dictionary }) {
  const b = t.build;
  return (
    <section aria-labelledby="build-title" className="relative overflow-hidden bg-brand section-px py-16 lg:py-20">
      <span
        aria-hidden
        className="pointer-events-none absolute -top-10 -right-6 text-[11rem] leading-none font-extrabold text-ink/[0.06] select-none sm:text-[16rem]"
      >
        IB
      </span>
      <div className="reveal relative mx-auto max-w-4xl text-center">
        <p lang="en" className="text-xs font-extrabold tracking-[0.3em] uppercase">
          {b.kicker}
        </p>
        <h2 id="build-title" className="mt-3 text-[clamp(1.8rem,5.5vw,3.25rem)] leading-tight font-extrabold">
          {b.title}
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed sm:text-lg">{b.text}</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href={whatsappLink(t.contact.whatsappMessage)} variant="dark" external>
            <Icon name="whatsapp" size={20} className="text-whatsapp" />
            {b.ctaWhatsapp}
          </ButtonLink>
          <ButtonLink href="#contact-form" variant="outline">
            <Icon name="send" size={18} />
            {b.ctaForm}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
