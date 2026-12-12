import Script from "next/script";
import "@/app/globals.css";
import { OSProvider } from "@/components/OSProvider";
import { LocaleProvider } from "@/components/LocaleProvider";
import CookieBanner from "@/components/CookieBanner";
import MetrikaGoals from "@/components/MetrikaGoals";
import MetrikaPageViews from "@/components/MetrikaPageViews";
import JsonLd from "@/components/JsonLd";
import { golosText } from "@/lib/fonts";
import type { Locale } from "@/lib/i18n";
import { ORGANIZATION_SCHEMA, WEBSITE_SCHEMA } from "@/lib/schema";
import { METRIKA_VISIT_PARAMS } from "@/lib/metrika";

// Общая обвязка страницы: <html>, <body>, шрифты, разметка организации,
// баннер cookie и счётчики. Её рендерят оба корневых layout (app/(ru) и
// app/en) и app/global-not-found.tsx, который рендерится без layout.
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
        {/* Машиночитаемый профиль продукта для AI-краулеров (llmstxt.org) */}
        <link rel="alternate" type="text/plain" href="/llms.txt" title="llms.txt" />
        {/* Вручную, а не через metadata.alternates: страницы задают свой
            alternates.canonical, и объект из layout на них исчезает целиком */}
        <link rel="alternate" type="application/rss+xml" title="Mute: блог и гайды" href="/blog/feed.xml" />
        <JsonLd data={[ORGANIZATION_SCHEMA, WEBSITE_SCHEMA]} />
        <LocaleProvider locale={locale}>
          <OSProvider>{children}</OSProvider>
          <CookieBanner />
        </LocaleProvider>
        <MetrikaGoals />
        <MetrikaPageViews />
        <Script
          id="yandex-metrika"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(m,e,t,r,i,k,a){
                m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
                m[i].l=1*new Date();
                for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
                k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)
              })(window, document,'script','https://mc.yandex.ru/metrika/tag.js?id=108242058', 'ym');
              ym(108242058, 'init', {defer:true, ssr:true, clickmap:true, ecommerce:"dataLayer", accurateTrackBounce:true, trackLinks:true, params: {site: '${METRIKA_VISIT_PARAMS.site}'}});
            `,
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
      </body>
    </html>
  );
}
