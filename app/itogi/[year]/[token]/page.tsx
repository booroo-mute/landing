import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ButtonPrimary from "@/components/ButtonPrimary";
import { OG_SITE } from "@/lib/site";
import { webAppUrl } from "@/lib/webApp";
import {
  YEAR_REVIEW_YEAR,
  archetypeName,
  cardDescription,
  fetchYearReviewCard,
} from "@/lib/yearReview";

type Params = { params: Promise<{ year: string; token: string }> };

/**
 * mute.ac/itogi/2026/<token>: «Итоги года», которыми поделился пользователь
 * (кнопка «Скопировать ссылку» в приложении). Страница нужна прежде всего
 * ради превью в мессенджерах: SPA на beta.mute.ac боты не выполняют.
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
  const { year, token, card } = await load(props);
  if (!card) notFound();

  return (
    <>
      <Header />
      <main className="container">
        <div className="max-w-[920px] mx-auto pt-10 md:pt-14 lg:pt-[72px] pb-12 md:pb-16 lg:pb-[80px]">
          <h1 className="title-large">
            Итоги {card.year}: {card.displayName}
          </h1>
          <p className="body-text text-text-secondary mt-3 md:mt-4">{cardDescription(card)}</p>
          {/* Та же картинка, что уходит в превью: одна вёрстка карточки. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`/itogi/${year}/${token}/opengraph-image`}
            width={1200}
            height={630}
            alt={`${card.displayName}: ${archetypeName(card.archetype)}. ${cardDescription(card)}`}
            className="w-full h-auto mt-6 md:mt-8"
          />
          <div className="mt-6 md:mt-8">
            <ButtonPrimary href={webAppUrl("year-review", "cta")} placement="year-review-cta">
              Открыть Mute
            </ButtonPrimary>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
