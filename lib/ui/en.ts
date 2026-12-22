import type { UiStrings } from "./ru";

// Strings of the shared components in English, for pages under /en. This is
// its own copy for players outside Russia and not a translation of
// lib/ui/ru.ts: the offer is a small voice chat for your own group of friends.
// Facts must match lib/facts.ts (scripts/tests/facts.test.mjs checks the
// claims the product does not support).

export const en: UiStrings = {
  common: {
    downloadFor: { macos: "Download for macOS", windows: "Download for Windows" },
    openInBrowser: "Open in browser",
    startTalking: "Start talking",
  },
  header: {
    logoAlt: "Mute home",
    nav: [
      { href: "/en/voice-chat", label: "Voice chat", show: "hidden md:block", external: false },
      { href: "/en/help", label: "Help", show: "hidden min-[380px]:block", external: false },
    ],
    openMute: "Open Mute",
    download: "Download",
  },
  hero: {
    titleLines: ["Lightweight voice chat", "for gaming with friends"],
    text: "Talk while you play without weighing down your PC. Mute is free and has voice, text chat, video and screen sharing, in apps for Windows and macOS or straight in the browser.",
    desktopVersions: "Desktop apps",
    imageAlt: "Mute voice chat app: a group call in a room of eight friends",
  },
  info: {
    manifesto: "We took out everything\nthat gets in the way:\nservers, channels\nand endless settings.\nWhat's left is voice\nand your friends.",
    marquee: ["✴ less interface", "⚡ more game", "✨ steady voice", "⛔ friends only"],
  },
  calls: {
    heading: "Game voice chat with friends: a quick call or a full room",
    cards: [
      {
        title: "Call the way you like",
        description: "1:1 calls and rooms for up to 8 people",
        imageAlt: "Mute call screen: a voice room with eight participants",
      },
      {
        title: "Text chat too",
        description: "Direct messages and group chats",
        imageAlt: "Mute text chat: messages in a room chat",
      },
    ],
  },
  features: [
    { title: "Nothing extra", description: "Few buttons, so the game\nkeeps your attention.", icon: "/minimalistic.svg", href: "/en/voice-chat" },
    { title: "Free", description: "No subscriptions or paid features.\nDownload it and use it.", icon: "/free.svg", href: "/en/download" },
    { title: "Updated monthly", description: "Larger updates have shipped every\nmonth since January 2026.", icon: "/stable.svg", href: "/en/about" },
    { title: "Just your people", description: "No public servers. A room holds\nup to 8, by invite link.", icon: "/friends.svg", href: "/en/voice-chat/rooms" },
    { title: "Show your screen", description: "A screen or a window, with sound,\nup to 1080p at 60 fps.", icon: "/screen-share.svg", href: "/en/voice-chat/screen-share" },
    { title: "On your phone", description: "The web version runs in Safari\nand Chrome with nothing to install.", icon: "/phone.svg", href: "/en/voice-chat/phone" },
  ],
  faq: { heading: "Frequently asked questions" },
  finalCall: {
    heading: "Ready, set, talk!",
    text: "Get your friends on a call",
  },
  cta: {
    ariaLabel: "Try Mute",
    heading: "Get your friends on a call",
    text: "Sign up in a minute (nickname, email, password) and invite your friends with a link. It's free, in the browser or in the apps for Windows and macOS.",
    compactText: "Mute is free and opens right in the browser.",
  },
  cookie: {
    before: "Mute uses analytics cookies only if you agree. Details are in the",
    link: "Privacy Policy",
    after: ".",
    ok: "Accept",
    decline: "Decline",
  },
  download: {
    heading: "Download Mute for Windows and macOS",
    forWindows: "Download for Windows",
    forMacos: "Download for macOS",
    autoStart: "The download will start on its own. If it doesn't,",
    clickHere: "click here",
    installCard: { title: "Installation guide", forMacos: "for macOS", forBoth: "for Windows and macOS" },
    secondCard: {
      href: "/en/help",
      external: false,
      title: "Mute help",
      text: "sound, screen sharing, invites",
    },
    imageAlt: "Mute voice chat app for gaming on Windows and macOS",
  },
  breadcrumbs: { home: "Home", ariaLabel: "Breadcrumbs" },
  related: { heading: "Read next" },
  landing: {
    section: "Voice chat",
    compactCta: "Signing up takes a minute and asks for a nickname, an email and a password.",
  },
  help: {
    section: "Help",
    notHelped: {
      heading: "Still stuck?",
      before: "Write to",
      after: " and tell us your system, your browser or app, what exactly doesn't work and since when. All help articles are listed",
      allLink: "on one page",
    },
  },
  install: {
    section: "Installation",
    descriptionSuffix: ": a step-by-step guide for Mute users.",
    ctaHeading: "Install didn't go through? Mute also runs in the browser",
    ctaText: "Open the web version. It has the same calls, rooms and chats, and there is nothing to install. The installers for Windows and macOS are on the download page.",
  },
  notFound: {
    heading: "There's no page here",
    text: "The link may be out of date, or the address has a typo.",
    links: [
      { href: "/en", label: "Home" },
      { href: "/en/download", label: "Download Mute" },
    ],
  },
  // The tool on /en/mic-test (components/MicTest.tsx).
  micTest: {
    start: "Test my microphone",
    starting: "Waiting for permission…",
    stop: "Stop",
    permissionHint: "Your browser will ask for microphone access. The sound is processed on this page and isn't sent anywhere.",
    device: "Microphone",
    defaultDevice: "Default microphone",
    level: "Input level",
    levels: { none: "No signal", quiet: "Too quiet", good: "Sounds good", loud: "Too loud" },
    levelHints: {
      none: "Say something. If the bar doesn't move, pick another microphone from the list above.",
      quiet: "People will struggle to hear you. Raise the microphone volume in your system sound settings or move the mic closer.",
      good: "The microphone works and is loud enough.",
      loud: "The sound is clipping and will crackle. Lower the microphone volume in your system settings or move the mic away.",
    },
    silence: "The microphone is connected but sends pure silence. Check the mute switch on the headset or its cable, then try another microphone from the list.",
    noise: "Browser noise suppression",
    noiseHint: "Record yourself with it on and off to hear the difference.",
    noiseUnsupported: "This browser doesn't let a page switch noise suppression.",
    record: "Record 5 seconds",
    recordingLeft: "Recording, {n} s left",
    readAloud: "Read this aloud: \"One, two, three, testing the microphone. She sells seashells by the seashore.\"",
    playback: "Your recording",
    playbackHint: "The recording lives in this tab's memory and is gone when you close the page.",
    recordUnsupported: "This browser can't record sound on a page. The level meter still works.",
    errors: {
      denied: {
        title: "Microphone access is blocked",
        text: "Click the icon to the left of the site address, allow the microphone and reload the page. If there is no icon, access is blocked in your system settings.",
      },
      notFound: {
        title: "No microphone found",
        text: "The system doesn't see any microphone. Reconnect the headset and check that it is selected in your sound settings.",
      },
      busy: {
        title: "The microphone is busy or not responding",
        text: "Close the programs that may be holding the microphone and try again.",
      },
      unsupported: {
        title: "This browser doesn't give access to the microphone",
        text: "Open the page in a recent version of Chrome, Edge, Firefox or Safari.",
      },
    },
    retry: "Try again",
    helpLink: "How to unblock the microphone in the browser and the system",
    helpHref: "/en/help/no-sound-or-cant-be-heard",
  },
  footer: {
    navAriaLabel: "Site sections",
    docsAriaLabel: "Documents",
    logoAlt: "Mute logo",
    groups: [
      {
        title: "Product",
        links: [
          { href: "/en/download", label: "Download", external: false },
          { href: "/en/install", label: "Installation", external: false },
          { href: "/en/help", label: "Help", external: false },
          { href: "/en/mic-test", label: "Mic test", external: false },
          { href: "/releases", label: "Release notes (in Russian)", external: false },
        ],
      },
      {
        title: "Features",
        links: [
          { href: "/en/voice-chat", label: "Voice chat online", external: false },
          { href: "/en/voice-chat/rooms", label: "Rooms for up to 8", external: false },
          { href: "/en/voice-chat/screen-share", label: "Screen sharing", external: false },
          { href: "/en/voice-chat/phone", label: "On your phone", external: false },
        ],
      },
      {
        title: "Mute",
        links: [
          { href: "/en/about", label: "About Mute", external: false },
          { href: "https://t.me/mutecalls", label: "Telegram channel (in Russian)", external: true },
          { href: "mailto:hello@mute.ac", label: "Contact us", external: true },
        ],
      },
    ],
    legal: [
      { href: "/en/privacy", label: "Privacy Policy" },
      { href: "/en/terms", label: "Terms of Use" },
    ],
    otherLanguage: { href: "/", label: "Русский", short: "RU", hrefLang: "ru" },
  },
};
