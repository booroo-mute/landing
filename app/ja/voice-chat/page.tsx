import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import FaqSection from "@/components/FaqSection";
import JsonLd from "@/components/JsonLd";
import CtaBanner from "@/components/CtaBanner";
import MarkdownImage from "@/components/MarkdownImage";
import { FAQ_ITEMS_JA } from "@/lib/faq.ja";
import { FACTS } from "@/lib/facts";
import { softwareApplicationSchema, webPageSchema } from "@/lib/schema";
import { DEFAULT_OG_IMAGE_JA, OG_SITE_JA, SITE_URL, JA_VOICE_CHAT_UPDATED } from "@/lib/site";
import { getUi } from "@/lib/ui";
import { webAppUrl } from "@/lib/webApp";
import { pageAlternates } from "@/lib/alternates";

// Подсказки Google на японском (hl=ja, 23.12.2026): «ボイスチャット 無料
// ブラウザ», «ボイスチャット 無料 サイト», «ボイチャ サイト 無料», «ボイチャ
// ブラウザ». У «ボイスチャット アプリ» есть ветка «出会い» (знакомства): Mute
// её не обслуживает, поэтому в title и на первом экране стоит «友達と», а в
// FAQ есть вопрос про незнакомцев.
//
// Абзац японского текста в JSX идёт одной строкой: перенос строки внутри
// текста JSX стал бы пробелом между знаками.
const TITLE = "ブラウザで使える無料ボイスチャット：インストール不要で友達と通話";
const DESCRIPTION =
  `友達と話すための無料ボイスチャットです。知らない人とつながることはありません。1対1の通話、最大${FACTS.roomLimit}人のルーム、ビデオ、画面共有に対応。ブラウザだけで、スマホでも使えます。`;

export const metadata: Metadata = {
  title: `${TITLE} | Mute`,
  description: DESCRIPTION,
  alternates: pageAlternates("/ja/voice-chat"),
  openGraph: {
    ...OG_SITE_JA,
    title: "友達と使える無料ボイスチャット | Mute",
    description:
      "ブラウザでMuteを開き、友達に招待リンクを送れば通話できます。無料で、参加できるのは招待した相手だけです。",
    url: "/ja/voice-chat",
    images: [DEFAULT_OG_IMAGE_JA],
    // "article", а не "website": modifiedTime Next выводит только для него.
    type: "article",
    modifiedTime: JA_VOICE_CHAT_UPDATED,
  },
};

// Вопросы главной, которые подходят этой странице. Разметка FAQPage стоит
// только на главной, поэтому здесь секция идёт без неё.
const faqQuestions = [
  "アカウントは必要ですか？",
  "友達を招待するにはどうすればいいですか？",
  "ルームには何人まで入れますか？",
  "ビデオ通話や画面共有はできますか？",
  "プッシュトゥトークはありますか？",
  "インストールせずに使えますか？",
  "通話は誰に聞こえますか？",
  "知らない人と話すためのサービスですか？",
];
const faqSubset = FAQ_ITEMS_JA.filter((item) => faqQuestions.includes(item.question));

const h2 = "title-medium-semibold mt-10 md:mt-12";
const p = "body-text text-text-secondary mt-4";
const link = "text-accent hover:underline";

const PAGE = "ja/voice-chat";

