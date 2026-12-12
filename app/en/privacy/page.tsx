import type { Metadata } from "next";
import { DEFAULT_OG_IMAGE_EN, OG_SITE_EN } from "@/lib/site";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import TranslationNotice from "@/components/TranslationNotice";
import { pageAlternates } from "@/lib/alternates";

// English translation of app/(ru)/privacy/page.tsx. The Russian text is the
// binding one: when it changes, this file changes with it, clause by clause.
// The only addition is the note in section 8 about the pages under /en,
// where analytics waits for consent (see components/ConsentAnalytics.tsx).

export const metadata: Metadata = {
  title: "Privacy Policy | Mute",
  description:
    "The personal data processing policy of mute.ac: purposes and types of data processed, cookies and web analytics, rights of data subjects and the operator's contacts.",
  alternates: pageAlternates("/en/privacy"),
  openGraph: {
    ...OG_SITE_EN,
    title: "Privacy Policy",
    url: "/en/privacy",
    images: [DEFAULT_OG_IMAGE_EN],
    type: "website",
  },
};

const h2 = "title-medium-semibold mt-8 md:mt-10 mb-3 md:mb-4";
const p = "body-text text-text-secondary mb-4";
const ul = "list-disc list-inside space-y-3 md:space-y-4 mb-5";
const li = "body-text text-text-secondary";
const th = "title-medium-semibold py-3 pr-4 border-b border-[#1F1F1F] align-top";
const td = "body-text text-text-secondary py-3 pr-4 border-b border-[#1F1F1F] align-top";
const link = "text-accent hover:underline";

const processingTable: Array<{
  goal: string;
  data: string;
  basis: string;
  actions: string;
  term: string;
}> = [
  {
    goal: "Operation, security and analytics of the Site",
    data: "IP address, cookies, browser and device details, actions on the Site, referral source",
    basis: "the data subject's consent for analytics; legitimate interest for security",
    actions: "collection, recording, systematization, accumulation, storage, anonymization, analysis, deletion",
    term: "until consent is withdrawn / for the lifetime of the cookie",
  },
  {
    goal: "Compliance with legal requirements",
    data: "data required by law, records of the data subject's consents, requests and actions",
    basis: "performance of duties that the law places on the operator",
    actions: "collection, recording, storage, rectification, provision to authorized bodies, destruction",
    term: "periods set by law",
  },
  {
    goal: "Registration and maintenance of the user account",
    data: "name, email, login, action history, profile settings",
    basis: "the data subject's consent; performance of a contract or the user agreement",
    actions: "collection, recording, systematization, storage, rectification, use, blocking, deletion",
    term: "until the account is deleted, plus periods required by law",
  },
  {
    goal: "Providing access to the services, information and materials of the Site",
    data: "name, email, account data, history of actions on the Site",
    basis: "the data subject's consent; performance of the user agreement or a contract",
    actions: "collection, recording, systematization, storage, use, rectification, blocking, deletion",
    term: "until the account is deleted or use of the service ends",
  },
  {
    goal: "Operation of the calling service and internal usage analytics",
    data: "IP address (used at the moment of connection and not stored); the country, region, city and internet provider derived from it; type of app",
    basis: "the data subject's consent; the operator's legitimate interest (call quality and security of the service)",
    actions: "collection, recording, systematization, storage, use, anonymization, deletion",
    term: "up to 90 days, after that only aggregate statistics not tied to an account",
  },
  {
    goal: "Technical and customer support",
    data: "name, contact details, text of the request, correspondence history, order or account details",
    basis: "the data subject's consent; performance of a contract; the operator's legitimate interest",
    actions: "collection, recording, storage, rectification, use, transfer to the responsible specialist, deletion",
    term: "up to 1 year from the last request",
  },
];

