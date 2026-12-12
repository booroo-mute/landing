import type { Metadata } from "next";
import HelpArticlePage, { helpArticleMetadata } from "@/components/pages/HelpArticlePage";
import { getAllHelpSlugs } from "@/lib/help";

interface Props {
  params: Promise<{ slug: string }>;
}

// Шаблон: components/pages/HelpArticlePage.tsx (общий с /en).
export const dynamicParams = false;

export async function generateStaticParams() {
  return getAllHelpSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return helpArticleMetadata(slug);
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  return <HelpArticlePage slug={slug} />;
}
