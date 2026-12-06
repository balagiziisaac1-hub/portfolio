"use client";

import { useEffect, useRef, useState } from "react";

import { Icon } from "@/components/icons";

import { LanguageSwitch } from "./LanguageSwitch";
import type { NavSection } from "./types";
import { useActiveSection } from "./useActiveSection";

type Labels = {
  openMenu: string;
  closeMenu: string;
  mainNav: string;
  switchLanguage: string;
  switchLanguageShort: string;
  whatsappCta: string;
};

/** Sticky header + full-screen menu for phones and tablets (< lg). */
export function MobileHeader({
  sections,
  labels,
  languageHref,
  languageCode,
  whatsappHref,
  tagline,
}: {
  sections: NavSection[];
  labels: Labels;
  languageHref: string;
  languageCode: string;
  whatsappHref: string;
  tagline: string;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(sections.map((s) => s.id));

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-white pt-[env(safe-area-inset-top)] lg:hidden">
      <div className="flex h-14 items-center justify-between gap-3 px-4">
        <a href="#home" className="flex min-w-0 flex-col leading-none">
          <span className="truncate text-[0.95rem] font-extrabold tracking-[0.12em]">ISAAC BALAGIZI</span>
          <span className="mt-1 truncate text-[0.56rem] font-semibold tracking-[0.12em] text-muted min-[400px]:tracking-[0.16em]">{tagline}</span>
        </a>
        <div className="flex shrink-0 items-center gap-2">
          <LanguageSwitch
            href={languageHref}
            hrefLang={languageCode}
            label={labels.switchLanguage}
            short={labels.switchLanguageShort}
            className="border border-ink/15 bg-white text-ink"
          />
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label={labels.openMenu}
            aria-haspopup="dialog"
            aria-expanded={open}
            className="grid size-11 place-items-center rounded-full bg-brand text-ink"
          >
            <Icon name="menu" size={22} />
          </button>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setOpen(false);
        }}
        aria-label={labels.mainNav}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-brand p-0 text-ink open:animate-fade-in"
      >
        <div className="flex h-full flex-col px-6 pt-[calc(env(safe-area-inset-top)+0.75rem)] pb-[calc(env(safe-area-inset-bottom)+1.5rem)]">
          <div className="flex items-center justify-between">
            <span className="text-sm font-extrabold tracking-[0.16em]">ISAAC BALAGIZI</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={labels.closeMenu}
              className="grid size-11 place-items-center rounded-full bg-ink text-brand"
            >
              <Icon name="close" size={22} />
            </button>
          </div>
          <nav aria-label={labels.mainNav} className="flex flex-1 items-center">
            <ul className="flex w-full flex-col gap-1">
              {sections.map((s, i) => (
                <li key={s.id} className="animate-slide-from-left" style={{ animationDelay: `${i * 40}ms` }}>
                  <a
                    href={`#${s.id}`}
                    onClick={() => setOpen(false)}
                    aria-current={active === s.id ? "true" : undefined}
                    className="flex items-center gap-4 border-b border-ink/15 py-3.5 text-2xl font-extrabold tracking-wide uppercase aria-[current=true]:underline aria-[current=true]:decoration-4 aria-[current=true]:underline-offset-8"
                  >
                    <Icon name={s.icon} size={22} />
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 rounded-full bg-ink px-6 py-4 font-bold text-white"
          >
            <Icon name="whatsapp" size={22} className="text-whatsapp" />
            {labels.whatsappCta}
          </a>
        </div>
      </dialog>
    </header>
  );
}
