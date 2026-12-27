/**
 * Языки сайта: русский под корнем, перевод под /<язык>. Чтобы добавить язык,
 * его код вписывают сюда и в TRANSLATIONS; дальше компилятор покажет каждую
 * таблицу, которой не хватает строки (словарь, разметка, даты для sitemap).
 */
export type Locale = "ru" | "en" | "ja";

/** Язык перевода: любой, кроме русского. */
export type Translation = Exclude<Locale, "ru">;

/** Переводы в порядке, в котором они идут в hreflang, sitemap и футере. */
export const TRANSLATIONS: readonly Translation[] = ["en", "ja"];

/**
 * Английская версия открыта поисковикам (включена 13 декабря 2026). При false
 * страницы под /en отдают noindex, их нет в sitemap, на русских страницах нет
 * hreflang и ссылки на /en.
 * Тип boolean указан явно: с литералом `true` выражения вида
 * `...(!EN_LIVE && {...})` перестают компилироваться.
 */
export const EN_LIVE: boolean = true;

/**
 * Ссылка «English» в футере русских страниц, ведёт на /en. Включена
 * 22 декабря 2026, после итога опыта со ссылками: до этого у английской
 * версии было две внутренние ссылки с русских страниц. На английских
 * страницах ссылка на русскую версию есть и без этого флага.
 */
export const EN_LINK_ON_RU: boolean = true;

/**
 * Японская версия под /ja открыта поисковикам. Пока false, страницы под /ja
 * отдают noindex, их нет в sitemap и в hreflang, ссылок на них с других
 * языков нет.
 *
 * Выключена 27 декабря 2026 (была открыта с 23 декабря). В ночь на
 * 24 декабря Google опустил внутренние страницы сайта целиком, сразу после
 * того как за два дня добавилось 20 страниц, из них 11 японских. Страницы
 * по прямой ссылке открываются. Включать обратно только после возврата
 * позиций и по слову Алекса (docs, раздел 29).
 */
export const JA_LIVE: boolean = false;

/** Язык страницы для schema.org (inLanguage). */
export const LANGUAGE_TAG: Record<Locale, string> = { ru: "ru-RU", en: "en", ja: "ja" };

/** <title> с именем продукта: в русском тире исторически, в переводах «|». */
export function titleWithBrand(locale: Locale, title: string): string {
  return locale === "ru" ? `${title} — Mute` : `${title} | Mute`;
}

/** Открыт ли язык поисковикам. Русский открыт всегда. */
export function isLive(locale: Locale): boolean {
  const live: Record<Locale, boolean> = { ru: true, en: EN_LIVE, ja: JA_LIVE };
  return live[locale];
}

/** Внутренний путь для языка: "/download" → "/en/download", "/" → "/en". */
export function localePath(locale: Locale, path: string): string {
  if (locale === "ru") return path;
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}

/** Язык по пути страницы: "/en/download" → "en", "/download" → "ru". */
export function localeOfPath(path: string): Locale {
  return TRANSLATIONS.find((l) => path === `/${l}` || path.startsWith(`/${l}/`)) ?? "ru";
}

/**
 * Ссылка на главную каждого языка для переключателя в шапке и футере.
 * label написан на самом языке, short стоит в шапке.
 */
export const LANGUAGE_LINKS: Record<Locale, { href: string; label: string; short: string; hrefLang: string }> = {
  ru: { href: "/", label: "Русский", short: "RU", hrefLang: "ru" },
  en: { href: "/en", label: "English", short: "EN", hrefLang: "en" },
  ja: { href: "/ja", label: "日本語", short: "JA", hrefLang: "ja" },
};

/**
 * Разделы, которых на языке нет: ссылки в них ведут на английскую версию
 * (в тексте ссылки стоит пометка языка). Японской справки и инструкций по
 * установке нет, пока с /ja нет регистраций.
 */
const SECTIONS_IN_ENGLISH: Partial<Record<Locale, readonly string[]>> = {
  ja: ["/install", "/help"],
};

/** Как localePath, но для раздела без перевода отдаёт английский адрес. */
/**
 * Разделитель между куском фразы и ссылкой внутри неё. В японском слова
 * пишутся без пробелов, и пробел половинной ширины перед ссылкой выглядит
 * ошибкой.
 */
export function wordGap(locale: Locale): string {
  return locale === "ja" ? "" : " ";
}

export function sectionPath(locale: Locale, path: string): string {
  const missing = SECTIONS_IN_ENGLISH[locale]?.some((s) => path === s || path.startsWith(`${s}/`));
  return localePath(missing ? "en" : locale, path);
}

/**
 * На какие языки ссылается страница языка locale. Закрытый язык не
 * показывается нигде; на русских страницах ссылка на английскую версию
 * дополнительно ждёт флага EN_LINK_ON_RU.
 */
export function otherLanguages(locale: Locale): Locale[] {
  const all: Locale[] = ["ru", ...TRANSLATIONS];
  return all.filter((l) => {
    if (l === locale || !isLive(l) || !isLive(locale)) return false;
    if (locale === "ru" && l === "en") return EN_LINK_ON_RU;
    return true;
  });
}
