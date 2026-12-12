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
 * Ссылка «English» в футере русских страниц. Выключена до 22 декабря 2026:
 * в этот день по Search Console подводится итог опыта со ссылками, и новая
 * сквозная ссылка до этой даты смешала бы результат. На английских страницах
 * ссылка на русскую версию есть и без этого флага.
 */
export const EN_LINK_ON_RU: boolean = false;

/** Внутренний путь для языка: "/download" → "/en/download", "/" → "/en". */
export function localePath(locale: Locale, path: string): string {
  if (locale === "ru") return path;
  return path === "/" ? "/en" : `/en${path}`;
}
