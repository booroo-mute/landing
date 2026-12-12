import type { Metadata } from "next";
import LandingPage, { landingMetadata } from "@/components/pages/LandingPage";
import { getAllLandingSlugs } from "@/lib/landings";

interface Props {
  params: Promise<{ slug: string }>;
}

// English scenario pages from content/en/landings/*.md. The template is
// shared with the Russian pages: components/pages/LandingPage.tsx.
export const dynamicParams = false;

export async function generateStaticParams() {
  return getAllLandingSlugs("en").map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return landingMetadata(slug, "en");
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  return <LandingPage slug={slug} locale="en" />;
}
