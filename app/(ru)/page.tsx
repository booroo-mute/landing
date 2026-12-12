import type { Metadata } from "next";
import Header from "@/components/Header";
import HeroBlock from "@/components/HeroBlock";
import InfoBlock from "@/components/InfoBlock";
import CallsCards from "@/components/CallsCards";
import FeatureList from "@/components/FeatureList";
import ReleaseNotes from "@/components/ReleaseNotes";
import FaqSection from "@/components/FaqSection";
import FinalCallSection from "@/components/FinalCallSection";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { SOFTWARE_APPLICATION_SCHEMA } from "@/lib/schema";
import { pageAlternates } from "@/lib/alternates";

export const metadata: Metadata = {
  alternates: pageAlternates("/"),
};

export default function Home() {
  return (
    <>
      <JsonLd data={SOFTWARE_APPLICATION_SCHEMA} />
      <Header />
      <main>
        <div className="container">
          <HeroBlock />
          <InfoBlock />
        </div>
        <CallsCards />
        <FeatureList />
        <ReleaseNotes />
        <FaqSection tone="primary" />
        <div className="container border-b border-[#1F1F1F]"></div>
        <FinalCallSection />
      </main>
      <Footer />
    </>
  );
}
