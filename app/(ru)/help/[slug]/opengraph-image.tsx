import { getAllHelpSlugs, getHelpArticleBySlug } from "@/lib/help";
import { formatDate } from "@/lib/releases";
import { OG_SIZE, renderOgImage } from "@/lib/ogImage";

// Карточка статьи справки: до 12.12.2026 в превью ссылки уезжала общая
// картинка сайта, а в разметке TechArticle картинки не было вовсе.
export const alt = "Mute — помощь";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return getAllHelpSlugs().map((slug) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getHelpArticleBySlug(slug);
  const date = article?.updated ?? article?.date;
  return renderOgImage({
    title: article?.title ?? "Помощь Mute",
    kicker: "Помощь Mute",
    date: date ? formatDate(date) : undefined,
  });
}
