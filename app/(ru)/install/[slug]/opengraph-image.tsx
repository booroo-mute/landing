import { getAllInstallSlugs, getInstallGuideBySlug } from "@/lib/install";
import { formatDate } from "@/lib/releases";
import { OG_SIZE, renderOgImage } from "@/lib/ogImage";

// Карточка инструкции по установке, по образцу блога и справки.
export const alt = "Mute — установка";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return getAllInstallSlugs().map((slug) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getInstallGuideBySlug(slug);
  const date = guide?.updated ?? guide?.date;
  return renderOgImage({
    title: guide?.title ?? "Установка Mute",
    kicker: "Установка Mute",
    date: date ? formatDate(date) : undefined,
  });
}
