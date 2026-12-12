import type { Metadata } from "next";
import Link from "next/link";
import { DEFAULT_OG_IMAGE_EN, OG_SITE_EN, SITE_URL } from "@/lib/site";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { getAllHelpArticles } from "@/lib/help";
import { itemListSchema, webPageSchema } from "@/lib/schema";
import { getUi } from "@/lib/ui";
import { pageAlternates } from "@/lib/alternates";

const TITLE = "Mute help: sound, screen sharing, installation";
const DESCRIPTION =
  "What to do if screen sharing doesn't work in Mute, there is no sound or nobody can hear you, how to install the app on Windows and how to invite a friend.";

export const metadata: Metadata = {
  title: `${TITLE} | Mute`,
  description: DESCRIPTION,
  alternates: pageAlternates("/en/help"),
  openGraph: {
    ...OG_SITE_EN,
    title: TITLE,
    description: DESCRIPTION,
    url: "/en/help",
    images: [DEFAULT_OG_IMAGE_EN],
    type: "website",
  },
};

const link = "text-accent hover:underline";

// Hub of the English help articles from content/en/help.
export default function HelpIndexPageEn() {
  const articles = getAllHelpArticles("en");
  const latest = articles
    .map((a) => a.updated ?? a.date)
    .sort()
    .at(-1);

  return (
    <>
      <JsonLd
        data={webPageSchema({
          type: "CollectionPage",
          url: `${SITE_URL}/en/help`,
          name: TITLE,
          description: DESCRIPTION,
          dateModified: latest ?? "2026-12-12",
          mainEntity: itemListSchema(
            articles.map((a) => ({ url: `${SITE_URL}/en/help/${a.slug}`, name: a.title })),
          ),
          locale: "en",
        })}
      />
      <Header />
      <main className="container">
        <div className="max-w-[920px] mx-auto pt-10 md:pt-14 lg:pt-[72px] pb-12 md:pb-16 lg:pb-[80px]">
          <Breadcrumbs locale="en" items={[{ label: getUi("en").help.section }]} />
          <h1 className="title-large mt-6 md:mt-8">Mute help</h1>
          <p className="title-medium text-text-secondary mt-4">
            Short answers about what breaks most often: sound, the microphone,
            screen sharing, installation and invites.
          </p>
          <div className="mt-8 md:mt-10 flex flex-col gap-3">
            {articles.map((article) => (
              <Link
                key={article.slug}
                href={`/en/help/${article.slug}`}
                className="group p-4 md:p-5 border border-[#1F1F1F] hover:bg-white/5 transition-colors flex items-center justify-between gap-6"
              >
                <div className="flex flex-col">
                  <span className="body-text text-accent">{article.title}</span>
                  <span className="body-text text-text-secondary mt-1">{article.description}</span>
                </div>
                <span className="font-offbit text-2xl group-hover:text-accent transition-colors">→</span>
              </Link>
            ))}
          </div>
          <p className="body-text text-text-secondary mt-8 md:mt-10">
            Didn&apos;t find an answer? Write to{" "}
            <a href="mailto:hello@mute.ac" className={link}>
              hello@mute.ac
            </a>
            . Install guides for Windows and macOS are in the{" "}
            <Link href="/en/install" className={link}>
              Installation
            </Link>{" "}
            section.
          </p>
        </div>
      </main>
      <Footer locale="en" />
    </>
  );
}