export default function PrivacyPageEn() {
  return (
    <>
      <Header />
      <main className="container">
        <article className="max-w-[920px] mx-auto pt-10 md:pt-14 lg:pt-[72px] pb-12 md:pb-16 lg:pb-[80px]">
          <Breadcrumbs locale="en" items={[{ label: "Privacy Policy" }]} />
          <h1 className="title-large mt-6 md:mt-8">Personal data processing policy</h1>
          <TranslationNotice ruHref="/privacy" />
          <p className="body-text text-text-secondary mt-4">
            <em>Version of November 29, 2026.</em>
          </p>

          <h2 className={h2}>1. General provisions</h2>
          <p className={p}>
            This Personal Data Processing Policy (the &quot;Policy&quot;) sets out how
            personal data is processed and what measures protect it. The
            operator is an individual based in Moscow (the
            &quot;Operator&quot;). The Policy applies to the website
            https://mute.ac and its subdomains (the &quot;Site&quot;).
          </p>
          <p className={p}>
            The Policy was drawn up in accordance with the Constitution of the
            Russian Federation, Federal Law No. 152-FZ of July 27, 2006 &quot;On
            Personal Data&quot; (&quot;152-FZ&quot;) and the regulations adopted
            under it. It applies to all personal data the Operator may receive
            from a data subject in connection with the use of the Site.
          </p>
          <p className={p}>
            By using the Site, the data subject confirms that they have read
            the Policy.
          </p>

          <h2 className={h2}>2. Terms and definitions</h2>
          <ul className={ul}>
            <li className={li}>
              Personal data: any information relating to a directly or
              indirectly identified or identifiable individual (the data
              subject).
            </li>
            <li className={li}>
              Processing: any operation on personal data (collection, storage,
              use, transfer, deletion and others).
            </li>
            <li className={li}>
              Operator: the person who organizes and/or carries out the
              processing and determines its purposes and the data processed.
            </li>
            <li className={li}>
              Data subject: the individual to whom the personal data relates.
            </li>
          </ul>

          <h2 className={h2}>3. Principles of personal data processing</h2>
          <ul className={ul}>
            <li className={li}>lawful and fair processing;</li>
            <li className={li}>
              processing only for purposes that are lawful and defined in
              advance;
            </li>
            <li className={li}>
              the amount and types of data match the stated purposes; data
              minimization;
            </li>
            <li className={li}>
              accurate and up-to-date data; storage for no longer than the
              purpose requires.
            </li>
          </ul>

          <h2 className={h2}>4. Categories of data subjects</h2>
          <ul className={ul}>
            <li className={li}>visitors and users of the Site;</li>
            <li className={li}>people who submitted a request through forms on the Site;</li>
            <li className={li}>
              potential, current and former customers, and representatives of
              counterparties.
            </li>
          </ul>

          <h2 className={h2}>
            5. Purposes of processing, legal bases, data, operations and periods
          </h2>
          <div className="overflow-x-auto mb-6">
            <table className="w-full border-collapse text-left min-w-[840px]">
              <thead>
                <tr>
                  <th className={th}>Purpose of processing</th>
                  <th className={th}>Personal data</th>
                  <th className={th}>Legal basis</th>
                  <th className={th}>Operations on personal data</th>
                  <th className={th}>Storage period</th>
                </tr>
              </thead>
              <tbody>
                {processingTable.map((row) => (
                  <tr key={row.goal}>
                    <td className={td}>{row.goal}</td>
                    <td className={td}>{row.data}</td>
                    <td className={td}>{row.basis}</td>
                    <td className={td}>{row.actions}</td>
                    <td className={td}>{row.term}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 className={h2}>6. Personal data processed</h2>
          <ul className={ul}>
            <li className={li}>
              identification and contact data: name, email address;
            </li>
            <li className={li}>
              request data: the selected service or project type, a comment;
            </li>
            <li className={li}>
              technical data: IP address, cookies, browser and device details,
              date and time of the visit, actions on the Site, referral source;
            </li>
            <li className={li}>
              data about the connection to the service: approximate location
              (country, region, city) and internet provider, derived from the
              IP address at the moment of connection without storing the
              address itself, and the type and version of the app;
            </li>
            <li className={li}>
              correspondence data, if the data subject provides it.
            </li>
          </ul>
          <p className={p}>
            The Operator does not process special categories of personal data
            (race, health, political views and the like) or biometric personal
            data, and does not knowingly collect data of minors.
          </p>

          <h2 className={h2}>7. Procedure and conditions of processing</h2>
          <p className={p}>
            Processing is carried out both with and without automated means
            (mixed processing). The Operator keeps personal data confidential
            and does not disclose it to third parties without the data
            subject&apos;s consent, except where the law provides otherwise.
          </p>

          <h2 className={h2}>8. Data collection through the Site, cookies and web analytics</h2>
          <p className={p}>
            The Site uses cookies and web analytics: Yandex Metrica (Yandex
            LLC) and the Top.Mail.Ru counter (VK LLC). The counters load when a
            page is opened and collect anonymized data about visits (page
            address, referral source, device and browser type, an anonymized
            identifier). A banner on the Site informs visitors of this; by
            continuing to use the Site, the user consents to such processing.
            Cookies can be disabled in the browser settings, and this does not
            affect how the Site works.
          </p>
          <p className={p}>
            Note on the English pages of the Site (mute.ac/en): there Yandex
            Metrica loads only after the visitor presses Accept in the cookie
            banner, and the Top.Mail.Ru counter is not loaded.
          </p>

          <h2 className={h2}>9. Localization of databases</h2>
          <p className={p}>
            The collection, recording, systematization, accumulation, storage,
            rectification and retrieval of personal data of citizens of the
            Russian Federation are carried out using databases located in the
            Russian Federation (Article 18, part 5 of 152-FZ).
          </p>

          <h2 className={h2}>10. Data transfer and delegated processing</h2>
          <p className={p}>
            The Operator may entrust the processing of personal data to third
            parties under a contract that requires confidentiality and data
            protection, including: Yandex Metrica, Top.Mail.Ru (VK); Timeweb
            Cloud; a payment service; an online chat; a mailing service. When
            processing is entrusted to others, the Operator remains responsible
            to the data subject.
          </p>
          <p className={p}>
            Personal data is not transferred across borders. Data may be passed
            to other third parties only with the data subject&apos;s consent or
            at the request of authorized state bodies in the manner set by law.
          </p>

          <h2 className={h2}>11. Processing periods and destruction</h2>
          <p className={p}>
            The processing period is determined by the achievement of the
            purposes, the term of the consent, and contractual and mandatory
            storage periods. Once the purposes are achieved or consent is
            withdrawn, the data is destroyed or anonymized within the periods
            set by 152-FZ, unless the law requires it to be kept.
          </p>
          <p className={p}>
            Deleting the account in the user&apos;s profile is a withdrawal of
            consent. After the request the account is frozen and is deleted for
            good after 29 days, within the 30 days set by 152-FZ. Until then
            the deletion can be canceled by signing in to the account; after
            the final deletion the account cannot be restored. The procedure
            and the data deleted are described on the page{" "}
            <a href="/en/delete-account" className={link}>
              How to delete your account
            </a>
            . The following periods apply:
          </p>
          <ul className={ul}>
            <li className={li}>technical server logs: no more than 30 days;</li>
            <li className={li}>
              data about the location of connections: no more than 90 days,
              after that only aggregate statistics not tied to an account;
            </li>
            <li className={li}>
              database backups: no more than 30 days; when a backup is
              restored, the deletion is applied again;
            </li>
            <li className={li}>
              documents confirming the destruction of personal data (a
              certificate and an extract from the event log): 3 years, in
              accordance with Roskomnadzor Order No. 179 of October 28, 2022.
              These documents contain no personal data of the data subject.
            </li>
          </ul>
          <p className={p}>
            Messages sent to shared chats and direct conversations, and records
            of participation in calls, are kept as data of the other
            participants but are anonymized: the link to the deleted account is
            lost for good.
          </p>
          <p className={p}>
            The Operator engages the following parties in processing: Resend
            (email delivery) and PostHog (product analytics), both located
            outside the Russian Federation. When an account is deleted, the
            Operator sends PostHog a request to delete the data subject&apos;s
            profile.
          </p>

          <h2 className={h2}>12. Security measures</h2>
          <p className={p}>
            The Operator takes legal, organizational and technical measures
            (Articles 18.1 and 19 of 152-FZ), including:
          </p>
          <ul className={ul}>
            <li className={li}>appointing a person responsible for organizing the processing;</li>
            <li className={li}>restricting and separating access to data;</li>
            <li className={li}>
              using secure communication channels (HTTPS) and backups;
            </li>
            <li className={li}>
              assessing harm to data subjects and responding to incidents.
            </li>
          </ul>

          <h2 className={h2}>13. Rights of the data subject and how to exercise them</h2>
          <p className={p}>A data subject has the right to:</p>
          <ul className={ul}>
            <li className={li}>receive information about the processing of their data;</li>
            <li className={li}>
              demand the rectification, blocking or destruction of data that
              is incomplete, outdated or unlawfully obtained;
            </li>
            <li className={li}>
              withdraw consent to the processing of personal data, including by{" "}
              <a href="/en/delete-account" className={link}>
                deleting the account
              </a>
              ;
            </li>
            <li className={li}>
              appeal against the Operator&apos;s actions to Roskomnadzor or in
              court.
            </li>
          </ul>
          <p className={p}>
            Requests are sent to{" "}
            <a href="mailto:hello@mute.ac" className={link}>
              hello@mute.ac
            </a>
            . The Operator handles a request within the periods set by 152-FZ
            (as a rule, within 10 business days, which may be extended to 30
            days).
          </p>

          <h2 className={h2}>14. Responsible person and contacts</h2>
          <p className={p}>
            The Operator is responsible for organizing the processing of
            personal data. Requests about the processing of personal data are
            accepted at{" "}
            <a href="mailto:hello@mute.ac" className={link}>
              hello@mute.ac
            </a>
            .
          </p>

          <h2 className={h2}>15. Final provisions</h2>
          <p className={p}>
            The Operator may amend the Policy. A new version takes effect when
            it is published on the Site. This version has been in effect since
            November 29, 2026 (an account is deleted 29 days after the request,
            and until then the deletion can be canceled).
          </p>
        </article>
      </main>
      <Footer locale="en" />
    </>
  );
}
