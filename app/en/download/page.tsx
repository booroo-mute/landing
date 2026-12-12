import type { Metadata } from "next";
import Link from "next/link";
import DownloadClient from "@/components/DownloadClient";
import Breadcrumbs from "@/components/Breadcrumbs";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { DEFAULT_OG_IMAGE_EN, OG_SITE_EN, SITE_URL, EN_DOWNLOAD_UPDATED, PRODUCT_LAUNCHED } from "@/lib/site";
import { SOFTWARE_APPLICATION_SCHEMA_EN, webPageSchema } from "@/lib/schema";
import { DOWNLOAD_CONFIG } from "@/lib/downloads";
import { webAppUrl } from "@/lib/webApp";
import { pageAlternates } from "@/lib/alternates";

// "voice chat app for pc", "voice chat app for gaming", "gaming voice chat
// apps free" are Google's own suggestions (13.12.2026), so the title leads
// with the app and the platform.
const TITLE = "Download Mute: free voice chat app for PC gaming";
const DESCRIPTION =
  "Download Mute, a free voice chat app for gaming with friends. Windows 10 and 11, macOS 14+ on Apple Silicon, or the web version with nothing to install.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: pageAlternates("/en/download"),
  openGraph: {
    ...OG_SITE_EN,
    title: "Download Mute, voice chat for gaming",
    description: "Apps for Windows and macOS, free. The web version runs in the browser.",
    url: "/en/download",
    images: [DEFAULT_OG_IMAGE_EN],
    type: "website",
  },
};

const h2 = "title-medium-semibold mt-10 md:mt-12";
const h3 = "title-medium-semibold mt-6 md:mt-8";
const p = "body-text text-text-secondary mt-4";
const link = "text-accent hover:underline";

const PAGE = "en/download";

// Server HTML exposes both installers; the client restores platform-based download routing.
export default function DownloadPageEn() {
  const modified = DOWNLOAD_CONFIG.released > EN_DOWNLOAD_UPDATED ? DOWNLOAD_CONFIG.released : EN_DOWNLOAD_UPDATED;
  return (
    <>
      <JsonLd
        data={[
          {
            ...SOFTWARE_APPLICATION_SCHEMA_EN,
            downloadUrl: [DOWNLOAD_CONFIG.files.windows, DOWNLOAD_CONFIG.files.macos],
          },
          webPageSchema({
            url: `${SITE_URL}/en/download`,
            name: TITLE,
            description: DESCRIPTION,
            datePublished: PRODUCT_LAUNCHED,
            dateModified: modified,
            locale: "en",
          }),
        ]}
      />
      <main className="container">
        <div className="max-w-[1200px] mx-auto pt-6 md:pt-8">
          <Breadcrumbs items={[{ label: "Download" }]} locale="en" />
        </div>
        <DownloadClient />
        <article className="max-w-[920px] mx-auto pb-12 md:pb-16 lg:pb-[80px]">
          <p className="body-text text-text-secondary text-center">
            Mute for Windows and macOS is a small app that goes easy on memory
            and CPU. Inside are voice, text chat, video and screen sharing.{" "}
            The current versions are {DOWNLOAD_CONFIG.versions.windows} for
            Windows and {DOWNLOAD_CONFIG.versions.macos} for macOS, and both
            update themselves from there. The Mac app needs Apple Silicon (M1
            or newer) and macOS 14 or later. What changed in each version is
            in the <Link href="/releases" className={link}>release notes</Link>{" "}
            (in Russian). If you would rather not install anything, the{" "}
            <a href={webAppUrl(PAGE, "text")} className={link}>web version</a>{" "}
            runs in the browser on a computer or a phone.
          </p>

          <h2 className={h2}>How the download works</h2>
          <p className={p}>
            On Windows the browser starts downloading MuteSetup.exe, on macOS a
            .dmg file. If nothing happens, use the link at the top of this
            page. On a phone the page opens the web version. After installing,
            sign up, send a friend an invite link and call. You can minimize
            the Mute window and keep talking while you play.
          </p>

          <h2 className={h2}>What is in the app</h2>
          <p className={p}>
            Mute is a voice chat app for PC gaming with your own group of
            friends. It has 1:1 calls with no time limit, voice rooms for up
            to 8 people, and direct and group text chats. In a call you can
            turn on your camera or share your screen with sound, which also
            works for watching a replay or a movie together. Friends join by
            invite link, and there are no public servers or channels. With
            push-to-talk the mic transmits only while you hold the key or
            mouse button you picked, so you can talk without leaving the game.
            All of it sits in one window next to your friends list.
          </p>

          <h2 className={h2}>What you need</h2>
          <p className={p}>
            The app installs on 64-bit Windows 10 and 11 (an .exe of about{" "}
            {DOWNLOAD_CONFIG.sizesMb.windows} MB, administrator rights are not
            needed) and on macOS 14 or later with Apple Silicon (a .dmg of
            about {DOWNLOAD_CONFIG.sizesMb.macos} MB). For a call you need an
            internet connection and any microphone, though a headset is
            better. The web version needs a browser with WebRTC support, such
            as Chrome, Safari or Firefox.
          </p>

          <h2 className={h2}>The web version, if you would rather not install</h2>
          <p className={p}>
            A browser tab at{" "}
            <a href={webAppUrl(PAGE, "web-section")} className={link}>beta.mute.ac</a>{" "}
            gives you calls, rooms, chats, video and screen sharing. On a
            phone, open the same address in Safari on iPhone or Chrome on
            Android; there is no separate mobile app. Whether the browser can
            capture your screen and system sound depends on the browser and
            the operating system, and on a phone you can watch a
            friend&apos;s share. If you call often while playing, the desktop
            app is more convenient. There is more on the pages about{" "}
            <Link href="/en/voice-chat" className={link}>voice chat online</Link>{" "}
            and{" "}
            <Link href="/en/voice-chat/phone" className={link}>Mute on a phone</Link>.
          </p>

          <h2 className={h2}>The warning on first launch</h2>
          <p className={p}>
            Windows shows a SmartScreen window the first time you run the
            installer, which is how it treats apps from small developers.
            The{" "}
            <Link href="/en/install/windows" className={link}>Windows guide</Link>{" "}
            walks through it step by step. The Mac app is signed and notarized
            by Apple, so macOS opens it like any other app, and the{" "}
            <Link href="/en/install/macos" className={link}>macOS guide</Link>{" "}
            covers the installation. If there is no sound or screen sharing
            does not start after installing, see{" "}
            <Link href="/en/help" className={link}>Mute help</Link>.
          </p>

          <h2 className={h2}>Short answers</h2>
          <h3 className={h3}>How much does Mute cost?</h3>
          <p className={p}>
            Nothing. There are no subscriptions or paid features, and calls
            have no time limit.
          </p>
          <h3 className={h3}>Do I need an account?</h3>
          <p className={p}>
            Yes: a nickname, an email and a password. A phone number is not
            needed. Your friend needs an account too, because there is no
            guest access.
          </p>
          <h3 className={h3}>Can I skip the install?</h3>
          <p className={p}>
            Yes, the web version works in the browser, on a phone as well. The
            app suits people who call every day, since there is no tab to
            hunt for.
          </p>
        </article>
      </main>
      <Footer locale="en" />
    </>
  );
}
