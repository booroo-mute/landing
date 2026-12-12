import type { Metadata } from "next";
import Link from "next/link";
import { EN_ABOUT_UPDATED, DEFAULT_OG_IMAGE_EN, OG_SITE_EN, SITE_URL } from "@/lib/site";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import CtaBanner from "@/components/CtaBanner";
import { ORGANIZATION_SCHEMA_EN, SOFTWARE_APPLICATION_SCHEMA_EN, webPageSchema } from "@/lib/schema";
import { FACTS } from "@/lib/facts";
import { LAUNCHED_EN } from "@/lib/facts.en";
import { pageAlternates } from "@/lib/alternates";

const TITLE = "About Mute: a voice chat app for gaming with friends";
const DESCRIPTION =
  `Mute is a free voice chat app for gaming with friends: 1:1 calls, rooms for up to ${FACTS.roomLimit} people, screen sharing with sound. What it has, what it lacks and who makes it.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: pageAlternates("/en/about"),
  openGraph: {
    ...OG_SITE_EN,
    title: "About Mute",
    description: DESCRIPTION,
    url: "/en/about",
    images: [DEFAULT_OG_IMAGE_EN],
    type: "article",
    modifiedTime: EN_ABOUT_UPDATED,
  },
};

const h2 = "title-medium-semibold mt-10 md:mt-12";
const p = "body-text text-text-secondary mt-4";
const link = "text-accent hover:underline";
const li = "body-text text-text-secondary";

// English "about" page. The Russian one (app/(ru)/about) also explains the
// gaming slang around the word "mute"; that section answers Russian queries
// and has no counterpart here.
export default function AboutPageEn() {
  return (
    <>
      <JsonLd
        data={[
          ORGANIZATION_SCHEMA_EN,
          SOFTWARE_APPLICATION_SCHEMA_EN,
          webPageSchema({
            type: "AboutPage",
            url: `${SITE_URL}/en/about`,
            name: TITLE,
            description: DESCRIPTION,
            dateModified: EN_ABOUT_UPDATED,
            locale: "en",
          }),
        ]}
      />
      <Header />
      <main className="container">
        <article className="max-w-[920px] mx-auto pt-10 md:pt-14 lg:pt-[72px] pb-12 md:pb-16 lg:pb-[80px]">
          <Breadcrumbs locale="en" items={[{ label: "About Mute" }]} />

          <h1 className="title-large mt-6 md:mt-8">About Mute</h1>

          <div className="mt-6 md:mt-8 flex flex-col gap-5 md:gap-6">
            <p className="body-text text-text-secondary">
              Mute is a free voice chat for gaming and for talking with your
              own people. You call a friend 1:1, gather a group in a voice room
              for up to {FACTS.roomLimit}, write in direct and group chats,
              turn on the camera and share your screen with sound. It runs in
              apps for Windows and macOS and in the browser, on a phone too.
            </p>
            <CtaBanner compact />
          </div>

          <h2 className={h2}>Where the name comes from</h2>
          <p className={p}>
            The name is about quiet around the conversation. The interface
            has no servers, feeds or store, and noise cancellation is on in a
            call from the start, so there is less stray sound. The app itself
            is for the people you do want to hear.
          </p>

          <h2 className={h2}>What Mute can do</h2>
          <ul className="mt-4 list-disc list-inside space-y-3 md:space-y-4">
            <li className={li}>1:1 calls with no time limit.</li>
            <li className={li}>
              <Link href="/en/voice-chat/rooms" className={link}>
                Voice rooms for up to {FACTS.roomLimit} people
              </Link>
              . A room is permanent, and you can come back to it every evening.
            </li>
            <li className={li}>Direct and group text chats.</li>
            <li className={li}>
              Video calls with a picture styled like an old pixel phone. The
              styling can be switched off.
            </li>
            <li className={li}>
              <Link href="/en/voice-chat/screen-share" className={link}>
                Screen sharing
              </Link>{" "}
              with sound, in the apps and in the browser.
            </li>
            <li className={li}>
              Push-to-talk in the Windows and macOS apps: the microphone sends
              your voice only while you hold a key or mouse button you chose.
              The web version has no push-to-talk, and there the microphone is
              turned on and off with a button.{" "}
              <Link href="/en/help/push-to-talk" className={link}>
                How to turn on push-to-talk
              </Link>
              .
            </li>
            <li className={li}>
              A web version that opens in a browser on a computer and{" "}
              <Link href="/en/voice-chat/phone" className={link}>
                on a phone
              </Link>
              , in Safari on iPhone and in Chrome on Android.
            </li>
          </ul>

          <h2 className={h2}>What Mute doesn&apos;t have</h2>
          <p className={p}>
            Mute has no public servers, channels or roles. It is made for
            your own circle and won&apos;t fit a community of hundreds. Mobile
            apps are in development, and until they ship you use the web version
            on a phone. There is no guest access, so a friend needs an account of their
            own to join a call. Registering takes a minute and asks for a
            nickname, an email and a password; a phone number isn&apos;t
            needed.
          </p>

          <h2 className={h2}>What it costs</h2>
          <p className={p}>
            Nothing. Mute has no subscriptions, paid features or time limits
            on calls.
          </p>

          <h2 className={h2}>Who makes Mute</h2>
          <p className={p}>
            A small independent team of developers. Project news goes out in
            the Telegram channel{" "}
            <a href="https://t.me/mutecalls" className={link} target="_blank" rel="noopener noreferrer">
              @mutecalls
            </a>
            , and the version history is in the{" "}
            <Link href="/releases" className={link}>
              release notes
            </Link>
            . Both are in Russian. You can write to us in English at{" "}
            <a href="mailto:hello@mute.ac" className={link}>
              hello@mute.ac
            </a>
            .
          </p>

          <h2 className={h2}>When Mute launched</h2>
          <p className={p}>
            Mute launched on {LAUNCHED_EN}, the day the launch post went out
            in the @mutecalls channel. Larger updates have shipped every month
            since. Text chats arrived in April, video calls and screen sharing
            in May, a new Windows app in September and a new macOS app in
            October.
          </p>

          <h2 className={h2}>Where to start</h2>
          <p className={p}>
            The easiest way is to open the{" "}
            <Link href="/en/voice-chat" className={link}>
              voice chat in the browser
            </Link>{" "}
            and invite a friend with your invite link. If you prefer an app,
            it is on the{" "}
            <Link href="/en/download" className={link}>
              download page
            </Link>
            . Questions about sound, screen sharing and invites are answered
            in the{" "}
            <Link href="/en/help" className={link}>
              help section
            </Link>
            .
          </p>

          <CtaBanner />
        </article>
      </main>
      <Footer locale="en" />
    </>
  );
}
