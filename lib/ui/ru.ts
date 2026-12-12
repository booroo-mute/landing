// Строки общих компонентов сайта на русском. Перенесены из компонентов
// дословно 13.12.2026, когда у сайта появилась английская версия
// (lib/ui/en.ts): комментарии с замерами переехали вместе со строками.
// Тексты страниц сюда не входят, они лежат в app/ и content/.

export const ru = {
  common: {
    downloadFor: { macos: "Скачать для macOS", windows: "Скачать для Windows" },
    openInBrowser: "Открыть в браузере",
    startTalking: "Начать общаться",
  },
  header: {
    logoAlt: "Mute — на главную",
    nav: [
      // Ссылка на /voice-chat. С 8.12.2026 подпись несёт фразу, по
      // которой страница стоит первой («с другом»), а голый «голосовой
      // чат» отдан главной: Google делил фразу между двумя страницами
      // (главная 6 015 показов на 6,7, /voice-chat 2 880 на 7,3 за
      // 23.11–6.12). Сверка 22.12, откат при падении кликов /voice-chat
      // по своим запросам больше чем на 20 %. Подпись той же длины, что
      // прежняя «Голосовой чат». На узких экранах прячем, чтобы шапка
      // не переносилась; в DOM ссылка остаётся и видна краулерам.
      { href: "/voice-chat", label: "Чат с другом", show: "hidden md:block", external: false },
      { href: "/games", label: "Для игр", show: "hidden min-[380px]:block", external: false },
      { href: "/blog", label: "Блог", show: "hidden sm:block", external: false },
      { href: "https://t.me/mutecalls", label: "Мы в Telegram", show: "hidden sm:block", external: true },
    ],
    openMute: "Открыть Mute",
    download: "Скачать",
  },
  hero: {
    titleLines: ["Лёгкий голосовой чат", "для игр с друзьями"],
    text: "Общайтесь во время игры без лишней нагрузки на компьютер. Голос, чат, видео и демонстрация экрана — в приложениях для Windows и macOS. Работает в России без VPN.",
    desktopVersions: "Версии для компьютера",
    imageAlt: "Mute — голосовой чат для игр: интерфейс приложения с активным звонком и списком друзей",
  },
  info: {
    manifesto: "Мы убрали всё, что мешает.\nНикаких серверов, каналов\nи бесконечных настроек.\nОстался только голос\nи друзья.",
    marquee: ["✴ минимум интерфейса", "⚡ максимум игры", "✨ стабильная связь", "⛔ приватные звонки"],
  },
  calls: {
    // GSC 6.09–5.10.2026: «голосовой чат для игр» 88 показов на позиции
    // 10,3: фраза стояла в title, но ни в одном заголовке сайта.
    heading: "Голосовой чат для игр: связь на любой случай",
    cards: [
      {
        title: "Звони как удобно",
        description: "Разговоры 1-1 и комнаты до 8 участников",
        imageAlt: "Интерфейс звонка в Mute: голосовая комната с участниками",
      },
      {
        title: "Общайся текстом",
        description: "Личные сообщения и групповые чаты",
        imageAlt: "Текстовый чат в Mute: личные сообщения и групповые переписки",
      },
    ],
  },
  // Карточки ведут на страницы, которые раскрывают тезис: раньше они были без
  // ссылок, а посадочные /voice-chat/* не были связаны с главной вообще.
  features: [
    { title: "Ничего лишнего", description: "Минимум кнопок — максимум\nфокуса на игре.", icon: "/minimalistic.svg", href: "/voice-chat" },
    { title: "Бесплатно", description: "Никаких подписок.\nПросто скачай и пользуйся.", icon: "/free.svg", href: "/download" },
    { title: "Стабильно", description: "Голос без помех, связь\nбез сюрпризов.", icon: "/stable.svg", href: "/releases" },
    { title: "Только свои", description: "Никаких публичных серверов.\nКомната до 8 человек по ссылке.", icon: "/friends.svg", href: "/voice-chat/rooms" },
    { title: "Показать экран другу", description: "Экран или окно со звуком,\nдо 1080p при 60 кадрах.", icon: "/screen-share.svg", href: "/voice-chat/screen-share" },
    { title: "На телефоне", description: "Та же веб-версия в Safari\nи Chrome, без приложения.", icon: "/phone.svg", href: "/voice-chat/phone" },
  ],
  faq: { heading: "Частые вопросы" },
  finalCall: {
    heading: "На старт, внимание, связь!",
    text: "Начни общаться прямо сейчас",
  },
  cta: {
    ariaLabel: "Попробовать Mute",
    heading: "Созвонись с друзьями без VPN",
    text: "Зарегистрируйся за минуту (ник, почта, пароль) и зови своих по ссылке. Бесплатно, в браузере или в приложении для Windows и macOS.",
    // Компактная версия: две короткие строки вместо одной длинной, которая
    // ломалась переносом посреди фразы.
    compactText: "Mute бесплатный и открывается прямо в браузере.",
  },
  cookie: {
    before: "Пользуясь нашим сайтом, вы соглашаетесь с тем, что",
    link: "мы используем cookies",
    // Текст после ссылки и кнопка отказа: в русском баннере их нет, он только
    // сообщает о cookie. В английском аналитика включается после согласия.
    after: "",
    ok: "Окей",
    decline: "",
  },
  download: {
    heading: "Скачать Mute для Windows и macOS",
    forWindows: "Скачать для Windows",
    forMacos: "Скачать для macOS",
    autoStart: "Скачивание начнётся автоматически. Если загрузка не началась,",
    clickHere: "нажмите сюда",
    installCard: { title: "Инструкция по установке", forMacos: "для macOS", forBoth: "для Windows и macOS" },
    secondCard: {
      href: "https://t.me/mutecalls",
      external: true,
      title: "Подпишитесь на наш Telegram",
      text: "чтобы не пропустить новости",
    },
    imageAlt: "Mute — голосовой чат для геймеров на Windows и macOS",
  },
  breadcrumbs: { home: "Главная", ariaLabel: "Хлебные крошки" },
  related: { heading: "Читайте также" },
  // Шаблон посадочных /voice-chat/<slug>: крошка раздела и подпись компактной
  // карточки под вводным абзацем.
  landing: {
    section: "Голосовой чат онлайн",
    compactCta: "Регистрация за минуту: ник, почта и пароль. Телефон не нужен.",
  },
  // Шаблон статьи справки /help/<slug>: крошка раздела и блок с контактом
  // поддержки под статьёй (письмо, двоеточие с просьбой, ссылка на хаб).
  help: {
    section: "Помощь",
    notHelped: {
      heading: "Не помогло?",
      before: "Напишите на",
      after: ": какая у вас система и браузер или приложение, что именно не работает и с какого момента. Все статьи помощи собраны",
      allLink: "на одной странице",
    },
  },
  // Шаблон инструкции /install/<slug>. descriptionSuffix дописывается к
  // заголовку, если у инструкции нет description.
  install: {
    section: "Установка",
    descriptionSuffix: " — пошаговая инструкция для пользователей Mute.",
    ctaHeading: "Установка не задалась? Mute работает и в браузере",
    ctaText: "Откройте веб-версию: звонки, комнаты и чаты в ней те же, ставить ничего не нужно. Установщики для Windows и macOS лежат на странице скачивания.",
  },
  notFound: {
    heading: "Такой страницы нет",
    text: "Возможно, ссылка устарела или в адресе опечатка.",
    links: [
      { href: "/", label: "На главную" },
      { href: "/download", label: "Скачать Mute" },
      { href: "/discord-alternative", label: "Аналог Discord" },
    ],
  },
  footer: {
    navAriaLabel: "Разделы сайта",
    docsAriaLabel: "Документы",
    logoAlt: "Логотип Mute",
    /** Четыре группы вместо двух длинных строк: продукт, возможности, игрокам, о нас. */
    groups: [
      {
        title: "Продукт",
        links: [
          { href: "/download", label: "Скачать", external: false },
          { href: "/install", label: "Установка", external: false },
          { href: "/releases", label: "Что нового", external: false },
          { href: "/help", label: "Помощь", external: false },
        ],
      },
      {
        title: "Возможности",
        links: [
          { href: "/voice-chat", label: "Голосовой чат онлайн", external: false },
          { href: "/voice-chat/sozvon", label: "Созвон для игр", external: false },
          { href: "/voice-chat/rooms", label: "Комнаты до 8 человек", external: false },
          { href: "/voice-chat/screen-share", label: "Демонстрация экрана", external: false },
          { href: "/voice-chat/phone", label: "На телефоне", external: false },
        ],
      },
      {
        title: "Игрокам",
        links: [
          { href: "/games", label: "Гайды по играм", external: false },
          { href: "/discord-alternative", label: "Аналог Discord", external: false },
          { href: "/blog", label: "Блог", external: false },
        ],
      },
      {
        title: "Mute",
        links: [
          { href: "/about", label: "О Mute", external: false },
          { href: "https://t.me/mutecalls", label: "Мы в Telegram", external: true },
          { href: "mailto:hello@mute.ac", label: "Связаться с нами", external: true },
        ],
      },
    ],
    legal: [
      { href: "/privacy", label: "Политика конфиденциальности" },
      { href: "/terms", label: "Пользовательское соглашение" },
    ],
    // Ссылка на другую языковую версию; на русских страницах показывается
    // при EN_LIVE и EN_LINK_ON_RU.
    // short стоит в шапке английской версии, русская шапка её не показывает.
    otherLanguage: { href: "/en", label: "English", short: "EN", hrefLang: "en" },
  },
};

export type UiStrings = typeof ru;
