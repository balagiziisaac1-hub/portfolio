import type { ReactNode } from "react";

/** Boxed, dashed-frame section heading (reference template). */
export function SectionHeading({
  id,
  kicker,
  children,
  intro,
  tone = "light",
}: {
  id?: string;
  kicker?: string;
  children: ReactNode;
  intro?: string;
  tone?: "light" | "dark";
}) {
  return (
    <header className="reveal mx-auto mb-10 max-w-3xl text-center lg:mb-14">
      {kicker && (
        <p
          className={`mb-3 text-xs font-bold tracking-[0.28em] uppercase ${
            tone === "dark" ? "text-brand" : "text-muted"
          }`}
        >
          {kicker}
        </p>
      )}
      <h2
        id={id}
        className={`section-title text-[clamp(1.75rem,6vw,3.25rem)] ${
          tone === "dark" ? "border-white/40! bg-white/5! text-white!" : ""
        }`}
      >
        {children}
      </h2>
      {intro && (
        <p className={`mx-auto mt-5 max-w-xl text-[0.95rem] leading-relaxed ${tone === "dark" ? "text-white/80" : "text-muted"}`}>
          {intro}
        </p>
      )}
    </header>
  );
}

/** Personal signature: ISAAC BALAGIZI — AVIATION | DIGITAL | INNOVATION. */
export function Signature({ tagline, tone = "light", size = "md" }: { tagline: string; tone?: "light" | "dark"; size?: "md" | "lg" }) {
  const big = size === "lg";
  return (
    <div className="inline-flex flex-col items-center gap-2 text-center">
      <span
        className={`font-extrabold tracking-[0.22em] ${big ? "text-2xl sm:text-3xl" : "text-lg"} ${
          tone === "dark" ? "text-white" : "text-ink"
        }`}
      >
        ISAAC BALAGIZI
      </span>
      <span className="flex items-center gap-3" aria-hidden={false}>
        <span className="h-0.5 w-6 bg-brand" />
        <span
          className={`font-semibold tracking-[0.24em] ${big ? "text-xs sm:text-sm" : "text-[0.65rem]"} ${
            tone === "dark" ? "text-white/75" : "text-muted"
          }`}
        >
          {tagline}
        </span>
        <span className="h-0.5 w-6 bg-brand" />
      </span>
    </div>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  external,
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "dark" | "outline" | "outline-dark";
  external?: boolean;
  className?: string;
}) {
  const styles = {
    primary: "bg-brand text-ink hover:bg-brand-600",
    dark: "bg-ink text-white hover:bg-ink-soft",
    outline: "border-2 border-ink text-ink hover:bg-ink hover:text-white",
    "outline-dark": "border-2 border-white/70 text-white hover:bg-white hover:text-ink",
  }[variant];
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6 text-sm font-bold tracking-[0.12em] uppercase transition-colors ${styles} ${className}`}
    >
      {children}
    </a>
  );
}
