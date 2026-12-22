import type { Metadata } from "next";
import Link from "next/link";
import { DEFAULT_OG_IMAGE_EN, EN_MIC_TEST_UPDATED, OG_SITE_EN, SITE_URL } from "@/lib/site";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import CtaBanner from "@/components/CtaBanner";
import FaqSection from "@/components/FaqSection";
import MicTest from "@/components/MicTest";
import { ORGANIZATION_ID, webPageSchema } from "@/lib/schema";
import type { FaqItem } from "@/lib/faq";
import { FACTS } from "@/lib/facts";
import { pageAlternates } from "@/lib/alternates";

// English pair of /mic-test. Same tool (components/MicTest.tsx), own copy.
// The Russian page also links two game guides; those exist only in Russian.
const TITLE = "Mic test online: check your microphone and hear a recording";
const DESCRIPTION =
  "Test your microphone in the browser: a live level meter, a 5-second recording you can play back and a noise suppression switch. The sound stays on the page.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: pageAlternates("/en/mic-test"),
  openGraph: {
    ...OG_SITE_EN,
    title: "Online mic test",
    description: DESCRIPTION,
    url: "/en/mic-test",
    images: [DEFAULT_OG_IMAGE_EN],
    type: "website",
  },
};

const FAQ: FaqItem[] = [
  {
    question: "How do I test my microphone online?",
    answer:
      "Press \"Test my microphone\", allow access in the browser and say a few words. If the level bar moves and the label under it reads \"Sounds good\", the microphone works. A 5-second recording shows how other people hear you.",
  },
  {
    question: "Can I hear what my microphone sounds like?",
    answer:
      "Yes. \"Record 5 seconds\" captures a short clip, and the player below plays it back. During the live test the page doesn't send your voice to the speakers, so the sound can't loop.",
  },
  {
    question: "Is my voice recorded or uploaded?",
    answer:
      "No. The level is measured in your browser. The recording is kept in the tab's memory and is gone when you close the page. No audio is sent to a server.",
  },
  {
    question: "Why is there no sound in the mic test?",
    answer:
      "There are four usual causes: the browser is blocked from using the microphone, another device is selected in the list, the mic is muted with a switch on the headset, or another program is holding it. The page tells you which one applies. A blocked browser gets \"Microphone access is blocked\", and a muted switch gets a note about pure silence.",
  },
  {
    question: "How do I test a headset microphone?",
    answer:
      "Plug the headset in and pick it in the \"Microphone\" list. A laptop and a webcam have microphones of their own, and the browser may choose one of those. The rest is the same: watch the level bar and make a recording.",
  },
  {
    question: "How do I check my mic before a call?",
    answer:
      "Check the level and the recording here, then select the same microphone in the app you are calling from. Each app keeps its own device choice, and it may differ from the one set in the system.",
  },
];

const h2 = "title-medium-semibold mt-10 md:mt-12";
const p = "body-text text-text-secondary mt-4";
const link = "text-accent hover:underline";
const li = "body-text text-text-secondary";

