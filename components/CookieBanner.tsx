"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale } from "@/components/LocaleProvider";
import { localePath, wordGap } from "@/lib/i18n";
import { getUi } from "@/lib/ui";
import { readConsent, subscribeConsent, writeConsent } from "@/lib/consent";

const buttonClass =
  "body-text text-text-primary shrink-0 border border-[#1F1F1F] bg-background-primary px-5 py-3 hover:bg-white/5 transition-colors cursor-pointer";

const undecided = () => readConsent() === null;
const hiddenOnServer = () => false;

// Баннер о cookie. На русской версии он информационный: счётчики аналитики
// от него не зависят, согласно политике (§8) продолжение использования сайта
// означает согласие. На английской (в словаре есть подпись decline) это
// выбор: аналитика включается только после Accept, см. ConsentAnalytics.
// На странице «Итогов» (/itogi/…) баннера нет: на телефоне он закрыл бы
// единственную кнопку страницы (решение от 20 декабря 2026).
export default function CookieBanner() {
  const locale = useLocale();
  const t = getUi(locale).cookie;
  const visible = useSyncExternalStore(subscribeConsent, undecided, hiddenOnServer);
  const pathname = usePathname();

  if (!visible || pathname?.startsWith("/itogi/")) return null;

  const withChoice = t.decline !== "";

  return (
    <div
      className={`fixed bottom-4 right-4 left-4 sm:left-auto sm:max-w-[400px] z-50 bg-background-tertiary border border-[#1F1F1F] p-4 md:p-5 flex gap-4 md:gap-5 ${withChoice ? "flex-col" : "items-center"}`}
    >
      <p className="body-text text-text-secondary">
        {t.before}{wordGap(locale)}
        <Link href={localePath(locale, "/privacy")} className="underline hover:text-accent transition-colors">
          {t.link}
        </Link>
        {t.after}
      </p>
      {withChoice ? (
        <div className="flex gap-3">
          <button type="button" onClick={() => writeConsent("0")} className={`${buttonClass} flex-1`}>
            {t.decline}
          </button>
          <button type="button" onClick={() => writeConsent("1")} className={`${buttonClass} flex-1`}>
            {t.ok}
          </button>
        </div>
      ) : (
        <button type="button" onClick={() => writeConsent("1")} className={buttonClass}>
          {t.ok}
        </button>
      )}
    </div>
  );
}
