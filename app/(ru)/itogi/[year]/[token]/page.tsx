import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import YearReviewPublic from "@/components/yearReview/YearReviewPublic";
import { OG_SITE } from "@/lib/site";
import {
  YEAR_REVIEW_YEAR,
  archetypeName,
  cardDescription,
  fetchYearReviewCard,
} from "@/lib/yearReview";

type Params = { params: Promise<{ year: string; token: string }> };

/**
 * mute.ac/itogi/2026/<token>: «Итоги года», которыми поделился пользователь
 * (кнопка «Скопировать ссылку» в приложении). Сама страница такая же, как
 * в вебклиенте (components/yearReview): друг видит ту же карточку, что
 * владелец на последнем слайде. На лендинге она живёт ради превью
 * в мессенджерах: SPA на beta.mute.ac боты не выполняют.
 * В индекс не идёт (noindex), в sitemap её нет. robots.txt не трогаем:
 * Disallow закрыл бы превью ботам, которые его соблюдают.
 */
async function load({ params }: Params) {
  const { year, token } = await params;
  if (year !== String(YEAR_REVIEW_YEAR)) return { year, token, card: null };
  const card = await fetchYearReviewCard(token, (await headers()).get("x-forwarded-for"));
  return { year, token, card };
}

export async function generateMetadata(props: Params): Promise<Metadata> {
  const { year, token, card } = await load(props);
  const url = `/itogi/${year}/${token}`;
  if (!card) {
    return { title: `Итоги ${YEAR_REVIEW_YEAR} — Mute`, robots: { index: false, follow: false } };
  }
  const title = `${card.displayName}: ${archetypeName(card.archetype)} · Итоги ${card.year}`;
  const description = cardDescription(card);
  return {
    title: `${title} — Mute`,
    description,
    robots: { index: false, follow: false },
    // images не задаём: Next подставит opengraph-image.tsx этого сегмента.
    openGraph: { ...OG_SITE, title, description, url, type: "website" },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function YearReviewSharePage(props: Params) {
  const { card } = await load(props);
  if (!card) notFound();
  return <YearReviewPublic card={card} />;
}
