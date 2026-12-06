import { Suspense } from "react";

import { ContactForm } from "@/components/contact/ContactForm";
import { Icon, type IconName } from "@/components/icons";
import { SectionHeading } from "@/components/ui";
import type { Dictionary, Locale } from "@/lib/i18n";
import { activeSocials, site, whatsappLink, type SocialKey } from "@/lib/site";

const socialMeta: Record<SocialKey, { label: string; icon: IconName }> = {
  linkedin: { label: "LinkedIn", icon: "linkedin" },
  x: { label: "X (Twitter)", icon: "x" },
  facebook: { label: "Facebook", icon: "facebook" },
  instagram: { label: "Instagram", icon: "instagram" },
  github: { label: "GitHub", icon: "github" },
};

export function Contact({ t, locale }: { t: Dictionary; locale: Locale }) {
  const c = t.contact;
  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-paper-soft section-px py-16 lg:py-24">
      <SectionHeading id="contact-title">{c.title}</SectionHeading>

      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-12">
        <div className="reveal">
          <p className="text-2xl leading-snug">
            {c.leadPrefix}
            <strong className="font-extrabold">{c.leadStrong}</strong>
            {c.leadSuffix}
          </p>
          <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{c.intro}</p>

          <ul className="mt-8 space-y-4">
            <li>
              <a
                href={whatsappLink(c.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-md bg-white p-4 shadow-sm transition hover:shadow-md"
              >
                <span className="grid size-14 shrink-0 place-items-center rounded-full bg-whatsapp text-white">
                  <Icon name="whatsapp" size={28} />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-bold tracking-[0.14em] text-muted uppercase">{c.whatsappLabel}</span>
                  <span className="block text-lg font-extrabold tabular-nums group-hover:underline">
                    {site.whatsapp.display}
                  </span>
                </span>
                <Icon name="arrowRight" size={20} className="ml-auto shrink-0 transition-transform group-hover:translate-x-1" />
              </a>
            </li>

            {site.email && (
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="group flex items-center gap-4 rounded-md bg-white p-4 shadow-sm transition hover:shadow-md"
                >
                  <span className="grid size-14 shrink-0 place-items-center rounded-full bg-ink text-brand">
                    <Icon name="mail" size={26} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-bold tracking-[0.14em] text-muted uppercase">{c.emailLabel}</span>
                    <span className="block truncate text-base font-extrabold group-hover:underline">{site.email}</span>
                  </span>
                </a>
              </li>
            )}
          </ul>

          {activeSocials.length > 0 && (
            <div className="mt-8">
              <h3 className="text-xs font-bold tracking-[0.16em] text-muted uppercase">{c.socialsLabel}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {activeSocials.map(([key, url]) => (
                  <li key={key}>
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer me"
                      aria-label={socialMeta[key].label}
                      title={socialMeta[key].label}
                      className="grid size-12 place-items-center rounded-full bg-ink text-white transition-colors hover:bg-brand hover:text-ink"
                    >
                      <Icon name={socialMeta[key].icon} size={20} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <p className="mt-10 hidden text-sm font-extrabold tracking-[0.2em] lg:block">{c.thanks}</p>
        </div>

        <div className="reveal">
          <Suspense>
            <ContactForm labels={c.form} locale={locale} whatsappNumber={site.whatsapp.number} />
          </Suspense>
          <p className="mt-8 text-center text-sm font-extrabold tracking-[0.2em] lg:hidden">{c.thanks}</p>
        </div>
      </div>
    </section>
  );
}
