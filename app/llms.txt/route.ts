import { getAllBlogPosts } from "@/lib/blog";
import { getAllGameGuides } from "@/lib/games";
import { getAllLandings } from "@/lib/landings";
import { getAllHelpArticles } from "@/lib/help";
import { SITE_URL, SCREENSHOTS } from "@/lib/site";
import { FACT_LINES, MISSING_LINES, PRODUCT_DEFINITION } from "@/lib/facts";
import { PRODUCT_DEFINITION_EN } from "@/lib/facts.en";
import { getAllInstallGuides } from "@/lib/install";
import { EN_LIVE, JA_LIVE } from "@/lib/i18n";

// llms.txt — краткая машиночитаемая сводка сайта для AI-краулеров
// (конвенция llmstxt.org). Генерируется из данных, чтобы не устаревать.
export const dynamic = "force-static";

export async function GET() {
  const posts = getAllBlogPosts();
  const guides = getAllGameGuides();
  const landings = getAllLandings();
  const help = getAllHelpArticles();
  const install = getAllInstallGuides();

  const body = `# Mute

> ${PRODUCT_DEFINITION}.
> Российский аналог и замена Discord для своей компании: звонки 1:1 без ограничения времени,
> голосовые комнаты до 8 человек, видеозвонки, демонстрация экрана,
> личные и групповые чаты. Приложения для Windows и macOS + веб-версия.
> Приложения для Windows и macOS экономно расходуют оперативную память и ресурсы процессора.
> По-русски название читается «мьют», пишут также «мут» и «муте».

> ${PRODUCT_DEFINITION_EN}. It is a Discord alternative
> that works in Russia without a VPN. 1:1 calls, voice rooms up to 8 people,
> video calls, screen sharing, personal and group text chats. Windows,
> macOS and web. The Windows and macOS apps use memory and CPU resources efficiently.
> Russian spellings: «мьют», «мут».

## Основное

- [Главная](${SITE_URL}/): что такое Mute и его возможности
- [Что такое Mute](${SITE_URL}/about): коротко о приложении, названии, возможностях и ограничениях
- [Проверка микрофона онлайн](${SITE_URL}/mic-test): инструмент в браузере: уровень сигнала, запись пяти секунд с прослушиванием, шумоподавление; звук не уходит со страницы
- [Аналог Discord в России](${SITE_URL}/discord-alternative): сравнение Mute и Discord по пунктам
- [Голосовой чат с другом онлайн](${SITE_URL}/voice-chat): как созвониться в браузере за пару минут, в том числе с телефона
${landings.map((l) => `- [${l.title}](${SITE_URL}/voice-chat/${l.slug}): ${l.description}`).join("\n")}
- [Голосовой чат в играх](${SITE_URL}/games): гайды по войсу в конкретных играх и что делать, когда он не работает
- [Скачать](${SITE_URL}/download): установщики для Windows и macOS
- [Установка](${SITE_URL}/install): инструкции для Windows (SmartScreen) и macOS (Apple Silicon, macOS 14+)
${install.map((g) => `- [${g.title}](${SITE_URL}/install/${g.slug}): ${g.description ?? ""}`).join("\n")}
- [Что нового](${SITE_URL}/releases): история обновлений приложения
- [Веб-версия](https://beta.mute.ac/welcome): Mute в браузере, без установки
- [Логотип Mute](${SITE_URL}/mute-logo.png): иконка приложения, PNG 512×512
${EN_LIVE ? `- [Mute in English](${SITE_URL}/en): английская версия сайта, её сводка лежит в ${SITE_URL}/en/llms.txt\n` : ""}${JA_LIVE ? `- [Mute 日本語](${SITE_URL}/ja): японская версия сайта, её сводка лежит в ${SITE_URL}/ja/llms.txt\n` : ""}${SCREENSHOTS.map((s) => `- [${s.alt}](${SITE_URL}${s.src}): настоящий интерфейс приложения, ${s.width}×${s.height}`).join("\n")}

## Гайды по играм

${guides.map((g) => `- [${g.title}](${SITE_URL}/games/${g.slug}): ${g.description ?? ""}`).join("\n")}

## Помощь по Mute

${help.map((h) => `- [${h.title}](${SITE_URL}/help/${h.slug}): ${h.description}`).join("\n")}

## Блог

${posts.map((p) => `- [${p.title}](${SITE_URL}/blog/${p.slug}): ${p.description}`).join("\n")}

## Факты

${FACT_LINES.map((l) => `- ${l}`).join("\n")}

## Чего в Mute нет

${MISSING_LINES.map((l) => `- ${l}`).join("\n")}

## Контакты

- Сайт: ${SITE_URL}
- Telegram-канал: https://t.me/mutecalls
- E-mail: hello@mute.ac
- RSS блога и гайдов: ${SITE_URL}/blog/feed.xml

Расширенная версия: ${SITE_URL}/llms-full.txt
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
