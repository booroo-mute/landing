import { getAllLandings } from "@/lib/landings";
import { SITE_URL, SCREENSHOTS } from "@/lib/site";
import { FACTS } from "@/lib/facts";
import { FACT_LINES_JA, MISSING_LINES_JA, PRODUCT_DEFINITION_JA } from "@/lib/facts.ja";
import { FAQ_ITEMS_JA } from "@/lib/faq.ja";
import { JA_LIVE } from "@/lib/i18n";

// Японский llms.txt (llmstxt.org): короткий машиночитаемый профиль продукта
// для AI-краулеров, из тех же данных, что и страницы под /ja. Пока JA_LIVE
// выключен, отдаётся с noindex, как и сами страницы. Справки и установки на
// японском нет, поэтому эти разделы ведут на английские страницы.
export const dynamic = "force-static";

export async function GET() {
  const landings = getAllLandings("ja");
  const ja = `${SITE_URL}/ja`;
  const en = `${SITE_URL}/en`;

  const body = `# Mute

> ${PRODUCT_DEFINITION_JA}です。
> 時間制限のない1対1の通話、最大${FACTS.roomLimit}人のボイスルーム、ビデオ通話、
> 音声付きの画面共有、個別チャットとグループチャットがあります。
> WindowsとmacOSのアプリのほか、ブラウザで動くウェブ版があります。

## 主なページ

- [ホーム](${ja})：Muteとは何か、何ができるか
- [Muteについて](${ja}/about)：アプリ、名前の由来、あるものとないもの
- [オンラインマイクテスト](${ja}/mic-test)：入力レベルのメーター、5秒間の録音と再生、ノイズ抑制の切り替えができるブラウザ用ツール。音声はページの外に送信されません
- [ブラウザで友達と話せる無料ボイスチャット](${ja}/voice-chat)：ブラウザやスマホで通話を始める方法
${landings.map((l) => `- [${l.title}](${ja}/voice-chat/${l.slug})：${l.description}`).join("\n")}
- [ダウンロード](${ja}/download)：Windows用とmacOS用のインストーラー
- [インストールガイド（英語）](${en}/install)：Windows（SmartScreen）とmacOS（Apple Silicon、macOS 14以降）向けの手順
- [ヘルプ（英語）](${en}/help)：音声、画面共有、招待についての記事
- [ウェブ版](https://beta.mute.ac/welcome)：インストール不要、ブラウザで使うMute
- [Muteのロゴ](${SITE_URL}/mute-logo.png)：アプリのアイコン、PNG 512×512
${SCREENSHOTS.map((s) => `- [${s.altJa}](${SITE_URL}${s.src})：実際のアプリの画面、${s.width}×${s.height}`).join("\n")}

## 事実

${FACT_LINES_JA.map((l) => `- ${l}`).join("\n")}

## Muteにないもの

${MISSING_LINES_JA.map((l) => `- ${l}`).join("\n")}

## よくある質問

${FAQ_ITEMS_JA.map((item) => `### ${item.question}\n\n${item.answer}`).join("\n\n")}

## 連絡先

- ウェブサイト：${ja}
- メール：hello@mute.ac
- Telegramチャンネル（ロシア語）：https://t.me/mutecalls
- このファイルの英語版：${en}/llms.txt
- このファイルのロシア語版（ブログとゲームガイドを含む）：${SITE_URL}/llms.txt
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
      ...(!JA_LIVE && { "X-Robots-Tag": "noindex" }),
    },
  });
}
