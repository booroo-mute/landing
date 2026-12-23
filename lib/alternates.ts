import type { Metadata } from "next";
import { TRANSLATIONS, isLive, localeOfPath, localePath, type Translation } from "./i18n";
import { getAllLandings } from "./landings";
import { getAllHelpArticles } from "./help";
import { getAllInstallGuides } from "./install";

// Группы «русская страница и её переводы»: один источник для hreflang в
// метаданных, для sitemap и для теста scripts/tests/i18n.test.mjs. Модуль
// читает content/<язык> через загрузчики, поэтому он только для сервера;
// клиентским компонентам хватает lib/i18n.ts.

/**
 * Страницы с текстом в TSX: русский путь и языки, на которых у страницы есть
 * перевод. Путь перевода всегда тот же под /<язык>: "/download" → "/en/download".
 */
export const STATIC_PAGES: Record<string, readonly Translation[]> = {
  "/": ["en", "ja"],
  "/download": ["en", "ja"],
  "/voice-chat": ["en", "ja"],
  "/about": ["en", "ja"],
  "/mic-test": ["en", "ja"],
  "/install": ["en"],
  "/help": ["en"],
  "/privacy": ["en", "ja"],
  "/terms": ["en", "ja"],
  "/delete-account": ["en", "ja"],
};

export interface PageGroup {
  /** Русский путь. */
  ru: string;
  /** Пути переводов по языкам; языка нет, если страница на него не переведена. */
  paths: Partial<Record<Translation, string>>;
  /** Дата последней правки перевода, если она известна из frontmatter. */
  updated: Partial<Record<Translation, string>>;
}

/** Все группы: статические и из content/<язык> (поле `ru` во frontmatter). */
export function allGroups(): PageGroup[] {
  const groups = new Map<string, PageGroup>();
  const group = (ru: string): PageGroup => {
    let g = groups.get(ru);
    if (!g) {
      g = { ru, paths: {}, updated: {} };
      groups.set(ru, g);
    }
    return g;
  };

  for (const [ru, locales] of Object.entries(STATIC_PAGES)) {
    for (const locale of locales) group(ru).paths[locale] = localePath(locale, ru);
  }

  const fromContent = (
    locale: Translation,
    items: Array<{ slug: string; ru?: string; date?: string; updated?: string }>,
    base: string,
  ) => {
    for (const item of items) {
      if (!item.ru) continue;
      const g = group(`${base}/${item.ru}`);
      g.paths[locale] = localePath(locale, `${base}/${item.slug}`);
      g.updated[locale] = item.updated ?? item.date;
    }
  };
  // Порядок разделов задаёт порядок записей в sitemap.
  for (const locale of TRANSLATIONS) fromContent(locale, getAllLandings(locale), "/voice-chat");
  for (const locale of TRANSLATIONS) fromContent(locale, getAllHelpArticles(locale), "/help");
  for (const locale of TRANSLATIONS) fromContent(locale, getAllInstallGuides(locale), "/install");

  return [...groups.values()];
}

/**
 * Набор hreflang для страницы (подходит путь на любом языке) или undefined,
 * если у страницы нет открытых переводов либо её собственный язык ещё закрыт.
 * В набор входят только открытые языки. x-default указывает на русский
 * адрес: посетителю из СНГ с интерфейсом поиска на языке, которого у сайта
 * нет, по-прежнему показывается русская страница.
 */
export function languagesFor(path: string): Record<string, string> | undefined {
  if (!isLive(localeOfPath(path))) return undefined;
  const g = allGroups().find((x) => x.ru === path || Object.values(x.paths).includes(path));
  if (!g) return undefined;
  const live = TRANSLATIONS.filter((l) => g.paths[l] && isLive(l));
  if (live.length === 0) return undefined;
  const languages: Record<string, string> = { ru: g.ru };
  for (const l of live) languages[l] = g.paths[l] as string;
  languages["x-default"] = g.ru;
  return languages;
}

/**
 * alternates для metadata страницы: canonical на себя и hreflang открытых
 * языковых версий. Пока переводы закрыты, результат тот же, что у
 * `{ canonical: path }`.
 */
export function pageAlternates(path: string): NonNullable<Metadata["alternates"]> {
  const languages = languagesFor(path);
  return { canonical: path, ...(languages && { languages }) };
}
