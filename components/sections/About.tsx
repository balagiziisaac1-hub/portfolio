import { Icon, type IconName } from "@/components/icons";
import { SectionHeading } from "@/components/ui";
import type { Dictionary } from "@/lib/i18n";
import { site } from "@/lib/site";

const domainIcons: IconName[] = ["plane", "cpu", "graduation"];

export function About({ t }: { t: Dictionary }) {
  return (
    <section id="about" aria-labelledby="about-title" className="section-px py-16 lg:py-24">
      <SectionHeading id="about-title">{t.about.title}</SectionHeading>

      <div className="reveal mx-auto max-w-5xl">
        <p className="text-xl leading-snug sm:text-2xl">
          {t.about.leadPrefix}
          <strong className="font-extrabold">{site.name}</strong>
          <span className="text-muted">{t.about.leadSuffix}</span>
        </p>
        <div className="mt-5 grid gap-4 text-[0.95rem] leading-relaxed text-muted md:grid-cols-3 md:gap-6">
          {t.about.body.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-12 grid max-w-5xl gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
        {/* Black block with four pillars (replaces the template's stats). */}
        <div className="reveal on-dark bg-ink p-2 text-white" role="group" aria-label={t.about.pillarsLabel}>
          <ul className="grid grid-cols-2">
            {t.about.pillars.map((p, i) => (
              <li
                key={p.value}
                className={`flex flex-col items-center justify-center px-3 py-8 text-center sm:py-10 ${
                  i % 2 === 0 ? "border-r border-white/15" : ""
                } ${i < 2 ? "border-b border-white/15" : ""}`}
              >
                <span className="text-[clamp(1.35rem,4.5vw,2.1rem)] font-extrabold tracking-wide text-brand">
                  {p.value}
                </span>
                <span className="mt-2 text-[0.68rem] font-bold tracking-[0.16em] text-white/85 uppercase">
                  {p.label}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="reveal">
          <h3 className="text-lg font-extrabold">{t.about.domainsTitle}</h3>
          <ul className="mt-5 space-y-6">
            {t.about.domains.map((d, i) => (
              <li key={d.title} className="flex gap-4">
                <span className="grid size-14 shrink-0 place-items-center rounded-md border border-ink/25 bg-white/60">
                  <Icon name={domainIcons[i] ?? "sparkles"} size={26} />
                </span>
                <div>
                  <h4 className="text-[0.8rem] font-extrabold tracking-[0.14em]">{d.title}</h4>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{d.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
