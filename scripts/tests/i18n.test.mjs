// Группы «русская страница и её переводы». Источник: STATIC_PAGES в
// lib/alternates.ts и поле `ru` во frontmatter файлов content/<язык>. Тест
// ловит перевод без русской пары (hreflang указал бы в никуда) и страницу
// под app/<язык>, которую забыли внести в таблицу.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const exists = (...p) => fs.existsSync(path.join(root, ...p));
const read = (...p) => fs.readFileSync(path.join(root, ...p), "utf8");

const table = read("lib", "alternates.ts").match(/STATIC_PAGES[^=]*=\s*\{([\s\S]*?)\};/)[1];
const pages = [...table.matchAll(/"([^"]+)":\s*\[([^\]]*)\]/g)].map((m) => ({
  ru: m[1],
  locales: [...m[2].matchAll(/"([a-z]{2})"/g)].map((x) => x[1]),
}));
const TRANSLATIONS = [...read("lib", "i18n.ts").match(/TRANSLATIONS[^=]*=\s*\[([^\]]*)\]/)[1].matchAll(/"([a-z]{2})"/g)].map((x) => x[1]);

const pageFile = (base, route) => path.join("app", base, ...route.split("/").filter(Boolean), "page.tsx");

test("у каждой страницы из STATIC_PAGES есть русский файл и файл каждого перевода", () => {
  assert.ok(pages.length >= 9, "таблица страниц не разобралась");
  assert.ok(TRANSLATIONS.length >= 1, "список TRANSLATIONS не разобрался");
  for (const { ru, locales } of pages) {
    assert.ok(exists(pageFile("(ru)", ru)), `нет русской страницы для ${ru}`);
    assert.ok(locales.length >= 1, `у ${ru} не указан ни один перевод`);
    for (const locale of locales) {
      assert.ok(TRANSLATIONS.includes(locale), `${ru}: языка ${locale} нет в TRANSLATIONS`);
      assert.ok(exists(pageFile(locale, ru)), `нет страницы ${locale} для ${ru}`);
    }
  }
});

test("каждая статическая страница перевода внесена в STATIC_PAGES", () => {
  for (const locale of TRANSLATIONS) {
    const found = [];
    const walk = (dir, route) => {
      for (const e of fs.readdirSync(path.join(root, dir), { withFileTypes: true })) {
        if (e.isDirectory()) {
          // Динамические сегменты ([slug], [...rest]) группирует frontmatter.
          if (!e.name.startsWith("[")) walk(path.join(dir, e.name), `${route}/${e.name}`);
        } else if (e.name === "page.tsx") found.push(route || "/");
      }
    };
    walk(path.join("app", locale), "");
    const known = new Set(pages.filter((p) => p.locales.includes(locale)).map((p) => p.ru));
    assert.deepEqual(found.filter((r) => !known.has(r)), [], `страницы ${locale} без строки в lib/alternates.ts`);
  }
});

test("у каждого файла content/<язык> есть русская пара, и пары не повторяются", () => {
  for (const locale of TRANSLATIONS) {
    for (const section of ["landings", "help", "install"]) {
      const dir = path.join("content", locale, section);
      if (!exists(dir)) continue;
      const seen = new Map();
      for (const file of fs.readdirSync(path.join(root, dir)).filter((f) => f.endsWith(".md"))) {
        const m = read(dir, file).match(/^ru:\s*"?([^"\n]+)"?\s*$/m);
        assert.ok(m, `${dir}/${file}: нет поля ru во frontmatter`);
        const ru = m[1].trim();
        assert.ok(exists("content", section, `${ru}.md`), `${dir}/${file}: русского файла ${section}/${ru}.md нет`);
        assert.ok(!seen.has(ru), `${dir}/${file}: пара ${ru} уже занята файлом ${seen.get(ru)}`);
        seen.set(ru, file);
      }
    }
  }
});

// 23.12.2026: бегущая строка на /ja набрана пиксельным DotGothic16, в сабсете
// которого есть кана и только иероглифы из самих фраз. Новый иероглиф без
// пересборки шрифта показался бы системным гротеском посреди пиксельных.
test("иероглифы японской бегущей строки есть в сабсете пиксельного шрифта", () => {
  const ui = fs.readFileSync(path.join(root, "lib", "ui", "ja.ts"), "utf8");
  const marquee = ui.match(/marquee:\s*\[([^\]]*)\]/)?.[1];
  assert.ok(marquee, "в lib/ui/ja.ts не найден info.marquee");
  const inSubset = new Set(fs.readFileSync(path.join(root, "scripts", "ja-marquee-font.chars.txt"), "utf8").trim());
  const missing = [...new Set(marquee.match(/[\u3400-\u9FFF々]/gu) ?? [])].filter((c) => !inSubset.has(c));
  assert.deepEqual(missing, [], `нет в сабсете: ${missing.join("")}; запустите scripts/subset-ja-marquee-font.sh`);
  assert.ok(fs.existsSync(path.join(root, "public", "fonts", "DotGothic16-ja.woff2")), "нет public/fonts/DotGothic16-ja.woff2");
});
