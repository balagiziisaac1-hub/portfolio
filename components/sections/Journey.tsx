import { Icon, type IconName } from "@/components/icons";
import { SectionHeading } from "@/components/ui";
import type { Dictionary, Locale } from "@/lib/i18n";
import type { TimelineEntry } from "@/lib/timeline";

const kindIcon: Record<TimelineEntry["kind"], IconName> = {
  education: "graduation",
  experience: "plane",
  project: "lightbulb",
  milestone: "sparkles",
};

/**
 * Interactive timeline: each step is a native <details> element
 * (keyboard accessible, works without JavaScript).
 */
export function Journey({ t, locale, entries }: { t: Dictionary; locale: Locale; entries: TimelineEntry[] }) {
  return (
    <section id="journey" aria-labelledby="journey-title" className="bg-paper-soft section-px py-16 lg:py-24">
      <SectionHeading id="journey-title" intro={t.journey.intro}>
        {t.journey.title}
      </SectionHeading>

      <ol className="relative mx-auto max-w-3xl">
        <span aria-hidden className="absolute top-2 bottom-2 left-[1.1rem] w-0.5 bg-ink/15 sm:left-1/2 sm:-translate-x-1/2" />
        {entries.map((entry, i) => {
          const right = i % 2 === 1;
          return (
            <li
              key={`${entry.period}-${i}`}
              className={`reveal relative mb-6 pl-12 last:mb-0 sm:w-1/2 sm:pl-0 ${
                right ? "sm:ml-auto sm:pl-10" : "sm:pr-10"
              }`}
            >
              <span
                aria-hidden
                className={`absolute top-3 left-0 grid size-9 place-items-center rounded-full border-4 border-paper-soft bg-brand ${
                  right ? "sm:-left-[1.125rem]" : "sm:right-[-1.125rem] sm:left-auto"
                }`}
              >
                <Icon name={kindIcon[entry.kind]} size={15} />
              </span>
              <details
                className="group rounded-md border border-ink/10 bg-white shadow-sm transition-shadow open:shadow-md"
                open={i === 0}
              >
                <summary className="flex cursor-pointer list-none items-start gap-3 p-5 [&::-webkit-details-marker]:hidden">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="bg-brand px-2 py-0.5 text-[0.7rem] font-extrabold tracking-[0.14em]">
                        {entry.period}
                      </span>
                      <span className="text-[0.68rem] font-bold tracking-[0.16em] text-muted uppercase">
                        {t.journey.kinds[entry.kind]}
                      </span>
                      {!entry.confirmed && (
                        <span className="rounded-full border border-dashed border-red-700 px-2 py-0.5 text-[0.62rem] font-bold text-red-800 uppercase">
                          {t.journey.draftBadge}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-2 text-base font-extrabold">{entry.title[locale]}</h3>
                  </div>
                  <Icon
                    name="chevronRight"
                    size={18}
                    className="mt-1 shrink-0 transition-transform group-open:rotate-90"
                  />
                </summary>
                <p className="px-5 pb-5 text-sm leading-relaxed text-muted">{entry.description[locale]}</p>
              </details>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
