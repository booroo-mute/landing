#!/usr/bin/env bash
# Пиксельный японский шрифт бегущей строки на /ja: сабсет DotGothic16
# (Fontworks, SIL OFL 1.1, текст лицензии в public/fonts/DotGothic16-OFL.txt).
# Полный файл весит 2 МБ, поэтому в сабсет идут хирагана, катакана, японская
# пунктуация и только те иероглифы, что стоят в info.marquee в lib/ui/ja.ts.
#
# Поменяли фразы бегущей строки: запустите скрипт заново. Список знаков
# сабсета лежит в scripts/ja-marquee-font.chars.txt, и тест
# scripts/tests/i18n.test.mjs падает, если во фразах появился иероглиф не из
# списка (он показался бы обычным системным шрифтом посреди пиксельных).
#
# Требуется fontTools + brotli:  python3 -m venv .venv && .venv/bin/pip install fonttools brotli
# Полный шрифт: https://github.com/google/fonts/tree/main/ofl/dotgothic16
# Запуск: scripts/subset-ja-marquee-font.sh <путь к DotGothic16-Regular.ttf>
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SRC="${1:?путь к полному DotGothic16-Regular.ttf}"
PYFTSUBSET="${PYFTSUBSET:-pyftsubset}"
CHARS="$ROOT/scripts/ja-marquee-font.chars.txt"
OUT="$ROOT/public/fonts/DotGothic16-ja.woff2"

# Иероглифы из фраз бегущей строки, по одному разу, в порядке кодов.
node -e '
const fs = require("fs");
const src = fs.readFileSync(process.argv[1], "utf8");
const m = src.match(/marquee:\s*\[([^\]]*)\]/);
if (!m) { console.error("в lib/ui/ja.ts не найден info.marquee"); process.exit(1); }
const kanji = [...new Set(m[1].match(/[\u3400-\u9FFF々]/gu) ?? [])].sort();
fs.writeFileSync(process.argv[2], kanji.join("") + "\n");
' "$ROOT/lib/ui/ja.ts" "$CHARS"

# U+3000-303F пунктуация, U+3040-309F хирагана, U+30A0-30FF катакана,
# U+FF01-FF5E полноширинные знаки и латиница. Латиницы и цифр половинной
# ширины в сабсете нет: их и значки рисует OffBit.
"$PYFTSUBSET" "$SRC" \
  --unicodes="U+3000-303F,U+3040-309F,U+30A0-30FF,U+FF01-FF5E" \
  --text-file="$CHARS" \
  --layout-features='' \
  --flavor=woff2 \
  --no-hinting \
  --no-notdef-outline \
  --output-file="$OUT"
ls -la "$OUT"
echo "иероглифы в сабсете: $(cat "$CHARS")"
