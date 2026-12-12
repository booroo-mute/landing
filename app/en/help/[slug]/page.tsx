import type { Metadata } from "next";
import HelpArticlePage, { helpArticleMetadata } from "@/components/pages/HelpArticlePage";
import { getAllHelpSlugs } from "@/lib/help";

interface Props {
  params: Promise<{ slug: string }>;
}

// English help articles from content/en/help/*.md. The template is shared
// with the Russian ones: components/pages/HelpArticlePage.tsx.
export const dynamicParams = false;

export async function generateStaticParams() {
  return getAllHelpSlugs("en").map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return helpArticleMetadata(slug, "en");
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  return <HelpArticlePage slug={slug} locale="en" />;
}
