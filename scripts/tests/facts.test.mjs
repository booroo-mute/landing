// Факты о продукте живут в lib/facts.ts. Тест ловит две вещи, которые
// расходились по сайту до 17.11.2026: утверждения «push-to-talk нет» без
// уточнения про веб-версию и номера версий, вписанные руками вне lib/downloads.ts
// и постов о релизах.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const SCAN = ["app", "components", "lib", "content"];
const SKIP = new Set([path.join("lib", "downloads.ts"), path.join("lib", "facts.ts")]);

function* files(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) yield* files(p);
    else if (/\.(tsx?|mdx?|mjs)$/.test(e.name)) yield p;
  }
}
const sources = SCAN.flatMap((d) => [...files(path.join(root, d))])
  .map((p) => path.relative(root, p))
  .filter((p) => !SKIP.has(p));
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");

// JSX и markdown переносят фразу на следующую строку, поэтому перед проверкой
// пробелы и переводы строк схлопываются: 17.11.2026 «кнопки «говорить, пока
// нажата»» в списке «Чего в Mute нет» прошла мимо построчной проверки.
const flat = (p) => read(p).replace(/\s+/g, " ");

test("никто не пишет, что режима рации / push-to-talk нет (он есть в приложениях)", () => {
  const bad = /(push-to-talk|нажми и говори|режима? рации)[^.]{0,40}\b(нет|не предусмотрен|отсутствует)\b(?![^.]*веб)/iu;
  // 2.12.2026: ChatGPT пересказал «Чего в Mute нет: … режима рации в веб-версии»
  // как «нет push-to-talk». В списках отсутствующего режим рации не упоминаем
  // совсем, даже с оговоркой про веб.
  const missingList = /(Чего в Mute нет|в Mute нет)[^.]{0,200}(пока нажат|push-to-talk|нажми и говори|режима? рации)/iu;
  const hits = sources.filter((p) => bad.test(flat(p)) || missingList.test(flat(p)));
  assert.deepEqual(hits, [], `формулировки про отсутствие PTT: ${hits.join(", ")}`);
});

