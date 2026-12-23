import type { Metadata } from "next";
import Link from "next/link";
import { DEFAULT_OG_IMAGE_JA, JA_MIC_TEST_UPDATED, OG_SITE_JA, SITE_URL } from "@/lib/site";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import CtaBanner from "@/components/CtaBanner";
import FaqSection from "@/components/FaqSection";
import MicTest from "@/components/MicTest";
import { ORGANIZATION_ID, webPageSchema } from "@/lib/schema";
import type { FaqItem } from "@/lib/faq";
import { FACTS } from "@/lib/facts";
import { pageAlternates } from "@/lib/alternates";

// Японская пара /mic-test. Инструмент тот же (components/MicTest.tsx), текст
// свой. Названия кнопок и подписей в кавычках должны совпадать со строками
// micTest в lib/ui/ja.ts. Раздел с фразами для проверки есть только здесь:
// в японских подсказках у «マイクテスト» стоит «セリフ».
// Японский текст в JSX пишем в одну строку: перенос внутри абзаца стал бы
// пробелом между иероглифами.
const TITLE = "マイクテスト：ブラウザで自分の声を聴いて確認";
const DESCRIPTION =
  "ブラウザでマイクをテストできるサイトです。入力レベルのメーター、5秒間の録音と再生、ノイズ抑制の切り替えで、自分の声がどう聞こえるかを確認できます。音声はページの外に送信されません。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: pageAlternates("/ja/mic-test"),
  openGraph: {
    ...OG_SITE_JA,
    title: "オンラインマイクテスト",
    description: DESCRIPTION,
    url: "/ja/mic-test",
    images: [DEFAULT_OG_IMAGE_JA],
    type: "website",
  },
};

const FAQ: FaqItem[] = [
  {
    question: "オンラインでマイクをテストするにはどうすればいいですか？",
    answer:
      "「マイクをテストする」を押し、ブラウザでアクセスを許可して、何か話してみてください。入力レベルのバーが動き、その下に「ちょうどいい音量です」と表示されれば、マイクは正常に動いています。5秒間の録音で、相手にどう聞こえるかも確認できます。",
  },
  {
    question: "自分の声を聴くことはできますか？",
    answer:
      "できます。「5秒間録音する」で短い音声を録音すると、下のプレーヤーで再生できます。テスト中に声がそのままスピーカーから流れることはないので、ハウリングは起きません。",
  },
  {
    question: "声がサーバーに保存されたり、どこかに送信されたりしますか？",
    answer:
      "いいえ。入力レベルはブラウザの中で測定しています。録音はタブのメモリにだけ保存され、ページを閉じると消えます。音声がサーバーに送られることはありません。",
  },
  {
    question: "マイクテストで音が入らないのはなぜですか？",
    answer:
      "よくある原因は4つです。ブラウザでマイクがブロックされている、リストで別のデバイスが選ばれている、ヘッドセットのスイッチでミュートになっている、ほかのアプリがマイクを使っている、のいずれかです。どれに当たるかはページに表示されます。ブラウザでブロックされているときは「マイクへのアクセスがブロックされています」と表示され、スイッチでミュートになっているときは、音がまったく入ってきていないことを知らせるメッセージが出ます。",
  },
  {
    question: "ヘッドセットのマイクはどうやってテストしますか？",
    answer:
      "ヘッドセットを接続して、「マイク」のリストから選んでください。ノートPCやウェブカメラにもマイクが付いているので、ブラウザがそちらを選んでいることがあります。あとは同じ手順で、入力レベルを見て、録音して聴いてみてください。",
  },
  {
    question: "通話の前にマイクを確認するにはどうすればいいですか？",
    answer:
      "このページで入力レベルと録音を確認してから、通話に使うアプリでも同じマイクを選んでください。使うデバイスはアプリごとに設定されていて、OSの設定とは違うことがあります。",
  },
];

const h2 = "title-medium-semibold mt-10 md:mt-12";
const p = "body-text text-text-secondary mt-4";
const link = "text-accent hover:underline";
const li = "body-text text-text-secondary";

