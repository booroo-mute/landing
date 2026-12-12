import type { Metadata } from "next";
import Link from "next/link";
import { DEFAULT_OG_IMAGE_EN, OG_SITE_EN } from "@/lib/site";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import { getAllInstallGuides } from "@/lib/install";
import { getUi } from "@/lib/ui";
import { pageAlternates } from "@/lib/alternates";

const DESCRIPTION =
  "Step-by-step guides to installing the Mute voice chat app: the SmartScreen warning on Windows, installation and microphone access on macOS.";

export const metadata: Metadata = {
  title: "Installing Mute: guides for Windows and macOS",
  description: DESCRIPTION,
  alternates: pageAlternates("/en/install"),
  openGraph: {
    ...OG_SITE_EN,
    title: "Installing Mute: guides for Windows and macOS",
    description: DESCRIPTION,
    url: "/en/install",
    images: [DEFAULT_OG_IMAGE_EN],
    type: "website",
  },
};

// Hub of the English install guides from content/en/install.
export default function InstallIndexPageEn() {
  const guides = getAllInstallGuides("en");

  return (
    <>
      <Header />
      <main className="container">
        <div className="max-w-[920px] mx-auto pt-10 md:pt-14 lg:pt-[72px] pb-12 md:pb-16 lg:pb-[80px]">
          <Breadcrumbs locale="en" items={[{ label: getUi("en").install.section }]} />
          <h1 className="title-large mt-6 md:mt-8">Installing Mute</h1>
          <p className="title-medium text-text-secondary mt-4">
            Pick your system and follow the short guide.
          </p>
          <div className="mt-8 md:mt-10 flex flex-col gap-3">
            {guides.map((guide) => (
              <Link
                key={guide.slug}
                href={`/en/install/${guide.slug}`}
                className="group p-4 md:p-5 border border-[#1F1F1F] hover:bg-white/5 transition-colors flex items-center justify-between gap-6"
              >
                <div className="flex flex-col">
                  <span className="body-text text-accent">{guide.title}</span>
                  {guide.description && (
                    <span className="body-text text-text-secondary mt-1">{guide.description}</span>
                  )}
                </div>
                <span className="font-offbit text-2xl group-hover:text-accent transition-colors">→</span>
              </Link>
            ))}
          </div>
          <p className="body-text text-text-secondary mt-8 md:mt-10">
            No installer yet? The free builds for Windows and macOS are on the{" "}
            <Link href="/en/download" className="text-accent hover:underline">
              download page
            </Link>
            .
          </p>
        </div>
      </main>
      <Footer locale="en" />
    </>
  );
}