export default function MicTestPageEn() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            url: `${SITE_URL}/en/mic-test`,
            name: TITLE,
            description: DESCRIPTION,
            dateModified: EN_MIC_TEST_UPDATED,
            locale: "en",
          }),
          {
            "@context": "https://schema.org",
            "@type": "WebApplication",
            "@id": `${SITE_URL}/en/mic-test#tool`,
            name: "Online mic test",
            url: `${SITE_URL}/en/mic-test`,
            applicationCategory: "UtilitiesApplication",
            operatingSystem: "Any",
            browserRequirements: "Requires a browser with microphone access",
            inLanguage: "en",
            isAccessibleForFree: true,
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
            publisher: { "@id": ORGANIZATION_ID },
          },
        ]}
      />
      <Header />
      <main>
        <div className="container">
          <article className="max-w-[920px] mx-auto pt-10 md:pt-14 lg:pt-[72px] pb-12 md:pb-16 lg:pb-[80px]">
            <Breadcrumbs locale="en" items={[{ label: "Mic test" }]} />

            <h1 className="title-large mt-6 md:mt-8">Online mic test</h1>
            <p className="body-text text-text-secondary mt-6 md:mt-8">
              Press the button, allow microphone access and say a few words.
              The bar shows whether sound is coming in, and a 5-second
              recording lets you hear yourself the way others do. The sound is
              processed in your browser and isn&apos;t sent to a server.
            </p>

            <div className="mt-6 md:mt-8">
              <MicTest />
            </div>

            <h2 className={h2}>How to test your microphone</h2>
            <ol className="mt-4 list-decimal list-inside space-y-3 md:space-y-4">
              <li className={li}>Press &quot;Test my microphone&quot; and allow access in the browser prompt.</li>
              <li className={li}>
                If you have several microphones, pick the right one in the
                list. A laptop and a webcam have their own, and the browser
                may choose one of them over your headset.
              </li>
              <li className={li}>Speak in your normal voice and watch the input level.</li>
              <li className={li}>Press &quot;Record 5 seconds&quot; and listen to the clip.</li>
            </ol>

            <h2 className={h2}>What the input level means</h2>
            <ul className="mt-4 list-disc list-inside space-y-3 md:space-y-4">
              <li className={li}>
                &quot;No signal&quot;: the microphone is silent. Most often the
                wrong device is selected or the mic is muted with a switch on
                the headset.
              </li>
              <li className={li}>
                &quot;Too quiet&quot;: your voice comes through, but people
                will have to strain to hear it. Raise the microphone volume in
                your system sound settings.
              </li>
              <li className={li}>&quot;Sounds good&quot;: the volume is fine for a call.</li>
              <li className={li}>
                &quot;Too loud&quot;: the sound clips and crackles on the
                recording. Lower the microphone volume or move the mic away
                from your mouth.
              </li>
            </ul>

            <h2 className={h2}>Listen to a recording</h2>
            <p className={p}>
              The bar shows volume only. Fan hum, room echo and crackle come
              out on a recording, so after the bar it is worth recording five
              seconds and listening. The &quot;Browser noise suppression&quot;
              switch turns the browser&apos;s built-in cleanup on and off.
              Record the same phrase twice and compare.
            </p>

            <h2 className={h2}>Headset microphones</h2>
            <p className={p}>
              A headset is tested the same way once you pick it in the
              &quot;Microphone&quot; list. With wireless headphones, the sound
              in the headphones usually gets worse while their microphone is
              on. That is how Bluetooth works in headset mode, and the
              headphones are fine.
            </p>

            <h2 className={h2}>Microphone not working: what to check</h2>
            <ul className="mt-4 list-disc list-inside space-y-3 md:space-y-4">
              <li className={li}>
                The browser is blocked from using the microphone. Click the
                icon to the left of the site address, allow the microphone and
                reload the page. Steps for each browser are in{" "}
                <Link href="/en/help/no-sound-or-cant-be-heard" className={link}>
                  the help article
                </Link>
                .
              </li>
              <li className={li}>
                Access is blocked in the system. On Windows open Settings →
                Privacy &amp; security → Microphone. On macOS open System
                Settings → Privacy &amp; Security → Microphone.
              </li>
              <li className={li}>
                The mic is muted with a switch on the headset or its cable.
                The page then sees the device but gets pure silence from it,
                and says so under the bar.
              </li>
              <li className={li}>
                Another program is holding the microphone. Close it and press
                &quot;Try again&quot;.
              </li>
            </ul>

            <CtaBanner
              heading="Tested your mic? Call a friend in Mute"
              text={`Mute is a free voice chat for gaming and for talking with your own people: 1:1 calls, rooms for up to ${FACTS.roomLimit}, screen sharing with sound. It runs in the browser and in apps for Windows and macOS.`}
            />
          </article>
        </div>
        <FaqSection items={FAQ} locale="en" />
      </main>
      <Footer locale="en" />
    </>
  );
}
