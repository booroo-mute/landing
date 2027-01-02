import fs from "fs";
import path from "path";
import matter from "gray-matter";

const releasesDirectory = path.join(process.cwd(), "content/releases");

/**
 * Журнал: длинный пост, в котором обновления идут разделами `## …`.
 * "versions" это версии приложений (файл переименовывается под новейшую),
 * "archive" это обновления до октября 2026.
 */
export type ReleaseLogId = "versions" | "archive";

/**
 * Страницы отдельных обновлений («Режим рации», «Горячая клавиша микрофона»)
 * открыты поисковикам. Пока false, они отдают noindex и их нет в sitemap:
 * текст таких страниц собирается из разделов журнала, а журналы остаются в
 * индексе как были.
 *
 * Выключено с первого дня (2 января 2027, решение Алекса): с 24 декабря 2026
 * Google держит внутренние страницы сайта внизу, а короткие релизные посты
 * он и раньше почти не брал в индекс. При true страницы открываются, а журнал
 * на месте вынесенных разделов показывает ссылку на страницу, чтобы текст не
 * стоял в индексе дважды. Включать только по слову Алекса.
 */
export const RELEASE_PAGES_INDEXED: boolean = false;

export interface Release {
  slug: string;
  /** Номер сборки приложения; у продуктовых вех (фичи, волны надёжности) его нет */
  version?: string;
  date: string;
  /** Дата содержательной правки текста релиза (для dateModified и sitemap). */
  updated?: string;
  title: string;
  seoTitle?: string;
  summary: string;
  image?: string;
  /** Связанные материалы для RelatedLinks ("blog/<slug>", "games/<slug>", …). */
  related?: string[];
  /** Задано у журнала: его роль. */
  log?: ReleaseLogId;
  /** Задано у страницы обновления: журнал, из которого берётся её текст. */
  from?: ReleaseLogId;
  /** Разделы журнала на странице обновления: начало заголовка `## …` до двоеточия. */
  sections?: string[];
  content: string;
}

interface RawRelease {
  slug: string;
  data: Record<string, unknown>;
  content: string;
}

function readRaw(slug: string): RawRelease | null {
  const fullPath = path.join(releasesDirectory, `${slug}.md`);
  if (!fs.existsSync(fullPath)) return null;
  const { data, content } = matter(fs.readFileSync(fullPath, "utf8"));
  return { slug, data, content };
}

function readAllRaw(): RawRelease[] {
  return getAllReleaseSlugs()
    .map(readRaw)
    .filter((raw): raw is RawRelease => raw !== null);
}

interface LogSection {
  /** Начало заголовка до двоеточия: «1.1.8», «24 сентября». */
  key: string;
  heading: string;
  body: string;
}

