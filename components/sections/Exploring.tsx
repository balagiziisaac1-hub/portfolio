import { Icon, type IconName } from "@/components/icons";
import { SectionHeading } from "@/components/ui";
import type { Dictionary } from "@/lib/i18n";

const icons: Record<string, IconName> = {
  ai: "cpu",
  product: "layers",
  aviationTech: "plane",
  flightOps: "radar",
  entrepreneurship: "rocket",
  leadership: "graduation",
};

export function Exploring({ t }: { t: Dictionary }) {
  const e = t.exploring;
  return (
    <section id="exploring" aria-labelledby="exploring-title" className="section-px py-16 lg:py-24">
      <SectionHeading id="exploring-title" kicker={e.kicker.toLowerCase() !== e.title.toLowerCase() ? e.kicker : undefined} intro={e.intro}>
        {e.title}
      </SectionHeading>
      <ul className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {e.items.map((item, i) => (
          <li
            key={item.key}
            className="reveal group relative overflow-hidden rounded-md bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            <span aria-hidden className="absolute top-4 right-5 text-4xl font-extrabold text-paper tabular-nums">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="grid size-12 place-items-center rounded-md bg-brand text-ink transition-transform duration-300 group-hover:rotate-[-6deg]">
              <Icon name={icons[item.key] ?? "sparkles"} size={24} />
            </span>
            <h3 className="relative mt-5 text-base font-extrabold">{item.title}</h3>
            <p className="relative mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
            <span
              aria-hidden
              className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-brand transition-transform duration-500 group-hover:scale-x-100"
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
