import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import RelatedLinks from "@/components/RelatedLinks";
import FaqSection from "@/components/FaqSection";
import { articleMarkdownComponents, articleRemarkPlugins } from "@/components/markdownComponents";
import { getHelpArticleBySlug } from "@/lib/help";
import { splitFaq, firstImageSrc } from "@/lib/markdown";
import { PUBLISHER_REF, SOFTWARE_APPLICATION_ID } from "@/lib/schema";
import { SITE_URL, OG_SITE, OG_SITE_EN } from "@/lib/site";
import { localePath, type Locale } from "@/lib/i18n";
import { getUi } from "@/lib/ui";
import { pageAlternates } from "@/lib/alternates";

// Шаблон статьи справки: /help/<slug> из content/help и /en/help/<slug> из
// content/en/help. OG-картинка генерируется в opengraph-image.tsx рядом с
// каждым маршрутом.

export function helpArticleMetadata(slug: string, locale: Locale = "ru"): Metadata {
  const article = getHelpArticleBySlug(slug, locale);
  if (!article) return {};

  const en = locale === "en";
  const url = localePath(locale, `/help/${slug}`);
  const seoTitle = article.seoTitle ?? article.title;
  return {
    title: en ? `${seoTitle} | Mute` : `${seoTitle} — Mute`,
    description: article.description,
    alternates: pageAlternates(url),
    openGraph: {
      ...(en ? OG_SITE_EN : OG_SITE),
      title: seoTitle,
      description: article.description,
      url,
      // OG-картинка генерируется в ./opengraph-image.tsx.
      type: "article",
      publishedTime: article.date,
      ...(article.updated && { modifiedTime: article.updated }),
    },
  };
}

const link = "text-accent hover:underline";

export default function HelpArticlePage({ slug, locale = "ru" }: { slug: string; locale?: Locale }) {
  const article = getHelpArticleBySlug(slug, locale);

  if (!article) {
    notFound();
  }

  const t = getUi(locale).help;
  const path = localePath(locale, `/help/${slug}`);
  const url = `${SITE_URL}${path}`;
  const { body, faq } = splitFaq(article.content);
  const markdownComponents = articleMarkdownComponents(firstImageSrc(article.content), path.slice(1));

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "TechArticle",
          headline: article.title,
          description: article.description,
          datePublished: article.date,
          dateModified: article.updated ?? article.date,
          inLanguage: locale === "en" ? "en" : "ru-RU",
          url,
          mainEntityOfPage: url,
          image: `${url}/opengraph-image`,
          about: { "@id": SOFTWARE_APPLICATION_ID },
          author: PUBLISHER_REF,
          publisher: PUBLISHER_REF,
        }}
      />
      <Header />
      <main className="container">
        <article className="max-w-[920px] mx-auto pt-10 md:pt-14 lg:pt-[72px] pb-12 md:pb-16 lg:pb-[80px]">
          <Breadcrumbs
            locale={locale}
            items={[
              { href: localePath(locale, "/help"), label: t.section },
              { label: article.seoTitle ?? article.title },
            ]}
          />
          <h1 className="title-large mt-6 md:mt-8">{article.title}</h1>

          <div className="mt-6 md:mt-8 prose prose-invert max-w-none">
            <ReactMarkdown remarkPlugins={articleRemarkPlugins} components={markdownComponents}>{body}</ReactMarkdown>
          </div>

          {/* Читатель статьи помощи обычно уже в Mute, поэтому вместо баннера
              с регистрацией даём контакт поддержки. */}
          <aside className="mt-10 md:mt-12 border border-[#1F1F1F] p-5 md:p-6">
            <h2 className="title-medium-semibold">{t.notHelped.heading}</h2>
            <p className="body-text text-text-secondary mt-3">
              {t.notHelped.before}{" "}
              <a href="mailto:hello@mute.ac" className={link}>
                hello@mute.ac
              </a>
              {t.notHelped.after}{" "}
              <a href={localePath(locale, "/help")} className={link}>
                {t.notHelped.allLink}
              </a>
              .
            </p>
          </aside>

          <RelatedLinks related={article.related} current={`help/${slug}`} locale={locale} />
        </article>
      </main>
      {faq.length > 0 && <FaqSection items={faq} withSchema={faq.length >= 2} locale={locale} />}
      <Footer locale={locale} />
    </>
  );
}
