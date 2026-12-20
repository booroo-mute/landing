import fs from "fs";
import path from "path";
import { ImageResponse } from "next/og";
import { OG_SIZE, loadFont } from "@/lib/ogImage";
import { archetypeName, cardRows, knownArchetype, type CardRowIcon, type YearReviewCard } from "@/lib/yearReview";

/**
 * Карточка «Итогов» 1200 × 630 для превью в мессенджерах: та же, что в окне
 * «Поделиться» и на последнем слайде в приложении. Образец — компонент
 * ShareCard вебклиента (src/features/yearReview/YearReviewEntry.js) и его
 * стили .share-* в YearReview.module.css. Размеры взяты оттуда при ширине
 * карточки 600 px, где её шрифты достигают своего максимума, и удвоены.
 *
 * Satori не умеет grid и clip-path, поэтому колонки собраны на flex,
 * а ступеньки углов нарисованы прямоугольниками поверх.
 *
 * Картинки рангов лежат в assets/year-review уже в размере карточки
 * (432 × 288, увеличены из 192 × 128 без сглаживания через ffmpeg
 * flags=neighbor из webclient/src/features/yearReview/art/archetypes):
 * Satori масштабирует картинки со сглаживанием и размыл бы пиксель-арт.
 */

const C = {
  /** Ночь вокруг карточки (--yr-cover-night): видна только в углах. */
  night: "#121C36",
  /** Сама карточка (--yr-card). */
  card: "#1C2748",
  line: "#494B4A",
  text: "#F3F9F5",
  secondary: "#898C8A",
  brand: "#B5EF77",
};

const PAD = 60;
const ART = { width: 432, height: 288 };
const ICON = 36;

function dataUri(svg: string) {
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}

function asset(file: string, mime: string) {
  const buf = fs.readFileSync(path.join(process.cwd(), "assets/year-review", file));
  return `data:${mime};base64,${buf.toString("base64")}`;
}

// Иконки строк, как в вебклиенте (PixelClock, PixelPhone, PixelDice
// в src/components/ui/Icon/IconRegistry.js), сетка 24 × 24.
const rects = (list: number[][]) => list.map(([x, y, w, h]) => `M${x} ${y}h${w}v${h}h${-w}z`).join("");
const ICON_PATHS: Record<CardRowIcon, string> = {
  clock:
    "M18 22H6v-2h12v2ZM6 20H4v-2h2v2Zm14 0h-2v-2h2v2ZM4 18H2V6h2v12Zm18 0h-2V6h2v12Zm-5-1h-2v-2h2v2Zm-2-2h-2v-2h2v2Zm-2-2h-2V6h2v7ZM6 6H4V4h2v2Zm14 0h-2V4h2v2Zm-2-2H6V2h12v2Z",
  phone: rects([
    [4, 1, 5, 2], [9, 3, 2, 4], [7, 7, 2, 4], [4, 12, 2, 2], [2, 3, 2, 9], [9, 11, 2, 2], [11, 13, 2, 2],
    [13, 15, 4, 2], [17, 13, 4, 2], [21, 15, 2, 5], [6, 14, 2, 2], [8, 16, 2, 2], [10, 18, 2, 2], [12, 20, 9, 2],
  ]),
  dice: rects([
    [1, 9, 14, 2], [1, 11, 2, 10], [1, 21, 14, 2], [13, 11, 2, 10], [5, 17, 2, 2], [9, 13, 2, 2], [9, 5, 2, 2],
    [11, 3, 2, 2], [13, 1, 2, 2], [15, 1, 2, 2], [17, 3, 2, 2], [19, 5, 2, 2], [19, 11, 2, 2], [17, 13, 2, 2],
    [21, 7, 2, 4], [14, 5, 2, 2], [17, 8, 2, 2],
  ]),
};

