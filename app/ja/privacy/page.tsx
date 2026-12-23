import type { Metadata } from "next";
import Link from "next/link";
import { DEFAULT_OG_IMAGE_JA, OG_SITE_JA } from "@/lib/site";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import TranslationNotice from "@/components/TranslationNotice";
import { pageAlternates } from "@/lib/alternates";

// Японский перевод app/(ru)/privacy/page.tsx. Силу имеет русский текст:
// когда он меняется, этот файл меняется вместе с ним, пункт за пунктом.
// Единственное добавление: примечание в разделе 8 о страницах под /ja, где
// аналитика ждёт согласия (см. components/ConsentAnalytics.tsx).
// Японский текст в JSX пишем в одну строку: перенос внутри абзаца стал бы
// пробелом между иероглифами.

export const metadata: Metadata = {
  title: "プライバシーポリシー | Mute",
  description:
    "mute.acの個人データの取扱いに関するポリシーです。処理の目的とデータの種類、Cookieとウェブ解析、データ主体の権利、運営者の連絡先を記載しています。",
  alternates: pageAlternates("/ja/privacy"),
  openGraph: {
    ...OG_SITE_JA,
    title: "プライバシーポリシー",
    url: "/ja/privacy",
    images: [DEFAULT_OG_IMAGE_JA],
    type: "website",
  },
};

const h2 = "title-medium-semibold mt-8 md:mt-10 mb-3 md:mb-4";
const p = "body-text text-text-secondary mb-4";
const ul = "list-disc list-inside space-y-3 md:space-y-4 mb-5";
const li = "body-text text-text-secondary";
const th = "title-medium-semibold py-3 pr-4 border-b border-[#1F1F1F] align-top";
const td = "body-text text-text-secondary py-3 pr-4 border-b border-[#1F1F1F] align-top";
const link = "text-accent hover:underline";

const processingTable: Array<{
  goal: string;
  data: string;
  basis: string;
  actions: string;
  term: string;
}> = [
  {
    goal: "本サイトの運用、セキュリティ、解析",
    data: "IPアドレス、Cookie、ブラウザと端末の情報、本サイト上での操作、流入元",
    basis: "解析についてはデータ主体の同意、セキュリティについては正当な利益",
    actions: "収集、記録、体系化、蓄積、保存、匿名化、分析、削除",
    term: "同意が撤回されるまで、またはCookieの有効期間中",
  },
  {
    goal: "法令上の要件の遵守",
    data: "法令で求められるデータ、データ主体の同意・請求・行為の記録",
    basis: "法令が運営者に課す義務の履行",
    actions: "収集、記録、保存、訂正、権限のある機関への提供、破棄",
    term: "法令で定められた期間",
  },
  {
    goal: "ユーザーアカウントの登録と維持",
    data: "名前、メールアドレス、ログイン名、操作履歴、プロフィール設定",
    basis: "データ主体の同意、契約または利用規約の履行",
    actions: "収集、記録、体系化、保存、訂正、利用、ブロック、削除",
    term: "アカウントが削除されるまで、および法令で求められる期間",
  },
  {
    goal: "本サイトのサービス、情報、資料へのアクセスの提供",
    data: "名前、メールアドレス、アカウントのデータ、本サイト上での操作履歴",
    basis: "データ主体の同意、利用規約または契約の履行",
    actions: "収集、記録、体系化、保存、利用、訂正、ブロック、削除",
    term: "アカウントが削除されるまで、またはサービスの利用が終了するまで",
  },
  {
    goal: "通話サービスの運用と、利用状況の内部分析",
    data: "IPアドレス（接続の時点で使用し、保存しません）、そこから導かれる国・地域・都市・インターネットプロバイダー、アプリの種類",
    basis: "データ主体の同意、運営者の正当な利益（通話の品質とサービスの安全性）",
    actions: "収集、記録、体系化、保存、利用、匿名化、削除",
    term: "最長90日間。その後はアカウントに結び付かない集計統計のみ",
  },
  {
    goal: "技術サポートとカスタマーサポート",
    data: "名前、連絡先、問い合わせの本文、やり取りの履歴、注文またはアカウントの情報",
    basis: "データ主体の同意、契約の履行、運営者の正当な利益",
    actions: "収集、記録、保存、訂正、利用、担当者への引き継ぎ、削除",
    term: "最後の問い合わせから最長1年間",
  },
];

