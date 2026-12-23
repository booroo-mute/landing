"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { useOS, OS } from "@/components/OSProvider";
import { getDownloadUrl, DOWNLOAD_CONFIG } from "@/lib/downloads";
import { pageId, webAppUrl } from "@/lib/webApp";
import LinkText from "@/components/LinkText";
import { tmrReachGoal } from "@/lib/topMailRu";
import { ymReachGoal } from "@/lib/metrika";
import { captureCta } from "@/lib/acquisition";
import { useLocale } from "@/components/LocaleProvider";
import { localePath, sectionPath, wordGap } from "@/lib/i18n";
import { getUi } from "@/lib/ui";
import { analyticsAllowed } from "@/lib/consent";

function getDownloadUrlForOS(os: OS): string | null {
  if (os === "windows") return DOWNLOAD_CONFIG.files.windows;
  if (os === "macos") return DOWNLOAD_CONFIG.files.macos;
  return null;
}

export default function DownloadClient() {
  const os = useOS();
  const locale = useLocale();
  const t = getUi(locale).download;
  // "download" на русской версии, "en/download" на английской (отчёт о регистрациях).
  const page = pageId(locale, "/download");

  const started = useRef(false);

  useEffect(() => {
    if (os === "other" || started.current) return;
    // Clean up before firing so development Strict Mode cannot duplicate a goal
    // or download. Waiting also gives the page and counters time to initialize.
    const timer = window.setTimeout(() => {
      if (started.current) return;
      started.current = true;
      const placement = os === "mobile" ? "auto-redirect" : "auto-download";
      // На английской версии cookie источника пишется только после согласия.
      if (analyticsAllowed(locale)) captureCta(page, placement);
      ymReachGoal(os === "mobile" ? "open_web" : os === "macos" ? "download_mac" : "download_win", {
        auto: true, page, placement,
      });
      tmrReachGoal(os === "mobile" ? "open_app" : "download");
      window.location.href = os === "mobile"
        ? webAppUrl(page, placement)
        : DOWNLOAD_CONFIG.files[os];
    }, 500);
    return () => window.clearTimeout(timer);
  }, [os, locale, page]);


  if (os === "mobile") {
    return null;
  }

  const downloadUrl = getDownloadUrlForOS(os);
  const isUnknownOS = os === "other";

  return (
    <section className="min-h-[70vh] flex flex-col lg:flex-row items-center justify-center px-4 md:px-8 lg:px-16 py-12 lg:py-16 gap-12 lg:gap-24">
      <div className="flex flex-col items-center lg:items-start text-center lg:text-left max-w-[500px]">
        <Link href={localePath(locale, "/")}>
          <Image
            src="/logo.svg"
            alt="Mute"
            width={92}
            height={24}
            className="w-[72px] md:w-[82px] lg:w-[92px] h-auto mb-6 md:mb-8"
          />
        </Link>
        {/* H1 не зависит от ОС: при SSR os === "other", и краулеры раньше
            видели «Выбери версию для скачивания» вместо названия страницы. */}
        <h1 className="title-large">{t.heading}</h1>
        {isUnknownOS ? (
          <div className="flex flex-col sm:flex-row gap-4 mt-6">
            <LinkText href={getDownloadUrl("windows")}>
              {t.forWindows}
            </LinkText>
            <LinkText href={getDownloadUrl("macos")}>
              {t.forMacos}
            </LinkText>
          </div>
        ) : (
          <p className="body-text text-text-secondary mt-4 md:mt-6">
            {t.autoStart}{wordGap(locale)}
            <LinkText href={downloadUrl!}>{t.clickHere}</LinkText>
          </p>
        )}
        {/* Ссылка всегда в серверном HTML: os === "other" при SSR, и краулеры
            без JS иначе никогда не увидят путь на /install/* */}
        <Link
          href={sectionPath(locale, os === "macos" ? "/install/macos" : "/install")}
          className="group mt-14 p-4 border border-[#1F1F1F] hover:bg-white/5 body-text text-text-secondary transition-colors flex items-center justify-between gap-6 w-full"
        >
          <div className="flex flex-col">
            <span className="text-accent">{t.installCard.title}</span>
            <span>{os === "macos" ? t.installCard.forMacos : t.installCard.forBoth}</span>
          </div>
          <span className="font-offbit text-2xl group-hover:text-accent transition-colors">→</span>
        </Link>
        <a
          href={t.secondCard.href}
          target={t.secondCard.external ? "_blank" : undefined}
          rel={t.secondCard.external ? "noopener noreferrer" : undefined}
          className="group mt-3 p-4 border border-[#1F1F1F] hover:bg-white/5 body-text text-text-secondary transition-colors flex items-center justify-between gap-6 w-full"
        >
          <div className="flex flex-col">
            <span className="text-accent-blue">{t.secondCard.title}</span>
            <span>{t.secondCard.text}</span>
          </div>
          <span className="font-offbit text-2xl group-hover:text-accent transition-colors">→</span>
        </a>
      </div>
      <div className="w-full max-w-[600px] lg:max-w-[500px] xl:max-w-[600px]">
        <Image
          src="/hero-image-new1.webp"
          alt={t.imageAlt}
          width={600}
          height={400}
          className="w-full h-auto"
        />
      </div>
    </section>
  );
}
