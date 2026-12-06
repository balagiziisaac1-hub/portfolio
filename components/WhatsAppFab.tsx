import { Icon } from "@/components/icons";

/** Floating WhatsApp button: pure HTML/CSS, no JavaScript. */
export function WhatsAppFab({ href, label, tooltip }: { href: string; label: string; tooltip: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="group fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-50 grid size-14 place-items-center rounded-full bg-whatsapp text-white shadow-lg shadow-black/25 transition-transform duration-300 hover:scale-105 focus-visible:scale-105 motion-safe:animate-wa-pulse sm:size-[3.75rem] lg:right-5 lg:bottom-5"
    >
      <Icon name="whatsapp" size={30} />
      <span
        aria-hidden
        className="pointer-events-none absolute right-full mr-3 hidden translate-x-1 rounded-full bg-ink px-3.5 py-2 text-xs font-semibold whitespace-nowrap text-white opacity-0 shadow transition group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 sm:block"
      >
        {tooltip}
      </span>
    </a>
  );
}
