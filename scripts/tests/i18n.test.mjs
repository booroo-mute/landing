// Пары «русская страница ↔ английская». Источник пар: STATIC_PAIRS в
// lib/alternates.ts и поле `ru` во frontmatter файлов content/en. Тест ловит
// английскую страницу без русской пары (hreflang указал бы в никуда) и
// страницу под app/en, которую забыли внести в таблицу.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const exists = (...p) => fs.existsSync(path.join(root, ...p));
const read = (...p) => fs.readFileSync(path.join(root, ...p), "utf8");

const table = read("lib", "alternates.ts").match(/STATIC_PAIRS[^=]*=\s*\{([\s\S]*?)\};/)[1];
const pairs = [...table.matchAll(/"([^"]+)":\s*"([^"]+)"/g)].map((m) => ({ ru: m[1], en: m[2] }));

const pageFile = (base, route) => path.join("app", base, ...route.split("/").filter(Boolean), "page.tsx");

test("у каждой пары из STATIC_PAIRS есть обе страницы", () => {
  assert.ok(pairs.length >= 9, "таблица пар не разобралась");
  for (const { ru, en } of pairs) {
    assert.ok(exists(pageFile("(ru)", ru)), `нет русской страницы для ${ru}`);
    assert.ok(en === "/en" || en.startsWith("/en/"), `английский путь вне /en: ${en}`);
    assert.ok(exists(pageFile("en", en.replace(/^\/en/, ""))), `нет английской страницы для ${en}`);
  }
});

test("каждая статическая страница под app/en внесена в STATIC_PAIRS", () => {
  const found = [];
  const walk = (dir, route) => {
    for (const e of fs.readdirSync(path.join(root, dir), { withFileTypes: true })) {
      if (e.isDirectory()) {
        // Динамические сегменты ([slug], [...rest]) парами управляет frontmatter.
        if (!e.name.startsWith("[")) walk(path.join(dir, e.name), `${route}/${e.name}`);
      } else if (e.name === "page.tsx") found.push(route || "/en");
    }
  };
  walk(path.join("app", "en"), "/en");
  const known = new Set(pairs.map((p) => p.en));
  assert.deepEqual(found.filter((r) => !known.has(r)), [], "страницы без пары в lib/alternates.ts");
});

test("у каждого файла content/en есть русская пара, и пары не повторяются", () => {
  for (const section of ["landings", "help", "install"]) {
    const dir = path.join("content", "en", section);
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
});
