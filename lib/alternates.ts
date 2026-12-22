import type { Metadata } from "next";
import { EN_LIVE } from "./i18n";
import { getAllLandings } from "./landings";
import { getAllHelpArticles } from "./help";
import { getAllInstallGuides } from "./install";

// Пары «русская страница ↔ английская»: один источник для hreflang в
// метаданных, для sitemap и для теста scripts/tests/i18n.test.mjs. Модуль
// читает content/en через загрузчики, поэтому он только для сервера;
// клиентским компонентам хватает lib/i18n.ts.

/** Страницы с текстом в TSX: русский путь → английский. */
export const STATIC_PAIRS: Record<string, string> = {
  "/": "/en",
  "/download": "/en/download",
  "/voice-chat": "/en/voice-chat",
  "/about": "/en/about",
  "/mic-test": "/en/mic-test",
  "/install": "/en/install",
  "/help": "/en/help",
  "/privacy": "/en/privacy",
  "/terms": "/en/terms",
  "/delete-account": "/en/delete-account",
};

export interface PagePair {
  ru: string;
  en: string;
  /** Дата последней правки английской страницы, если она известна из frontmatter. */
  enUpdated?: string;
}

/** Все пары: статические и из content/en (поле `ru` во frontmatter). */
export function allPairs(): PagePair[] {
  const fromContent = (
    items: Array<{ slug: string; ru?: string; date?: string; updated?: string }>,
    base: string,
  ): PagePair[] =>
    items
      .filter((item) => item.ru)
      .map((item) => ({
        ru: `${base}/${item.ru}`,
        en: `/en${base}/${item.slug}`,
        enUpdated: item.updated ?? item.date,
      }));

  return [
    ...Object.entries(STATIC_PAIRS).map(([ru, en]) => ({ ru, en })),
    ...fromContent(getAllLandings("en"), "/voice-chat"),
    ...fromContent(getAllHelpArticles("en"), "/help"),
    ...fromContent(getAllInstallGuides("en"), "/install"),
  ];
}

/**
 * Набор hreflang для страницы (подходит и русский, и английский путь) или
 * undefined, если пары нет. x-default указывает на русский адрес: посетителю
 * из СНГ с интерфейсом поиска не на русском и не на английском по-прежнему
 * показывается русская страница.
 */
export function languagesFor(path: string): Record<string, string> | undefined {
  const pair = allPairs().find((p) => p.ru === path || p.en === path);
  if (!pair) return undefined;
  return { ru: pair.ru, en: pair.en, "x-default": pair.ru };
}

/**
 * alternates для metadata страницы: canonical на себя и, когда английская
 * версия открыта (EN_LIVE), hreflang обеих версий. Пока флаг выключен,
 * результат тот же, что у `{ canonical: path }`.
 */
export function pageAlternates(path: string): NonNullable<Metadata["alternates"]> {
  const languages = EN_LIVE ? languagesFor(path) : undefined;
  return { canonical: path, ...(languages && { languages }) };
}
