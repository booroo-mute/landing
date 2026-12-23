import { SITE_URL, HOME_UPDATED, PRODUCT_LAUNCHED, SCREENSHOTS } from "./site";
import { DOWNLOAD_CONFIG } from "./downloads";
import { FACTS, FEATURE_LIST, PRODUCT_DEFINITION, PRODUCT_TAGLINE } from "./facts";
import { FEATURE_LIST_EN, PRODUCT_DEFINITION_EN } from "./facts.en";
import { FEATURE_LIST_JA, PRODUCT_DEFINITION_JA } from "./facts.ja";
import { LANGUAGE_TAG, type Locale } from "./i18n";
import type { FaqItem } from "./faq";

// Стабильные @id, чтобы Organization / WebSite / SoftwareApplication
// ссылались друг на друга, а не дублировались как независимые сущности.
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const SOFTWARE_APPLICATION_ID = `${SITE_URL}/#app`;

// Логотип для поисковиков и нейросетей: квадратная иконка приложения 512×512,
// читается на белом и на тёмном фоне. До 12.12.2026 здесь стоял /logo.png:
// светлая надпись в углу прозрачного квадрата, на белом фоне её не видно, и
// ChatGPT в списке приложений показывал Mute без иконки. Имя файла говорящее:
// поиск по картинкам опирается на него и на подпись.
export const LOGO_URL = `${SITE_URL}/mute-logo.png`;
export const LOGO_IMAGE = {
  "@type": "ImageObject",
  url: LOGO_URL,
  contentUrl: LOGO_URL,
  width: 512,
  height: 512,
  caption: "Логотип Mute, голосового чата для игр",
};

/**
 * Другие имена сущности. Адрес сайта и «Mute voice chat» отличают сервис от
 * тёзок (по запросу «mute.ac» поиск показывал криптотокен, файлообменник и
 * издательство), русские написания ловят запросы «мьют», «мут», «муте».
 */
const ALTERNATE_NAMES = ["mute.ac", "Mute voice chat", "Мьют", "Мут", "Муте"];
const ALTERNATE_NAMES_EN = ["mute.ac", "Mute voice chat"];
/** «ミュート» ловит запрос названия катаканой. */
const ALTERNATE_NAMES_JA = ["mute.ac", "Mute voice chat", "ミュート"];

/** Издатель для Article/BlogPosting/TechArticle — ссылка на организацию. */
export const PUBLISHER_REF = {
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: "Mute",
  url: SITE_URL,
  logo: LOGO_IMAGE,
};

export const ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: "Mute",
  alternateName: ALTERNATE_NAMES,
  url: SITE_URL,
  logo: LOGO_IMAGE,
  image: LOGO_URL,
  description: `Небольшая независимая команда, которая делает Mute (mute.ac): ${PRODUCT_TAGLINE}.`,
  foundingDate: "2026",
  // Репозиторий релизов на GitHub убран 12.12.2026: установщики и лента
  // обновлений давно лежат на beta.mute.ac/updates, репозиторий заброшен.
  sameAs: ["https://t.me/mutecalls"],
  contactPoint: {
    "@type": "ContactPoint",
    email: "hello@mute.ac",
    contactType: "customer support",
    availableLanguage: ["Russian"],
  },
};

export const WEBSITE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  name: "Mute",
  url: SITE_URL,
  inLanguage: "ru-RU",
  publisher: { "@id": ORGANIZATION_ID },
};

