import type { Metadata } from "next";
import Link from "next/link";
import { JA_ABOUT_UPDATED, DEFAULT_OG_IMAGE_JA, OG_SITE_JA, SITE_URL } from "@/lib/site";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import CtaBanner from "@/components/CtaBanner";
import { ORGANIZATION_SCHEMA_JA, SOFTWARE_APPLICATION_SCHEMA_JA, webPageSchema } from "@/lib/schema";
import { FACTS } from "@/lib/facts";
import { LAUNCHED_JA, PRODUCT_DEFINITION_JA } from "@/lib/facts.ja";
import { pageAlternates } from "@/lib/alternates";

const TITLE = "Muteについて：友達とゲームするためのボイスチャットアプリ";
const DESCRIPTION =
  `Muteは、友達とゲームをしながら話すための無料ボイスチャットアプリです。1対1の通話、最大${FACTS.roomLimit}人のルーム、音声付きの画面共有に対応。Muteでできること、Muteにないもの、開発チームを紹介します。`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: pageAlternates("/ja/about"),
  openGraph: {
    ...OG_SITE_JA,
    title: "Muteについて",
    description: DESCRIPTION,
    url: "/ja/about",
    images: [DEFAULT_OG_IMAGE_JA],
    type: "article",
    modifiedTime: JA_ABOUT_UPDATED,
  },
};

const h2 = "title-medium-semibold mt-10 md:mt-12";
const p = "body-text text-text-secondary mt-4";
const link = "text-accent hover:underline";
const li = "body-text text-text-secondary";

// Японская страница «О Mute». Как и в английской, здесь нет раздела о
// игровом сленге вокруг слова «мут»: он отвечает на русские запросы.
// Японский текст в JSX пишем в одну строку: перенос внутри абзаца стал бы
// пробелом между иероглифами.
export default function AboutPageJa() {
  return (
    <>
      <JsonLd
        data={[
          ORGANIZATION_SCHEMA_JA,
          SOFTWARE_APPLICATION_SCHEMA_JA,
          webPageSchema({
            type: "AboutPage",
            url: `${SITE_URL}/ja/about`,
            name: TITLE,
            description: DESCRIPTION,
            dateModified: JA_ABOUT_UPDATED,
            locale: "ja",
          }),
        ]}
      />
      <Header />
      <main className="container">
        <article className="max-w-[920px] mx-auto pt-10 md:pt-14 lg:pt-[72px] pb-12 md:pb-16 lg:pb-[80px]">
          <Breadcrumbs locale="ja" items={[{ label: "Muteについて" }]} />

          <h1 className="title-large mt-6 md:mt-8">Muteについて</h1>

          <div className="mt-6 md:mt-8 flex flex-col gap-5 md:gap-6">
            <p className="body-text text-text-secondary">{PRODUCT_DEFINITION_JA}です。友達と1対1で通話したり、最大{FACTS.roomLimit}人のボイスルームに集まったり、個別チャットやグループチャットでやり取りしたりできます。カメラをオンにすることも、音声付きで画面を共有することもできます。WindowsとmacOSのアプリのほか、ブラウザでも動き、スマホからも使えます。</p>
            <CtaBanner compact />
          </div>

          <h2 className={h2}>名前の由来</h2>
          <p className={p}>「Mute」という名前には、会話のまわりを静かにしたいという思いを込めています。画面にはサーバーもフィードもストアもなく、通話では最初からノイズキャンセリングがオンになっているので、余計な音が入りにくくなっています。アプリそのものは、声を聞きたい相手と話すためのものです。</p>

          <h2 className={h2}>Muteでできること</h2>
          <ul className="mt-4 list-disc list-inside space-y-3 md:space-y-4">
            <li className={li}>時間制限のない1対1の通話。</li>
            <li className={li}><Link href="/ja/voice-chat/rooms" className={link}>最大{FACTS.roomLimit}人のボイスルーム</Link>。ルームはずっと残るので、毎晩同じ場所に戻ってこられます。</li>
            <li className={li}>個別チャットとグループチャット。</li>
            <li className={li}>ビデオ通話。映像は昔の携帯電話のようなドット絵風に表示され、この表示はオフにもできます。</li>
            <li className={li}>音声付きの<Link href="/ja/voice-chat/screen-share" className={link}>画面共有</Link>。アプリでもブラウザでも使えます。</li>
            <li className={li}>WindowsとmacOSのアプリで使えるプッシュトゥトーク。選んだキーかマウスボタンを押しているあいだだけ、マイクの音が送られます。ウェブ版にプッシュトゥトークはなく、マイクのオンとオフはボタンで切り替えます。設定方法は<Link href="/en/help/push-to-talk" className={link}>プッシュトゥトークのヘルプ記事（英語）</Link>にあります。</li>
            <li className={li}>PCでも<Link href="/ja/voice-chat/phone" className={link}>スマホ</Link>でもブラウザで開けるウェブ版。iPhoneではSafari、AndroidではChromeで動きます。</li>
          </ul>

          <h2 className={h2}>Muteにないもの</h2>
          <p className={p}>Muteには公開サーバーも、チャンネルも、ロールもありません。仲間内で使うためのアプリなので、数百人規模のコミュニティには向いていません。モバイルアプリは開発中で、公開までは、スマホでもウェブ版をお使いください。ゲスト参加の仕組みはないため、友達が通話に入るには本人のアカウントが必要です。登録は1分ほどで終わり、必要なのはユーザー名、メールアドレス、パスワードだけです。電話番号はいりません。</p>

          <h2 className={h2}>料金</h2>
          <p className={p}>無料です。サブスクリプションも有料機能もなく、通話に時間制限もありません。</p>

          <h2 className={h2}>Muteを作っているチーム</h2>
          <p className={p}>少人数の独立系の開発チームです。プロジェクトのお知らせはTelegramチャンネル<a href="https://t.me/mutecalls" className={link} target="_blank" rel="noopener noreferrer">@mutecalls</a>で、更新履歴は<Link href="/releases" className={link}>リリースノート</Link>で公開しています。どちらもロシア語です。お問い合わせは、英語で<a href="mailto:hello@mute.ac" className={link}>hello@mute.ac</a>までお送りください。</p>

          <h2 className={h2}>公開からこれまで</h2>
          <p className={p}>Muteは{LAUNCHED_JA}に公開されました。@mutecallsチャンネルに公開のお知らせを投稿した日です。それ以来、大きめのアップデートを毎月届けています。4月にテキストチャット、5月にビデオ通話と画面共有、9月に新しいWindowsアプリ、10月に新しいmacOSアプリが加わりました。</p>

          <h2 className={h2}>始め方</h2>
          <p className={p}>いちばん手軽なのは、<Link href="/ja/voice-chat" className={link}>ブラウザのボイスチャット</Link>を開いて、招待リンクで友達を誘う方法です。アプリを使いたい場合は、<Link href="/ja/download" className={link}>ダウンロードページ</Link>からどうぞ。音声、画面共有、招待についての疑問には、<Link href="/en/help" className={link}>ヘルプ（英語）</Link>で答えています。</p>

          <CtaBanner />
        </article>
      </main>
      <Footer locale="ja" />
    </>
  );
}
