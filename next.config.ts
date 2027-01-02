import type { NextConfig } from "next";

const SECURITY_HEADERS = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

// Страница проверки микрофона: единственное место на сайте, которому нужен
// микрофон. Правило стоит после общего и заменяет у него один заголовок,
// остальные страницы по-прежнему отдают microphone=().
const MIC_TEST_HEADERS = [
  { key: "Permissions-Policy", value: "camera=(), microphone=(self), geolocation=()" },
];

// Русские страницы лежат в группе маршрутов app/(ru), и Next дописывает к
// адресам сгенерированных картинок (opengraph-image.tsx) суффикс: первые
// шесть знаков djb2-хэша пути папки в base36, например
// /blog/<slug>/opengraph-image-9vbx5t. Адреса без суффикса стояли в og:image
// до 13.12.2026 и остались в кэшах превью, поэтому отдаём по ним ту же
// картинку. Алгоритм повторяет getMetadataRouteSuffix из
// next/dist/lib/metadata/get-metadata-route.js; при обновлении Next сверить.
function ogImageSuffix(appDir: string): string {
  let hash = 5381;
  for (let i = 0; i < appDir.length; i++) {
    hash = ((hash << 5) + hash + appDir.charCodeAt(i)) & 0xffffffff;
  }
  return (hash >>> 0).toString(36).slice(0, 6);
}
const OG_IMAGE_SECTIONS = ["blog", "games", "help", "install", "releases"];

