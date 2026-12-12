import type { Metadata } from "next";
import InstallGuidePage, { installGuideMetadata } from "@/components/pages/InstallGuidePage";
import { getAllInstallSlugs } from "@/lib/install";

interface Props {
  params: Promise<{ slug: string }>;
}

// Шаблон: components/pages/InstallGuidePage.tsx (общий с /en).
export async function generateStaticParams() {
  return getAllInstallSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return installGuideMetadata(slug);
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  return <InstallGuidePage slug={slug} />;
}
