"use client";

import Image from "next/image";
import ButtonPrimary from "./ButtonPrimary";
import ButtonSecondary from "./ButtonSecondary";
import { usePathname } from "next/navigation";
import { useOS } from "@/components/OSProvider";
import { useLocale } from "@/components/LocaleProvider";
import { localePath } from "@/lib/i18n";
import { getUi } from "@/lib/ui";
import { webAppUrl, pageIdFromPath } from "@/lib/webApp";

interface CtaBannerProps {
  /** Компактная однострочная версия для середины статьи. */
  compact?: boolean;
  heading?: string;
  text?: string;
}

// Баннер-призыв в статьях вместо голых кнопок: квадратный знак Mute, короткая
// подводка и кнопки как в hero (зависят от ОС, поэтому компонент клиентский,
// как и HeroBlock). data-goal="guide_cta" и адреса ссылок совпадают с тем,
// что считает MetrikaGoals; data-variant уходит в параметры цели.
// Тексты по умолчанию: lib/ui/<язык>.ts (cta).
export default function CtaBanner({ compact = false, heading: headingProp, text: textProp }: CtaBannerProps) {
  const os = useOS();
  const locale = useLocale();
  const ui = getUi(locale);
  const heading = headingProp ?? ui.cta.heading;
  const text = textProp ?? (compact ? ui.cta.compactText : ui.cta.text);
  const isMobile = os === "mobile" || os === "other";
  const icon = os === "macos" ? "/macos.svg" : "/windows.svg";
  const label = os === "macos" ? ui.common.downloadFor.macos : ui.common.downloadFor.windows;
  // Тот же адрес, что ловит MetrikaGoals как open_web, плюс UTM страницы и места.
  const pathname = usePathname();
  const WEB_URL = webAppUrl(pageIdFromPath(pathname), compact ? "cta-compact" : "cta-full");

  if (compact) {
    return (
      <aside
        data-goal="guide_cta"
        data-variant="compact"
        aria-label={ui.cta.ariaLabel}
        className="my-8 md:my-10 bg-background-secondary p-3 md:p-4 flex flex-col sm:flex-row sm:items-center gap-3 md:gap-4"
      >
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <Image src="/mute-icon.svg" alt="" width={44} height={44} className="w-11 h-11 shrink-0" />
          <div className="min-w-0">
            <p className="body-text font-medium">{heading}</p>
            <p className="body-text text-text-secondary">{text}</p>
          </div>
        </div>
        <ButtonPrimary href={WEB_URL} target="_blank" className="sm:w-fit sm:shrink-0">
          {isMobile ? ui.common.startTalking : ui.common.openInBrowser}
        </ButtonPrimary>
      </aside>
    );
  }

  return (
    <aside
      data-goal="guide_cta"
      data-variant="full"
      aria-label={ui.cta.ariaLabel}
      // Кнопки всегда под текстом: колонка статьи не шире 920px, и в строке
      // две кнопки (~500px) оставляли тексту узкий столбик с переносом заголовка.
      className="mt-10 md:mt-12 bg-background-secondary p-4 md:p-6 flex flex-col gap-5 md:gap-6"
    >
      <div className="flex items-start gap-4 md:gap-5 min-w-0">
        <Image
          src="/mute-icon.svg"
          alt=""
          width={80}
          height={80}
          className="w-12 h-12 md:w-16 md:h-16 lg:w-20 lg:h-20 shrink-0"
        />
        <div className="min-w-0">
          <p className="title-medium-semibold">{heading}</p>
          <p className="body-text text-text-secondary mt-1 md:mt-2">{text}</p>
        </div>
      </div>
      <div className="flex flex-col sm:flex-row gap-3">
        {isMobile ? (
          <ButtonPrimary href={WEB_URL} target="_blank" className="md:w-fit">
            {ui.common.startTalking}
          </ButtonPrimary>
        ) : (
          <>
            <ButtonPrimary icon={icon} href={localePath(locale, "/download")} className="md:w-fit">
              {label}
            </ButtonPrimary>
            <ButtonSecondary href={WEB_URL} target="_blank" className="md:w-fit">
              {ui.common.openInBrowser}
            </ButtonSecondary>
          </>
        )}
      </div>
    </aside>
  );
}
