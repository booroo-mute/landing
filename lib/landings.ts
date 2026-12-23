import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { Locale } from "./i18n";

// Русские файлы лежат в content/landings, английские в content/en/landings.
const contentDir = (locale: Locale) =>
  path.join(process.cwd(), locale === "ru" ? "content/landings" : `content/${locale}/landings`);

/**
 * Посадочные под отдельные сценарии голосового чата (телефон, демонстрация
 * экрана, комнаты). Живут под /voice-chat/<slug>, чтобы читаться как один
 * раздел, а не как набор одинаковых страниц под разные запросы.
 */
export interface Landing {
  slug: string;
  title: string;
  /** Короткий заголовок для <title> и og:title (≤ 58 символов без « — Mute»); H1 остаётся title. */
  seoTitle?: string;
  description: string;
  date: string;
  updated?: string;
  /** Подпись в хлебных крошках, если title слишком длинный. */
  breadcrumb?: string;
  /** Иллюстрация страницы (первая картинка в тексте) и OG-картинка 1200×630. */
  image?: string;
  ogImage?: string;
  /** Связанные материалы для RelatedLinks ("blog/<slug>", "games/<slug>", …). */
  related?: string[];
  /** Только в английских файлах: слаг русской пары (для hreflang). */
  ru?: string;
  content: string;
}

export function getAllLandingSlugs(locale: Locale = "ru"): string[] {
  if (!fs.existsSync(contentDir(locale))) {
    return [];
  }

  return fs
    .readdirSync(contentDir(locale))
    .filter((fileName) => fileName.endsWith(".md"))
    .map((fileName) => fileName.replace(/\.md$/, ""));
}

export function getLandingBySlug(slug: string, locale: Locale = "ru"): Landing | null {
  const fullPath = path.join(contentDir(locale), `${slug}.md`);

  if (!fs.existsSync(fullPath)) {
    return null;
  }

  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);

  return {
    slug,
    title: data.title,
    seoTitle: data.seoTitle,
    description: data.description,
    date: data.date,
    updated: data.updated,
    breadcrumb: data.breadcrumb,
    image: data.image,
    ogImage: data.ogImage,
    related: Array.isArray(data.related) ? data.related : undefined,
    ru: typeof data.ru === "string" ? data.ru : undefined,
    content,
  };
}

export function getAllLandings(locale: Locale = "ru"): Landing[] {
  return getAllLandingSlugs(locale)
    .map((slug) => getLandingBySlug(slug, locale))
    .filter((landing): landing is Landing => landing !== null)
    .sort((a, b) => (a.slug > b.slug ? 1 : -1));
}
