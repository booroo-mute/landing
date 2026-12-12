"use client";

import { useSyncExternalStore } from "react";
import Script from "next/script";
import MetrikaGoals from "@/components/MetrikaGoals";
import MetrikaPageViews from "@/components/MetrikaPageViews";
import { readConsent, subscribeConsent } from "@/lib/consent";
import { METRIKA_INIT_SCRIPT } from "@/lib/metrika";

// Аналитика английской версии. Счётчик Метрики, цели и first-party cookie
// источника (lib/acquisition.ts) подключаются только после Accept в баннере
// cookie: /en адресован в том числе жителям ЕС и Великобритании. Top.Mail.Ru
// здесь не грузится совсем, это рекламный счётчик русской версии.
const accepted = () => readConsent() === "1";
const notOnServer = () => false;

export default function ConsentAnalytics() {
  const ok = useSyncExternalStore(subscribeConsent, accepted, notOnServer);
  if (!ok) return null;
  return (
    <>
      <MetrikaGoals />
      <MetrikaPageViews />
      <Script id="yandex-metrika" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: METRIKA_INIT_SCRIPT }} />
    </>
  );
}
