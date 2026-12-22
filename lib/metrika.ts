/**
 * Яндекс.Метрика (счётчик 108242058): отправка целей из клиентского кода.
 * tag.js подключается afterInteractive, поэтому в момент раннего useEffect
 * window.ym может ещё не существовать — тогда цель дожидается загрузки
 * (до ~5 секунд), а не теряется. Имена целей задокументированы в
 * docs/seo-deploy-checklist.md.
 */

export const METRIKA_COUNTER_ID = 108242058;

/**
 * Параметры визита, уходящие в init: счётчик общий с beta.mute.ac, и сегмент
 * «Лендинг» в Метрике строится по «Параметры визитов → site = landing», а не
 * по фильтру домена. Именно параметры визита, а не userParams: те живут у
 * посетителя и утащили бы метку в его визиты в веб-приложение.
 */
export const METRIKA_VISIT_PARAMS = { site: "landing" } as const;

/**
 * Код подключения счётчика. В русской обвязке он стоит на странице сразу, в
 * английской появляется после согласия на аналитику (components/ConsentAnalytics).
 */
export const METRIKA_INIT_SCRIPT = `
              (function(m,e,t,r,i,k,a){
                m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
                m[i].l=1*new Date();
                for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
                k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)
              })(window, document,'script','https://mc.yandex.ru/metrika/tag.js?id=${METRIKA_COUNTER_ID}', 'ym');
              ym(${METRIKA_COUNTER_ID}, 'init', {defer:true, ssr:true, clickmap:true, ecommerce:"dataLayer", accurateTrackBounce:true, trackLinks:true, params: {site: '${METRIKA_VISIT_PARAMS.site}'}});
            `;

export type MetrikaGoal =
  | "open_web"
  | "download_click"
  | "download_win"
  | "download_mac"
  | "telegram_click"
  | "guide_cta"
  // Первый успешный доступ к микрофону на /mic-test и /en/mic-test.
  | "mic_test_start";

declare global {
  interface Window {
    ym?: (id: number, action: string, goalOrParams: string | Record<string, unknown>, params?: Record<string, unknown>) => void;
  }
}

export function ymPageView(url: string, referer: string, attempt = 0): void {
  if (typeof window === "undefined") return;
  if (typeof window.ym === "function") {
    window.ym(METRIKA_COUNTER_ID, "hit", url, {
      referer, title: document.title, params: METRIKA_VISIT_PARAMS,
    });
  } else if (attempt < 10) {
    window.setTimeout(() => ymPageView(url, referer, attempt + 1), 500);
  }
}


export function ymReachGoal(goal: MetrikaGoal, params?: Record<string, unknown>, attempt = 0): void {
  if (typeof window === "undefined") return;
  if (typeof window.ym === "function") {
    window.ym(METRIKA_COUNTER_ID, "reachGoal", goal, params);
    return;
  }
  if (attempt < 10) {
    window.setTimeout(() => ymReachGoal(goal, params, attempt + 1), 500);
  }
}
