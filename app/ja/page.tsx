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
import { softwareApplicationSchema } from "@/lib/schema";
import { FAQ_ITEMS_JA } from "@/lib/faq.ja";
import { pageAlternates } from "@/lib/alternates";

export const metadata: Metadata = {
  alternates: pageAlternates("/ja"),
};

// Японская главная. Те же блоки, что у русской (app/(ru)/page.tsx), кроме
// ленты релизов: заметки о релизах есть только на русском.
export default function HomeJa() {
  return (
    <>
      <JsonLd data={softwareApplicationSchema("ja")} />
      <Header />
      <main>
        <div className="container">
          <HeroBlock />
          <InfoBlock locale="ja" />
        </div>
        <CallsCards locale="ja" />
        <FeatureList locale="ja" />
        <FaqSection items={FAQ_ITEMS_JA} locale="ja" />
        <FinalCallSection />
      </main>
      <Footer locale="ja" />
    </>
  );
}
