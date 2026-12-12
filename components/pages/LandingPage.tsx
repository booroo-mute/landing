import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import CtaBanner from "@/components/CtaBanner";
import RelatedLinks from "@/components/RelatedLinks";
import FaqSection from "@/components/FaqSection";
import { articleMarkdownComponents, articleRemarkPlugins } from "@/components/markdownComponents";
import { getLandingBySlug } from "@/lib/landings";
import { splitFaq, firstImageSrc } from "@/lib/markdown";
import { SOFTWARE_APPLICATION_SCHEMA, SOFTWARE_APPLICATION_SCHEMA_EN, webPageSchema } from "@/lib/schema";
import { SITE_URL, DEFAULT_OG_IMAGE, DEFAULT_OG_IMAGE_EN, OG_SITE, OG_SITE_EN } from "@/lib/site";
import { localePath, type Locale } from "@/lib/i18n";
import { getUi } from "@/lib/ui";
import { pageAlternates } from "@/lib/alternates";

// Посадочные под сценарии (телефон, демонстрация экрана, комнаты) живут в
// content/landings/*.md (английские в content/en/landings) и рендерятся этим
// шаблоном под /voice-chat/<slug> и /en/voice-chat/<slug>: один раздел с общей
// крошкой, а не набор одинаковых страниц под разные запросы. FAQ страницы
// показывается через FaqSection без FAQPage-разметки: она объявлена только
// на главной.

export function landingMetadata(slug: string, locale: Locale = "ru"): Metadata {
  const landing = getLandingBySlug(slug, locale);
  if (!landing) return {};

  const en = locale === "en";
  const url = localePath(locale, `/voice-chat/${slug}`);
  const seoTitle = landing.seoTitle ?? landing.title;
  const defaultImage = en ? DEFAULT_OG_IMAGE_EN : DEFAULT_OG_IMAGE;
  return {
    // В русском title тире исторически, в английском разделитель «|».
    title: en ? `${seoTitle} | Mute` : `${seoTitle} — Mute`,
    description: landing.description,
    alternates: pageAlternates(url),
    openGraph: {
      ...(en ? OG_SITE_EN : OG_SITE),
      title: seoTitle,
      description: landing.description,
      url,
      images: landing.ogImage ? [{ url: landing.ogImage, width: 1200, height: 630 }] : [defaultImage],
      type: "article",
      publishedTime: landing.date,
      ...(landing.updated && { modifiedTime: landing.updated }),
    },
  };
}

/** Текст до первого H2 — вводные абзацы, после них ставим кнопки. */
function splitIntro(markdown: string): [string, string] {
  const idx = markdown.search(/^##\s/m);
  if (idx === -1) return [markdown, ""];
  return [markdown.slice(0, idx), markdown.slice(idx)];
}

export default function LandingPage({ slug, locale = "ru" }: { slug: string; locale?: Locale }) {
  const landing = getLandingBySlug(slug, locale);

  if (!landing) {
    notFound();
  }

  const en = locale === "en";
  const t = getUi(locale).landing;
  const path = localePath(locale, `/voice-chat/${slug}`);
  const url = `${SITE_URL}${path}`;
  const { body, faq } = splitFaq(landing.content);
  const [intro, rest] = splitIntro(body);
  // Идентификатор страницы для ссылок в веб-версию: "voice-chat/rooms",
  // у английской "en/voice-chat/rooms" (как в pageIdFromPath).
  const markdownComponents = articleMarkdownComponents(firstImageSrc(landing.content), path.slice(1));

  return (
    <>
      <JsonLd
        data={[
          en ? SOFTWARE_APPLICATION_SCHEMA_EN : SOFTWARE_APPLICATION_SCHEMA,
          webPageSchema({
            url,
            name: landing.title,
            description: landing.description,
            datePublished: landing.date,
            dateModified: landing.updated ?? landing.date,
            ...(landing.image && { image: `${SITE_URL}${landing.image}` }),
            ...(en && { locale }),
          }),
        ]}
      />
      <Header />
      <main className="container">
        <article className="max-w-[920px] mx-auto pt-10 md:pt-14 lg:pt-[72px] pb-12 md:pb-16 lg:pb-[80px]">
          <Breadcrumbs
            locale={locale}
            items={[
              { href: localePath(locale, "/voice-chat"), label: t.section },
              { label: landing.breadcrumb ?? landing.title },
            ]}
          />
          <h1 className="title-large mt-6 md:mt-8">{landing.title}</h1>

          <div className="mt-6 md:mt-8 prose prose-invert max-w-none">
            <ReactMarkdown remarkPlugins={articleRemarkPlugins} components={markdownComponents}>{intro}</ReactMarkdown>
          </div>

          {/* Компактная карточка вместо голых кнопок; полная карточка стоит в конце. */}
          <CtaBanner compact text={t.compactCta} />

          {rest && (
            <div className="mt-8 md:mt-10 prose prose-invert max-w-none">
              <ReactMarkdown remarkPlugins={articleRemarkPlugins} components={markdownComponents}>{rest}</ReactMarkdown>
            </div>
          )}

          <CtaBanner />

          <RelatedLinks related={landing.related} current={`landings/${slug}`} locale={locale} />
        </article>
      </main>
      {faq.length > 0 && <FaqSection items={faq} withSchema={false} locale={locale} />}
      <Footer locale={locale} />
    </>
  );
}
