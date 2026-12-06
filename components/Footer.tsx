import { Icon } from "@/components/icons";
import { Signature } from "@/components/ui";
import type { Dictionary } from "@/lib/i18n";
import { site } from "@/lib/site";

export function Footer({ t }: { t: Dictionary }) {
  return (
    <footer className="on-dark bg-ink px-5 pt-14 pb-24 text-white sm:px-10 lg:pb-14 xl:px-16">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 text-center">
        <Signature tagline={site.signatureTagline} tone="dark" size="lg" />
        <p className="text-xs text-white/70">
          © {site.name}. {t.footer.rights}
        </p>
        <a
          href="#home"
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/25 px-5 text-xs font-bold tracking-[0.16em] uppercase transition-colors hover:border-brand hover:text-brand"
        >
          <Icon name="arrowUp" size={16} />
          {t.footer.backToTop}
        </a>
      </div>
    </footer>
  );
}