const nextConfig: NextConfig = {
  // Сборка идёт на продовой машине рядом с живыми звонками (4 ядра, mediasoup).
  // По умолчанию Next берёт под статическую генерацию все ядра минус одно, и
  // на графике хоста это минута под 80% CPU (24.09.2026). Два воркера вдвое
  // мягче, сборка на ~50 страниц дольше на секунды. Вместе с nice в deploy.sh.
  // globalNotFound: корневых layout два (app/(ru) и app/en), и страницу 404
  // для адресов без маршрута отдаёт app/global-not-found.tsx.
  experimental: { cpus: 2, globalNotFound: true },
  // Заголовок X-Powered-By ничего не даёт, кроме подсказки сканерам уязвимостей.
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    // Первая иллюстрация гайда идёт через next/image (мобильный LCP):
    // кэш оптимизатора держим столько же, сколько статику из public/.
    minimumCacheTTL: 2592000,
    // Иллюстрации гайдов живут с ?v=N (сброс кэша при замене файла); без
    // localPatterns next/image отказывается от src с query-строкой.
    localPatterns: [{ pathname: "/**" }],
  },
  async headers() {
    return [
      { source: "/:path*", headers: SECURITY_HEADERS },
      { source: "/mic-test", headers: MIC_TEST_HEADERS },
      { source: "/en/mic-test", headers: MIC_TEST_HEADERS },
      { source: "/ja/mic-test", headers: MIC_TEST_HEADERS },
      // Статика из public/ по умолчанию отдаётся с max-age=0 (перепроверка
      // по ETag на каждый запрос). Картинки и шрифты меняются редко; при
      // замене файла с тем же именем добавляйте ?v=N к URL (см. content/games).
      {
        source: "/:file(.*\\.(?:webp|jpe?g|png|svg|woff2|ico))",
        headers: [
          { key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" },
        ],
      },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        ...OG_IMAGE_SECTIONS.map((section) => ({
          source: `/${section}/:slug/opengraph-image`,
          destination: `/${section}/:slug/opengraph-image-${ogImageSuffix(`/(ru)/${section}/[slug]`)}`,
        })),
        {
          source: "/itogi/:year/:token/opengraph-image",
          destination: `/itogi/:year/:token/opengraph-image-${ogImageSuffix("/(ru)/itogi/[year]/[token]")}`,
        },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
  async redirects() {
    return [
      // Скриншоты получили постоянные говорящие адреса (12 декабря 2026);
      // старые стояли в JSON-LD и в обложках внешних публикаций.
      { source: "/calls.webp", destination: "/screenshots/mute-voice-chat-group-call.webp", permanent: true },
      { source: "/chat.webp", destination: "/screenshots/mute-voice-chat-text-chat.webp", permanent: true },
      // /mute-icon.png был битым (прозрачный квадрат 64×64 с иконкой в углу)
      // и нигде не использовался; адрес отдаём на настоящий логотип.
      { source: "/mute-icon.png", destination: "/mute-logo.png", permanent: true },
      // «Итоги года» переехали с /y/ на /itogi/ (3 декабря 2026, до того как
      // кто-то получил ссылки). 307, а не 308: см. правило про «хвосты» ниже.
      { source: "/y/:year/:token", destination: "/itogi/:year/:token", permanent: false },
      { source: "/blog/golosovoy-chat-v-brauz%D0%B5%D1%80%D0%B5", destination: "/blog/golosovoy-chat-v-brauzere", permanent: true },
      // Вымышленные релизы 1.x удалены (реальная версия приложения — 0.x).
      // URL были в sitemap и могли попасть в индекс — отдаём 301 на список релизов.
      // /releases/1-3-0 был здесь же до 22.12.2026, когда вышла настоящая 1.3.0.
      ...["1-0-0"].map((slug) => ({
        source: `/releases/${slug}`,
        destination: "/releases",
        permanent: true,
      })),
      // Посты о версиях Mute для Mac сведены в /releases/mac, а 09.10.2026
      // тот заменён общим постом о 1.0.4: с этой версии Mac и Windows
      // выходят вместе, с одинаковыми возможностями и одним номером.
      // 11.10.2026 пост о 1.0.4 вошёл в общий пост о 1.0.8 (ниже).
      ...["mac", "mac-1-0-0", "mac-1-0-2", "mac-1-0-3"].map((slug) => ({
        source: `/releases/${slug}`,
        destination: "/releases/1-4-0",
        permanent: true,
      })),
      // 11.10.2026: посты о 1.0.4, 1.0.6 и 1.0.7 сведены в один пост с 1.0.8,
      // 12.10.2026 тот переехал на 1.0.9, затем на 1.1.0, 14.10.2026 на 1.1.1, 1.1.2, 1.1.3 и 1.1.4, 16.10.2026 на 1.1.5, 20.10.2026 на 1.1.6, 27.10.2026 на 1.1.7, 09.11.2026 на 1.1.8, 14.11.2026 на 1.1.9, 15.11.2026 на 1.2.0, 16.11.2026 на 1.2.1, 21.11.2026 на 1.2.2, 27.11.2026 на 1.2.3, 1.2.4 и 1.2.5, 28.11.2026 на 1.2.6, 30.11.2026 на 1.2.7, 03.12.2026 на 1.2.8, 04.12.2026 на 1.2.9, 08.12.2026 на 1.2.10, 22.12.2026 на 1.3.0, 23.12.2026 на 1.3.1 и 1.3.2, 24.12.2026 на 1.3.3, 29.12.2026 на 1.3.4 и 1.3.5, 02.01.2027 на 1.4.0
      // (новая версия сверху, старые адреса ведут туда).
      ...["1-0-4", "1-0-6", "1-0-7", "1-0-8", "1-0-9", "1-1-0", "1-1-1", "1-1-2", "1-1-3", "1-1-4", "1-1-5", "1-1-6", "1-1-7", "1-1-8", "1-1-9", "1-2-0", "1-2-1", "1-2-2", "1-2-3", "1-2-4", "1-2-5", "1-2-6", "1-2-7", "1-2-8", "1-2-9", "1-2-10", "1-3-0", "1-3-1", "1-3-2", "1-3-3", "1-3-4", "1-3-5"].map((slug) => ({
        source: `/releases/${slug}`,
        destination: "/releases/1-4-0",
        permanent: true,
      })),
      // 12.12.2026: девять коротких постов о ранних обновлениях и августовская
      // заметка в блоге сведены в /releases/arhiv-2026. За 28 дней в Google и
      // 14 дней в Яндексе на всех вместе 2 клика, семь из девяти Google не
      // держал в индексе. Сентябрьская заметка из блога вошла в пост о
      // сентябрьском обновлении.
      ...["0-2-1", "0-2-2", "pixel-interfeys", "tekstovye-chaty", "reakcii-i-upominaniya", "videozvonki", "invajt-ssylki", "leto-2026-nadezhnost", "avgust-2026-nadezhnost"].map((slug) => ({
        source: `/releases/${slug}`,
        destination: "/releases/arhiv-2026",
        permanent: true,
      })),
      { source: "/blog/chto-pochinili-v-mute-avgust-2026", destination: "/releases/arhiv-2026", permanent: true },
      { source: "/blog/chto-novogo-v-mute-sentyabr-2026", destination: "/releases/arhiv-2026", permanent: true },
      // 27.12.2026: сентябрьский пост и заметка о демонстрации экрана вошли в
      // /releases/arhiv-2026. За 1 ноября – 26 декабря в Google у них 1 клик
      // на двоих при 75 показах.
      ...["sentyabr-2026-zvuk-i-ustroystva", "demonstraciya-ekrana"].map((slug) => ({
        source: `/releases/${slug}`,
        destination: "/releases/arhiv-2026",
        permanent: true,
      })),
      // 12.12.2026: слияния постов, которые Google не взял в индекс, в страницы
      // с трафиком. Уникальные разделы перенесены в целевые страницы.
      { source: "/blog/kak-sozvonitsya-s-drugom-iz-drugoy-strany", destination: "/blog/kak-razgovarivat-s-drugom-onlayn", permanent: true },
      { source: "/blog/kak-poigrat-v-minecraft-s-drugom", destination: "/games/minecraft", permanent: true },
      { source: "/blog/smotret-film-vmeste-onlayn-s-drugom", destination: "/voice-chat/screen-share", permanent: true },
      { source: "/games/wardogs", destination: "/blog/ne-slyshno-timmeytov-v-igre", permanent: true },
      // Подборка кооперативов: 0 кликов в Google (вне индекса) и 0 в Яндексе.
      // Старый адрес igry-bez-golosovogo-chata выше ведёт сразу на /games.
      { source: "/blog/vo-chto-poigrat-s-drugom-po-seti", destination: "/games", permanent: true },
      // 27.12.2026: пять сравнений «Mute или …» от 23 декабря сведены в обзор
      // «Чем заменить Discord в России». В обзоре уже был раздел про каждый из
      // этих сервисов; цены, запуск, показ экрана и работа в России перенесены
      // туда. Шесть похожих страниц сравнений вышли одной пачкой, и сразу после
      // этого Google опустил внутренние страницы сайта (docs, раздел 29).
      ...["mute-ili-teamspeak", "mute-ili-mumble", "mute-ili-revolt", "mute-ili-vk-zvonki", "mute-ili-telegram"].map((slug) => ({
        source: `/blog/${slug}`,
        destination: "/blog/chem-zamenit-discord-v-rossii",
        permanent: true,
      })),
      // Два поста сняты 14.09.2026 — адреса были в индексе,
      // ведём на ближайшие по смыслу страницы.
      { source: "/blog/zapret-dlya-discord-ne-rabotaet", destination: "/blog/discord-ne-rabotaet-segodnya", permanent: true },
      { source: "/blog/vpn-tolko-dlya-discord", destination: "/discord-alternative", permanent: true },
      { source: "/blog/teamspeak-telegram-ili-mute", destination: "/discord-alternative", permanent: true },
      { source: "/blog/analogi-discord-v-rossii", destination: "/discord-alternative", permanent: true },
      { source: "/blog/smotret-anime-vmeste-s-drugom", destination: "/voice-chat/screen-share", permanent: true },
      { source: "/blog/igry-bez-golosovogo-chata", destination: "/games", permanent: true },
      { source: "/blog/kak-pozvonit-druzyam-v-igre-bez-discord", destination: "/blog/kak-razgovarivat-s-drugom-onlayn", permanent: true },
      { source: "/blog/mute-na-telefone", destination: "/voice-chat/phone", permanent: true },
      // 17.11.2026: Google дважды отказался индексировать пост (дубль интента с
      // трансляцией Steam и посадочной про демонстрацию). Таблица трёх способов
      // переехала на посадочную.
      { source: "/blog/kak-pokazat-igru-drugu", destination: "/voice-chat/screen-share", permanent: true },
      { source: "/blog/discord-na-ps5-i-xbox-v-rossii", destination: "/voice-chat/console", permanent: true },
      // 27.12.2026: пост про зимнюю распродажу Steam снят раньше срока (был
      // назначен на 5 января): 6 визитов за 17–23 декабря при пороге 100,
      // в Google 5 кликов при 1 439 показах за 1 ноября – 26 декабря.
      { source: "/blog/zimnyaya-rasprodazha-steam-2026", destination: "/games/steam", permanent: true },
      // 2 декабря 2026: пост про GTA 6 на ПК собрал 5 визитов за 16 дней и не вошёл
      // в индекс Google. Вопрос про ПК закрыт в FAQ консольной страницы.
      { source: "/blog/kogda-gta-6-na-pk", destination: "/voice-chat/console", permanent: true },
      // В логах встречаются /games/roblox~~~Голосовой и /games/robloxГолосовой —
      // хвост заголовка прилипает к ссылке при копировании из мессенджеров.
      // Точка исключена из «хвоста»: иначе под правило попадают картинки
      // /games/*.webp и *-og.jpg (редиректы срабатывают раньше статики).
      // 307, а не 308: постоянный редирект браузеры кешируют бессрочно, и
      // одна ошибка в правиле (как с картинками 13.09) залипает у посетителей.
      // То же для остальных разделов и корневых страниц: в Метрике видны
      // «/voice-chat отзывы» и «/voice-chat jnpsds», набранные в адресной строке.
      {
        source: "/:section(blog|games|voice-chat|install|releases)/:slug([a-z0-9-]+):junk([^a-z0-9\\-/.].*)",
        destination: "/:section/:slug",
        permanent: false,
      },
      {
        source: "/:page(voice-chat|download|discord-alternative|games|blog|install|releases):junk([^a-z0-9\\-/.].*)",
        destination: "/:page",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