// Общий объект SoftwareApplication — используется на главной, /download,
// /discord-alternative и /voice-chat.
export const SOFTWARE_APPLICATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": SOFTWARE_APPLICATION_ID,
  name: "Mute",
  alternateName: ALTERNATE_NAMES,
  url: SITE_URL,
  // Первое предложение общее для всех поверхностей (PRODUCT_DEFINITION).
  description: `${PRODUCT_DEFINITION}. Российский аналог Discord: звонки 1:1 с видео, комнаты до ${FACTS.roomLimit} человек, демонстрация экрана, личные и групповые чаты.`,
  applicationCategory: "CommunicationApplication",
  applicationSubCategory: "Voice chat",
  featureList: FEATURE_LIST,
  operatingSystem: ["Windows", "macOS", "Web"],
  browserRequirements: "Браузер с поддержкой WebRTC: Chrome, Яндекс Браузер, Safari, Firefox",
  // Одна версия на схему: берём Windows, основную платформу аудитории.
  softwareVersion: DOWNLOAD_CONFIG.versions.windows,
  downloadUrl: `${SITE_URL}/download`,
  installUrl: `${SITE_URL}/install`,
  releaseNotes: `${SITE_URL}/releases`,
  datePublished: PRODUCT_LAUNCHED,
  // Приложение «свежеет» с каждым релизом, а не с правкой главной.
  dateModified: DOWNLOAD_CONFIG.released > HOME_UPDATED ? DOWNLOAD_CONFIG.released : HOME_UPDATED,
  inLanguage: "ru-RU",
  // Изображение приложения: скриншот звонка, а не надпись на чёрном фоне.
  image: `${SITE_URL}${SCREENSHOTS[0].src}`,
  screenshot: SCREENSHOTS.map((s) => ({
    "@type": "ImageObject",
    url: `${SITE_URL}${s.src}`,
    contentUrl: `${SITE_URL}${s.src}`,
    width: s.width,
    height: s.height,
    name: s.name,
    caption: s.alt,
  })),
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "RUB",
  },
  publisher: { "@id": ORGANIZATION_ID },
  author: { "@id": ORGANIZATION_ID },
};

// ---------- Английская версия (/en) ----------
// Организация и приложение те же сущности с теми же @id; меняются описания,
// язык и адреса. У английского раздела свой узел WebSite: у него другой
// язык и другой корень.
export const WEBSITE_EN_ID = `${SITE_URL}/en#website`;

export const ORGANIZATION_SCHEMA_EN = {
  ...ORGANIZATION_SCHEMA,
  alternateName: ALTERNATE_NAMES_EN,
  logo: { ...LOGO_IMAGE, caption: "Mute logo, voice chat for gaming" },
  description:
    "A small independent team that makes Mute, a free voice chat app for gaming with friends.",
  contactPoint: {
    ...ORGANIZATION_SCHEMA.contactPoint,
    availableLanguage: ["English", "Russian"],
  },
};

export const WEBSITE_SCHEMA_EN = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": WEBSITE_EN_ID,
  name: "Mute",
  url: `${SITE_URL}/en`,
  inLanguage: "en",
  publisher: { "@id": ORGANIZATION_ID },
};

export const SOFTWARE_APPLICATION_SCHEMA_EN = {
  ...SOFTWARE_APPLICATION_SCHEMA,
  alternateName: ALTERNATE_NAMES_EN,
  url: `${SITE_URL}/en`,
  description: `${PRODUCT_DEFINITION_EN}. It has 1:1 calls with video, rooms for up to ${FACTS.roomLimit} people, screen sharing, and direct and group text chats.`,
  featureList: FEATURE_LIST_EN,
  browserRequirements: "A browser with WebRTC support: Chrome, Safari, Firefox",
  downloadUrl: `${SITE_URL}/en/download`,
  installUrl: `${SITE_URL}/en/install`,
  inLanguage: "en",
  screenshot: SCREENSHOTS.map((s) => ({
    "@type": "ImageObject",
    url: `${SITE_URL}${s.src}`,
    contentUrl: `${SITE_URL}${s.src}`,
    width: s.width,
    height: s.height,
    name: s.name,
    caption: s.altEn,
  })),
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

// ---------- Японская версия (/ja) ----------
// Те же сущности с теми же @id, как у английской версии. Японских инструкций
// по установке нет, installUrl ведёт на английские.
export const WEBSITE_JA_ID = `${SITE_URL}/ja#website`;

export const ORGANIZATION_SCHEMA_JA = {
  ...ORGANIZATION_SCHEMA,
  alternateName: ALTERNATE_NAMES_JA,
  logo: { ...LOGO_IMAGE, caption: "Muteのロゴ、ゲーム向けボイスチャット" },
  description:
    "友達とゲームをしながら話すための無料ボイスチャットアプリ「Mute」を開発している、小さな独立チーム。",
  contactPoint: {
    ...ORGANIZATION_SCHEMA.contactPoint,
    availableLanguage: ["English", "Russian"],
  },
};

export const WEBSITE_SCHEMA_JA = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": WEBSITE_JA_ID,
  name: "Mute",
  url: `${SITE_URL}/ja`,
  inLanguage: "ja",
  publisher: { "@id": ORGANIZATION_ID },
};

