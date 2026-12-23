import type { Metadata } from "next";
import Link from "next/link";
import DownloadClient from "@/components/DownloadClient";
import Breadcrumbs from "@/components/Breadcrumbs";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { DEFAULT_OG_IMAGE_JA, OG_SITE_JA, SITE_URL, JA_DOWNLOAD_UPDATED, PRODUCT_LAUNCHED } from "@/lib/site";
import { softwareApplicationSchema, webPageSchema } from "@/lib/schema";
import { DOWNLOAD_CONFIG } from "@/lib/downloads";
import { webAppUrl } from "@/lib/webApp";
import { pageAlternates } from "@/lib/alternates";

// Подсказки Google на японском (hl=ja, 23.12.2026): «ボイスチャット アプリ
// pc», «ボイスチャット アプリ ゲーム», «ボイスチャット アプリ 無料», «pc
// 通話アプリ ゲーム». Поэтому в title стоят приложение, ПК и игры.
//
// Японский текст в JSX пишется одной строкой на абзац: перенос строки внутри
// текста JSX превращается в пробел, а между японскими знаками пробела быть
// не должно.
const TITLE = "Muteをダウンロード：PCゲーム向けの無料ボイスチャットアプリ";
const DESCRIPTION =
  "友達とのゲーム通話に使える無料ボイスチャットアプリ「Mute」のダウンロードページです。Windows 10・11と、Apple Silicon搭載Mac（macOS 14以降）に対応。インストール不要のウェブ版もあります。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: pageAlternates("/ja/download"),
  openGraph: {
    ...OG_SITE_JA,
    title: "Muteをダウンロード：ゲーム向け無料ボイスチャット",
    description: "Windows・macOS用の無料アプリ。インストール不要のウェブ版もあります。",
    url: "/ja/download",
    images: [DEFAULT_OG_IMAGE_JA],
    type: "website",
  },
};

const h2 = "title-medium-semibold mt-10 md:mt-12";
const h3 = "title-medium-semibold mt-6 md:mt-8";
const p = "body-text text-text-secondary mt-4";
const link = "text-accent hover:underline";

const PAGE = "ja/download";

