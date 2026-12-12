import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import { SITE_URL, DEFAULT_OG_IMAGE_EN, OG_SITE_EN } from "@/lib/site";
import { EN_LIVE } from "@/lib/i18n";

// English root layout for everything under /en. The Russian one is
// app/(ru)/layout.tsx; both render components/SiteShell.
//
// Title and description follow Google's English suggestions of 13.12.2026:
// "voice chat for gaming", "free gaming voice chat", "voice chat with friends
// online". "With your own friends" is there on purpose: the bare
// phrase "voice chat online" is mostly asked by people looking for chats with
// strangers, the same split the Russian home page has.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Mute: free voice chat for gaming with friends",
  description:
    "Free voice chat app for gaming with your own friends, on PC or in the browser. It has 1:1 calls, rooms for up to 8 people and screen sharing with sound.",
  // Until the English version is finished it stays out of the index.
  ...(!EN_LIVE && { robots: { index: false, follow: true } }),
  openGraph: {
    ...OG_SITE_EN,
    title: "Mute: free voice chat for gaming with friends",
    description:
      "Free 1:1 calls, rooms for up to 8 people, screen sharing and text chats for you and your friends.",
    url: `${SITE_URL}/en`,
    images: [DEFAULT_OG_IMAGE_EN],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function EnRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <SiteShell locale="en">{children}</SiteShell>;
}
