import { Icon } from "@/components/icons";
import type { Dictionary } from "@/lib/i18n";
import { site } from "@/lib/site";

/** "Beyond Borders. Building Solutions." — a flight route from Beni to the world. */
export function Vision({ t }: { t: Dictionary }) {
  const v = t.vision;
  const [first, ...rest] = v.title.split(". ");

  return (
    <section
      id="vision"
      aria-labelledby="vision-title"
      className="on-dark section-px relative overflow-hidden bg-ink py-20 text-white lg:py-28"
    >
      {/* Subtle coordinate grid, like an aeronautical chart. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] [background-size:56px_56px]"
      />

      <div className="relative mx-auto max-w-6xl">
        <p className="reveal text-xs font-bold tracking-[0.3em] text-brand uppercase">{v.kicker}</p>
        <h2
          id="vision-title"
          lang="en"
          className="reveal mt-4 text-[clamp(2.3rem,8vw,5.5rem)] leading-[0.95] font-extrabold tracking-tight"
        >
          {first}.
          <br />
          <span className="text-brand">{rest.join(". ")}</span>
        </h2>
        <p className="reveal mt-5 text-lg font-medium text-white/80 sm:text-xl">
          {v.subtitle}
        </p>

        <FlightRoute
          origin={v.origin}
          place={v.originPlace}
          destination={v.destination}
          destinationPlace={v.destinationPlace}
        />

        <div className="mt-14 grid gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
          <figure className="reveal">
            <blockquote className="relative border-l-4 border-brand pl-6 sm:pl-8">
              <span aria-hidden className="absolute -top-8 left-4 text-7xl leading-none font-extrabold text-brand/30 sm:left-6">
                “
              </span>
              {v.quote.map((p) => (
                <p key={p.slice(0, 24)} className="mb-5 text-[1.05rem] leading-relaxed text-white/90 last:mb-0 sm:text-lg">
                  {p}
                </p>
              ))}
            </blockquote>
            <figcaption className="mt-6 pl-6 text-sm font-extrabold tracking-[0.2em] text-brand sm:pl-8">
              — {site.name.toUpperCase()}
            </figcaption>
          </figure>

          <div className="reveal">
            <h3 className="text-xs font-bold tracking-[0.28em] text-white/70 uppercase">{v.leversTitle}</h3>
            <ol className="mt-5 grid gap-px overflow-hidden rounded-md bg-white/10 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {v.levers.map((lever, i) => (
                <li key={lever} className="flex items-center gap-3 bg-ink px-4 py-3.5 transition-colors hover:bg-ink-soft">
                  <span className="text-xs font-extrabold text-brand tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-sm font-semibold">{lever}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

function FlightRoute({
  origin,
  place,
  destination,
  destinationPlace,
}: {
  origin: string;
  place: string;
  destination: string;
  destinationPlace: string;
}) {
  const kicker = "text-[0.55rem] font-bold tracking-[0.16em] text-white/60 uppercase sm:text-[0.6rem] sm:tracking-[0.24em]";
  return (
    <div className="reveal mt-12 flex items-center gap-3 sm:gap-5" aria-hidden>
      <div className="max-w-[38%] min-w-0 sm:max-w-none sm:shrink-0">
        <p className={kicker}>{origin}</p>
        <p className="mt-1 text-sm font-extrabold tracking-[0.1em] sm:tracking-[0.14em]">{place}</p>
        <p className="text-[0.65rem] font-semibold text-white/60 tabular-nums">0°29′N 29°28′E</p>
      </div>
      <div className="relative h-10 min-w-12 flex-1">
        <svg viewBox="0 0 400 40" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible">
          <path
            d="M2 34 Q200 -14 398 34"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeDasharray="6 7"
            vectorEffect="non-scaling-stroke"
            className="text-brand motion-safe:[animation:dash_18s_linear_infinite]"
          />
        </svg>
        <span className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 text-brand">
          <Icon name="plane" size={22} className="rotate-45" />
        </span>
      </div>
      <div className="max-w-[38%] min-w-0 text-right sm:max-w-none sm:shrink-0">
        <p className={kicker}>{destination}</p>
        <p className="mt-1 flex items-center justify-end gap-1.5 text-sm font-extrabold tracking-[0.1em] sm:tracking-[0.14em]">
          <Icon name="globe" size={15} />
          {destinationPlace}
        </p>
        <p className="text-[0.65rem] font-semibold text-white/60">∞</p>
      </div>
    </div>
  );
}
