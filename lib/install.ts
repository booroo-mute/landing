import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { Locale } from "./i18n";

// Русские файлы лежат в content/install, английские в content/en/install.
const contentDir = (locale: Locale) =>
  path.join(process.cwd(), locale === "ru" ? "content/install" : `content/${locale}/install`);

export interface InstallGuide {
  slug: string;
  title: string;
  seoTitle?: string;
  description?: string;
  date?: string;
  updated?: string;
  /** Связанные материалы для RelatedLinks ("blog/<slug>", "games/<slug>", …). */
  related?: string[];
  /** Только в английских файлах: слаг русской пары (для hreflang). */
  ru?: string;
  content: string;
}

export function getInstallGuideBySlug(slug: string, locale: Locale = "ru"): InstallGuide | null {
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
    related: Array.isArray(data.related) ? data.related : undefined,
    ru: typeof data.ru === "string" ? data.ru : undefined,
    content,
  };
}

export function getAllInstallSlugs(locale: Locale = "ru"): string[] {
  if (!fs.existsSync(contentDir(locale))) {
    return [];
  }

  const fileNames = fs.readdirSync(contentDir(locale));

  return fileNames
    .filter((fileName) => fileName.endsWith(".md"))
    .map((fileName) => fileName.replace(/\.md$/, ""));
}

export function getAllInstallGuides(locale: Locale = "ru"): InstallGuide[] {
  return getAllInstallSlugs(locale)
    .map((slug) => getInstallGuideBySlug(slug, locale))
    .filter((guide): guide is InstallGuide => guide !== null);
}
