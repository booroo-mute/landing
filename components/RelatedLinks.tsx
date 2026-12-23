import PostCard from "./PostCard";
import { getAllBlogPosts, getBlogPostBySlug } from "@/lib/blog";
import { getAllGameGuides, getGameGuideBySlug } from "@/lib/games";
import { getReleaseBySlug } from "@/lib/releases";
import { getInstallGuideBySlug } from "@/lib/install";
import { getAllLandings, getLandingBySlug } from "@/lib/landings";
import { getHelpArticleBySlug } from "@/lib/help";
import { getUi } from "@/lib/ui";
import { localePath, type Locale, type Translation } from "@/lib/i18n";

interface RelatedItem {
  href: string;
  title: string;
  description?: string;
  date?: string;
  updated?: string;
  image?: string;
}

type Section = "blog" | "games" | "releases" | "install" | "landings" | "help";

interface RelatedLinksProps {
  /** Записи вида "<раздел>/<slug>" из frontmatter текущей страницы. */
  related?: string[];
  /** Текущая страница, чтобы не предлагать её саму себе. */
  current: `${Section}/${string}`;
  /** Сколько ссылок показать (frontmatter + добор из соседнего раздела). */
  limit?: number;
  /** Язык страницы: английская ссылается только на английские материалы. */
  locale?: Locale;
}

/**
 * Материалы перевода: посадочные, справка и установка из content/<язык>.
 * Блога, гайдов и релизов в переводах нет, такие записи пропускаются, как и
 * запись раздела, которого на этом языке нет. Дат на карточках нет: PostCard
 * пишет их по-русски, а страницы вечнозелёные.
 */
function resolveTranslated(ref: string, locale: Translation): RelatedItem | null {
  const [section, slug] = ref.split("/");
  if (section === "landings") {
    const landing = getLandingBySlug(slug, locale);
    return landing ? { href: localePath(locale, `/voice-chat/${slug}`), title: landing.title, description: landing.description } : null;
  }
  if (section === "install") {
    const guide = getInstallGuideBySlug(slug, locale);
    return guide ? { href: localePath(locale, `/install/${slug}`), title: guide.title, description: guide.description } : null;
  }
  if (section === "help") {
    const article = getHelpArticleBySlug(slug, locale);
    return article ? { href: localePath(locale, `/help/${slug}`), title: article.title, description: article.description } : null;
  }
  return null;
}

function resolve(ref: string): RelatedItem | null {
  const [section, slug] = ref.split("/");
  if (section === "blog") {
    const post = getBlogPostBySlug(slug);
    return post ? { href: `/blog/${slug}`, title: post.title, description: post.description, date: post.date, updated: post.updated, image: post.image } : null;
  }
  if (section === "games") {
    const guide = getGameGuideBySlug(slug);
    return guide ? { href: `/games/${slug}`, title: guide.title, description: guide.description, date: guide.date, updated: guide.updated, image: guide.image } : null;
  }
  if (section === "releases") {
    const release = getReleaseBySlug(slug);
    return release ? { href: `/releases/${slug}`, title: release.title, description: release.summary, date: release.date, image: release.image } : null;
  }
  if (section === "install") {
    const guide = getInstallGuideBySlug(slug);
    return guide ? { href: `/install/${slug}`, title: guide.title, description: guide.description, date: guide.date, updated: guide.updated } : null;
  }
  if (section === "help") {
    const article = getHelpArticleBySlug(slug);
    return article ? { href: `/help/${slug}`, title: article.title, description: article.description, date: article.date, updated: article.updated } : null;
  }
  if (section === "landings") {
    const landing = getLandingBySlug(slug);
    return landing ? { href: `/voice-chat/${slug}`, title: landing.title, description: landing.description, date: landing.date, updated: landing.updated, image: landing.image } : null;
  }
  return null;
}

/** Куда ведёт текущая страница в разделе; посадочные и релизы лежат под другими путями. */
function currentHref(current: string, locale: Locale): string {
  const [section, slug] = current.split("/");
  const path = section === "landings" ? `/voice-chat/${slug}` : `/${section}/${slug}`;
  return localePath(locale, path);
}

// Перелинковка: явные ссылки из frontmatter, а недостающие места добираем
// свежими материалами из соседнего раздела. Из гайда и релиза — посты блога,
// из поста и посадочной — гайды по играм (они приводят больше всего трафика).
export default function RelatedLinks({ related = [], current, limit = 3, locale = "ru" }: RelatedLinksProps) {
  const seen = new Set<string>([currentHref(current, locale)]);
  const items: RelatedItem[] = [];

  for (const ref of related) {
    const item = locale === "ru" ? resolve(ref) : resolveTranslated(ref, locale);
    if (item && !seen.has(item.href)) {
      seen.add(item.href);
      items.push(item);
    }
  }

  if (items.length < limit) {
    const wantGuides = current.startsWith("blog/") || current.startsWith("landings/");
    // В переводе добираем остальными посадочными: других лент там нет.
    const fallback: RelatedItem[] = locale !== "ru"
      ? getAllLandings(locale).map((l) => ({ href: localePath(locale, `/voice-chat/${l.slug}`), title: l.title, description: l.description }))
      : wantGuides
      ? getAllGameGuides().map((g) => ({ href: `/games/${g.slug}`, title: g.title, description: g.description, date: g.date, updated: g.updated, image: g.image }))
      : getAllBlogPosts().map((p) => ({ href: `/blog/${p.slug}`, title: p.title, description: p.description, date: p.date, updated: p.updated, image: p.image }));
    for (const item of fallback) {
      if (items.length >= limit) break;
      if (!seen.has(item.href)) {
        seen.add(item.href);
        items.push(item);
      }
    }
  }

  if (items.length === 0) return null;

  return (
    <aside aria-labelledby="related-heading" className="mt-10 md:mt-12 border-t border-[#1F1F1F] pt-6 md:pt-8">
      {/* Подпись блока, а не h2: «Читайте также» не раздел статьи. Подпись
          по-прежнему называет aside через aria-labelledby. */}
      <p id="related-heading" className="title-medium-semibold">{getUi(locale).related.heading}</p>
      {/* Те же карточки, что в блоке «Что нового, Mute?» на главной: колонка
          статьи не шире 920px, поэтому три карточки помещаются уже с md. */}
      <div className="mt-6 md:mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-5">
        {items.map((item) => (
          <PostCard
            key={item.href}
            href={item.href}
            title={item.title}
            description={item.description}
            date={item.date}
            updated={item.updated}
            image={item.image}
          />
        ))}
      </div>
    </aside>
  );
}