function iconSrc(icon: CardRowIcon) {
  return dataUri(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="${ICON}" height="${ICON}" shape-rendering="crispEdges"><path fill="${C.text}" d="${ICON_PATHS[icon]}"/></svg>`,
  );
}

/**
 * Углы «пиксельными ступеньками», как clip-path в вебклиенте: четверть круга
 * в четыре шага, строки с отступом 4, 2, 1, 1 шага. Рисуем то, что clip-path
 * срезал бы, цветом фона под блоком. Возвращает массив, а не компонент
 * с фрагментом: фрагмент Satori считает блоком, и absolute отсчитывался бы от него.
 */
function pixelCorners({ width, height }: { width: number; height: number }, step: number, color: string) {
  const notch = [
    { x: 0, y: 0, w: 4 * step, h: step },
    { x: 0, y: step, w: 2 * step, h: step },
    { x: 0, y: 2 * step, w: step, h: 2 * step },
  ];
  const corners = [
    { right: false, bottom: false },
    { right: true, bottom: false },
    { right: false, bottom: true },
    { right: true, bottom: true },
  ];
  return corners.flatMap((corner, c) =>
    notch.map((r, i) => (
      <div
        key={`${c}-${i}`}
        style={{
          position: "absolute",
          left: corner.right ? width - r.x - r.w : r.x,
          top: corner.bottom ? height - r.y - r.h : r.y,
          width: r.w,
          height: r.h,
          background: color,
        }}
      />
    )),
  );
}

/**
 * Manrope, как в приложении. Остальные шрифты подхватывают знаки, которых
 * в Manrope нет: Golos Text — казахские буквы, Noto Sans — грузинские и
 * армянские (эти языки есть в приложении, и имена на них тоже).
 */
function cardFonts() {
  const font = (name: string, file: string, weight: 400 | 500 | 600 | 700) => ({
    name,
    data: loadFont(file),
    weight,
    style: "normal" as const,
  });
  return [
    font("Manrope", "Manrope-500.ttf", 500),
    font("Manrope", "Manrope-600.ttf", 600),
    font("Manrope", "Manrope-700.ttf", 700),
    font("Golos Text", "GolosText-400.ttf", 400),
    font("Golos Text", "GolosText-600.ttf", 600),
    font("Noto Sans Georgian", "NotoSansGeorgian-600.ttf", 600),
    font("Noto Sans Armenian", "NotoSansArmenian-600.ttf", 600),
  ];
}

export function renderYearReviewCard(card: YearReviewCard) {
  const id = knownArchetype(card.archetype);
  const rows = cardRows(card);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          position: "relative",
          padding: PAD,
          background: C.card,
          color: C.text,
          fontFamily: "Manrope, Golos Text, Noto Sans Georgian, Noto Sans Armenian",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", flexGrow: 1, flexShrink: 1, flexBasis: 0, minWidth: 0, marginRight: PAD }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset("mute-logo.svg", "image/svg+xml")} width={132} height={35} alt="" />

          <div style={{ display: "flex", marginTop: 29, fontSize: 60, fontWeight: 700, lineHeight: "69px" }}>
            {archetypeName(id)}
          </div>

          {/* Длинное имя обрезается, «· Итоги 2026» остаётся целиком. */}
          <div style={{ display: "flex", marginTop: 7, marginBottom: 31, fontSize: 28, fontWeight: 600, lineHeight: "34px", color: C.secondary }}>
            <div style={{ display: "block", flexShrink: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              {card.displayName}
            </div>
            <div style={{ display: "flex", flexShrink: 0, whiteSpace: "pre" }}>{` · Итоги ${card.year}`}</div>
          </div>

          {rows.map((row) => (
            <div
              key={row.icon}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                paddingTop: 22,
                paddingBottom: 22,
                borderTop: `2px solid ${C.line}`,
                fontSize: 31,
                fontWeight: 500,
                lineHeight: "40px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", flexShrink: 0 }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={iconSrc(row.icon)} width={ICON} height={ICON} alt="" style={{ marginRight: 14 }} />
                {row.label}
              </div>
              <div
                style={{
                  display: "block",
                  flexShrink: 1,
                  minWidth: 0,
                  marginLeft: 24,
                  textAlign: "right",
                  color: C.brand,
                  lineClamp: 2,
                }}
              >
                {row.value}
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", position: "relative", flexShrink: 0, ...ART }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset(`${id}.png`, "image/png")} width={ART.width} height={ART.height} alt="" />
          {pixelCorners(ART, 4, C.card)}
        </div>

        {pixelCorners(OG_SIZE, 8, C.night)}
      </div>
    ),
    { ...OG_SIZE, fonts: cardFonts() },
  );
}
