import fs from "fs";
import path from "path";
import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };

interface OgImageOptions {
  title: string;
  /** Подпись раздела над заголовком: «Блог», «Что нового», … */
  kicker: string;
  /** Дата в человекочитаемом виде, необязательна. */
  date?: string;
  /** Подпись внизу справа; у английских карточек своя. */
  footer?: string;
}

// Satori не читает woff2, поэтому для OG-картинок лежит отдельный TTF
// (Golos Text, OFL) в assets/fonts. OffBit намеренно не используем: у него
// нет статического TTF в репозитории. Manrope 500/600/700 (OFL, статические
// TTF с Google Fonts) и Noto Sans Georgian / Armenian 600 (OFL) там же —
// для карточки «Итогов», см. yearReviewCard.tsx.
export function loadFont(file: string): ArrayBuffer {
  const buf = fs.readFileSync(path.join(process.cwd(), "assets/fonts", file));
  return buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength) as ArrayBuffer;
}

/** Golos Text 400 и 600 для ImageResponse (общие для всех OG-картинок). */
export function ogFonts() {
  return [
    { name: "Golos Text", data: loadFont("GolosText-400.ttf"), weight: 400 as const, style: "normal" as const },
    { name: "Golos Text", data: loadFont("GolosText-600.ttf"), weight: 600 as const, style: "normal" as const },
  ];
}

/**
 * Единая OG-картинка для статей без собственной графики: тёмный фон бренда,
 * раздел, заголовок, логотип-подпись. Раньше все посты делили одну общую
 * картинку главной, и в Telegram/VK превью были неотличимы друг от друга.
 */
export function renderOgImage({ title, kicker, date, footer = "голосовой чат для игр · без VPN · mute.ac" }: OgImageOptions) {
  const fontSize = title.length > 90 ? 44 : title.length > 60 ? 52 : 60;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#121212",
          color: "#F3F3F3",
          fontFamily: "Golos Text",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, color: "#B5EF77", fontSize: 28, fontWeight: 600 }}>
          <div style={{ width: 16, height: 16, background: "#B5EF77" }} />
          <span>{kicker}</span>
          {date && <span style={{ color: "#848484", fontWeight: 400 }}>· {date}</span>}
        </div>
        <div style={{ display: "flex", fontSize, fontWeight: 600, lineHeight: 1.15, letterSpacing: -1 }}>
          {title}
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 28, color: "#848484" }}>
          <span style={{ color: "#F3F3F3", fontWeight: 600, fontSize: 36 }}>Mute</span>
          <span>{footer}</span>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: ogFonts(),
    },
  );
}
