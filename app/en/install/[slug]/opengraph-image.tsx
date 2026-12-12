import { getAllInstallSlugs, getInstallGuideBySlug } from "@/lib/install";
import { formatDateEn } from "@/lib/facts.en";
import { OG_SIZE, renderOgImage } from "@/lib/ogImage";

// Link preview card of an English install guide.
export const alt = "Installing Mute";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return getAllInstallSlugs("en").map((slug) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getInstallGuideBySlug(slug, "en");
  const date = guide?.updated ?? guide?.date;
  return renderOgImage({
    title: guide?.title ?? "Installing Mute",
    kicker: "Installing Mute",
    date: date ? formatDateEn(date) : undefined,
    footer: "voice chat for gaming · mute.ac",
  });
}
