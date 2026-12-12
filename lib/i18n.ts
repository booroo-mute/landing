/** Языки сайта: русский под корнем, английский под /en. */
export type Locale = "ru" | "en";

/**
 * Английская версия открыта поисковикам. Пока false: страницы под /en отдают
 * noindex, их нет в sitemap, на русских страницах нет hreflang и ссылки на
 * /en. Так незаконченную версию можно выкладывать вместе с остальным сайтом.
 * Тип boolean указан явно: с литералом `true` выражения вида
 * `...(!EN_LIVE && {...})` перестают компилироваться.
 */
export const EN_LIVE: boolean = false;

/** Внутренний путь для языка: "/download" → "/en/download", "/" → "/en". */
export function localePath(locale: Locale, path: string): string {
  if (locale === "ru") return path;
  return path === "/" ? "/en" : `/en${path}`;
}