export default function PrivacyPageJa() {
  return (
    <>
      <Header />
      <main className="container">
        <article className="max-w-[920px] mx-auto pt-10 md:pt-14 lg:pt-[72px] pb-12 md:pb-16 lg:pb-[80px]">
          <Breadcrumbs locale="ja" items={[{ label: "プライバシーポリシー" }]} />
          <h1 className="title-large mt-6 md:mt-8">個人データの取扱いに関するポリシー</h1>
          <TranslationNotice ruHref="/privacy" locale="ja" />
          <p className="body-text text-text-secondary mt-4">2026年11月29日版</p>

          <h2 className={h2}>1. 総則</h2>
          <p className={p}>この個人データの取扱いに関するポリシー（以下「本ポリシー」）は、個人データの処理の方法と、その保護のための措置を定めるものです。運営者は、モスクワ市に所在する個人です。本ポリシーは、ウェブサイト https://mute.ac とそのサブドメイン（以下「本サイト」）に適用されます。</p>
          <p className={p}>本ポリシーは、ロシア連邦憲法、2006年7月27日付連邦法第152-FZ号「個人データについて」（以下「152-FZ」）、およびこれに基づいて制定された法令に従って作成されています。本ポリシーは、本サイトの利用に関連して運営者がデータ主体から受け取る可能性のある、すべての個人データに適用されます。</p>
          <p className={p}>データ主体は、本サイトを利用することにより、本ポリシーを読んだことを確認したものとします。</p>

          <h2 className={h2}>2. 用語と定義</h2>
          <ul className={ul}>
            <li className={li}>個人データ：直接または間接に特定された、または特定されうる個人（データ主体）に関するあらゆる情報。</li>
            <li className={li}>処理：個人データに対して行われるあらゆる操作（収集、保存、利用、移転、削除など）。</li>
            <li className={li}>運営者：処理を管理し、もしくは実施し、またはその両方を行い、処理の目的と処理するデータを決定する者。</li>
            <li className={li}>データ主体：個人データが関係する個人。</li>
          </ul>

          <h2 className={h2}>3. 個人データの処理の原則</h2>
          <ul className={ul}>
            <li className={li}>適法かつ公正に処理すること。</li>
            <li className={li}>あらかじめ定められた適法な目的のためにのみ処理すること。</li>
            <li className={li}>データの量と種類を、定めた目的に見合ったものにすること。データを最小限にとどめること。</li>
            <li className={li}>データを正確かつ最新の状態に保つこと。目的に必要な期間を超えて保存しないこと。</li>
          </ul>

          <h2 className={h2}>4. データ主体の区分</h2>
          <ul className={ul}>
            <li className={li}>本サイトの訪問者とユーザー</li>
            <li className={li}>本サイトのフォームから問い合わせを送信した人</li>
            <li className={li}>見込み顧客、現在の顧客、過去の顧客、および取引先の担当者</li>
          </ul>

          <h2 className={h2}>5. 処理の目的、法的根拠、データ、操作、期間</h2>
          <div className="overflow-x-auto mb-6">
            <table className="w-full border-collapse text-left min-w-[840px]">
              <thead>
                <tr>
                  <th className={th}>処理の目的</th>
                  <th className={th}>個人データ</th>
                  <th className={th}>法的根拠</th>
                  <th className={th}>個人データに対する操作</th>
                  <th className={th}>保存期間</th>
                </tr>
              </thead>
              <tbody>
                {processingTable.map((row) => (
                  <tr key={row.goal}>
                    <td className={td}>{row.goal}</td>
                    <td className={td}>{row.data}</td>
                    <td className={td}>{row.basis}</td>
                    <td className={td}>{row.actions}</td>
                    <td className={td}>{row.term}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 className={h2}>6. 処理する個人データ</h2>
          <ul className={ul}>
            <li className={li}>識別と連絡のためのデータ：名前、メールアドレス</li>
            <li className={li}>問い合わせのデータ：選択したサービスまたはプロジェクトの種類、コメント</li>
            <li className={li}>技術的なデータ：IPアドレス、Cookie、ブラウザと端末の情報、訪問の日時、本サイト上での操作、流入元</li>
            <li className={li}>サービスへの接続に関するデータ：おおよその所在地（国、地域、都市）とインターネットプロバイダー（接続の時点のIPアドレスから導き、アドレス自体は保存しません）、およびアプリの種類とバージョン</li>
            <li className={li}>データ主体が提供した場合は、やり取りの内容</li>
          </ul>
          <p className={p}>運営者は、特別な種類の個人データ（人種、健康状態、政治的見解など）や生体個人データを処理せず、未成年者のデータを意図的に収集することもありません。</p>

          <h2 className={h2}>7. 処理の手順と条件</h2>
          <p className={p}>処理は、自動化された手段を使う方法と使わない方法の両方で行われます（混合処理）。運営者は個人データの秘密を守り、法令に別段の定めがある場合を除き、データ主体の同意なしに第三者に開示しません。</p>

          <h2 className={h2}>8. 本サイトを通じたデータの収集、Cookie、ウェブ解析</h2>
          <p className={p}>本サイトは、Cookieとウェブ解析（Yandex Metrica（Yandex LLC）およびTop.Mail.Ruのカウンター（VK LLC））を使用しています。カウンターはページが開かれたときに読み込まれ、訪問に関する匿名化されたデータ（ページのアドレス、流入元、端末とブラウザの種類、匿名化された識別子）を収集します。このことは、本サイトのバナーで訪問者に知らせています。ユーザーは、本サイトの利用を続けることにより、こうした処理に同意したものとします。Cookieはブラウザの設定で無効にでき、無効にしても本サイトの動作には影響しません。</p>
          <p className={p}>本サイトの日本語ページ（mute.ac/ja）についての注記：これらのページでは、訪問者がCookieバナーで「同意する」を押したあとにのみYandex Metricaが読み込まれ、Top.Mail.Ruのカウンターは読み込まれません。</p>

          <h2 className={h2}>9. データベースの所在地</h2>
          <p className={p}>ロシア連邦の国民の個人データの収集、記録、体系化、蓄積、保存、訂正、抽出は、ロシア連邦内にあるデータベースを使用して行われます（152-FZ第18条第5項）。</p>

          <h2 className={h2}>10. データの移転と処理の委託</h2>
          <p className={p}>運営者は、秘密保持とデータ保護を義務づける契約に基づき、個人データの処理を第三者に委託することがあります。これには、Yandex Metrica、Top.Mail.Ru（VK）、Timeweb Cloud、決済サービス、オンラインチャット、メール配信サービスが含まれます。処理を他者に委託した場合も、データ主体に対する責任は運営者が負います。</p>
          <p className={p}>個人データの越境移転は行いません。その他の第三者にデータを渡すことができるのは、データ主体の同意がある場合、または権限のある国家機関から法令の定める手続きに従って求められた場合に限られます。</p>

          <h2 className={h2}>11. 処理の期間と破棄</h2>
          <p className={p}>処理の期間は、目的の達成、同意の有効期間、契約上の保存期間および法令上の保存期間によって決まります。目的が達成されたとき、または同意が撤回されたとき、データは、法令で保存が義務づけられている場合を除き、152-FZの定める期間内に破棄または匿名化されます。</p>
          <p className={p}>ユーザーのプロフィールからアカウントを削除することは、同意の撤回にあたります。申請後、アカウントは凍結され、29日後に完全に削除されます。これは152-FZの定める30日以内です。それまでのあいだは、アカウントにログインすることで削除を取り消せます。完全に削除されたあとは、アカウントを復元できません。手続きと削除されるデータについては、<Link href="/ja/delete-account" className={link}>アカウントを削除する方法</Link>のページに記載しています。保存期間は次のとおりです。</p>
          <ul className={ul}>
            <li className={li}>サーバーの技術ログ：30日以内</li>
            <li className={li}>接続元の所在地に関するデータ：90日以内。その後はアカウントに結び付かない集計統計のみ</li>
            <li className={li}>データベースのバックアップ：30日以内。バックアップから復元した場合、削除はもう一度適用されます。</li>
            <li className={li}>個人データの破棄を証明する文書（証明書とイベントログの抜粋）：3年間。ロスコムナゾール（ロシア連邦通信・情報技術・マスコミ監督庁）の2022年10月28日付命令第179号によるものです。これらの文書にデータ主体の個人データは含まれません。</li>
          </ul>
          <p className={p}>グループチャットや個別チャットに送信されたメッセージと、通話への参加記録は、ほかの参加者のデータとして保存されますが、匿名化されます。削除されたアカウントとの結び付きは完全に失われます。</p>
          <p className={p}>運営者は、処理に次の事業者を関与させています。Resend（メールの配信）とPostHog（プロダクト分析）で、どちらもロシア連邦の国外にあります。アカウントが削除されると、運営者はPostHogに対し、データ主体のプロフィールの削除を依頼します。</p>

          <h2 className={h2}>12. 安全管理措置</h2>
          <p className={p}>運営者は、次のものを含む法的、組織的、技術的な措置を講じています（152-FZ第18.1条および第19条）。</p>
          <ul className={ul}>
            <li className={li}>処理の管理について責任を負う者の任命</li>
            <li className={li}>データへのアクセスの制限と権限の分離</li>
            <li className={li}>安全な通信経路（HTTPS）とバックアップの使用</li>
            <li className={li}>データ主体に生じうる損害の評価と、インシデントへの対応</li>
          </ul>

          <h2 className={h2}>13. データ主体の権利とその行使の方法</h2>
          <p className={p}>データ主体には、次の権利があります。</p>
          <ul className={ul}>
            <li className={li}>自分のデータの処理に関する情報を受け取ること。</li>
            <li className={li}>不完全なデータ、古くなったデータ、または違法に取得されたデータの訂正、ブロック、破棄を求めること。</li>
            <li className={li}>個人データの処理に対する同意を撤回すること。<Link href="/ja/delete-account" className={link}>アカウントの削除</Link>による撤回も含みます。</li>
            <li className={li}>運営者の行為について、ロスコムナゾールまたは裁判所に不服を申し立てること。</li>
          </ul>
          <p className={p}>請求は<a href="mailto:hello@mute.ac" className={link}>hello@mute.ac</a>宛てにお送りください。運営者は、152-FZの定める期間内に請求に対応します（原則として10営業日以内。30日まで延長されることがあります）。</p>

          <h2 className={h2}>14. 責任者と連絡先</h2>
          <p className={p}>個人データの処理の管理については、運営者が責任を負います。個人データの処理に関する問い合わせは、<a href="mailto:hello@mute.ac" className={link}>hello@mute.ac</a>で受け付けています。</p>

          <h2 className={h2}>15. 最終規定</h2>
          <p className={p}>運営者は、本ポリシーを変更することがあります。新しい版は、本サイトに掲載された時点で効力を生じます。この版は2026年11月29日から有効です（アカウントは申請の29日後に削除され、それまでは削除を取り消せます）。</p>
        </article>
      </main>
      <Footer locale="ja" />
    </>
  );
}
