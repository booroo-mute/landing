import type { Metadata } from "next";
import LandingPage, { landingMetadata } from "@/components/pages/LandingPage";
import { getAllLandingSlugs } from "@/lib/landings";

interface Props {
  params: Promise<{ slug: string }>;
}

// Японские посадочные под сценарии из content/ja/landings/*.md. Шаблон общий
// с русскими и английскими страницами: components/pages/LandingPage.tsx.
export const dynamicParams = false;

export async function generateStaticParams() {
  return getAllLandingSlugs("ja").map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return landingMetadata(slug, "ja");
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  return <LandingPage slug={slug} locale="ja" />;
}
