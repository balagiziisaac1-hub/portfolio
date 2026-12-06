import type { Metadata } from "next";
import Link from "next/link";

import "./globals.css";
import { montserrat } from "@/lib/fonts";
import { getDictionary } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "404 — Isaac Balagizi",
  robots: { index: false },
};

export default function GlobalNotFound() {
  const fr = getDictionary("fr").notFound;
  const en = getDictionary("en").notFound;
  return (
    <html lang="fr" className={`${montserrat.variable} antialiased`}>
      <body className="grid min-h-dvh place-items-center bg-paper p-6 text-center">
        <main>
          <p className="text-[clamp(5rem,20vw,9rem)] leading-none font-extrabold">
            <span className="marker">404</span>
          </p>
          <h1 className="mt-6 text-2xl font-extrabold">{fr.title}</h1>
          <p className="mt-2 text-muted">{fr.text}</p>
          <p lang="en" className="mt-4 text-sm text-muted">
            {en.title} — {en.text}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/" className="inline-flex min-h-12 items-center rounded-full bg-brand px-6 text-sm font-bold tracking-[0.12em] uppercase">
              {fr.back}
            </Link>
            <Link
              href="/en"
              lang="en"
              className="inline-flex min-h-12 items-center rounded-full border-2 border-ink px-6 text-sm font-bold tracking-[0.12em] uppercase"
            >
              {en.back}
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
