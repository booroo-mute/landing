import { DOWNLOAD_CONFIG } from "@/lib/downloads";
import { MetadataRoute } from "next";
import { getAllReleases, isReleaseHidden } from "@/lib/releases";
import { getAllInstallGuides } from "@/lib/install";
import { getAllGameGuides } from "@/lib/games";
import { getAllBlogPosts } from "@/lib/blog";
import { getAllLandings } from "@/lib/landings";
import { getAllHelpArticles } from "@/lib/help";
import { allImageSrcs } from "@/lib/markdown";
import {
  SITE_URL,
  HOME_UPDATED,
  DISCORD_ALTERNATIVE_UPDATED,
  VOICE_CHAT_UPDATED,
  DOWNLOAD_UPDATED,
  INSTALL_UPDATED,
  ABOUT_UPDATED,
  MIC_TEST_UPDATED,
  LEGAL_UPDATED,
  SCREENSHOTS,
  EN_HOME_UPDATED,
  EN_DOWNLOAD_UPDATED,
  EN_VOICE_CHAT_UPDATED,
  EN_ABOUT_UPDATED,
  EN_MIC_TEST_UPDATED,
  EN_LEGAL_UPDATED,
  JA_HOME_UPDATED,
  JA_DOWNLOAD_UPDATED,
  JA_VOICE_CHAT_UPDATED,
  JA_ABOUT_UPDATED,
  JA_MIC_TEST_UPDATED,
  JA_LEGAL_UPDATED,
} from "@/lib/site";
import { TRANSLATIONS, isLive, type Translation } from "@/lib/i18n";
import { allGroups } from "@/lib/alternates";

/**
 * Адреса переводов и hreflang в sitemap, только для языков, открытых
 * поисковикам: каждой русской странице из группы добавляются alternates, а
 * её переводы встают отдельными записями с теми же alternates.
 */
