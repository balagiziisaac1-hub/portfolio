"use client";

import type { MouseEvent } from "react";

/**
 * Link to the other language. Plain <a> (each language has its own root layout,
 * so switching is a full page load); keeps the current #section when switching.
 */
export function LanguageSwitch({
  href,
  hrefLang,
  label,
  short,
  className = "",
}: {
  href: string;
  hrefLang: string;
  label: string;
  short: string;
  className?: string;
}) {
  function keepSection(event: MouseEvent<HTMLAnchorElement>) {
    // Let the browser follow the link, just carry the current #section along.
    event.currentTarget.href = `${href}${window.location.hash}`;
  }

  return (
    <a
      href={href}
      hrefLang={hrefLang}
      lang={hrefLang}
      onClick={keepSection}
      title={label}
      className={`inline-flex h-9 min-w-9 items-center justify-center gap-1.5 rounded-full px-3 text-xs font-extrabold tracking-[0.14em] transition-colors ${className}`}
    >
      <Globe />
      {short}
      <span className="sr-only"> — {label}</span>
    </a>
  );
}

function Globe() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20" />
    </svg>
  );
}
