import type { Metadata } from "next";
import { DEFAULT_OG_IMAGE_EN, EN_LEGAL_UPDATED, OG_SITE_EN, SITE_URL } from "@/lib/site";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import TranslationNotice from "@/components/TranslationNotice";
import { webPageSchema } from "@/lib/schema";
import { pageAlternates } from "@/lib/alternates";

// English translation of app/(ru)/delete-account/page.tsx. The Russian text
// is the binding one: when it changes, this file changes with it.

const TITLE = "How to delete your account | Mute";
const DESCRIPTION =
  "How to delete a Mute account: where the button is, how to cancel within 29 days, what is deleted and what stays, and how long logs and backups are kept.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: pageAlternates("/en/delete-account"),
  openGraph: {
    ...OG_SITE_EN,
    title: "How to delete your Mute account",
    url: "/en/delete-account",
    images: [DEFAULT_OG_IMAGE_EN],
    type: "website",
  },
};

const h2 = "title-medium-semibold mt-8 md:mt-10 mb-3 md:mb-4";
const p = "body-text text-text-secondary mb-4";
const ul = "list-disc list-inside space-y-3 md:space-y-4 mb-5";
const li = "body-text text-text-secondary";
const link = "text-accent hover:underline";

export default function DeleteAccountPageEn() {
  return (
    <>
      <JsonLd
        data={webPageSchema({
          url: `${SITE_URL}/en/delete-account`,
          name: TITLE,
          description: DESCRIPTION,
          datePublished: EN_LEGAL_UPDATED,
          dateModified: EN_LEGAL_UPDATED,
          locale: "en",
        })}
      />
      <Header />
      <main className="container">
        <article className="max-w-[920px] mx-auto pt-10 md:pt-14 lg:pt-[72px] pb-12 md:pb-16 lg:pb-[80px]">
          <Breadcrumbs locale="en" items={[{ label: "How to delete your account" }]} />
          <h1 className="title-large mt-6 md:mt-8">How to delete your account</h1>
          <TranslationNotice ruHref="/delete-account" />

          <p className={`${p} mt-4`}>
            You can delete your Mute account yourself, at any time and without
            contacting support. After the request the account is frozen: you
            are signed out on all devices, and your friends see you as
            offline. After 29 days it is deleted for good and cannot be
            restored.
          </p>

          <h2 className={h2}>If you change your mind</h2>
          <p className={p}>
            Sign in to Mute with your password before the deletion date. The
            deletion is canceled and everything stays as it was: friends,
            rooms and messages. We email you the deletion date right after the
            request. If you did not ask for your account to be deleted, sign
            in, change your password and write to us.
          </p>

          <h2 className={h2}>What to do</h2>
          <ul className={ul}>
            <li className={li}>
              Open profile settings: the avatar in the top right corner.
            </li>
            <li className={li}>Go to the &quot;Account&quot; tab.</li>
            <li className={li}>
              At the bottom, under the sign-out button, press &quot;Delete
              account&quot;.
            </li>
            <li className={li}>
              Enter your current password and confirm the deletion.
            </li>
          </ul>
          <p className={p}>
            The password is required so that nobody can delete your account
            by getting hold of a session that is already open. The steps are
            the same in the browser and in the desktop app.
          </p>

          <h2 className={h2}>What is deleted</h2>
          <ul className={ul}>
            <li className={li}>
              the account: name, email address, password, profile and the
              answers to the sign-up questions;
            </li>
            <li className={li}>the avatars you uploaded;</li>
            <li className={li}>
              the friends list, friend requests and blocks;
            </li>
            <li className={li}>
              the rooms you created, together with all their members;
            </li>
            <li className={li}>
              invitations, notification subscriptions, call ratings and
              referral program data.
            </li>
          </ul>

          <h2 className={h2}>What stays and why</h2>
          <p className={p}>
            Messages you sent to shared chats and direct conversations stay in
            place. They are just as much the correspondence of the people you
            talked to, and deleting them would erase part of their history.
            After the account is deleted, such messages have no name: they are
            shown as sent by a deleted user, and the link to you cannot be
            restored.
          </p>
          <p className={p}>
            For the same reason, records of participation in calls that other
            participants need are kept. They are anonymized too: the name,
            the display name and the avatar are erased from them.
          </p>
          <p className={p}>
            After the final deletion the username stays reserved for 90 days,
            so that nobody can take it and pose as you while your messages are
            still visible in chats. The email address is released right after
            the final deletion.
          </p>

          <h2 className={h2}>Storage periods</h2>
          <ul className={ul}>
            <li className={li}>
              technical server logs: no more than 30 days;
            </li>
            <li className={li}>
              database backups: no more than 30 days; when a backup is
              restored, the deletion is applied again automatically;
            </li>
            <li className={li}>
              the record of data destruction (a certificate and a log
              extract): 3 years, as required by Roskomnadzor Order No. 179 of
              October 28, 2022. The record contains none of your personal
              data: the data subject is identified in it by a checksum and
              not by name or email.
            </li>
          </ul>

          <h2 className={h2}>Third-party services</h2>
          <p className={p}>
            Mute uses Resend to send email and PostHog for product analytics;
            both are located outside the Russian Federation. When an account
            is deleted, we automatically request the deletion of your profile
            in PostHog. Delivery records of emails sent earlier are kept by
            the email provider for its own retention periods.
          </p>

          <h2 className={h2}>If you can&apos;t sign in</h2>
          <p className={p}>
            If you forgot your password, reset it by email and then delete the
            account the usual way. If you have no access to the email either,
            write to{" "}
            <a href="mailto:hello@mute.ac" className={link}>
              hello@mute.ac
            </a>{" "}
            from the address you registered with and give your username. We
            will check that the account is yours and delete it for you.
          </p>

          <h2 className={h2}>Legal basis</h2>
          <p className={p}>
            Deleting an account is a withdrawal of consent to the processing
            of personal data (Articles 9 and 14 of Federal Law No. 152-FZ).
            For what data is processed and on what basis, see the{" "}
            <a href="/en/privacy" className={link}>
              personal data processing policy
            </a>
            .
          </p>
        </article>
      </main>
      <Footer locale="en" />
    </>
  );
}
