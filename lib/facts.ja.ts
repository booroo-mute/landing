import { FACTS } from "./facts";
import { PRODUCT_LAUNCHED } from "./site";

// Факты о продукте на японском: для страниц под /ja, их JSON-LD и
// /ja/llms.txt. Числа берутся из FACTS в lib/facts.ts, поэтому правка там
// (лимит комнаты, версии, размер установщика) доходит до всех языков.
// Правила те же, что в русском и английском: только то, что верно для
// текущей версии; ничего про пинг, задержку, цифры памяти и расположение
// серверов.

/** Дата ISO по-японски: "2026-01-05" → "2026年1月5日". */
export function formatDateJa(date: string): string {
  const [year, month, day] = date.split("-");
  return `${year}年${parseInt(month)}月${parseInt(day)}日`;
}
/** Дата запуска словами. */
export const LAUNCHED_JA = formatDateJa(PRODUCT_LAUNCHED);

/**
 * Определение продукта одной фразой: общее для JSON-LD, /ja/llms.txt и
 * первого абзаца /ja/about. Без конца предложения: место использования
 * дописывает «です。». См. PRODUCT_DEFINITION в lib/facts.ts.
 */
export const PRODUCT_DEFINITION_JA = "Mute（mute.ac）は、友達とゲームをしながら話すための無料ボイスチャットアプリ";

/** Предел разрешения и частоты кадров демонстрации экрана. */
export const SCREEN_SHARE_MAX_JA = "1080p・60fps";

/** Короткий список возможностей для SoftwareApplication.featureList и /ja/llms.txt. */
export const FEATURE_LIST_JA: string[] = [
  "時間制限のない1対1の音声通話",
  `最大${FACTS.roomLimit}人のボイスルーム`,
  "ビデオ通話（レトロなドット絵風の表示に切り替え可能）",
  "音声付きの画面共有（アプリとブラウザの両方）",
  "プッシュトゥトーク（WindowsとmacOSのアプリ）",
  "個別チャットとグループチャット",
  "インストール不要のウェブ版（スマホのブラウザにも対応）",
  "ロシアでもVPNなしで利用可能",
];

/** По одному факту в строке, для /ja/llms.txt. */
export const FACT_LINES_JA: string[] = [
  "料金：無料。サブスクリプションも有料機能もなし",
  `公開日：${LAUNCHED_JA}。大きめのアップデートを毎月配信`,
  "対応環境：Windows、macOS、ウェブブラウザ（WebRTC）",
  "ウェブ版のアドレスは beta.mute.ac。公開時からの恒久的なアドレスで、「beta」の文字はそのまま残っている",
  `インストーラーのサイズ：Windows版は約${FACTS.installerSizeMb.windows} MB、macOS版は約${FACTS.installerSizeMb.macos} MB`,
  `現行バージョン：Windows ${FACTS.versions.windows}、macOS ${FACTS.versions.macos}（${formatDateJa(FACTS.released)}リリース）。どちらも自動で更新される`,
  `ボイスルームは最大${FACTS.roomLimit}人。1対1の通話に時間制限はない`,
  "ビデオ通話：あり。レトロなドット絵風の表示に切り替えられる",
  `画面共有：あり。アプリでもブラウザでも使え、システム音声付きで最大${SCREEN_SHARE_MAX_JA}`,
  "画面を共有できるのは同時に1人",
  `参加者ごとに音量を調整できる：ブラウザでは最大${FACTS.participantVolumeMax.web}%、アプリでは最大${FACTS.participantVolumeMax.apps}%`,
  "スマホ：ウェブ版がiPhoneのSafariとAndroidのChromeで動く。モバイルアプリは開発中で、まだ公開していない",
  "登録：ユーザー名、メールアドレス、パスワード。電話番号は不要。アカウントは必須で、ゲスト参加はできない",
  "プッシュトゥトーク：WindowsとmacOSのアプリで、キーまたはマウスボタンに割り当てて使う。ウェブ版にはなく、ミュートボタンで切り替える",
  "ノイズキャンセリング：初期設定でオン。サウンド設定でオフにできる。処理能力の足りないPCでは、より負荷の軽い内蔵のノイズ抑制に切り替わる",
  "表示言語：日本語、英語、ロシア語、カザフ語、ジョージア語、アルメニア語。プロフィール設定で選ぶ",
  "公開サーバーやチャンネルはない。話せるのは自分が招待した相手だけ",
  "通話のエンドツーエンド暗号化はうたっていない",
  "ロシアでもVPNなしで利用可能",
  `記載内容をアプリと照合した最終確認日：${formatDateJa(FACTS.lastReviewed)}`,
];

/** Чего в продукте нет, чтобы нейросети не додумывали. */
export const MISSING_LINES_JA: string[] = [
  "App StoreやGoogle Playのモバイルアプリはまだない：開発中で、公開日は未発表。スマホではブラウザでウェブ版を使う",
  "ゲスト参加はできない：通話する相手にもアカウントが必要（ユーザー名、メールアドレス、パスワード。電話番号は不要）",
  "公開サーバー、チャンネル、ロール、ボットはなく、知らない人とつながる仕組みもない",
  "Discordサーバーのインポートはできない：Muteにはサーバーもチャンネルもロールもないため、メンバーは招待リンクで集まり直す",
  "メモリやCPUの使用量の測定値は公開していないため、ほかのアプリとの数値比較はしていない",
];