// Английская версия сайта (app/en, content/en, lib/ui/en.ts, lib/*.en.ts): те
// же факты, что на русском. Ловим утверждения, которых продукт не поддерживает.
// Проверка идёт по предложениям: отрицание в том же предложении снимает находку.
test("английские тексты не противоречат фактам о продукте", () => {
  const english = sources.filter(
    (p) => p.startsWith(path.join("app", "en") + path.sep) || p.startsWith(path.join("content", "en") + path.sep) || /\.en\.ts$/.test(p) || p === path.join("lib", "ui", "en.ts"),
  );
  const negated = /\b(no|not|never|without|isn't|aren't|doesn't|don't|can't|cannot)\b/i;
  const rules = [
    // Режим рации есть в приложениях; «нет» допустимо только про веб-версию.
    ["no push-to-talk", (x) => /\bno push[- ]to[- ]talk\b/i.test(x) && !/\b(web|browser)\b/i.test(x)],
    // Гостевого входа нет: аккаунт нужен и тому, кто звонит, и тому, кто принимает.
    ["вход без аккаунта", (x) => /\bno (sign[- ]?up|registration)\b|\bno account (is )?(needed|required|necessary)\b|\bwithout (signing up|registering|registration)\b/i.test(x)],
    // Сквозное шифрование не заявляется: слово допустимо только с отрицанием.
    ["end-to-end encryption как утверждение", (x) => /\bend[- ]to[- ]end encrypt/i.test(x) && !negated.test(x)],
    // Мобильные приложения в разработке и не выпущены: магазины упоминаем
    // только с отрицанием.
    ["мобильное приложение", (x) => /\b(app store|google play|rustore)\b/i.test(x) && !negated.test(x)],
    // Замеров задержки и памяти нет: числовое и сравнительное превосходство не заявляем.
    ["обещание пинга или задержки", (x) => /\b(low(er|est)?|zero|no|minimal) (latency|ping|lag)\b/i.test(x)],
  ];
  const hits = [];
  for (const p of english) {
    for (const sentence of flat(p).split(/(?<=[.!?])\s+/)) {
      for (const [label, bad] of rules) {
        if (bad(sentence)) hits.push(`${p}: ${label}: «${sentence.slice(0, 140)}»`);
      }
    }
  }
  assert.deepEqual(hits, [], hits.join("\n"));
});

test("номера версий приложений не вписаны руками вне lib/downloads.ts и релизов", () => {
  const version = /\b(?:версия|version|v)\s*1\.\d+\.\d+\b/iu;
  const hits = sources
    .filter((p) => !p.startsWith(path.join("content", "releases")) && !p.startsWith(path.join("content", "blog")))
    .filter((p) => version.test(read(p)));
  assert.deepEqual(hits, [], `захардкоженные версии: ${hits.join(", ")}`);
});

test("lib/facts.ts согласован с lib/downloads.ts и имеет дату сверки", async () => {
  const facts = read(path.join("lib", "facts.ts"));
  assert.match(facts, /lastReviewed: "\d{4}-\d{2}-\d{2}"/);
  assert.match(facts, /versions: DOWNLOAD_CONFIG\.versions/);
  const missing = facts.slice(facts.indexOf("MISSING_LINES"));
  assert.doesNotMatch(missing, /push-to-talk|рации/iu, "режим рации не должен стоять в списке «чего нет»");
});

// 17.12.2026: в поиске и у ИИ-ассистентов спрашивают «он безопасен?» и «mute
// android». Ответы в FAQ не должны обещать больше, чем есть: установщик для
// Windows не подписан сертификатом, мобильные приложения не выпущены.
test("FAQ про безопасность и телефоны не обещает лишнего", () => {
  for (const [file, safe, phone] of [
    [path.join("lib", "faq.ts"), "Безопасно ли скачивать Mute?", "Есть ли Mute на Android и iPhone?"],
    [path.join("lib", "faq.en.ts"), "Is Mute safe to download?", "Is there a Mute app for Android or iPhone?"],
  ]) {
    const src = flat(file);
    const answer = (q) => {
      const at = src.indexOf(`question: "${q}"`);
      assert.notEqual(at, -1, `${file}: нет вопроса «${q}»`);
      return src.slice(at, src.indexOf("question:", at + 10) === -1 ? undefined : src.indexOf("question:", at + 10));
    };
    assert.match(answer(safe), /пока не подписан сертификатом|no code-signing certificate yet/, `${file}: про подпись установщика для Windows`);
    assert.doesNotMatch(answer(safe), /без вирусов|нет вирусов|virus[- ]free|100 ?%/iu, `${file}: гарантий «без вирусов» не даём`);
    assert.match(answer(phone), /в разработке|in development/, `${file}: мобильные приложения в разработке`);
    assert.doesNotMatch(answer(phone), /скачать в|доступн[оы] в|available (on|in) the/iu, `${file}: приложения в магазинах не заявляем`);
  }
});

// 23.12.2026: аудит нашёл четыре разных определения продукта (главная, JSON-LD,
// llms.txt, веб-приложение). Определение одно, в lib/facts.ts и lib/facts.en.ts;
// каждая поверхность подставляет константу, а не пишет свою фразу.
test("определение продукта одно и подставлено из lib/facts", () => {
  const facts = read(path.join("lib", "facts.ts"));
  const tagline = facts.match(/PRODUCT_TAGLINE = "([^"]+)"/)?.[1];
  assert.ok(tagline, "в lib/facts.ts нет PRODUCT_TAGLINE");
  assert.match(facts, /PRODUCT_DEFINITION = `Mute \(mute\.ac\) это \$\{PRODUCT_TAGLINE\}`/, "определение начинается со связки «Mute (mute.ac)»");
  assert.doesNotMatch(tagline, /[.—]/u, "без точки в конце и без тире");
  const en = read(path.join("lib", "facts.en.ts")).match(/PRODUCT_DEFINITION_EN = "([^"]+)"/)?.[1];
  assert.match(en ?? "", /^Mute \(mute\.ac\) is /, "английское определение начинается с «Mute (mute.ac) is»");

  for (const [file, name] of [
    [path.join("lib", "schema.ts"), "PRODUCT_DEFINITION"],
    [path.join("lib", "schema.ts"), "PRODUCT_DEFINITION_EN"],
    [path.join("app", "llms.txt", "route.ts"), "PRODUCT_DEFINITION"],
    [path.join("app", "llms.txt", "route.ts"), "PRODUCT_DEFINITION_EN"],
    [path.join("app", "llms-full.txt", "route.ts"), "PRODUCT_DEFINITION"],
    [path.join("app", "en", "llms.txt", "route.ts"), "PRODUCT_DEFINITION_EN"],
    [path.join("app", "(ru)", "about", "page.tsx"), "PRODUCT_DEFINITION"],
    [path.join("app", "en", "about", "page.tsx"), "PRODUCT_DEFINITION_EN"],
  ]) {
    assert.match(read(file), new RegExp(`\\$?\\{${name}\\}`), `${file}: определение не подставлено из ${name}`);
  }
  // Прежние формулировки определения не возвращаются в разметку и llms.
  for (const file of [path.join("lib", "schema.ts"), path.join("app", "llms.txt", "route.ts"), path.join("app", "llms-full.txt", "route.ts")]) {
    assert.doesNotMatch(flat(file), /Mute — бесплатный голосовой чат для геймеров|Голосовой чат для геймеров — российский аналог/u, `${file}: старое определение`);
  }
});
