import type { Metadata } from "next";
import { Golos_Text } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { OSProvider } from "@/components/OSProvider";
import CookieBanner from "@/components/CookieBanner";
import MetrikaGoals from "@/components/MetrikaGoals";
import MetrikaPageViews from "@/components/MetrikaPageViews";
import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/lib/site";
import { ORGANIZATION_SCHEMA, WEBSITE_SCHEMA } from "@/lib/schema";
import { METRIKA_VISIT_PARAMS } from "@/lib/metrika";

const golosText = Golos_Text({
  variable: "--font-golos",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // Сниппет должен отсеивать нецелевой интент «чат-рулетки со незнакомцами»
  // ещё в выдаче: по данным Метрики такие визиты дают отказ ~50%+ и топят
  // поведенческие факторы. Поэтому «с друзьями» и «без случайных собеседников».
  // 30.09–02.10.2026 title был без «голосовой чат» (фразу отдавали странице
  // /voice-chat). Откатили: точный запрос «голосовой чат» из Яндекса за два
  // дня упал с 6–18 до 3 визитов в день, а /voice-chat не вырос. Без данных
  // Вебмастера по позициям эксперимент не повторять.
  title: "Mute — голосовой чат для игр с друзьями",
  // Bing требует description до ~160 символов, иначе игнорирует его
  // и подставляет случайный текст со страницы (ловили сниппет из карточки релиза).
  // 17.11.2026: сниппет переписан под телефон. По «голосовой чат» главная стоит
  // на 7-й позиции на ПК и на мобильных одинаково, но CTR 2,1 % против 0,7 %
  // (GSC 5–15.11; Яндекс за сентябрь: 4 % против 0,8 %), а три четверти
  // показов мобильные. Первые 100 знаков несут ответ, title не трогаем.
  // 23.11.2026: вернули «бесплатный … для игр с друзьями» в начало. За неделю
  // с вариантом «с другом онлайн» мобильный CTR вырос (1,8 → 2,5 %), но
  // «голосовой чат для игр» у главной ушёл с позиции 2,9 на 8,6, а фраза «с
  // другом онлайн» принадлежит /voice-chat (клики 138 → 81). «С телефона» и
  // «без случайных собеседников» оставлены. Сверка 9.12 по устройствам в GSC.
  // 8.12.2026, итог сверки (GSC 23.11–6.12): по «голосовой чат» на телефоне
  // CTR 0,8 % на позиции 6,8 (было 0,7 %), по фразе на всех устройствах 1,8 %
  // за последнюю неделю против 1,2 %, но это 92 клика. Вреда нет, выигрыш не
  // доказан. Описание оставлено и больше не меняется: каждая правка обнуляет
  // замер, а мобильные клики главной на 45 % брендовые («mute»).
  description:
    "Бесплатный голосовой чат для игр с друзьями: в браузере с телефона или в приложении на ПК, без случайных собеседников. Звонки, комнаты до 8 человек, без VPN.",
  verification: {
    ...(process.env.NEXT_PUBLIC_YANDEX_VERIFICATION && {
      yandex: process.env.NEXT_PUBLIC_YANDEX_VERIFICATION,
    }),
    ...(process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION && {
      google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION,
    }),
  },
  openGraph: {
    title: "Mute — голосовой чат для игр с друзьями",
    description:
      "Аналог Discord без VPN. Звонки 1:1, комнаты до 8 человек и чаты с друзьями. Бесплатно.",
    url: SITE_URL,
    siteName: "Mute",
    images: [
      {
        url: "/open-graph.png",
        width: 1200,
        height: 630,
        alt: "Mute — голосовой чат",
      },
    ],
    locale: "ru_RU",
    type: "website",
  },
  // Только тип карточки: title/description/images Next подставляет из
  // openGraph каждой страницы. Если задать их здесь, дочерние страницы
  // унаследуют текст главной (ловили превью гайдов с описанием главной).
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // Без scroll-smooth на html: CSS-плавность анимировала программный сброс
    // прокрутки при смене роута, и контент «уезжал» под sticky-шапку.
    // Плавный скролл логотипа задан в JS.
    <html lang="ru">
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
        <OSProvider>{children}</OSProvider>
        <CookieBanner />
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