function withTranslations(entries: MetadataRoute.Sitemap, baseUrl: string): MetadataRoute.Sitemap {
  const live = TRANSLATIONS.filter(isLive);
  if (live.length === 0) return entries;

  const abs = (path: string) => `${baseUrl}${path === "/" ? "" : path}`;
  const latest = (dates: Array<string | undefined>, fallback: string) =>
    dates.filter((d): d is string => Boolean(d)).sort().at(-1) ?? fallback;
  const downloadDate = (updated: string) => (DOWNLOAD_CONFIG.released > updated ? DOWNLOAD_CONFIG.released : updated);
  // Даты статических страниц перевода по русскому пути; у страниц из
  // content/<язык> дата берётся из frontmatter.
  const staticDates: Record<Translation, Record<string, string>> = {
    en: {
      "/": EN_HOME_UPDATED,
      "/download": downloadDate(EN_DOWNLOAD_UPDATED),
      "/voice-chat": EN_VOICE_CHAT_UPDATED,
      "/about": EN_ABOUT_UPDATED,
      "/mic-test": EN_MIC_TEST_UPDATED,
      "/install": latest(getAllInstallGuides("en").map((g) => g.updated ?? g.date), EN_HOME_UPDATED),
      "/help": latest(getAllHelpArticles("en").map((a) => a.updated ?? a.date), EN_HOME_UPDATED),
      "/privacy": EN_LEGAL_UPDATED,
      "/terms": EN_LEGAL_UPDATED,
      "/delete-account": EN_LEGAL_UPDATED,
    },
    ja: {
      "/": JA_HOME_UPDATED,
      "/download": downloadDate(JA_DOWNLOAD_UPDATED),
      "/voice-chat": JA_VOICE_CHAT_UPDATED,
      "/about": JA_ABOUT_UPDATED,
      "/mic-test": JA_MIC_TEST_UPDATED,
      "/privacy": JA_LEGAL_UPDATED,
      "/terms": JA_LEGAL_UPDATED,
      "/delete-account": JA_LEGAL_UPDATED,
    },
  };

  const out = [...entries];
  for (const group of allGroups()) {
    const locales = live.filter((l) => group.paths[l]);
    if (locales.length === 0) continue;
    const i = out.findIndex((e) => e.url === abs(group.ru));
    if (i === -1) continue;
    const languages: Record<string, string> = { ru: abs(group.ru) };
    for (const l of locales) languages[l] = abs(group.paths[l] as string);
    languages["x-default"] = abs(group.ru);
    out[i] = { ...out[i], alternates: { languages } };
    for (const l of locales) {
      out.push({
        url: abs(group.paths[l] as string),
        lastModified: new Date(group.updated[l] ?? staticDates[l][group.ru] ?? staticDates[l]["/"]),
        changeFrequency: "monthly",
        // На ступень ниже русской страницы: основной спрос сайта русский.
        priority: Math.max(0.3, Math.round(((out[i].priority ?? 0.5) - 0.1) * 10) / 10),
        alternates: { languages },
      });
    }
  }
  return out;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SITE_URL;

  // Страницы отдельных обновлений закрыты от поисковиков, в карту идут журналы.
  const releases = getAllReleases().filter((release) => !isReleaseHidden(release));
  const releaseUrls: MetadataRoute.Sitemap = releases.map((release) => ({
    url: `${baseUrl}/releases/${release.slug}`,
    lastModified: new Date(release.updated ?? release.date),
    changeFrequency: "yearly",
    priority: 0.5,
  }));

  const installGuides = getAllInstallGuides();
  const installUrls: MetadataRoute.Sitemap = installGuides.map((guide) => ({
    url: `${baseUrl}/install/${guide.slug}`,
    lastModified: new Date(guide.updated ?? guide.date ?? HOME_UPDATED),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const gameGuides = getAllGameGuides();
  const gameUrls: MetadataRoute.Sitemap = gameGuides.map((guide) => ({
    url: `${baseUrl}/games/${guide.slug}`,
    lastModified: new Date(guide.updated ?? guide.date ?? HOME_UPDATED),
    changeFrequency: "monthly",
    priority: 0.8,
    // Иллюстрации гайдов для image-расширения sitemap (Google); ?v=N
    // оставляем, чтобы адрес совпадал с тем, что стоит на странице.
    images: allImageSrcs(guide.content).map((src) => `${baseUrl}${src}`),
  }));

  const blogPosts = getAllBlogPosts();
  const blogUrls: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.updated ?? post.date),
    changeFrequency: "monthly",
    priority: 0.7,
    // Иллюстрации постов туда же, что и у гайдов.
    images: allImageSrcs(post.content).map((src) => `${baseUrl}${src}`),
  }));

  const landings = getAllLandings();
  const landingUrls: MetadataRoute.Sitemap = landings.map((landing) => ({
    url: `${baseUrl}/voice-chat/${landing.slug}`,
    lastModified: new Date(landing.updated ?? landing.date),
    changeFrequency: "monthly",
    priority: 0.8,
    images: allImageSrcs(landing.content).map((src) => `${baseUrl}${src}`),
  }));

  const helpArticles = getAllHelpArticles();
  const helpUrls: MetadataRoute.Sitemap = helpArticles.map((article) => ({
    url: `${baseUrl}/help/${article.slug}`,
    lastModified: new Date(article.updated ?? article.date),
    changeFrequency: "monthly",
    priority: 0.5,
  }));
  const latestHelp = helpArticles
    .map((a) => a.updated ?? a.date)
    .sort()
    .at(-1);

  const latestRelease = releases[0]?.date;
  // Лента блога меняется и при обновлении старого поста, не только при новом
  const latestBlog = blogPosts
    .map((p) => p.updated ?? p.date)
    .sort()
    .at(-1);
  const latestGame = gameGuides
    .map((g) => g.updated ?? g.date)
    .filter(Boolean)
    .sort()
    .at(-1);

  const entries: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(HOME_UPDATED),
      changeFrequency: "weekly",
      priority: 1,
      images: [`${baseUrl}/mute-logo.png`, ...SCREENSHOTS.map((s) => `${baseUrl}${s.src}`)],
    },
    {
      url: `${baseUrl}/discord-alternative`,
      lastModified: new Date(DISCORD_ALTERNATIVE_UPDATED),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/voice-chat`,
      lastModified: new Date(VOICE_CHAT_UPDATED),
      changeFrequency: "monthly",
      priority: 0.9,
      images: [`${baseUrl}${SCREENSHOTS[0].src}`],
    },
    {
      url: `${baseUrl}/download`,
      // Как dateModified на самой странице: каждый релиз меняет версии на ней.
      lastModified: new Date(DOWNLOAD_CONFIG.released > DOWNLOAD_UPDATED ? DOWNLOAD_CONFIG.released : DOWNLOAD_UPDATED),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(ABOUT_UPDATED),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/mic-test`,
      lastModified: new Date(MIC_TEST_UPDATED),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/install`,
      lastModified: new Date(INSTALL_UPDATED),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/games`,
      lastModified: latestGame ? new Date(latestGame) : new Date(HOME_UPDATED),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: new Date(LEGAL_UPDATED),
      changeFrequency: "monthly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: new Date(LEGAL_UPDATED),
      changeFrequency: "monthly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/delete-account`,
      lastModified: new Date(LEGAL_UPDATED),
      changeFrequency: "monthly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: latestBlog ? new Date(latestBlog) : new Date(HOME_UPDATED),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/releases`,
      lastModified: latestRelease ? new Date(latestRelease) : new Date(HOME_UPDATED),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    ...(helpUrls.length > 0
      ? [
          {
            url: `${baseUrl}/help`,
            lastModified: new Date(latestHelp ?? HOME_UPDATED),
            changeFrequency: "monthly" as const,
            priority: 0.5,
          },
        ]
      : []),
    ...helpUrls,
    ...landingUrls,
    ...installUrls,
    ...gameUrls,
    ...blogUrls,
    ...releaseUrls,
  ];

  return withTranslations(entries, baseUrl);
}