// В серверном HTML стоят оба установщика; клиент возвращает выбор по платформе.
// Японских инструкций по установке и справки нет: ссылки ведут на английские
// страницы с пометкой «（英語）».
export default function DownloadPageJa() {
  const modified = DOWNLOAD_CONFIG.released > JA_DOWNLOAD_UPDATED ? DOWNLOAD_CONFIG.released : JA_DOWNLOAD_UPDATED;
  return (
    <>
      <JsonLd
        data={[
          {
            ...softwareApplicationSchema("ja"),
            downloadUrl: [DOWNLOAD_CONFIG.files.windows, DOWNLOAD_CONFIG.files.macos],
          },
          webPageSchema({
            url: `${SITE_URL}/ja/download`,
            name: TITLE,
            description: DESCRIPTION,
            datePublished: PRODUCT_LAUNCHED,
            dateModified: modified,
            locale: "ja",
          }),
        ]}
      />
      <main className="container">
        <div className="max-w-[1200px] mx-auto pt-6 md:pt-8">
          <Breadcrumbs items={[{ label: "ダウンロード" }]} locale="ja" />
        </div>
        <DownloadClient />
        <article className="max-w-[920px] mx-auto pb-12 md:pb-16 lg:pb-[80px]">
          <p className="body-text text-text-secondary text-center">
            Windows・macOS用のMuteは、余計な機能を省いた小さなアプリです。音声通話、テキストチャット、ビデオ、画面共有がひとつにまとまっています。最新バージョンはWindows版が{DOWNLOAD_CONFIG.versions.windows}、macOS版が{DOWNLOAD_CONFIG.versions.macos}で、インストール後は自動で更新されます。macOS版にはApple Silicon（M1以降）とmacOS 14以降が必要です。各バージョンの変更点は<Link href="/releases" className={link}>リリースノート</Link>（ロシア語）にまとめています。インストールしたくない場合は、PCでもスマホでも<a href={webAppUrl(PAGE, "text")} className={link}>ウェブ版</a>をブラウザで使えます。
          </p>

          <h2 className={h2}>ダウンロードの流れ</h2>
          <p className={p}>
            Windowsでは MuteSetup.exe、macOSでは .dmg ファイルのダウンロードが自動で始まります。何も始まらないときは、このページの上部にあるリンクを使ってください。スマホで開いた場合はウェブ版に移動します。インストールが済んだら、登録して、友達に招待リンクを送り、通話を始めましょう。Muteのウィンドウを最小化しても通話は続くので、そのままゲームに戻れます。
          </p>

          <h2 className={h2}>アプリでできること</h2>
          <p className={p}>
            Muteは、いつもの友達とPCゲームをしながら話すためのボイスチャットアプリです。時間制限のない1対1の通話、最大8人のボイスルーム、個別チャットとグループチャットがあります。通話中はカメラをオンにしたり、画面を音声付きで共有したりでき、リプレイや映画を一緒に見るのにも使えます。友達は招待リンクで参加し、公開サーバーやチャンネルはありません。プッシュトゥトークを使えば、選んだキーやマウスボタンを押しているあいだだけマイクの音が送られるので、ゲームを離れずに話せます。これらの機能はすべて、友達リストと同じひとつのウィンドウに収まっています。
          </p>

          <h2 className={h2}>動作環境</h2>
          <p className={p}>
            アプリは、64ビット版のWindows 10・11（約{DOWNLOAD_CONFIG.sizesMb.windows} MBの .exe、管理者権限は不要）と、Apple Silicon搭載のMac（macOS 14以降、約{DOWNLOAD_CONFIG.sizesMb.macos} MBの .dmg）にインストールできます。通話にはインターネット接続とマイクが必要です。マイクは何でもかまいませんが、ヘッドセットをおすすめします。ウェブ版は、Chrome、Safari、FirefoxなどWebRTCに対応したブラウザで動きます。
          </p>

          <h2 className={h2}>インストールしたくない場合はウェブ版</h2>
          <p className={p}>
            <a href={webAppUrl(PAGE, "web-section")} className={link}>beta.mute.ac</a>をブラウザのタブで開けば、通話、ルーム、チャット、ビデオ、画面共有が使えます。スマホでは、同じアドレスをiPhoneのSafariかAndroidのChromeで開いてください。モバイルアプリは開発中です。ブラウザから画面やシステム音声を共有できるかどうかは、ブラウザとOSによって異なります。スマホでは、友達が共有している画面を見ることができます。ゲームをしながらよく通話するなら、PC版アプリのほうが便利です。詳しくは<Link href="/ja/voice-chat" className={link}>ブラウザで使えるボイスチャット</Link>と<Link href="/ja/voice-chat/phone" className={link}>スマホでMuteを使う</Link>のページをご覧ください。
          </p>

          <h2 className={h2}>初回起動時の警告について</h2>
          <p className={p}>
            Windowsでは、インストーラーを初めて実行するとSmartScreenの画面が表示されます。これは小規模な開発元のアプリではよくある表示で、異常ではありません。進め方は<Link href="/en/install/windows" className={link}>Windows向けガイド（英語）</Link>で順を追って説明しています。macOS版は署名済みでAppleの公証を受けているため、macOSではほかのアプリと同じように開けます。インストールの手順は<Link href="/en/install/macos" className={link}>macOS向けガイド（英語）</Link>にあります。インストール後に音が出ない、画面共有が始まらないといった場合は、<Link href="/en/help" className={link}>Muteヘルプ（英語）</Link>をご覧ください。
          </p>

          <h2 className={h2}>よくある質問</h2>
          <h3 className={h3}>Muteは無料ですか？</h3>
          <p className={p}>
            無料です。サブスクリプションも有料機能もなく、通話に時間制限もありません。
          </p>
          <h3 className={h3}>アカウントは必要ですか？</h3>
          <p className={p}>
            必要です。ユーザー名、メールアドレス、パスワードで登録します。電話番号はいりません。ゲスト参加はできないため、友達にもアカウントが必要です。
          </p>
          <h3 className={h3}>インストールしなくても使えますか？</h3>
          <p className={p}>
            使えます。ウェブ版はブラウザで動き、スマホにも対応しています。毎日通話するなら、タブを探さずに済むアプリが向いています。
          </p>
        </article>
      </main>
      <Footer locale="ja" />
    </>
  );
}
