import type { Metadata } from "next";
import { DEFAULT_OG_IMAGE_EN, OG_SITE_EN } from "@/lib/site";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import TranslationNotice from "@/components/TranslationNotice";
import { pageAlternates } from "@/lib/alternates";

// English translation of app/(ru)/terms/page.tsx. The Russian text is the
// binding one: when it changes, this file changes with it, clause by clause.

export const metadata: Metadata = {
  title: "Terms of Use | Mute",
  description:
    "Terms of use of the Mute service: conditions of use, registration, rights and duties of the user and the administrator, personal data.",
  alternates: pageAlternates("/en/terms"),
  openGraph: {
    ...OG_SITE_EN,
    title: "Terms of Use",
    url: "/en/terms",
    images: [DEFAULT_OG_IMAGE_EN],
    type: "website",
  },
};

const h2 = "title-medium-semibold mt-8 md:mt-10 mb-3 md:mb-4";
const p = "body-text text-text-secondary mb-4";
const link = "text-accent hover:underline";

export default function TermsPageEn() {
  return (
    <>
      <Header />
      <main className="container">
        <article className="max-w-[920px] mx-auto pt-10 md:pt-14 lg:pt-[72px] pb-12 md:pb-16 lg:pb-[80px]">
          <Breadcrumbs locale="en" items={[{ label: "Terms of Use" }]} />
          <h1 className="title-large mt-6 md:mt-8">Terms of Use</h1>
          <TranslationNotice ruHref="/terms" />

          <h2 className={h2}>1. General provisions</h2>
          <p className={p}>
            1.1. These Terms of Use (the &quot;Agreement&quot;) are a public
            offer and set the conditions for using the materials and services
            that the Administrator places on the website at https://mute.ac
            (the &quot;Service&quot;).
          </p>
          <p className={p}>
            1.2. The Service is a set of software and hardware available on
            the Site that lets the User use the functions provided for them.
            The Service includes the interface, the software and other
            elements (tools, algorithms, methods) needed for it to work
            properly.
          </p>
          <p className={p}>
            1.3. The Service gives its users the following: calls between
            users and chat.
          </p>
          <p className={p}>
            1.4. The Administrator is an individual who owns the Service (the
            &quot;Administrator&quot;).
          </p>
          <p className={p}>
            1.5. A User is any individual who accepts the terms of the
            Agreement.
          </p>
          <p className={p}>
            1.6. The Agreement is a public offer under Article 435 and Article
            437, paragraph 2 of the Civil Code of the Russian Federation.
          </p>
          <p className={p}>
            1.7. The Agreement, concluded by accepting this offer, does not
            need to be signed by both parties and is valid in electronic form.
          </p>
          <p className={p}>
            1.8. To get access to the materials of the Service, the User has
            to register by filling in a registration form with the following
            data that identifies the User: email, name, login.
          </p>
          <p className={p}>
            1.9. Having completed registration, the User is considered to have
            accepted the terms of the Agreement in full, without any
            exceptions, reservations or objections.
          </p>
          <p className={p}>
            1.10. When registering with the Service, the User must give the
            Administrator the necessary, accurate and current information for
            creating a profile, including a login (email address) and a
            password for access to the Service, both unique to each User.
          </p>
          <p className={p}>
            1.11. The User is considered registered after providing the
            necessary, accurate and current information for creating a
            profile.
          </p>
          <p className={p}>
            1.12. On completing registration, the User becomes the holder of
            the User&apos;s credentials. The User is responsible for keeping
            the credentials safe and for everything done on the Service under
            them. The User must notify the Administrator at once of any
            unauthorized access to the Service without the User&apos;s consent
            and knowledge and/or of any breach of the security of the
            User&apos;s account information.
          </p>
          <p className={p}>
            1.13. A User who disagrees with the Agreement must stop using the
            Service at once and leave it.
          </p>
          <p className={p}>
            1.14. The User withdraws from the Agreement by deleting the account
            in their profile. The account is deleted 29 days after the request;
            until then the User can cancel the deletion by signing in to the
            account. All of the User&apos;s data (except data that the law
            requires to be kept) is deleted from the system no later than 30
            days from the date of the request.
          </p>

          <h2 className={h2}>2. Rights and duties of the User</h2>
          <p className={p}>
            2.1. Any use of the materials of the Service, including but not
            limited to copying, reproducing or reworking the materials used on
            the Service, is not allowed, except for quoting the materials to
            the extent objectively needed for the User&apos;s purpose of
            quoting.
          </p>
          <p className={p}>
            2.2. When materials of the Service are quoted, including
            copyrighted works, a reference to the Service and the author (if
            known) is required.
          </p>
          <p className={p}>
            2.3. The User may use the functions of the Service only for
            personal, non-commercial purposes not aimed at making a profit, in
            line with the purpose of the Service.
          </p>
          <p className={p}>
            2.4. The User may create and post their own content (text, links)
            provided that the rules of the Service are followed. Posted
            content must not contain information prohibited by the laws of the
            Russian Federation or promote unlawful acts.
          </p>
          <p className={p}>
            2.5. The exclusive right to posted content stays with the User.
          </p>
          <p className={p}>
            2.6. The User guarantees that posted content does not infringe the
            rights of third parties (including copyright, related rights and
            patent rights). The User is liable for any infringement and
            undertakes to compensate the losses caused to the Administrator or
            third parties as a result.
          </p>
          <p className={p}>
            2.7. The User may post advertising materials only after agreeing
            it with the Administrator. To get permission, the User sends a
            request to the Administrator at hello@mute.ac, stating the content
            of the advertisement, the target audience and the planned period.
            The Administrator may refuse without giving reasons.
          </p>
          <p className={p}>
            2.8. The User is responsible for the content of posted advertising
            and its compliance with the laws of the Russian Federation.
          </p>
          <p className={p}>
            2.9. By starting to use the Site (viewing, navigating, any
            actions), the User confirms their consent to the terms of this
            Agreement.
          </p>

          <h2 className={h2}>3. Liability and rights of the Administrator</h2>
          <p className={p}>
            3.1. The Administrator is not responsible for the User&apos;s
            visits to and use of external resources that the Service may link
            to.
          </p>
          <p className={p}>
            3.2. The User agrees that the Administrator bears no
            responsibility and has no obligations in connection with
            advertising that may be placed on the Service by the Administrator
            or third parties, including automated ad display systems installed
            on the Service.
          </p>
          <p className={p}>
            3.3. The Administrator keeps the Service running on business days
            from 9:00 to 18:00 Moscow time. Outside working hours, on weekends
            and on public holidays the Service may be interrupted for
            maintenance.
          </p>
          <p className={p}>
            3.4. The Administrator may remove content that breaks the rules of
            the Service and/or the laws of the Russian Federation without
            notifying the User in advance.
          </p>
          <p className={p}>
            3.5. The Administrator may restrict or block the User&apos;s
            access to particular functions of the Service, or block the
            account entirely, on finding violations of the rules of the
            Service, suspicious activity, or on other grounds provided by the
            Agreement or the laws of the Russian Federation.
          </p>

          <h2 className={h2}>4. Changes to the Agreement</h2>
          <p className={p}>
            4.1. The Administrator may change the terms of the Agreement
            unilaterally at any time. Changes take effect on the day the new
            version of the Agreement is published.
          </p>
          <p className={p}>
            4.2. A User who disagrees with the changes must give up access to
            the Service and stop using it.
          </p>
          <p className={p}>
            4.3. By continuing to use the Service, the User confirms
            unconditional consent to the new version of the Agreement.
          </p>

          <h2 className={h2}>5. Personal data</h2>
          <p className={p}>
            5.1. The User consents to the Administration processing the
            personal data provided during registration and use of the Service,
            for the purposes of registering and maintaining the account,
            performing this Agreement, providing technical support and sending
            notifications related to the use of the Site.
          </p>
          <p className={p}>
            5.2. Consent to the processing of personal data is considered
            given by the User at the moment of registering with the Service or
            starting to use it (accepting this Agreement) and is valid until
            it is withdrawn in the manner set by the Privacy Policy.
          </p>
          <p className={p}>
            5.3. Personal data is processed in accordance with Federal Law No.
            152-FZ of July 27, 2006 &quot;On Personal Data&quot; and the
            Personal Data Processing Policy published at{" "}
            <a href="/privacy" hrefLang="ru" className={link}>
              https://mute.ac/privacy
            </a>
            , which is an integral part of this Agreement. An English
            translation of the Policy is at{" "}
            <a href="/en/privacy" className={link}>
              https://mute.ac/en/privacy
            </a>
            .
          </p>
          <p className={p}>
            5.4. The User may withdraw consent to the processing of personal
            data at any time by sending written notice to the Administration
            at hello@mute.ac. Withdrawal of consent ends the processing of
            personal data and makes further use of the Service impossible.
          </p>

          <h2 className={h2}>6. Final provisions</h2>
          <p className={p}>
            6.1. All disputes arising from or related to the Agreement are
            resolved in accordance with the current laws of the Russian
            Federation.
          </p>
          <p className={p}>
            6.2. This Agreement is governed by and interpreted in accordance
            with the laws of the Russian Federation. In matters the Agreement
            does not cover, the Parties follow the current laws of the Russian
            Federation.
          </p>
          <p className={p}>
            6.3. If any provision of the Agreement is found invalid or
            unenforceable, this does not affect the validity of the remaining
            provisions.
          </p>
          <p className={p}>
            6.4. The User confirms that they have read the text of the
            Agreement, understand its content and have the right to enter into
            such agreements under the laws of the Russian Federation.
          </p>

          <p className={p}>
            Administrator:
            <br />
            Registered address: Moscow
            <br />
            Email:{" "}
            <a href="mailto:hello@mute.ac" className={link}>
              hello@mute.ac
            </a>
          </p>
        </article>
      </main>
      <Footer locale="en" />
    </>
  );
}
