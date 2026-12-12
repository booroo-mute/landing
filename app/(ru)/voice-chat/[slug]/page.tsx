import type { Metadata } from "next";
import LandingPage, { landingMetadata } from "@/components/pages/LandingPage";
import { getAllLandingSlugs } from "@/lib/landings";

interface Props {
  params: Promise<{ slug: string }>;
}

// Шаблон и его описание: components/pages/LandingPage.tsx (общий с /en).
export const dynamicParams = false;

export async function generateStaticParams() {
  return getAllLandingSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return landingMetadata(slug);
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  return <LandingPage slug={slug} />;
}
