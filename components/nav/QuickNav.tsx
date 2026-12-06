"use client";

import { Icon } from "@/components/icons";

import type { NavSection } from "./types";
import { useActiveSection } from "./useActiveSection";

/** Floating vertical icon pill on the right edge (desktop), as in the reference template. */
export function QuickNav({ sections, label }: { sections: NavSection[]; label: string }) {
  const active = useActiveSection(sections.map((s) => s.id));

  return (
    <nav
      aria-label={label}
      className="fixed top-1/2 right-3 z-40 hidden -translate-y-1/2 lg:block xl:right-5"
    >
      <ul className="flex flex-col gap-1 rounded-full bg-brand p-1.5 shadow-lg shadow-black/15">
        {sections.map((s) => {
          const isActive = active === s.id;
          return (
            <li key={s.id} className="group relative">
              <a
                href={`#${s.id}`}
                aria-label={s.label}
                aria-current={isActive ? "true" : undefined}
                className={`grid size-9 place-items-center rounded-full transition-colors ${
                  isActive ? "bg-white text-ink shadow" : "text-ink hover:bg-white/60"
                }`}
              >
                <Icon name={s.icon} size={17} />
              </a>
              <span
                aria-hidden
                className="pointer-events-none absolute top-1/2 right-full mr-3 -translate-y-1/2 translate-x-1 rounded bg-ink px-2 py-1 text-xs font-semibold whitespace-nowrap text-white opacity-0 transition group-focus-within:translate-x-0 group-focus-within:opacity-100 group-hover:translate-x-0 group-hover:opacity-100"
              >
                {s.label}
              </span>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
