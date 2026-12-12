"use client";

import ButtonPrimary from "./ButtonPrimary";
import LinkText from "./LinkText";
import { useOS } from "@/components/OSProvider";
import { useLocale } from "@/components/LocaleProvider";
import { localePath } from "@/lib/i18n";
import { getUi } from "@/lib/ui";
import { webAppUrl, homePageId } from "@/lib/webApp";

export default function FinalCallSection() {
  const os = useOS();
  const locale = useLocale();
  const ui = getUi(locale);
  const t = ui.finalCall;
  const page = homePageId(locale);
  const isMobile = os === "mobile" || os === "other";
  const icon = os === "macos" ? "/macos.svg" : "/windows.svg";
  const label = os === "macos" ? ui.common.downloadFor.macos : ui.common.downloadFor.windows;

  return (
    <section className="w-full max-w-[1440px] h-[400px] sm:h-[480px] md:h-[560px] lg:h-[640px] mx-auto mb-16 md:mb-20 lg:mb-[120px] relative overflow-hidden">
      <div
        className="w-full h-full bg-cover bg-center bg-no-repeat animate-zoom-in"
        style={{ backgroundImage: "url('/calm-sky-with-clouds-1.webp')" }}
      />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[92%] sm:w-[85%] md:w-[75%] lg:w-[70%] h-[85%] md:h-[80%] bg-background-secondary flex flex-col items-center justify-center px-4 md:px-8 text-center">
        <h2 className="title-large">{t.heading}</h2>
        <p className="title-medium text-text-secondary mt-3 md:mt-4 lg:mt-[16px] mb-6 md:mb-8 lg:mb-[40px]">{t.text}</p>
        {isMobile ? (
          <ButtonPrimary href={webAppUrl(page, "final-mobile")} target="_blank">{ui.common.startTalking}</ButtonPrimary>
        ) : (
          <>
            <ButtonPrimary icon={icon} href={localePath(locale, "/download")}>{label}</ButtonPrimary>
            <LinkText href={webAppUrl(page, "final-text")} target="_blank" className="mt-3 md:mt-4">{ui.common.openInBrowser}</LinkText>
          </>
        )}
      </div>
    </section>
  );
}
