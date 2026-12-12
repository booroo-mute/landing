import type { Metadata } from "next";
import InstallGuidePage, { installGuideMetadata } from "@/components/pages/InstallGuidePage";
import { getAllInstallSlugs } from "@/lib/install";

interface Props {
  params: Promise<{ slug: string }>;
}

// English install guides from content/en/install/*.md. The template is
// shared with the Russian ones: components/pages/InstallGuidePage.tsx.
export const dynamicParams = false;

export async function generateStaticParams() {
  return getAllInstallSlugs("en").map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return installGuideMetadata(slug, "en");
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  return <InstallGuidePage slug={slug} locale="en" />;
}
