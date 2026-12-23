import type { UiStrings } from "./ru";

// Строки общих компонентов на японском, для страниц под /ja. Это не перевод
// lib/ui/ru.ts, а свой текст для игроков в Японии: лёгкий голосовой чат для
// своих друзей. Комментарии в японских файлах пишем по-русски: команда
// читает их, а не японский текст.
// Термины как в японском интерфейсе приложения (webclient/src/locales/ja.json):
// ルーム, 友達, 通話, 画面共有, ユーザー名, ノイズキャンセリング, プッシュトゥトーク.
// Факты должны совпадать с lib/facts.ts (scripts/tests/facts.test.mjs).
// Справки и инструкций по установке на японском нет: ссылки на них ведут на
// английские страницы с пометкой «（英語）».

export const ja: UiStrings = {
  common: {
    downloadFor: { macos: "macOS版をダウンロード", windows: "Windows版をダウンロード" },
    openInBrowser: "ブラウザで開く",
    startTalking: "通話を始める",
  },
  header: {
    logoAlt: "Muteのホーム",
    nav: [
      { href: "/ja/voice-chat", label: "ボイスチャット", show: "hidden md:block", external: false },
      { href: "/ja/mic-test", label: "マイクテスト", show: "hidden min-[380px]:block", external: false },
    ],
    openMute: "Muteを開く",
    download: "ダウンロード",
  },
  hero: {
    titleLines: ["友達とゲームするための", "軽いボイスチャット"],
    text: "ゲームをしながら友達と話すための、シンプルな無料ボイスチャットです。音声通話、テキストチャット、ビデオ通話、画面共有に対応しています。WindowsとmacOSのアプリのほか、ブラウザだけでも使えます。",
    desktopVersions: "デスクトップ版アプリ",
    imageAlt: "ボイスチャットアプリMute：8人のルームでのグループ通話",
  },
  info: {
    // Строки не длиннее 12 знаков: на телефоне в строку помещается столько.
    manifesto: "邪魔になるものは\nぜんぶなくしました。\nサーバーも、\nチャンネルも、\nきりのない設定も。\n残したのは、\n声と友達だけです。",
    // Иероглифы бегущей строки должны быть в сабсете пиксельного шрифта:
    // после правки фраз запустите scripts/subset-ja-marquee-font.sh.
    marquee: ["✴ 画面はシンプル", "⚡ ゲームに集中", "✨ ノイズキャンセリング", "⛔ 友達だけ"],
  },
  calls: {
    heading: "友達とゲームするときのボイスチャット：1対1の通話も、みんなで集まるルームも",
    cards: [
      {
        title: "好きな形で通話",
        description: "1対1の通話と、最大8人のルーム",
        imageAlt: "Muteの通話画面：8人が参加しているボイスルーム",
      },
      {
        title: "テキストチャットも",
        description: "個別チャットとグループチャット",
        imageAlt: "Muteのテキストチャット：ルームのチャット画面",
      },
    ],
  },
  features: [
    { title: "余計なものなし", description: "ボタンは最小限。\nゲームから目を離さずに使えます。", icon: "/minimalistic.svg", href: "/ja/voice-chat" },
    { title: "無料", description: "サブスクも有料機能もありません。\nダウンロードも利用も無料です。", icon: "/free.svg", href: "/ja/download" },
    { title: "毎月アップデート", description: "2026年1月の公開以来、\n毎月大きめの更新を届けています。", icon: "/stable.svg", href: "/ja/about" },
    { title: "仲間内だけ", description: "公開サーバーはありません。\nルームは最大8人、招待リンクで参加します。", icon: "/friends.svg", href: "/ja/voice-chat/rooms" },
    { title: "画面共有", description: "画面全体でもウィンドウだけでも、\n音声付きで最大1080p・60fps。", icon: "/screen-share.svg", href: "/ja/voice-chat/screen-share" },
    { title: "スマホでも", description: "ウェブ版はSafariとChromeで動きます。\nインストールは不要です。", icon: "/phone.svg", href: "/ja/voice-chat/phone" },
  ],
  faq: { heading: "よくある質問" },
  finalCall: {
    // Текст Алекса (23.12.2026).
    heading: "集まれ、ゲームの時間だ！",
    text: "仲間を誘ってボイチャを始めよう",
  },
  cta: {
    ariaLabel: "Muteを試す",
    heading: "友達を通話に誘おう",
    text: "登録は1分ほどで、必要なのはユーザー名、メールアドレス、パスワードだけです。あとは招待リンクを友達に送るだけです。ブラウザでも、WindowsとmacOSのアプリでも無料で使えます。",
    compactText: "Muteは無料で、ブラウザですぐに開けます。",
  },
  cookie: {
    before: "Muteは、同意いただいた場合にのみ分析用のCookieを使用します。詳しくは",
    link: "プライバシーポリシー",
    after: "をご覧ください。",
    ok: "同意する",
    decline: "同意しない",
  },
  download: {
    heading: "Windows・macOS版のMuteをダウンロード",
    forWindows: "Windows版をダウンロード",
    forMacos: "macOS版をダウンロード",
    autoStart: "ダウンロードは自動で始まります。始まらない場合は",
    clickHere: "こちらから",
    installCard: { title: "インストールガイド（英語）", forMacos: "macOS向け", forBoth: "Windows・macOS向け" },
    secondCard: {
      href: "/ja/mic-test",
      external: false,
      title: "マイクテスト",
      text: "通話の前にブラウザでマイクを確認",
    },
    imageAlt: "ゲーム向けボイスチャットアプリMute（Windows・macOS）",
  },
  breadcrumbs: { home: "ホーム", ariaLabel: "パンくずリスト" },
  related: { heading: "関連ページ" },
  landing: {
    section: "ボイスチャット",
    compactCta: "登録は1分ほど。ユーザー名、メールアドレス、パスワードだけで始められます。",
  },
  // Шаблоны справки и установки под /ja не используются (статей нет). Строки
  // нужны типу; перечитать их, когда появятся японские статьи.
  help: {
    section: "ヘルプ",
    notHelped: {
      heading: "解決しませんでしたか？",
      before: "お問い合わせは",
      after: "まで。お使いのOS、ブラウザまたはアプリ、症状、いつから起きているかをお書きください。ヘルプ記事の一覧は",
      allLink: "こちら",
    },
  },
  install: {
    section: "インストール",
    descriptionSuffix: "：Muteユーザー向けの手順ガイド。",
    ctaHeading: "インストールできませんでしたか？　Muteはブラウザでも使えます",
    ctaText: "ウェブ版を開いてください。通話もルームもチャットも同じように使えて、インストールは不要です。Windows・macOS用のインストーラーはダウンロードページにあります。",
  },
  notFound: {
    heading: "ページが見つかりません",
    text: "リンクが古いか、アドレスに誤りがある可能性があります。",
    links: [
      { href: "/ja", label: "ホームに戻る" },
      { href: "/ja/download", label: "Muteをダウンロード" },
    ],
  },
  // Инструмент на /ja/mic-test (components/MicTest.tsx).
  micTest: {
    start: "マイクをテストする",
    starting: "許可を待っています…",
    stop: "停止",
    permissionHint: "ブラウザがマイクへのアクセス許可を求めます。音声はこのページの中で処理され、どこにも送信されません。",
    device: "マイク",
    defaultDevice: "既定のマイク",
    level: "入力レベル",
    levels: { none: "音が入っていません", quiet: "小さすぎます", good: "ちょうどいい音量です", loud: "大きすぎます" },
    levelHints: {
      none: "何か話してみてください。バーが動かないときは、上のリストから別のマイクを選んでください。",
      quiet: "相手には聞き取りにくい音量です。OSのサウンド設定でマイクの音量を上げるか、マイクを口元に近づけてください。",
      good: "マイクは正常に動いていて、音量も十分です。",
      loud: "音が割れています。OSの設定でマイクの音量を下げるか、マイクを少し離してください。",
    },
    silence: "マイクは接続されていますが、音がまったく入ってきていません。ヘッドセット本体やケーブルのミュートスイッチを確認し、リストから別のマイクも試してください。",
    noise: "ブラウザのノイズ抑制",
    noiseHint: "オンとオフでそれぞれ録音して、違いを聞き比べてみてください。",
    noiseUnsupported: "このブラウザでは、ページからノイズ抑制を切り替えられません。",
    record: "5秒間録音する",
    recordingLeft: "録音中（残り{n}秒）",
    readAloud: "声に出して読んでください：「マイクのテスト中です。本日は晴天なり。あー、あー、聞こえますか。」",
    playback: "録音した音声",
    playbackHint: "録音はこのタブのメモリにだけ保存され、ページを閉じると消えます。",
    recordUnsupported: "このブラウザはページ上での録音に対応していません。レベルメーターは使えます。",
    errors: {
      denied: {
        title: "マイクへのアクセスがブロックされています",
        text: "アドレスバーの左にあるアイコンをクリックしてマイクを許可し、ページを再読み込みしてください。アイコンがない場合は、OSの設定でアクセスがブロックされている可能性があります。",
      },
      notFound: {
        title: "マイクが見つかりません",
        text: "OSがマイクを認識していません。ヘッドセットを接続し直し、サウンド設定で選択されているか確認してください。",
      },
      busy: {
        title: "マイクがほかのアプリで使用中か、応答していません",
        text: "マイクを使っている可能性のあるアプリを閉じて、もう一度お試しください。",
      },
      unsupported: {
        title: "このブラウザではマイクを利用できません",
        text: "最新版のChrome、Edge、Firefox、Safariのいずれかでこのページを開いてください。",
      },
    },
    retry: "もう一度試す",
    helpLink: "ブラウザとOSでマイクのブロックを解除する方法（英語）",
    helpHref: "/en/help/no-sound-or-cant-be-heard",
  },
  footer: {
    navAriaLabel: "フッターナビゲーション",
    docsAriaLabel: "規約とポリシー",
    logoAlt: "Muteのロゴ",
    groups: [
      {
        title: "製品",
        links: [
          { href: "/ja/download", label: "ダウンロード", external: false },
          { href: "/ja/mic-test", label: "マイクテスト", external: false },
          { href: "/en/install", label: "インストール方法（英語）", external: false },
          { href: "/en/help", label: "ヘルプ（英語）", external: false },
          { href: "/releases", label: "リリースノート（ロシア語）", external: false },
        ],
      },
      {
        title: "機能",
        links: [
          { href: "/ja/voice-chat", label: "ボイスチャット", external: false },
          { href: "/ja/voice-chat/rooms", label: "最大8人のルーム", external: false },
          { href: "/ja/voice-chat/screen-share", label: "画面共有", external: false },
          { href: "/ja/voice-chat/phone", label: "スマホで使う", external: false },
        ],
      },
      {
        title: "Mute",
        links: [
          { href: "/ja/about", label: "Muteについて", external: false },
          { href: "https://t.me/mutecalls", label: "Telegramチャンネル（ロシア語）", external: true },
          { href: "mailto:hello@mute.ac", label: "お問い合わせ", external: true },
        ],
      },
    ],
    legal: [
      { href: "/ja/privacy", label: "プライバシーポリシー" },
      { href: "/ja/terms", label: "利用規約" },
    ],
  },
};
