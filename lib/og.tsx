import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";

import { getDictionary, type Locale } from "./i18n";
import { site } from "./site";

export const ogSize = { width: 1200, height: 630 };

// Read once at module scope (does not depend on the request).
// Same photo as the hero (lib/gallery.ts → heroPhoto).
const photoData = await readFile(join(process.cwd(), "public/images/IMG01.png"), "base64");
const photoSrc = `data:image/png;base64,${photoData}`;

/** Social sharing card in the portfolio's visual language (white / yellow / black). */
export function renderOgImage(locale: Locale) {
  const t = getDictionary(locale);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#ffffff" }}>
        <div
          style={{
            width: 700,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "0 64px",
          }}
        >
          <div style={{ fontSize: 30, fontWeight: 700, color: "#111111", letterSpacing: 2 }}>{t.hero.greeting}</div>
          <div style={{ display: "flex", flexDirection: "column", marginTop: 8, color: "#111111" }}>
            <div style={{ display: "flex", fontSize: 92, fontWeight: 700, lineHeight: 1 }}>
              <span style={{ background: "#fdb515", padding: "0 10px" }}>{site.firstName.toUpperCase()}</span>
            </div>
            <div style={{ fontSize: 92, fontWeight: 700, lineHeight: 1.05 }}>{site.lastName.toUpperCase()}</div>
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 28,
              alignSelf: "flex-start",
              background: "#111111",
              color: "#fdb515",
              fontSize: 22,
              letterSpacing: 4,
              padding: "8px 16px",
            }}
          >
            {site.signatureTagline}
          </div>
          <div style={{ marginTop: 26, fontSize: 24, color: "#474747", lineHeight: 1.4 }}>
            {locale === "fr" ? "Beni · République démocratique du Congo" : "Beni · Democratic Republic of the Congo"}
          </div>
        </div>
        <div style={{ flex: 1, display: "flex", position: "relative", background: "#e6e6e6" }}>
          {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
          <img
            src={photoSrc}
            width={500}
            height={630}
            style={{ width: 500, height: 630, objectFit: "cover", objectPosition: "50% 15%" }}
          />
          <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 10, background: "#fdb515" }} />
        </div>
      </div>
    ),
    ogSize,
  );
}
