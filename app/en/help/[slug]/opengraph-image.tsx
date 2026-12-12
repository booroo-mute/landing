import { getAllHelpSlugs, getHelpArticleBySlug } from "@/lib/help";
import { formatDateEn } from "@/lib/facts.en";
import { OG_SIZE, renderOgImage } from "@/lib/ogImage";

// Link preview card of an English help article.
export const alt = "Mute help";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return getAllHelpSlugs("en").map((slug) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getHelpArticleBySlug(slug, "en");
  const date = article?.updated ?? article?.date;
  return renderOgImage({
    title: article?.seoTitle ?? article?.title ?? "Mute help",
    kicker: "Mute help",
    date: date ? formatDateEn(date) : undefined,
    footer: "voice chat for gaming · mute.ac",
  });
}
