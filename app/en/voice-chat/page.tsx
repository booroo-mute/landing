import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import FaqSection from "@/components/FaqSection";
import JsonLd from "@/components/JsonLd";
import CtaBanner from "@/components/CtaBanner";
import MarkdownImage from "@/components/MarkdownImage";
import { FAQ_ITEMS_EN } from "@/lib/faq.en";
import type { FaqItem } from "@/lib/faq";
import { FACTS } from "@/lib/facts";
import { SOFTWARE_APPLICATION_SCHEMA_EN, webPageSchema } from "@/lib/schema";
import { DEFAULT_OG_IMAGE_EN, OG_SITE_EN, SITE_URL, EN_VOICE_CHAT_UPDATED } from "@/lib/site";
import { getUi } from "@/lib/ui";
import { webAppUrl } from "@/lib/webApp";
import { pageAlternates } from "@/lib/alternates";

// Google's suggestions on 13.12.2026: "voice chat with friends online",
// "free voice chat in browser". "Voice chat online with strangers" is a
// separate intent that Mute does not serve, so the title and the first
// screen say "with friends".
// Google Trends, 12 months to 6.12.2026: in the US "talk to friends online"
// (44) is far ahead of "voice chat with friends" (6) and is the only phrase
// of the group that grew over the year, so it stands in the description and
// in one heading. Of the browser forms only "voice chat website" has data.
const TITLE = "Voice chat with friends online, free and in the browser";
const DESCRIPTION =
  `Talk to friends online in a free voice chat with no strangers: 1:1 calls, rooms for up to ${FACTS.roomLimit}, video and screen sharing. It runs in the browser, on a phone too.`;

export const metadata: Metadata = {
  title: `${TITLE} | Mute`,
  description: DESCRIPTION,
  alternates: pageAlternates("/en/voice-chat"),
  openGraph: {
    ...OG_SITE_EN,
    title: "Voice chat with friends online | Mute",
    description:
      "Open Mute in the browser, send a friend your invite link and talk. It is free, and only the people you invited can join.",
    url: "/en/voice-chat",
    images: [DEFAULT_OG_IMAGE_EN],
    // "article" and not "website": Next emits modifiedTime only for this type.
    type: "article",
    modifiedTime: EN_VOICE_CHAT_UPDATED,
  },
};

// Questions from the home page list that fit this page. FAQPage markup is
// declared on the home page only, so the section goes without it here.
const faqQuestions = [
  "Do I need an account?",
  "How do I invite a friend?",
  "How many people fit in a room?",
  "Does Mute have video and screen sharing?",
  "Is there push-to-talk?",
  "Can I use Mute without installing anything?",
  "Who can hear my calls?",
];
const strangersFaq: FaqItem = {
  question: "Can I talk to strangers in Mute?",
  answer:
    "No. Mute has no random matching and no public rooms. You talk with the people you invited by link or added as friends.",
};
const faqSubset = [...FAQ_ITEMS_EN.filter((item) => faqQuestions.includes(item.question)), strangersFaq];

const h2 = "title-medium-semibold mt-10 md:mt-12";
const p = "body-text text-text-secondary mt-4";
const link = "text-accent hover:underline";

const PAGE = "en/voice-chat";

