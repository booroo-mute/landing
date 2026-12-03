/**
 * Пиксельные цифры 5 × 7 для OG-карточки «Итогов», как в приложении
 * (копия таблицы из webclient/src/features/yearReview/pixelDigits.js).
 * Satori рисует их как <img> со встроенным SVG: квадраты без сглаживания.
 */

const GLYPHS: Record<string, string[]> = {
  0: ["01110", "10001", "10011", "10101", "11001", "10001", "01110"],
  1: ["00100", "01100", "00100", "00100", "00100", "00100", "01110"],
  2: ["01110", "10001", "00001", "00010", "00100", "01000", "11111"],
  3: ["11111", "00010", "00100", "00010", "00001", "10001", "01110"],
  4: ["00010", "00110", "01010", "10010", "11111", "00010", "00010"],
  5: ["11111", "10000", "11110", "00001", "00001", "10001", "01110"],
  6: ["00110", "01000", "10000", "11110", "10001", "10001", "01110"],
  7: ["11111", "00001", "00010", "00100", "01000", "01000", "01000"],
  8: ["01110", "10001", "10001", "01110", "10001", "10001", "01110"],
  9: ["01110", "10001", "10001", "01111", "00001", "00010", "01100"],
  "+": ["00000", "00100", "00100", "11111", "00100", "00100", "00000"],
};

/** Ширина числа в «точках»: 5 на цифру и 1 между цифрами. */
export const digitUnits = (text: string) => text.length * 6 - 1;

/** data:-URI SVG с числом; `dot` — размер точки в пикселях. */
export function digitsSvg(value: number | string, color: string, dot: number) {
  const text = String(value);
  const units = digitUnits(text);
  const path = Array.from(text)
    .flatMap((ch, i) =>
      (GLYPHS[ch] ?? []).flatMap((row, y) =>
        Array.from(row, (bit, x) => (bit === "1" ? `M${i * 6 + x} ${y}h1v1h-1z` : "")),
      ),
    )
    .join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${units} 7" width="${units * dot}" height="${7 * dot}" shape-rendering="crispEdges"><path fill="${color}" d="${path}"/></svg>`;
  return { src: `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`, width: units * dot, height: 7 * dot };
}
