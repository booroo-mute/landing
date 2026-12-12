"use client";

import Image from "next/image";
import ButtonPrimary from "./ButtonPrimary";
import ButtonSecondary from "./ButtonSecondary";
import { useParallax } from "@/hooks/useParallax";
import { useOS } from "@/components/OSProvider";
import { useLocale } from "@/components/LocaleProvider";
import { localePath } from "@/lib/i18n";
import { getUi } from "@/lib/ui";
import { webAppUrl, homePageId } from "@/lib/webApp";

export default function HeroBlock() {
  const parallaxRef = useParallax<HTMLImageElement>(0.08);
  const os = useOS();
  const locale = useLocale();
  const ui = getUi(locale);
  const t = ui.hero;
  const page = homePageId(locale);
  const download = localePath(locale, "/download");
  const isMobile = os === "mobile" || os === "other";
  const icon = os === "macos" ? "/macos.svg" : "/windows.svg";
  const label = os === "macos" ? ui.common.downloadFor.macos : ui.common.downloadFor.windows;

  return (
    <section className="w-full min-h-[480px] md:min-h-[560px] min-[1200px]:h-[640px] bg-background-secondary flex flex-col min-[1200px]:flex-row mt-4 md:mt-6 lg:mt-8">
      <div className="w-full min-[1200px]:w-1/2 pt-8 px-4 pb-8 md:pt-10 md:px-8 md:pb-10 min-[1200px]:pt-[44px] min-[1200px]:pl-[44px] min-[1200px]:pb-[44px] min-[1200px]:pr-0 flex flex-col justify-between order-2 min-[1200px]:order-1">
        <div>
          <h1 className="title-large">
            {t.titleLines[0]}<br />{t.titleLines[1]}
          </h1>
          <p className="body-text text-text-secondary mt-4 md:mt-5 lg:mt-[24px]">
            {t.text}
          </p>
        </div>
        <div className="flex flex-col lg:flex-row gap-3 mt-8 min-[1200px]:mt-0 lg:gap-[12px]">
          {isMobile ? (
            <>
              <ButtonPrimary href={webAppUrl(page, "hero-mobile")} target="_blank">{ui.common.startTalking}</ButtonPrimary>
              <ButtonSecondary href={download}>{t.desktopVersions}</ButtonSecondary>
            </>
          ) : (
            <>
              <ButtonPrimary icon={icon} href={download} placement="hero-primary">{label}</ButtonPrimary>
              <ButtonSecondary href={webAppUrl(page, "hero-secondary")} target="_blank">{ui.common.openInBrowser}</ButtonSecondary>
            </>
          )}
        </div>
      </div>
      <div className="w-full min-[1200px]:w-1/2 aspect-[4/3] min-[1200px]:aspect-auto min-[1200px]:h-auto relative order-1 min-[1200px]:order-2 overflow-hidden">
        {/* LCP-элемент главной: priority снимает lazy и добавляет preload,
            sizes — чтобы десктоп не качал 3840px-вариант под половину экрана */}
        <Image
          ref={parallaxRef}
          src="/hero-image-new1.webp"
          alt={t.imageAlt}
          fill
          priority
          fetchPriority="high"
          sizes="(min-width: 1200px) 50vw, 100vw"
          className="object-cover will-change-transform"
        />
      </div>
    </section>
  );
}