// Hub of the section: rooms, screen sharing and the phone have their own
// pages under /en/voice-chat/<slug>, here each gets a paragraph and a link.
export default function VoiceChatPageEn() {
  const t = getUi("en").landing;
  return (
    <>
      <JsonLd
        data={[
          SOFTWARE_APPLICATION_SCHEMA_EN,
          webPageSchema({
            url: `${SITE_URL}/en/voice-chat`,
            name: TITLE,
            description: DESCRIPTION,
            dateModified: EN_VOICE_CHAT_UPDATED,
            locale: "en",
          }),
        ]}
      />
      <Header />
      <main className="container">
        <article className="max-w-[920px] mx-auto pt-10 md:pt-14 lg:pt-[72px] pb-12 md:pb-16 lg:pb-[80px]">
          <Breadcrumbs locale="en" items={[{ label: t.section }]} />

          <h1 className="title-large mt-6 md:mt-8">Voice chat with friends online</h1>

          <div className="mt-6 md:mt-8 flex flex-col gap-5 md:gap-6">
            <p className="body-text text-text-secondary">
              Mute is a voice chat that opens in the browser or in an app for
              Windows and macOS. You sign up and send a friend your invite
              link. Your friend signs up too and is offered a place in your
              room or a friend request from you right away. It is free, whether
              you call one friend with no time limit or gather a group of up
              to {FACTS.roomLimit}.
            </p>
            {/* The sign-up is named next to the button so that it is not a
                surprise on the next step. */}
            <CtaBanner compact text={t.compactCta} />
            <p className="body-text text-text-secondary">
              Mute has no random matching and no public rooms. Only the people
              you invited get into the call.
            </p>
          </div>

          <h2 className={h2}>How to start a call</h2>
          <ol className="mt-4 list-decimal list-inside space-y-3 md:space-y-4">
            <li className="body-text text-text-secondary">
              Open the{" "}
              <a href={webAppUrl(PAGE, "steps")} className={link}>
                web version of Mute
              </a>{" "}
              in any browser, or{" "}
              <Link href="/en/download" className={link}>
                download the app
              </Link>{" "}
              for Windows or macOS.
            </li>
            <li className="body-text text-text-secondary">
              Register with a nickname, an email and a password. You won&apos;t
              be asked for a phone number.
            </li>
            <li className="body-text text-text-secondary">
              Send a friend your invite link in any messenger.
            </li>
            <li className="body-text text-text-secondary">
              Your friend opens the link, registers, and is offered to add you
              as a friend or join your room. After that you can call.
            </li>
          </ol>

          <MarkdownImage
            src="/screenshots/mute-voice-chat-group-call.webp"
            alt="A call in Mute: eight friends in a room, the people speaking have a highlighted avatar, and the microphone, sound and end-call buttons are at the bottom"
            className="w-full h-auto mt-8 md:mt-10"
          />

          <h2 className={h2}>A free voice chat website with nothing to download</h2>
          <p className={p}>
            If all you want is a site where you can talk to friends, Mute
            works as one. The voice chat opens in a browser tab at{" "}
            <a href={webAppUrl(PAGE, "site")} className={link}>
              beta.mute.ac
            </a>{" "}
            with nothing to install. On a computer it runs in Chrome, Firefox
            and Safari, on a phone in Safari and Chrome. The tab stays open
            next to the game, and since a 1:1 call has no time limit, you can
            sit in voice all evening.
          </p>

          <h2 className={h2}>Talk to friends online without setting up a server</h2>
          <p className={p}>
            Mute is made for calling a friend on PC and talking while the game
            runs, so it has no servers or channels to configure. A room for
            your group of up to {FACTS.roomLimit} is permanent: the same people
            come back to it every evening, and nobody gets in without an
            invitation.
          </p>
          <p className={p}>
            If you come from Discord, the calling side will be familiar: 1:1
            calls, voice rooms, text chats, video and screen sharing. The
            Windows and macOS apps have push-to-talk, where the microphone
            transmits only while you hold a key. Mute has no public servers,
            and that is deliberate.
          </p>

          <h2 className={h2}>In the browser, on a phone too</h2>
          <p className={p}>
            Installing Mute is optional. Calls, rooms and chats all work in
            the web version, so you can join from a borrowed computer, a school
            laptop or a phone. Mobile apps are in the works. For now the same
            web version opens in Safari on iPhone and in Chrome on Android.
            How to open it, allow the microphone and put an icon on the home
            screen is described on the page{" "}
            <Link href="/en/voice-chat/phone" className={link}>
              Mute on your phone
            </Link>
            .
          </p>

          <h2 className={h2}>For two people or for the whole group</h2>
          <p className={p}>
            A 1:1 call can run all evening or all night. For a group there are{" "}
            <Link href="/en/voice-chat/rooms" className={link}>
              voice rooms for up to {FACTS.roomLimit} people
            </Link>
            , which covers a full squad in most games. Mute also has direct
            and group text chats, and when voice isn&apos;t enough you can
            turn on the camera or{" "}
            <Link href="/en/voice-chat/screen-share" className={link}>
              share your screen with sound
            </Link>
            , from the browser as well.
          </p>

          <h2 className={h2}>What to know before you start</h2>
          <p className={p}>
            Mute is a young project from a small team. Mobile apps are still in
            development, and for now you use the web version on a phone. There
            are no public servers or channels: Mute is for calls within your own
            circle and won&apos;t fit a community of hundreds. Everyone on a
            call needs an account.
          </p>

          <CtaBanner />
        </article>
      </main>
      <FaqSection items={faqSubset} withSchema={false} locale="en" />
      <Footer locale="en" />
    </>
  );
}
