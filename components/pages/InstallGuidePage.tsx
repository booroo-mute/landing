import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import CtaBanner from "@/components/CtaBanner";
import RelatedLinks from "@/components/RelatedLinks";
import MarkdownImage from "@/components/MarkdownImage";
import { articleRemarkPlugins, tableMarkdownComponents } from "@/components/markdownComponents";
import { withWebAppUtm } from "@/lib/webApp";
import { getInstallGuideBySlug } from "@/lib/install";
import { PUBLISHER_REF, SOFTWARE_APPLICATION_ID } from "@/lib/schema";
import { SITE_URL, OG_SITE, OG_SITE_EN } from "@/lib/site";
import { localePath, type Locale } from "@/lib/i18n";
import { getUi } from "@/lib/ui";
import { pageAlternates } from "@/lib/alternates";

// Шаблон инструкции по установке: /install/<slug> из content/install и
// /en/install/<slug> из content/en/install.

export function installGuideMetadata(slug: string, locale: Locale = "ru"): Metadata {
  const guide = getInstallGuideBySlug(slug, locale);
  if (!guide) return {};

  const en = locale === "en";
  const url = localePath(locale, `/install/${slug}`);
  const description = guide.description ?? `${guide.title}${getUi(locale).install.descriptionSuffix}`;
  const seoTitle = guide.seoTitle ?? guide.title;

  return {
    title: en ? `${seoTitle} | Mute` : `${seoTitle} — Mute`,
    description,
    alternates: pageAlternates(url),
    openGraph: {
      ...(en ? OG_SITE_EN : OG_SITE),
      title: seoTitle,
      description,
      url,
      type: "article",
      ...(guide.date && { publishedTime: guide.date }),
      ...(guide.updated && { modifiedTime: guide.updated }),
      // OG-картинка генерируется в ./opengraph-image.tsx.
    },
    twitter: {
      card: "summary_large_image",
      title: seoTitle,
      description,
    },
  };
}

export default function InstallGuidePage({ slug, locale = "ru" }: { slug: string; locale?: Locale }) {
  const guide = getInstallGuideBySlug(slug, locale);

  if (!guide) {
    notFound();
  }

  const t = getUi(locale).install;
  const path = localePath(locale, `/install/${slug}`);
  const url = `${SITE_URL}${path}`;
  const description = guide.description ?? `${guide.title}${t.descriptionSuffix}`;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "TechArticle",
          headline: guide.title,
          description,
          datePublished: guide.date,
          dateModified: guide.updated ?? guide.date,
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
              { href: localePath(locale, "/install"), label: t.section },
              { label: guide.title },
            ]}
          />
          <div className="mt-6 md:mt-8">
            <h1 className="title-large mt-2">{guide.title}</h1>
          </div>

          <div className="mt-6 md:mt-8 prose prose-invert max-w-none">
            <ReactMarkdown
              remarkPlugins={articleRemarkPlugins}
              components={{
                h2: ({ children }) => (
                  <h2 className="title-medium-semibold mt-6 md:mt-8 mb-3 md:mb-4">{children}</h2>
                ),
                p: ({ children }) => (
                  <p className="body-text text-text-secondary mb-6 md:mb-8">{children}</p>
                ),
                ul: ({ children }) => (
                  <ul className="list-disc list-inside space-y-3 md:space-y-4 mb-4">{children}</ul>
                ),
                ol: ({ children }) => (
                  <ol className="list-decimal list-inside space-y-3 md:space-y-4 mb-4">{children}</ol>
                ),
                li: ({ children }) => (
                  <li className="body-text text-text-secondary">{children}</li>
                ),
                strong: ({ children }) => (
                  <strong className="text-text-primary font-semibold">{children}</strong>
                ),
                a: ({ href, children }) => (
                  <a href={withWebAppUtm(href, path.slice(1))} className="text-accent-blue hover:underline">{children}</a>
                ),
                code: ({ children }) => (
                  <code className="bg-white/10 px-1.5 py-0.5 rounded text-sm">{children}</code>
                ),
                img: ({ src, alt }) => <MarkdownImage src={src} alt={alt} />,
                ...tableMarkdownComponents,
              }}
            >
              {guide.content}
            </ReactMarkdown>
          </div>

          <CtaBanner heading={t.ctaHeading} text={t.ctaText} />

          <RelatedLinks related={guide.related} current={`install/${slug}`} locale={locale} />
        </article>
      </main>
      <Footer locale={locale} />
    </>
  );
}
