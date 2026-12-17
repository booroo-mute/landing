import type { FaqItem } from "./faq";
import { FACTS } from "./facts";
import { LAUNCHED_EN, SCREEN_SHARE_MAX_EN } from "./facts.en";

// FAQ of the English home page (/en) and /en/llms.txt. Same rule as
// lib/faq.ts: only what is true for the current version, no promises.

export const FAQ_ITEMS_EN: FaqItem[] = [
  {
    question: "Is Mute a Discord alternative?",
    answer:
      `Partly. Mute covers the calling side: a friends list, 1:1 calls, voice rooms for up to ${FACTS.roomLimit} people, screen sharing, direct and group chats. It has no public servers, channels, roles or bots, so there is less to set up. For a large community Discord is the better fit.`,
  },
  {
    question: "How much does Mute cost?",
    answer: "Nothing. There are no subscriptions or paid features, and calls have no time limit.",
  },
  {
    question: "What platforms does Mute run on?",
    answer:
      "There are apps for Windows 10 and 11 and for macOS 14 or later on Apple Silicon. The web version opens in a current browser, on a phone too. Mobile apps are in development and not out yet.",
  },
  {
    question: "Is Mute safe to download?",
    answer:
      "Download the installer only from mute.ac/en/download; we don't publish it anywhere else. The Mac app is signed by the developer and notarized by Apple. The Windows installer has no code-signing certificate yet, so Windows shows a SmartScreen window on the first install: it means the file isn't in Microsoft's database of known threats and that few people have downloaded it so far. The web version runs in the browser and installs nothing.",
  },
  {
    question: "Is there a Mute app for Android or iPhone?",
    answer:
      "On a phone Mute opens in the browser: Safari on iPhone and Chrome on Android. Calls and rooms work there. Apps for Android and iPhone are in development, they are not in the stores yet, and we give no release date. Mute has no APK files, and sites that offer one have nothing to do with us.",
  },
  {
    question: "How many people fit in a room?",
    answer: `Up to ${FACTS.roomLimit}. A 1:1 call does not need a room and has no time limit.`,
  },
  {
    question: "Do I need an account?",
    answer:
      "Yes. You pick a nickname and sign up with an email and a password; a phone number is not needed. The friend you call needs an account as well, because there is no guest access.",
  },
  {
    question: "How do I invite a friend?",
    answer:
      "Send an invite link from the app. Your friend opens it, signs up, and is then offered to add you as a friend or join your room. You can call each other right after that.",
  },
  {
    question: "Does Mute have video and screen sharing?",
    answer:
      `Yes, in the apps and in the browser. You can turn on your camera or share a screen or a single window with sound, up to ${SCREEN_SHARE_MAX_EN}. One person shares at a time. Video has a retro pixel-phone look that you can switch off.`,
  },
  {
    question: "Is there push-to-talk?",
    answer:
      "Yes, in the Windows and macOS apps: you pick a key or a mouse button, and the mic transmits while you hold it. The web version has no push-to-talk; you mute and unmute with a button there.",
  },
  {
    question: "Will a call affect my ping?",
    answer:
      "Mute does not reroute your game's traffic, but the call and the game share one connection. If bandwidth runs short, a call can add delay, and weak Wi-Fi or a download in the background will hurt both.",
  },
  {
    question: "Who can hear my calls?",
    answer:
      "Only the people in the call. Mute has no public rooms or channels, and nobody joins a call without an invitation. We do not claim end-to-end encryption.",
  },
  {
    question: "What happens to my data if I delete my account?",
    answer:
      "You can delete the account yourself in profile settings, on the Account tab. After the request the account is frozen for 29 days, and signing in during that time cancels the deletion. Then the account and its data are deleted for good, except what the law requires us to keep. The steps are at mute.ac/en/delete-account, and retention periods are in the Privacy Policy at mute.ac/en/privacy.",
  },
  {
    question: "Can I use Mute without installing anything?",
    answer:
      "Yes. The web version at beta.mute.ac runs in a browser with WebRTC support, such as Chrome, Safari or Firefox.",
  },
  {
    question: "Does Mute work in Russia?",
    answer:
      "Yes, and without a VPN. If some of your friends live in Russia, all of you can use the same app with nothing extra to set up.",
  },
  {
    question: "What languages is the interface in?",
    answer:
      "English, Russian, Japanese, Kazakh, Georgian and Armenian. The web version starts in your browser's language, and you can switch in profile settings.",
  },
  {
    question: "Who makes Mute?",
    answer:
      `A small independent team. Mute launched on ${LAUNCHED_EN}, and larger updates have shipped every month since.`,
  },
];
