/** Языки сайта: русский под корнем, английский под /en. */
export type Locale = "ru" | "en";

/**
 * Английская версия открыта поисковикам. Пока false: страницы под /en отдают
 * noindex, их нет в sitemap, на русских страницах нет hreflang и ссылки на
 * /en. Так незаконченную версию можно выкладывать вместе с остальным сайтом.
 */
export const EN_LIVE = false;

/** Внутренний путь для языка: "/download" → "/en/download", "/" → "/en". */
export function localePath(locale: Locale, path: string): string {
  if (locale === "ru") return path;
  return path === "/" ? "/en" : `/en${path}`;
}
