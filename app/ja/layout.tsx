import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import { SITE_URL, DEFAULT_OG_IMAGE_JA, OG_SITE_JA } from "@/lib/site";
import { JA_LIVE } from "@/lib/i18n";

// Японский корневой layout для всего под /ja. Русский лежит в
// app/(ru)/layout.tsx, английский в app/en/layout.tsx; все три рендерят
// components/SiteShell.
//
// Title и description собраны по подсказкам Google на японском (hl=ja,
// 23.12.2026): «ボイスチャット 無料», «ボイスチャット アプリ ゲーム / pc»,
// «pc 通話アプリ ゲーム», «画面共有 音声». «友達と» стоит намеренно: у
// «ボイスチャット アプリ» есть ветка «出会い» (знакомства), как «with
// strangers» в английском.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Mute：友達とゲームするための無料ボイスチャット",
  description:
    "Muteは、友達とゲームをしながら話すための無料ボイスチャットアプリです。PCのアプリでもブラウザでも使えて、1対1の通話、最大8人のルーム、音声付きの画面共有に対応しています。",
  // Пока японская версия не открыта, она вне индекса.
  ...(!JA_LIVE && { robots: { index: false, follow: true } }),
  openGraph: {
    ...OG_SITE_JA,
    title: "Mute：友達とゲームするための無料ボイスチャット",
    description:
      "1対1の通話、最大8人のルーム、画面共有、テキストチャット。友達と使う無料のボイスチャットです。",
    url: `${SITE_URL}/ja`,
    images: [DEFAULT_OG_IMAGE_JA],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function JaRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <SiteShell locale="ja">{children}</SiteShell>;
}
