import type { Metadata } from "next";
import Header from "@/components/Header";
import HeroBlock from "@/components/HeroBlock";
import InfoBlock from "@/components/InfoBlock";
import CallsCards from "@/components/CallsCards";
import FeatureList from "@/components/FeatureList";
import FaqSection from "@/components/FaqSection";
import FinalCallSection from "@/components/FinalCallSection";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { SOFTWARE_APPLICATION_SCHEMA_EN } from "@/lib/schema";
import { FAQ_ITEMS_EN } from "@/lib/faq.en";
import { pageAlternates } from "@/lib/alternates";

export const metadata: Metadata = {
  alternates: pageAlternates("/en"),
};

// English home page. Same blocks as the Russian one (app/(ru)/page.tsx)
// except the release feed: release notes exist only in Russian.
export default function HomeEn() {
  return (
    <>
      <JsonLd data={SOFTWARE_APPLICATION_SCHEMA_EN} />
      <Header />
      <main>
        <div className="container">
          <HeroBlock />
          <InfoBlock locale="en" />
        </div>
        <CallsCards locale="en" />
        <FeatureList locale="en" />
        <FaqSection items={FAQ_ITEMS_EN} locale="en" />
        <FinalCallSection />
      </main>
      <Footer locale="en" />
    </>
  );
}
