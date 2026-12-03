import fs from "fs";
import path from "path";
import { ImageResponse } from "next/og";
import { OG_SIZE, ogFonts } from "@/lib/ogImage";
import { digitsSvg } from "@/lib/pixelDigits";
import { archetypeName, cardStats, knownArchetype, type YearReviewCard } from "@/lib/yearReview";

/**
 * Карточка «Итогов» 1200 × 630 для превью в мессенджерах. Раскладка снята
 * с образца mute-2026-graphics/share/recap-alex-1200x630.png: координаты
 * и цвета оттуда, поэтому позиционирование абсолютное.
 *
 * Эмблемы лежат в assets/year-review уже в размере карточки (462 × 308,
 * увеличены из 192 × 128 без сглаживания через ffmpeg flags=neighbor):
 * Satori масштабирует картинки со сглаживанием и размыл бы пиксель-арт.
 */

const C = {
  bg: "#1F1F1F",
  line: "#494B4A",
  text: "#F3F9F5",
  secondary: "#898C8A",
  brand: "#B5EF77",
};

function asset(file: string, mime: string) {
  const buf = fs.readFileSync(path.join(process.cwd(), "assets/year-review", file));
  return `data:${mime};base64,${buf.toString("base64")}`;
}

// Левые края колонок чисел на образце. Абсолютные координаты ниже
// считаются от внутреннего края рамки (2 px), отсюда «- 2» и left: 61.
const COLUMNS = [63, 433, 800];

export function renderYearReviewCard(card: YearReviewCard) {
  const id = knownArchetype(card.archetype);
  const stats = cardStats(card);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: C.bg,
          border: `2px solid ${C.line}`,
          fontFamily: "Golos Text",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset("mute-logo.svg", "image/svg+xml")} width={149} height={39} alt="" style={{ position: "absolute", left: 61, top: 48 }} />

        <div
          style={{
            position: "absolute",
            left: 61,
            top: 196,
            width: 580,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div style={{ display: "flex", fontSize: 30, color: C.secondary, lineHeight: 1.2 }}>
            {`${card.displayName} · Итоги ${card.year}`}
          </div>
          <div style={{ display: "flex", marginTop: 22, fontSize: 64, fontWeight: 600, color: C.text, lineHeight: 1.1, letterSpacing: -1 }}>
            {archetypeName(id)}
          </div>
        </div>

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset(`${id}.png`, "image/png")} width={462} height={308} alt="" style={{ position: "absolute", left: 673, top: 110 }} />

        <div style={{ position: "absolute", left: 61, top: 438, width: 1074, height: 2, background: C.line }} />

        {stats.map((s, i) => {
          const digits = digitsSvg(s.value, C.brand, 7);
          return (
            <div
              key={s.label}
              style={{ position: "absolute", left: COLUMNS[i] - 2, top: 473, display: "flex", flexDirection: "column" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={digits.src} width={digits.width} height={digits.height} alt="" />
              <div style={{ display: "flex", marginTop: 16, fontSize: 30, color: C.secondary, lineHeight: 1.2 }}>
                {s.label}
              </div>
            </div>
          );
        })}
      </div>
    ),
    { ...OG_SIZE, fonts: ogFonts() },
  );
}
