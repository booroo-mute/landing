import Script from "next/script";
import "@/app/globals.css";
import { OSProvider } from "@/components/OSProvider";
import { LocaleProvider } from "@/components/LocaleProvider";
import CookieBanner from "@/components/CookieBanner";
import MetrikaGoals from "@/components/MetrikaGoals";
import MetrikaPageViews from "@/components/MetrikaPageViews";
import JsonLd from "@/components/JsonLd";
import { golosText } from "@/lib/fonts";
import { isLive, localePath, type Locale } from "@/lib/i18n";
import ConsentAnalytics from "@/components/ConsentAnalytics";
import { siteSchemas } from "@/lib/schema";
import { METRIKA_INIT_SCRIPT } from "@/lib/metrika";

// Общая обвязка страницы: <html>, <body>, шрифты, разметка организации,
// баннер cookie и счётчики. Её рендерят корневые layout всех языков
// (app/(ru), app/en) и app/global-not-found.tsx, который рендерится без layout.
export default function SiteShell({
  locale,
  children,
}: Readonly<{
  locale: Locale;
  children: React.ReactNode;
}>) {
  return (
    // Без scroll-smooth на html: CSS-плавность анимировала программный сброс
    // прокрутки при смене роута, и контент «уезжал» под sticky-шапку.
    // Плавный скролл логотипа задан в JS.
    <html lang={locale}>
      <body className={`${golosText.variable} antialiased`}>
        {/* OffBit подключён через @font-face в globals.css и не попадает под
            автопрелоад next/font — прелоадим вручную, чтобы заголовки не мигали */}
        <link
          rel="preload"
          href="/fonts/OffBit-Regular.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/OffBit-Bold.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        {locale === "ru" && (
          <>
            {/* Машиночитаемый профиль продукта для AI-краулеров (llmstxt.org) */}
            <link rel="alternate" type="text/plain" href="/llms.txt" title="llms.txt" />
            {/* Вручную, а не через metadata.alternates: страницы задают свой
                alternates.canonical, и объект из layout на них исчезает целиком */}
            <link rel="alternate" type="application/rss+xml" title="Mute: блог и гайды" href="/blog/feed.xml" />
          </>
        )}
        {locale !== "ru" && isLive(locale) && (
          <link rel="alternate" type="text/plain" href={localePath(locale, "/llms.txt")} title="llms.txt" />
        )}
        <JsonLd data={siteSchemas(locale)} />
        <LocaleProvider locale={locale}>
          <OSProvider>{children}</OSProvider>
          <CookieBanner />
        </LocaleProvider>
        {locale === "ru" ? (
          <>
            <MetrikaGoals />
            <MetrikaPageViews />
            <Script
              id="yandex-metrika"
              strategy="afterInteractive"
              dangerouslySetInnerHTML={{
                __html: METRIKA_INIT_SCRIPT,
              }}
            />
            <noscript>
              <div>
                <img src="https://mc.yandex.ru/watch/108242058" style={{position:"absolute",left:"-9999px"}} alt="" />
              </div>
            </noscript>
            <Script
              id="top-mailru"
              strategy="afterInteractive"
              dangerouslySetInnerHTML={{
                __html: `
                  var _tmr = window._tmr || (window._tmr = []);
                  _tmr.push({id: "3772222", type: "pageView", start: (new Date()).getTime()});
                  (function (d, w, id) {
                    if (d.getElementById(id)) return;
                    var ts = d.createElement("script"); ts.type = "text/javascript"; ts.async = true; ts.id = id;
                    ts.src = "https://top-fwz1.mail.ru/js/code.js";
                    var f = function () {var s = d.getElementsByTagName("script")[0]; s.parentNode.insertBefore(ts, s);};
                    if (w.opera == "[object Opera]") { d.addEventListener("DOMContentLoaded", f, false); } else { f(); }
                  })(document, window, "tmr-code");
                `,
              }}
            />
            <noscript>
              <div>
                <img src="https://top-fwz1.mail.ru/counter?id=3772222;js=na" style={{position:"absolute",left:"-9999px"}} alt="Top.Mail.Ru" />
              </div>
            </noscript>
          </>
        ) : (
          <ConsentAnalytics />
        )}
      </body>
    </html>
  );
}
