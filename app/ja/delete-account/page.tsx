import type { Metadata } from "next";
import Link from "next/link";
import { DEFAULT_OG_IMAGE_JA, JA_LEGAL_UPDATED, OG_SITE_JA, SITE_URL } from "@/lib/site";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import TranslationNotice from "@/components/TranslationNotice";
import { webPageSchema } from "@/lib/schema";
import { pageAlternates } from "@/lib/alternates";

// Японский перевод app/(ru)/delete-account/page.tsx. Силу имеет русский
// текст: когда он меняется, этот файл меняется вместе с ним.
// Названия кнопок как в японском интерфейсе (webclient/src/locales/ja.json).
// Японский текст в JSX пишем в одну строку: перенос внутри абзаца стал бы
// пробелом между иероглифами.

const TITLE = "アカウントを削除する方法 | Mute";
const DESCRIPTION =
  "Muteのアカウントを削除する方法です。ボタンの場所、29日以内に取り消す方法、削除されるデータと残るデータ、ログとバックアップの保存期間を説明します。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: pageAlternates("/ja/delete-account"),
  openGraph: {
    ...OG_SITE_JA,
    title: "Muteのアカウントを削除する方法",
    url: "/ja/delete-account",
    images: [DEFAULT_OG_IMAGE_JA],
    type: "website",
  },
};

const h2 = "title-medium-semibold mt-8 md:mt-10 mb-3 md:mb-4";
const p = "body-text text-text-secondary mb-4";
const ul = "list-disc list-inside space-y-3 md:space-y-4 mb-5";
const li = "body-text text-text-secondary";
const link = "text-accent hover:underline";

export default function DeleteAccountPageJa() {
  return (
    <>
      <JsonLd
        data={webPageSchema({
          url: `${SITE_URL}/ja/delete-account`,
          name: TITLE,
          description: DESCRIPTION,
          datePublished: JA_LEGAL_UPDATED,
          dateModified: JA_LEGAL_UPDATED,
          locale: "ja",
        })}
      />
      <Header />
      <main className="container">
        <article className="max-w-[920px] mx-auto pt-10 md:pt-14 lg:pt-[72px] pb-12 md:pb-16 lg:pb-[80px]">
          <Breadcrumbs locale="ja" items={[{ label: "アカウントを削除する方法" }]} />
          <h1 className="title-large mt-6 md:mt-8">アカウントを削除する方法</h1>
          <TranslationNotice ruHref="/delete-account" locale="ja" />

          <p className={`${p} mt-4`}>Muteのアカウントは、サポートに連絡しなくても、いつでも自分で削除できます。削除を申請するとアカウントは凍結されます。すべての端末でログアウトされ、友達にはオフラインと表示されます。29日後にアカウントは完全に削除され、復元できなくなります。</p>

          <h2 className={h2}>気が変わった場合</h2>
          <p className={p}>削除日より前に、パスワードでMuteにログインしてください。削除は取り消され、友達、ルーム、メッセージはすべて元のまま残ります。削除日は、申請の直後にメールでお知らせします。アカウントの削除を申請した覚えがない場合は、ログインしてパスワードを変更し、私たちにご連絡ください。</p>

          <h2 className={h2}>削除の手順</h2>
          <ul className={ul}>
            <li className={li}>右上のアバターからプロフィール設定を開きます。</li>
            <li className={li}>「アカウント」タブに移動します。</li>
            <li className={li}>いちばん下、ログアウトボタンの下にある「アカウントを削除」を押します。</li>
            <li className={li}>現在のパスワードを入力して、削除を確定します。</li>
          </ul>
          <p className={p}>パスワードが必要なのは、すでに開いているセッションを手に入れた第三者がアカウントを削除できないようにするためです。手順はブラウザでもデスクトップアプリでも同じです。</p>

          <h2 className={h2}>削除されるもの</h2>
          <ul className={ul}>
            <li className={li}>アカウント：名前、メールアドレス、パスワード、プロフィール、登録時の質問への回答</li>
            <li className={li}>アップロードしたアバター</li>
            <li className={li}>友達リスト、友達リクエスト、ブロック</li>
            <li className={li}>自分で作成したルームと、そのメンバー一覧</li>
            <li className={li}>招待、通知の購読、通話の評価、紹介プログラムのデータ</li>
          </ul>

          <h2 className={h2}>残るものとその理由</h2>
          <p className={p}>グループチャットや個別チャットに送ったメッセージは、そのまま残ります。メッセージは会話の相手にとっても自分のやり取りの一部であり、削除すると相手の履歴の一部が消えてしまうためです。アカウントの削除後、こうしたメッセージには名前が表示されません。削除されたユーザーが送信したものとして表示され、あなたとの結び付きを復元することはできません。</p>
          <p className={p}>同じ理由で、ほかの参加者にとって必要な通話への参加記録も保存されます。これらも匿名化され、名前、表示名、アバターは記録から消去されます。</p>
          <p className={p}>完全に削除されたあとも、ユーザー名は90日間確保されたままになります。チャットにあなたのメッセージがまだ表示されているあいだに、誰かがその名前を取得してあなたになりすますことを防ぐためです。メールアドレスは、完全に削除された直後から再び登録に使えるようになります。</p>

          <h2 className={h2}>保存期間</h2>
          <ul className={ul}>
            <li className={li}>サーバーの技術ログ：30日以内</li>
            <li className={li}>データベースのバックアップ：30日以内。バックアップから復元した場合、削除は自動的にもう一度適用されます。</li>
            <li className={li}>データを破棄した記録（証明書とログの抜粋）：3年間。ロスコムナゾール（ロシア連邦通信・情報技術・マスコミ監督庁）の2022年10月28日付命令第179号の定めによるものです。この記録にあなたの個人データは含まれません。データ主体は、名前やメールアドレスではなくチェックサムで識別されます。</li>
          </ul>

          <h2 className={h2}>外部のサービス</h2>
          <p className={p}>Muteは、メールの送信にResendを、プロダクト分析にPostHogを使用しています。どちらもロシア連邦の国外にあります。アカウントが削除されると、PostHogにあるあなたのプロフィールの削除を自動的に依頼します。過去に送信したメールの配信記録は、メール配信事業者が自社の定める期間保存します。</p>

          <h2 className={h2}>ログインできない場合</h2>
          <p className={p}>パスワードを忘れた場合は、メールでパスワードを再設定してから、通常の手順でアカウントを削除してください。メールも使えない場合は、登録したアドレスから<a href="mailto:hello@mute.ac" className={link}>hello@mute.ac</a>宛てに、ユーザー名を添えてご連絡ください。アカウントがご本人のものであることを確認したうえで、こちらで削除します。</p>

          <h2 className={h2}>法的根拠</h2>
          <p className={p}>アカウントの削除は、個人データの処理に対する同意の撤回にあたります（連邦法第152-FZ号第9条および第14条）。どのデータをどの根拠で処理しているかは、<Link href="/ja/privacy" className={link}>個人データの取扱いに関するポリシー</Link>をご覧ください。</p>
        </article>
      </main>
      <Footer locale="ja" />
    </>
  );
}