export default function MicTestPageJa() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            url: `${SITE_URL}/ja/mic-test`,
            name: TITLE,
            description: DESCRIPTION,
            dateModified: JA_MIC_TEST_UPDATED,
            locale: "ja",
          }),
          {
            "@context": "https://schema.org",
            "@type": "WebApplication",
            "@id": `${SITE_URL}/ja/mic-test#tool`,
            name: "オンラインマイクテスト",
            url: `${SITE_URL}/ja/mic-test`,
            applicationCategory: "UtilitiesApplication",
            operatingSystem: "Any",
            browserRequirements: "マイクにアクセスできるブラウザが必要です",
            inLanguage: "ja",
            isAccessibleForFree: true,
            offers: { "@type": "Offer", price: "0", priceCurrency: "JPY" },
            publisher: { "@id": ORGANIZATION_ID },
          },
        ]}
      />
      <Header />
      <main>
        <div className="container">
          <article className="max-w-[920px] mx-auto pt-10 md:pt-14 lg:pt-[72px] pb-12 md:pb-16 lg:pb-[80px]">
            <Breadcrumbs locale="ja" items={[{ label: "マイクテスト" }]} />

            <h1 className="title-large mt-6 md:mt-8">オンラインマイクテスト</h1>
            <p className="body-text text-text-secondary mt-6 md:mt-8">ボタンを押してマイクへのアクセスを許可し、何か話してみてください。バーで音が入っているかどうかがわかり、5秒間の録音で、相手に聞こえているままの自分の声を聴けます。音声はブラウザの中で処理され、サーバーには送信されません。</p>

            <div className="mt-6 md:mt-8">
              <MicTest />
            </div>

            <h2 className={h2}>マイクテストのやり方</h2>
            <ol className="mt-4 list-decimal list-inside space-y-3 md:space-y-4">
              <li className={li}>「マイクをテストする」を押して、ブラウザに表示される確認ダイアログでアクセスを許可します。</li>
              <li className={li}>マイクが複数ある場合は、リストから使いたいものを選びます。ノートPCやウェブカメラにもマイクが付いているので、ブラウザがヘッドセットではなくそちらを選んでいることがあります。</li>
              <li className={li}>ふだんの声の大きさで話して、入力レベルを確認します。</li>
              <li className={li}>「5秒間録音する」を押して、録音を聴きます。</li>
            </ol>

            <h2 className={h2}>入力レベルの見方</h2>
            <ul className="mt-4 list-disc list-inside space-y-3 md:space-y-4">
              <li className={li}>「音が入っていません」：マイクから音が届いていません。別のデバイスが選ばれているか、ヘッドセットのスイッチでミュートになっていることがほとんどです。</li>
              <li className={li}>「小さすぎます」：声は届いていますが、相手には聞き取りにくい音量です。OSのサウンド設定でマイクの音量を上げてください。</li>
              <li className={li}>「ちょうどいい音量です」：通話に十分な音量です。</li>
              <li className={li}>「大きすぎます」：音が割れて、録音にノイズが入ります。マイクの音量を下げるか、マイクを口元から少し離してください。</li>
            </ul>

            <h2 className={h2}>録音して自分の声を聴く</h2>
            <p className={p}>バーでわかるのは音量だけです。ファンの音、部屋の反響、音割れは録音を聴くとわかるので、バーを確認したあとに5秒間録音して聴いてみてください。「ブラウザのノイズ抑制」のスイッチで、ブラウザ内蔵のノイズ処理のオンとオフを切り替えられます。同じ言葉を2回録音して、聞き比べてみてください。</p>

            <h2 className={h2}>マイクテストで話すセリフの例</h2>
            <p className={p}>何を話せばいいか迷ったら、次のような言葉を声に出して読んでみてください。さ行やか行が多い早口言葉を入れると、息の音や音割れに気づきやすくなります。</p>
            <ul className="mt-4 list-disc list-inside space-y-3 md:space-y-4">
              <li className={li}>「ただいまマイクのテスト中です。本日は晴天なり。」</li>
              <li className={li}>「あー、あー、聞こえますか。マイクテスト、マイクテスト。」</li>
              <li className={li}>「隣の客はよく柿食う客だ。新春シャンソンショー。」</li>
            </ul>

            <h2 className={h2}>ヘッドセットのマイクをテストする</h2>
            <p className={p}>ヘッドセットも、「マイク」のリストで選べば同じようにテストできます。ワイヤレスのイヤホンやヘッドホンでは、マイクを使っているあいだ、聞こえてくる音の音質が下がるのがふつうです。Bluetoothがヘッドセット用のモードに切り替わるためで、故障ではありません。</p>

            <h2 className={h2}>マイクが反応しないときの確認ポイント</h2>
            <ul className="mt-4 list-disc list-inside space-y-3 md:space-y-4">
              <li className={li}>ブラウザでマイクがブロックされている。アドレスバーの左にあるアイコンをクリックしてマイクを許可し、ページを再読み込みしてください。ブラウザごとの手順は<Link href="/en/help/no-sound-or-cant-be-heard" className={link}>ヘルプ記事（英語）</Link>にあります。</li>
              <li className={li}>OSの設定でアクセスがブロックされている。Windowsでは「設定」→「プライバシーとセキュリティ」→「マイク」を、macOSでは「システム設定」→「プライバシーとセキュリティ」→「マイク」を開いてください。</li>
              <li className={li}>ヘッドセット本体かケーブルのスイッチでミュートになっている。この場合、デバイスは認識されていても音がまったく入ってこないので、バーの下にその旨が表示されます。</li>
              <li className={li}>ほかのアプリがマイクを使っている。そのアプリを閉じてから、「もう一度試す」を押してください。</li>
            </ul>

            <CtaBanner
              heading="マイクの確認ができたら、Muteで友達と通話"
              text={`Muteは、ゲームをしながら友達と話すための無料ボイスチャットです。1対1の通話、最大${FACTS.roomLimit}人のルーム、音声付きの画面共有に対応していて、ブラウザでもWindowsとmacOSのアプリでも使えます。`}
            />
          </article>
        </div>
        <FaqSection items={FAQ} locale="ja" />
      </main>
      <Footer locale="ja" />
    </>
  );
}
