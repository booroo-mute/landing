import { getAllLandings } from "@/lib/landings";
import { getAllHelpArticles } from "@/lib/help";
import { getAllInstallGuides } from "@/lib/install";
import { SITE_URL, SCREENSHOTS } from "@/lib/site";
import { FACTS } from "@/lib/facts";
import { FACT_LINES_EN, MISSING_LINES_EN, PRODUCT_DEFINITION_EN } from "@/lib/facts.en";
import { FAQ_ITEMS_EN } from "@/lib/faq.en";
import { EN_LIVE, JA_LIVE } from "@/lib/i18n";

// English llms.txt (llmstxt.org): a short machine-readable profile of the
// product for AI crawlers, built from the same data as the pages under /en.
// Until EN_LIVE it is served with noindex, like the pages themselves.
export const dynamic = "force-static";

export async function GET() {
  const landings = getAllLandings("en");
  const help = getAllHelpArticles("en");
  const install = getAllInstallGuides("en");
  const en = `${SITE_URL}/en`;

  const body = `# Mute

> ${PRODUCT_DEFINITION_EN}.
> It has 1:1 calls with no time limit, voice rooms for up to ${FACTS.roomLimit} people,
> video calls, screen sharing with sound, and direct and group text chats.
> There are apps for Windows and macOS and a web version that runs in the browser.

## Main pages

- [Home](${en}): what Mute is and what it can do
- [About Mute](${en}/about): the app, its name, what it has and what it lacks
- [Online mic test](${en}/mic-test): a browser tool with a level meter, a 5-second recording with playback and a noise suppression switch; the sound stays on the page
- [Voice chat with friends online](${en}/voice-chat): how to start a call in the browser, on a phone too
${landings.map((l) => `- [${l.title}](${en}/voice-chat/${l.slug}): ${l.description}`).join("\n")}
- [Download](${en}/download): installers for Windows and macOS
- [Installation](${en}/install): guides for Windows (SmartScreen) and macOS (Apple Silicon, macOS 14 or later)
${install.map((g) => `- [${g.title}](${en}/install/${g.slug}): ${g.description ?? ""}`).join("\n")}
- [Web version](https://beta.mute.ac/welcome): Mute in the browser with nothing to install
- [Mute logo](${SITE_URL}/mute-logo.png): the app icon, PNG 512×512
${SCREENSHOTS.map((s) => `- [${s.altEn}](${SITE_URL}${s.src}): the real app interface, ${s.width}×${s.height}`).join("\n")}

## Help

${help.map((h) => `- [${h.title}](${en}/help/${h.slug}): ${h.description}`).join("\n")}

## Facts

${FACT_LINES_EN.map((l) => `- ${l}`).join("\n")}

## What Mute does not have

${MISSING_LINES_EN.map((l) => `- ${l}`).join("\n")}

## Frequently asked questions

${FAQ_ITEMS_EN.map((item) => `### ${item.question}\n\n${item.answer}`).join("\n\n")}

## Contacts

- Website: ${en}
- Email: hello@mute.ac
- Telegram channel, in Russian: https://t.me/mutecalls
- This file in Russian, with the blog and game guides: ${SITE_URL}/llms.txt
${JA_LIVE ? `- This file in Japanese: ${SITE_URL}/ja/llms.txt\n` : ""}`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
      ...(!EN_LIVE && { "X-Robots-Tag": "noindex" }),
    },
  });
}