/** Делит журнал на вступление и разделы `## …`. */
function splitLog(content: string): { intro: string; sections: LogSection[] } {
  const parts = content.split(/^## +/m);
  const sections = parts.slice(1).map((part) => {
    const lineEnd = part.indexOf("\n");
    const heading = (lineEnd === -1 ? part : part.slice(0, lineEnd)).trim();
    const body = lineEnd === -1 ? "" : part.slice(lineEnd + 1).trim();
    return { key: heading.split(":")[0].trim(), heading, body };
  });
  return { intro: parts[0], sections };
}

/**
 * Текст страницы обновления: названные разделы журнала в том порядке, в каком
 * они перечислены. Один раздел идёт без своего заголовка (он повторял бы h1).
 */
function extractSections(logContent: string, keys: string[]): string {
  const { sections } = splitLog(logContent);
  const found = keys
    .map((key) => sections.find((section) => section.key === key))
    .filter((section): section is LogSection => section !== undefined);
  if (found.length === 1) return found[0].body;
  return found.map((section) => `## ${section.heading}\n\n${section.body}`).join("\n\n");
}

/**
 * Журнал при открытых страницах обновлений: раздел, у которого есть своя
 * страница, сжимается до ссылки на неё.
 */
function collapseLog(log: RawRelease, all: RawRelease[]): string {
  const { intro, sections } = splitLog(log.content);
  const pages = all.filter((raw) => raw.data.from === log.data.log);
  const body = sections.map((section) => {
    const page = pages.find((raw) => sectionKeys(raw.data).includes(section.key));
    const text = page
      ? `Подробно об этом обновлении: [${page.data.title as string}](/releases/${page.slug}).`
      : section.body;
    return `## ${section.heading}\n\n${text}`;
  });
  return `${intro.trim()}\n\n${body.join("\n\n")}\n`;
}

function sectionKeys(data: Record<string, unknown>): string[] {
  return Array.isArray(data.sections) ? (data.sections as unknown[]).map(String) : [];
}

function readRelease(raw: RawRelease, all: RawRelease[]): Release {
  const { slug, data } = raw;
  const log = data.log as ReleaseLogId | undefined;
  const from = data.from as ReleaseLogId | undefined;
  const sections = from ? sectionKeys(data) : undefined;

  let content = raw.content;
  if (from) {
    const source = all.find((other) => other.data.log === from);
    content = source ? extractSections(source.content, sections ?? []) : "";
  } else if (log && RELEASE_PAGES_INDEXED) {
    content = collapseLog(raw, all);
  }

  return {
    slug,
    version: data.version as string | undefined,
    date: data.date as string,
    updated: data.updated as string | undefined,
    title: data.title as string,
    seoTitle: data.seoTitle as string | undefined,
    summary: data.summary as string,
    image: data.image as string | undefined,
    related: Array.isArray(data.related) ? (data.related as string[]) : undefined,
    log,
    from,
    sections,
    content,
  };
}

/** «1.2.10» больше «1.2.9»: сравнение по числам, а не по строке. */
function compareVersions(a = "", b = ""): number {
  const left = a.split(".").map(Number);
  const right = b.split(".").map(Number);
  for (let i = 0; i < Math.max(left.length, right.length); i++) {
    const diff = (left[i] || 0) - (right[i] || 0);
    if (diff !== 0) return diff;
  }
  return 0;
}

/** Новые сверху; версии, вышедшие в один день, идут от старшей к младшей. */
function newestFirst(a: Release, b: Release): number {
  if (a.date !== b.date) return a.date > b.date ? -1 : 1;
  return compareVersions(b.version, a.version) || a.slug.localeCompare(b.slug);
}

/** Все страницы раздела: журналы и страницы обновлений. */
export function getAllReleases(): Release[] {
  const all = readAllRaw();
  return all.map((raw) => readRelease(raw, all)).sort(newestFirst);
}

/** Страницы отдельных обновлений: лента на главной и на /releases. */
export function getFeatureReleases(): Release[] {
  return getAllReleases().filter((release) => release.from);
}

/** Журналы: полные тексты, они же страницы раздела для поисковиков. */
export function getReleaseLogs(): Release[] {
  return getAllReleases().filter((release) => !release.from);
}

/** Страница закрыта от поисковиков (см. RELEASE_PAGES_INDEXED). */
export function isReleaseHidden(release: Release): boolean {
  return Boolean(release.from) && !RELEASE_PAGES_INDEXED;
}

export function getReleaseBySlug(slug: string): Release | null {
  const all = readAllRaw();
  const raw = all.find((other) => other.slug === slug);
  return raw ? readRelease(raw, all) : null;
}

// «10 сентября 2026» — по правилам русской типографики месяц со строчной
// и без запятой перед годом.
export function formatDate(date: string): string {
  const months = [
    "января", "февраля", "марта", "апреля", "мая", "июня",
    "июля", "августа", "сентября", "октября", "ноября", "декабря"
  ];
  const [year, month, day] = date.split("-");
  return `${parseInt(day)} ${months[parseInt(month) - 1]} ${year}`;
}

export function getAllReleaseSlugs(): string[] {
  if (!fs.existsSync(releasesDirectory)) {
    return [];
  }

  const fileNames = fs.readdirSync(releasesDirectory);

  return fileNames
    .filter((fileName) => fileName.endsWith(".md"))
    .map((fileName) => fileName.replace(/\.md$/, ""));
}
