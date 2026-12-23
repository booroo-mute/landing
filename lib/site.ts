import type { Locale } from "./i18n";

/** Canonical public URL (production: https://mute.ac). Override via NEXT_PUBLIC_SITE_URL. */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://mute.ac";

/**
 * Даты последнего содержательного изменения статических страниц (для sitemap
 * и dateModified в разметке). Обновлять вручную при правках текстов —
 * НЕ использовать new Date(): «вечно свежий» lastModified подрывает доверие
 * поисковиков к sitemap. У каждой посадочной своя дата, чтобы правка главной
 * не «обновляла» соседние страницы.
 */
export const HOME_UPDATED = "2026-12-12";
export const DISCORD_ALTERNATIVE_UPDATED = "2026-12-12";
export const VOICE_CHAT_UPDATED = "2026-10-17";
export const DOWNLOAD_UPDATED = "2026-10-10";
export const INSTALL_UPDATED = "2026-10-21";
export const ABOUT_UPDATED = "2026-12-23";
export const LEGAL_UPDATED = "2026-11-29";
/** Страница-инструмент /mic-test и её английская пара. */
export const MIC_TEST_UPDATED = "2026-12-22";
export const EN_MIC_TEST_UPDATED = "2026-12-22";
/** Английские страницы под /en: дата последней содержательной правки каждой. */
export const EN_HOME_UPDATED = "2026-12-13";
export const EN_DOWNLOAD_UPDATED = "2026-12-13";
export const EN_VOICE_CHAT_UPDATED = "2026-12-13";
export const EN_ABOUT_UPDATED = "2026-12-23";
/** День, когда на /en появились переводы документов (privacy, terms, delete-account). */
export const EN_LEGAL_UPDATED = "2026-12-13";
/** Японские страницы под /ja: дата последней содержательной правки каждой. */
export const JA_HOME_UPDATED = "2026-12-23";
export const JA_DOWNLOAD_UPDATED = "2026-12-23";
export const JA_VOICE_CHAT_UPDATED = "2026-12-23";
export const JA_MIC_TEST_UPDATED = "2026-12-23";
export const JA_ABOUT_UPDATED = "2026-12-23";
/** День, когда на /ja появились переводы документов (privacy, terms, delete-account). */
export const JA_LEGAL_UPDATED = "2026-12-23";

/** Дата публичного запуска беты (пост в t.me/mutecalls от 5 января 2026). */
export const PRODUCT_LAUNCHED = "2026-01-05";

/**
 * Скриншоты интерфейса: один список для JSON-LD (SoftwareApplication.screenshot),
 * карты изображений в sitemap и llms.txt. 12.12.2026 ChatGPT на запрос про Mute
 * подставил скриншот чужого приложения: наши лежали под именами calls.webp и
 * chat.webp, шли на страницу через /_next/image и не входили в sitemap.
 * Имена файлов и name на английском: так нейросети формулируют поиск картинок.
 */
export const SCREENSHOTS = [
  {
    src: "/screenshots/mute-voice-chat-group-call.webp",
    width: 1292,
    height: 932,
    name: "Mute voice chat app screenshot: group call in a room of 8",
    alt: "Скриншот Mute: звонок в голосовой комнате на 8 человек, у говорящих подсвечены аватары",
    altEn: "Mute screenshot: a call in a voice room of 8, speakers have a highlighted avatar",
    altJa: "Muteのスクリーンショット：8人のボイスルームでの通話。話している人のアバターが光る",
  },
  {
    src: "/screenshots/mute-voice-chat-text-chat.webp",
    width: 1292,
    height: 932,
    name: "Mute voice chat app screenshot: room text chat",
    alt: "Скриншот Mute: текстовый чат комнаты",
    altEn: "Mute screenshot: the text chat of a room",
    altJa: "Muteのスクリーンショット：ルームのテキストチャット",
  },
  {
    src: "/hero-image-new1.webp",
    width: 1440,
    height: 1254,
    name: "Mute voice chat app screenshot: call window",
    alt: "Скриншот Mute: окно звонка с участниками комнаты",
    altEn: "Mute screenshot: the call window with the people in a room",
    altJa: "Muteのスクリーンショット：ルームの参加者が並ぶ通話ウィンドウ",
  },
] as const;

/**
 * OG-картинка по умолчанию для страниц без своей графики. Страницы, которые
 * задают собственный openGraph, НЕ наследуют images из layout — без этой
 * константы у них не было og:image вовсе.
 */
export const DEFAULT_OG_IMAGE = {
  url: "/open-graph.png",
  width: 1200,
  height: 630,
  alt: "Mute — голосовой чат для игр",
};

/**
 * siteName и locale для страниц со своим openGraph. Next подменяет объект
 * из layout целиком, поэтому у /voice-chat, /download и всех [slug]-страниц
 * пропадали og:site_name и og:locale (видно в HTML сборки 14.09.2026).
 * Разворачивать первым: `openGraph: { ...OG_SITE, title, ... }`.
 * images сюда не класть: у блога и гайдов OG-картинка берётся из
 * opengraph-image.tsx, и общая картинка её бы перекрыла.
 */
export const OG_SITE = { siteName: "Mute", locale: "ru_RU" } as const;

/** То же для английских страниц под /en. */
export const OG_SITE_EN = { siteName: "Mute", locale: "en_US" } as const;
export const DEFAULT_OG_IMAGE_EN = {
  url: "/open-graph.png",
  width: 1200,
  height: 630,
  alt: "Mute, voice chat for gaming",
};

/** То же для японских страниц под /ja. */
export const OG_SITE_JA = { siteName: "Mute", locale: "ja_JP" } as const;
export const DEFAULT_OG_IMAGE_JA = {
  url: "/open-graph.png",
  width: 1200,
  height: 630,
  alt: "Mute、ゲーム向けボイスチャット",
};

/** og:site_name / og:locale и картинка по умолчанию по языку страницы. */
export const OG_SITE_BY_LOCALE: Record<Locale, { siteName: string; locale: string }> = {
  ru: OG_SITE,
  en: OG_SITE_EN,
  ja: OG_SITE_JA,
};
export const DEFAULT_OG_IMAGE_BY_LOCALE: Record<Locale, typeof DEFAULT_OG_IMAGE> = {
  ru: DEFAULT_OG_IMAGE,
  en: DEFAULT_OG_IMAGE_EN,
  ja: DEFAULT_OG_IMAGE_JA,
};
