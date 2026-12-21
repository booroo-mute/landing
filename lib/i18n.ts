/** Языки сайта: русский под корнем, английский под /en. */
export type Locale = "ru" | "en";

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

/** Внутренний путь для языка: "/download" → "/en/download", "/" → "/en". */
export function localePath(locale: Locale, path: string): string {
  if (locale === "ru") return path;
  return path === "/" ? "/en" : `/en${path}`;
}
