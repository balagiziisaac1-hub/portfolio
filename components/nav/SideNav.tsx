"use client";

import type { NavSection } from "./types";
import { useActiveSection } from "./useActiveSection";

/** Yellow vertical navigation used in the desktop sidebar (reference template). */
export function SideNav({ sections, label }: { sections: NavSection[]; label: string }) {
  const active = useActiveSection(sections.map((s) => s.id));

  return (
    <nav aria-label={label} className="relative flex flex-1 items-center justify-center py-10">
      <span aria-hidden className="absolute inset-y-10 left-1/2 w-px -translate-x-1/2 bg-ink/25" />
      <span aria-hidden className="absolute top-9 left-1/2 size-2 -translate-x-1/2 rounded-full bg-ink" />
      <span aria-hidden className="absolute bottom-9 left-1/2 size-2 -translate-x-1/2 rounded-full bg-ink" />
      <ul className="relative flex flex-col items-center gap-1.5">
        {sections.map((s) => {
          const isActive = active === s.id;
          return (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                aria-current={isActive ? "true" : undefined}
                className={`block rounded-sm px-3 py-1.5 text-center text-[0.8rem] font-bold tracking-[0.14em] uppercase transition-colors ${
                  isActive ? "bg-ink text-brand" : "bg-brand text-ink hover:bg-brand-600"
                }`}
              >
                {s.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