// Хаб раздела: у комнат, демонстрации экрана и телефона свои страницы под
// /ja/voice-chat/<slug>, здесь каждой отведён абзац со ссылкой.
export default function VoiceChatPageJa() {
  const t = getUi("ja").landing;
  return (
    <>
      <JsonLd
        data={[
          softwareApplicationSchema("ja"),
          webPageSchema({
            url: `${SITE_URL}/ja/voice-chat`,
            name: TITLE,
            description: DESCRIPTION,
            dateModified: JA_VOICE_CHAT_UPDATED,
            locale: "ja",
          }),
        ]}
      />
      <Header />
      <main className="container">
        <article className="max-w-[920px] mx-auto pt-10 md:pt-14 lg:pt-[72px] pb-12 md:pb-16 lg:pb-[80px]">
          <Breadcrumbs locale="ja" items={[{ label: t.section }]} />

          <h1 className="title-large mt-6 md:mt-8">ブラウザで友達と話せる無料ボイスチャット</h1>

          <div className="mt-6 md:mt-8 flex flex-col gap-5 md:gap-6">
            <p className="body-text text-text-secondary">
              Muteは、ブラウザでも、WindowsとmacOSのアプリでも使えるボイスチャットです。登録して、友達に招待リンクを送ってください。友達が登録すると、あなたのルームに参加するか、あなたを友達に追加するかをその場で選べます。友達と2人で時間を気にせず話すときも、最大{FACTS.roomLimit}人で集まるときも、無料で使えます。
            </p>
            {/* Регистрация названа рядом с кнопкой, чтобы она не стала
                сюрпризом на следующем шаге. */}
            <CtaBanner compact text={t.compactCta} />
            <p className="body-text text-text-secondary">
              Muteにランダムマッチングや公開ルームはありません。通話に入れるのは、あなたが招待した相手だけです。
            </p>
          </div>

          <h2 className={h2}>通話を始めるまで</h2>
          <ol className="mt-4 list-decimal list-inside space-y-3 md:space-y-4">
            <li className="body-text text-text-secondary">
              <a href={webAppUrl(PAGE, "steps")} className={link}>Muteのウェブ版</a>をお使いのブラウザで開くか、WindowsまたはmacOS用の<Link href="/ja/download" className={link}>アプリをダウンロード</Link>します。
            </li>
            <li className="body-text text-text-secondary">
              ユーザー名、メールアドレス、パスワードで登録します。電話番号は聞かれません。
            </li>
            <li className="body-text text-text-secondary">
              招待リンクを、ふだん使っているメッセージアプリなどで友達に送ります。
            </li>
            <li className="body-text text-text-secondary">
              友達がリンクを開いて登録すると、あなたを友達に追加するか、ルームに参加するかを選べます。これで通話できます。
            </li>
          </ol>

          <MarkdownImage
            src="/screenshots/mute-voice-chat-group-call.webp"
            alt="Muteでの通話：8人の友達がルームに参加していて、話している人のアバターが光り、下にマイク、サウンド、通話終了のボタンが並ぶ"
            className="w-full h-auto mt-8 md:mt-10"
          />

          <h2 className={h2}>ダウンロード不要の無料ボイスチャットサイト</h2>
          <p className={p}>
            友達とボイチャできるサイトを探しているなら、Muteがそのまま使えます。<a href={webAppUrl(PAGE, "site")} className={link}>beta.mute.ac</a>をブラウザのタブで開いて登録すれば使え、インストールはいりません。PCではChrome、Firefox、Safari、スマホではSafariとChromeで動きます。タブはゲームの裏で開いたままにでき、1対1の通話には時間制限がないので、ひと晩じゅうつないだままでも大丈夫です。
          </p>

          <h2 className={h2}>サーバーを立てずに、友達とオンラインで話す</h2>
          <p className={p}>
            Muteは、PCで友達に通話をかけて、ゲームをしながら話すために作られています。そのため、設定が必要なサーバーやチャンネルはありません。最大{FACTS.roomLimit}人のルームは作ったあともずっと残るので、同じメンバーが毎晩そこに戻ってこられます。招待なしでは誰も入れません。
          </p>
          <p className={p}>
            Discordを使っている人なら、通話まわりはすぐになじめるはずです。1対1の通話、ボイスルーム、テキストチャット、ビデオ、画面共有があります。WindowsとmacOSのアプリにはプッシュトゥトークがあり、キーを押しているあいだだけマイクの音が送られます。公開サーバーがないのは、あえてそうしているからです。
          </p>

          <h2 className={h2}>インストールなしで、スマホからも</h2>
          <p className={p}>
            Muteのインストールは必須ではありません。通話もルームもチャットもウェブ版で使えるので、借りたPCや学校のノートPC、スマホからでも参加できます。モバイルアプリは開発中で、いまは同じウェブ版をiPhoneのSafariやAndroidのChromeで開いて使います。開き方、マイクの許可、ホーム画面へのアイコンの追加については、<Link href="/ja/voice-chat/phone" className={link}>スマホでMuteを使う</Link>のページで説明しています。
          </p>

          <h2 className={h2}>2人でも、グループでも</h2>
          <p className={p}>
            1対1の通話は、夕方から夜中まで続けてもかまいません。グループには<Link href="/ja/voice-chat/rooms" className={link}>最大{FACTS.roomLimit}人のボイスルーム</Link>があり、たいていのゲームのフルパーティーがそのまま入れます。個別チャットとグループチャットもあり、声だけでは足りないときは、カメラをオンにしたり、<Link href="/ja/voice-chat/screen-share" className={link}>画面を音声付きで共有</Link>したりできます。画面共有はブラウザからも使えます。
          </p>

          <h2 className={h2}>始める前に知っておいてほしいこと</h2>
          <p className={p}>
            Muteは、小さなチームが作っている新しいサービスです。モバイルアプリはまだ開発中で、スマホではウェブ版を使います。公開サーバーやチャンネルはありません。Muteは仲間内の通話のためのもので、数百人規模のコミュニティには向きません。通話に参加する全員にアカウントが必要です。
          </p>

          <CtaBanner />
        </article>
      </main>
      <FaqSection items={faqSubset} withSchema={false} locale="ja" />
      <Footer locale="ja" />
    </>
  );
}
