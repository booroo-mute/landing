import { SITE_URL, HOME_UPDATED, PRODUCT_LAUNCHED, SCREENSHOTS } from "./site";
import { DOWNLOAD_CONFIG } from "./downloads";
import { FEATURE_LIST } from "./facts";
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
  alternateName: ["Мьют", "Мут", "Муте"],
  url: SITE_URL,
  logo: LOGO_IMAGE,
  image: LOGO_URL,
  description:
    "Небольшая независимая команда, которая делает Mute — бесплатный голосовой чат для игр, работающий в России без VPN.",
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
  alternateName: ["Мьют", "Мут", "Муте"],
  url: SITE_URL,
  description:
    "Голосовой чат для геймеров — российский аналог Discord без VPN. Звонки 1:1 с видео, комнаты до 8 человек, демонстрация экрана, личные и групповые чаты.",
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
}: WebPageOptions) {
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: "ru-RU",
    isPartOf: { "@id": WEBSITE_ID },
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