export const SOFTWARE_APPLICATION_SCHEMA_JA = {
  ...SOFTWARE_APPLICATION_SCHEMA,
  alternateName: ALTERNATE_NAMES_JA,
  url: `${SITE_URL}/ja`,
  description: `${PRODUCT_DEFINITION_JA}です。ビデオ付きの1対1通話、最大${FACTS.roomLimit}人のルーム、画面共有、個別チャットとグループチャットに対応しています。`,
  featureList: FEATURE_LIST_JA,
  browserRequirements: "WebRTC対応のブラウザ：Chrome、Safari、Firefox",
  downloadUrl: `${SITE_URL}/ja/download`,
  installUrl: `${SITE_URL}/en/install`,
  inLanguage: "ja",
  screenshot: SCREENSHOTS.map((s) => ({
    "@type": "ImageObject",
    url: `${SITE_URL}${s.src}`,
    contentUrl: `${SITE_URL}${s.src}`,
    width: s.width,
    height: s.height,
    name: s.name,
    caption: s.altJa,
  })),
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "JPY",
  },
};

// ---------- Таблицы по языкам ----------
// Шаблоны страниц берут разметку по языку отсюда, а не сравнивают язык с "en".
const SITE_SCHEMAS: Record<Locale, ReadonlyArray<Record<string, unknown>>> = {
  ru: [ORGANIZATION_SCHEMA, WEBSITE_SCHEMA],
  en: [ORGANIZATION_SCHEMA_EN, WEBSITE_SCHEMA_EN],
  ja: [ORGANIZATION_SCHEMA_JA, WEBSITE_SCHEMA_JA],
};

const WEBSITE_IDS: Record<Locale, string> = { ru: WEBSITE_ID, en: WEBSITE_EN_ID, ja: WEBSITE_JA_ID };

const SOFTWARE_APPLICATION_SCHEMAS: Record<Locale, Record<string, unknown>> = {
  ru: SOFTWARE_APPLICATION_SCHEMA,
  en: SOFTWARE_APPLICATION_SCHEMA_EN,
  ja: SOFTWARE_APPLICATION_SCHEMA_JA,
};

/** Узлы Organization и WebSite для обвязки страницы на её языке. */
export function siteSchemas(locale: Locale) {
  return [...SITE_SCHEMAS[locale]];
}

/** Узел SoftwareApplication на языке страницы. */
export function softwareApplicationSchema(locale: Locale) {
  return SOFTWARE_APPLICATION_SCHEMAS[locale];
}

interface WebPageOptions {
  /** Абсолютный URL страницы. */
  url: string;
  name: string;
  description: string;
  /** Дата последней содержательной правки (ISO), та же, что в sitemap. */
  dateModified: string;
  datePublished?: string;
  type?: "WebPage" | "CollectionPage" | "AboutPage";
  /** Например, ItemList для индексных страниц. */
  mainEntity?: Record<string, unknown>;
  /** Иллюстрация страницы, абсолютный URL. */
  image?: string;
  /** Язык страницы; по умолчанию русский. */
  locale?: Locale;
}

/**
 * Узел WebPage для посадочных и индексных страниц: даёт поисковикам
 * dateModified и связывает страницу с сайтом и приложением по @id.
 * У статей его нет: там роль страницы играют Article/BlogPosting.
 */
export function webPageSchema({
  url,
  name,
  description,
  dateModified,
  datePublished,
  type = "WebPage",
  mainEntity,
  image,
  locale = "ru",
}: WebPageOptions) {
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: LANGUAGE_TAG[locale],
    isPartOf: { "@id": WEBSITE_IDS[locale] },
    about: { "@id": SOFTWARE_APPLICATION_ID },
    publisher: { "@id": ORGANIZATION_ID },
    ...(datePublished && { datePublished }),
    dateModified,
    ...(image && { image }),
    ...(mainEntity && { mainEntity }),
  };
}

/** Список материалов индексной страницы в порядке показа (mainEntity у CollectionPage). */
export function itemListSchema(items: Array<{ url: string; name: string }>) {
  return {
    "@type": "ItemList",
    numberOfItems: items.length,
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: item.url,
      name: item.name,
    })),
  };
}

export function faqPageSchema(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
