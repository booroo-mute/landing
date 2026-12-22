import { FACTS } from "./facts";
import { PRODUCT_LAUNCHED } from "./site";

// Product facts in English for pages under /en, their JSON-LD and
// /en/llms.txt. The numbers come from FACTS in lib/facts.ts, so a change
// there (room limit, versions, installer size) reaches both languages.
// Wording rules are the same as in Russian: only what is true for the
// current version, and no claims the product cannot back up.

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
/** ISO date in words: "2026-01-05" becomes "January 5, 2026". */
export function formatDateEn(date: string): string {
  const [year, month, day] = date.split("-");
  return `${MONTHS[parseInt(month) - 1]} ${parseInt(day)}, ${year}`;
}
/** Launch date in words. */
export const LAUNCHED_EN = formatDateEn(PRODUCT_LAUNCHED);

/**
 * The one-sentence definition of the product in English, shared by JSON-LD,
 * /en/llms.txt, the first paragraph of /en/about and the English paragraph of
 * the Russian llms files. No full stop: the place that uses it adds one.
 * See PRODUCT_DEFINITION in lib/facts.ts.
 */
export const PRODUCT_DEFINITION_EN = "Mute (mute.ac) is a free voice chat app for gaming with friends";

/** Top resolution and frame rate of a screen share, in English. */
export const SCREEN_SHARE_MAX_EN = "1080p at 60 fps";

/** Short feature list for SoftwareApplication.featureList and /en/llms.txt. */
export const FEATURE_LIST_EN: string[] = [
  "1:1 voice calls with no time limit",
  `Voice rooms for up to ${FACTS.roomLimit} people`,
  "Video calls with an optional retro pixel-phone look",
  "Screen sharing with sound, in the apps and in the browser",
  "Push-to-talk in the Windows and macOS apps",
  "Direct and group text chats",
  "Web version in the browser with nothing to install, phones included",
  "Works in Russia without a VPN",
];

/** One fact per line, for /en/llms.txt. */
export const FACT_LINES_EN: string[] = [
  "Price: free, with no subscriptions or paid features",
  `Launched on ${LAUNCHED_EN}; larger updates ship every month`,
  "Platforms: Windows, macOS, web browser (WebRTC)",
  "The web version opens at beta.mute.ac: that is its permanent address, and the word beta has stayed in it since launch",
  `Installer size: about ${FACTS.installerSizeMb.windows} MB for Windows, about ${FACTS.installerSizeMb.macos} MB for macOS`,
  `Current versions: Windows ${FACTS.versions.windows}, macOS ${FACTS.versions.macos} (released ${FACTS.released}); both update themselves`,
  `Voice rooms hold up to ${FACTS.roomLimit} people; 1:1 calls have no time limit`,
  "Video calls: yes, with an optional retro pixel-phone look",
  `Screen sharing: yes, in the apps and in the browser, with system audio, up to ${SCREEN_SHARE_MAX_EN}`,
  "One participant shares a screen at a time",
  `Each participant's volume is set separately: up to ${FACTS.participantVolumeMax.web}% in the browser, up to ${FACTS.participantVolumeMax.apps}% in the apps`,
  "On a phone: the web version works in Safari on iPhone and Chrome on Android; mobile apps are in development and not released yet",
  "Sign-up: nickname, email and password; no phone number; an account is required, there is no guest access",
  "Push-to-talk: in the Windows and macOS apps, on a key or a mouse button; the web version does not have it and uses a mute button",
  "Noise cancellation: on by default, can be switched off in sound settings; on a slow computer Mute falls back to a lighter built-in noise suppression",
  "Interface languages: English, Russian, Japanese, Kazakh, Georgian, Armenian; chosen in profile settings",
  "There are no public servers or channels: you talk only with people you invited",
  "End-to-end encryption of calls is not claimed",
  "Works in Russia without a VPN",
  `Facts last checked against the app: ${FACTS.lastReviewed}`,
];

/** What the product does not have, so answer engines do not guess. */
export const MISSING_LINES_EN: string[] = [
  "No mobile apps in the App Store or Google Play yet: they are in development with no release date announced, and on a phone you use the web version in the browser",
  "No guest access: the friend you call needs an account too (nickname, email, password; a phone number is not needed)",
  "No public servers, channels, roles, bots or random strangers",
  "No import of a Discord server: Mute has no servers, channels or roles, so a group gathers again by invite link",
  "No published memory or CPU measurements, so no numeric comparison with other apps is claimed",
];
