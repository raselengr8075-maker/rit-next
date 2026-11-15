import type { Metadata } from "next";
import type { ReactNode } from "react";

import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import BilingualText from "@/components/site/BilingualText";
import Container from "@/components/site/Container";
import PageHero from "@/components/site/PageHero";

const canonicalUrl =
  "https://www.raselinnovation.com/unit-converter/privacy-policy";
const contactEmail = "raselengr8075@gmail.com";

const title = "Unit Converter Privacy Policy | RIT";
const description =
  "Unit Converter Android অ্যাপের বাংলা ও ইংরেজি Privacy Policy—local data storage, update checks, Google AdMob, consent এবং user choices সম্পর্কিত তথ্য।";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: canonicalUrl },
  openGraph: {
    title,
    description,
    url: canonicalUrl,
    siteName: "Rasel Innovation & Technology",
    type: "website",
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
  robots: { index: true, follow: true },
};

function PolicySection({
  number,
  titleEn,
  titleBn,
  childrenEn,
  childrenBn,
}: {
  number: number;
  titleEn: string;
  titleBn: string;
  childrenEn: ReactNode;
  childrenBn: ReactNode;
}) {
  const headingId = `unit-converter-policy-section-${number}`;

  return (
    <section aria-labelledby={headingId}>
      <h2 id={headingId}>
        <BilingualText
          en={`${number}. ${titleEn}`}
          bn={`${number}. ${titleBn}`}
        />
      </h2>
      <div className="lang-en" lang="en">
        {childrenEn}
      </div>
      <div className="lang-bn" lang="bn">
        {childrenBn}
      </div>
    </section>
  );
}

export default function UnitConverterPrivacyPolicyPage() {
  return (
    <>
      <PageHeader />

      <main id="main-content">
        <PageHero
          eyebrowEn="Unit Converter"
          eyebrowBn="ইউনিট কনভার্টার"
          titleEn="Privacy Policy"
          titleBn="গোপনীয়তা নীতি"
          textEn="How the Unit Converter Android application handles local information, update checks, advertising data and privacy choices."
          textBn="Unit Converter Android অ্যাপ স্থানীয় তথ্য, update check, বিজ্ঞাপন-সংক্রান্ত data ও privacy choice কীভাবে পরিচালনা করে তার বিবরণ।"
          crumbs={[
            { label: "Home", href: "/" },
            { label: "Unit Converter" },
            { label: "Privacy Policy" },
          ]}
        />

        <article className="site-section legal">
          <Container>
            <p className="lang-en" lang="en">
              <strong>Effective date:</strong> November 15, 2026
            </p>
            <p className="lang-bn" lang="bn">
              <strong>কার্যকর হওয়ার তারিখ:</strong> ১৫ নভেম্বর ২০২৬
            </p>

            <p className="lang-en" lang="en">
              This Privacy Policy applies to the <strong>Unit Converter</strong>{" "}
              Android application (package: <code>com.rit.unitconverter</code>),
              developed by <strong>Md. Rasel Ahmed</strong> and published by{" "}
              <strong>Rasel Innovation &amp; Technology (RIT)</strong>.
            </p>
            <p className="lang-bn" lang="bn">
              এই Privacy Policy <strong>Unit Converter</strong> Android অ্যাপের
              (package: <code>com.rit.unitconverter</code>) ক্ষেত্রে প্রযোজ্য।
              অ্যাপটির Developer <strong>Md. Rasel Ahmed</strong> এবং প্রকাশক{" "}
              <strong>Rasel Innovation &amp; Technology (RIT)</strong>।
            </p>

            <PolicySection
              number={1}
              titleEn="About the application"
              titleBn="অ্যাপের পরিচিতি"
              childrenEn={
                <p>
                  Unit Converter is a bilingual, offline-first utility for
                  everyday, educational, scientific and engineering unit
                  conversions. The main conversion calculations run on the
                  device. Results are provided for convenience and should be
                  independently checked before safety-critical, medical,
                  financial or professional use.
                </p>
              }
              childrenBn={
                <p>
                  Unit Converter দৈনন্দিন, শিক্ষামূলক, বৈজ্ঞানিক ও প্রকৌশলগত
                  একক রূপান্তরের জন্য তৈরি একটি bilingual, offline-first
                  utility app। মূল conversion calculation device-এই সম্পন্ন
                  হয়। Safety-critical, medical, financial বা professional কাজে
                  ব্যবহারের আগে ফলাফল স্বাধীনভাবে যাচাই করা উচিত।
                </p>
              }
            />

            <PolicySection
              number={2}
              titleEn="Information you provide"
              titleBn="আপনার দেওয়া তথ্য"
              childrenEn={
                <p>
                  No account is required. The app lets you optionally enter a
                  profile name and phone number and choose a profile photo.
                  These details personalize the app on your device. The reviewed
                  release configuration does not include a developer-operated
                  account system or cloud synchronization that sends this
                  profile information or your conversion inputs to RIT. If you
                  contact us by email, we receive the information you choose to
                  include and use it to respond to your request.
                </p>
              }
              childrenBn={
                <p>
                  অ্যাপ ব্যবহারে account প্রয়োজন নেই। আপনি ঐচ্ছিকভাবে profile
                  name, phone number এবং profile photo দিতে পারেন। এগুলো আপনার
                  device-এ app experience ব্যক্তিগত করতে ব্যবহৃত হয়। যাচাইকৃত
                  release configuration-এ developer-operated account বা cloud
                  sync নেই যা এই profile information বা conversion input RIT-এর
                  কাছে পাঠায়। Email-এ যোগাযোগ করলে আপনার স্বেচ্ছায় দেওয়া তথ্য
                  অনুরোধের উত্তর দেওয়ার জন্য ব্যবহার করা হয়।
                </p>
              }
            />

            <PolicySection
              number={3}
              titleEn="Information stored locally"
              titleBn="স্থানীয়ভাবে সংরক্ষিত তথ্য"
              childrenEn={
                <p>
                  The app stores language and theme preferences, favourites,
                  recent conversion history, profile name, phone number, the
                  local path to the selected profile photo, update-notification
                  settings and update-check state in private app storage. A
                  selected profile image is copied into the app&apos;s local support
                  directory. This information normally remains on the device
                  until you edit it, clear the app&apos;s storage or uninstall the
                  app. Android backup is disabled in the reviewed manifest.
                </p>
              }
              childrenBn={
                <p>
                  Language ও theme preference, favourites, সাম্প্রতিক conversion
                  history, profile name, phone number, নির্বাচিত profile photo-এর
                  local path, update-notification settings এবং update-check state
                  app-এর private storage-এ রাখা হয়। নির্বাচিত profile image
                  app-এর local support directory-তে copy করা হয়। আপনি তথ্য edit
                  না করা, app storage clear না করা বা app uninstall না করা পর্যন্ত
                  সাধারণত এগুলো device-এ থাকে। যাচাইকৃত manifest-এ Android backup
                  বন্ধ রাখা হয়েছে।
                </p>
              }
            />

            <PolicySection
              number={4}
              titleEn="Network use and update checks"
              titleBn="Network ব্যবহার ও update check"
              childrenEn={
                <p>
                  If update notifications are enabled, the app periodically
                  requests the public RIT website to detect changed release or
                  announcement content. The app stores a cryptographic
                  fingerprint of the visible website text and the last-check
                  state locally. It does not send conversion values, profile
                  fields or the profile photo in this request. Like a normal web
                  request, the hosting and network providers may process an IP
                  address, request time, user agent or related security logs.
                </p>
              }
              childrenBn={
                <p>
                  Update notification চালু থাকলে নতুন release বা announcement
                  শনাক্ত করতে app নিয়মিত public RIT website request করে। দৃশ্যমান
                  website text-এর cryptographic fingerprint এবং last-check state
                  স্থানীয়ভাবে রাখা হয়। এই request-এ conversion value, profile
                  field বা profile photo পাঠানো হয় না। সাধারণ web request-এর মতো
                  hosting ও network provider IP address, request time, user agent
                  বা সংশ্লিষ্ট security log প্রক্রিয়া করতে পারে।
                </p>
              }
            />

            <PolicySection
              number={5}
              titleEn="Google AdMob advertising"
              titleBn="Google AdMob বিজ্ঞাপন"
              childrenEn={
                <>
                  <p>
                    Unit Converter uses Google Mobile Ads SDK to display banner,
                    native and interstitial advertisements. Google and its
                    advertising partners may collect, process or share data such
                    as the advertising ID, IP address, device identifiers,
                    approximate location derived from an IP address, app
                    interactions, ad interactions, diagnostic information and
                    other technical data for ad delivery, measurement, fraud
                    prevention and security.
                  </p>
                  <p>
                    Ads may be personalized or non-personalized depending on your
                    region, consent, device settings and applicable law. RIT does
                    not sell your personal information. Google&apos;s processing is
                    governed by the{" "}
                    <a
                      href="https://policies.google.com/privacy"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Google Privacy Policy
                    </a>{" "}
                    and its advertising policies.
                  </p>
                </>
              }
              childrenBn={
                <>
                  <p>
                    Unit Converter-এ banner, native ও interstitial বিজ্ঞাপন
                    দেখাতে Google Mobile Ads SDK ব্যবহার করা হয়। Ad delivery,
                    measurement, fraud prevention ও security-এর জন্য Google এবং
                    তার advertising partners advertising ID, IP address, device
                    identifiers, IP address থেকে নির্ণীত approximate location,
                    app interactions, ad interactions, diagnostic information ও
                    অন্যান্য technical data collect, process বা share করতে পারে।
                  </p>
                  <p>
                    আপনার অঞ্চল, consent, device settings ও প্রযোজ্য আইন অনুযায়ী
                    বিজ্ঞাপন personalized বা non-personalized হতে পারে। RIT আপনার
                    personal information বিক্রি করে না। Google-এর processing{" "}
                    <a
                      href="https://policies.google.com/privacy"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Google Privacy Policy
                    </a>{" "}
                    ও তার advertising policies-এর অধীন।
                  </p>
                </>
              }
            />

            <PolicySection
              number={6}
              titleEn="Consent and privacy choices"
              titleBn="Consent ও privacy choices"
              childrenEn={
                <p>
                  Where required, the app uses Google User Messaging Platform
                  (UMP) to request advertising consent and make privacy options
                  available. You may use an available privacy-options control in
                  the app, change advertising choices in your device or Google
                  account settings, or reset/delete the device&apos;s advertising ID
                  where the operating system permits. Withholding consent may
                  result in limited or non-personalized ads where supported.
                </p>
              }
              childrenBn={
                <p>
                  যেখানে প্রয়োজন, advertising consent নেওয়া ও privacy options
                  দেওয়ার জন্য app Google User Messaging Platform (UMP) ব্যবহার
                  করে। App-এ privacy-options control পাওয়া গেলে সেটি ব্যবহার,
                  device বা Google account settings-এ advertising choice পরিবর্তন,
                  অথবা operating system অনুমতি দিলে advertising ID reset/delete
                  করতে পারেন। Consent না দিলে supported ক্ষেত্রে limited বা
                  non-personalized ad দেখানো হতে পারে।
                </p>
              }
            />

            <PolicySection
              number={7}
              titleEn="Firebase, analytics and similar technologies"
              titleBn="Firebase, analytics ও similar technologies"
              childrenEn={
                <p>
                  At the effective date of this policy, the reviewed app
                  dependencies do not include Firebase or a separate analytics
                  SDK. Traditional browser cookies are not used for the app&apos;s
                  offline conversion functions. Google Mobile Ads and UMP may
                  use advertising identifiers, SDK storage or similar
                  technologies for consent, ad delivery, frequency control,
                  measurement and security under Google&apos;s policies.
                </p>
              }
              childrenBn={
                <p>
                  এই policy-এর effective date-এ যাচাইকৃত app dependencies-এ
                  Firebase বা আলাদা analytics SDK নেই। App-এর offline conversion
                  function-এ প্রচলিত browser cookies ব্যবহৃত হয় না। Google-এর
                  policy অনুযায়ী consent, ad delivery, frequency control,
                  measurement ও security-এর জন্য Google Mobile Ads ও UMP
                  advertising identifiers, SDK storage বা similar technology
                  ব্যবহার করতে পারে।
                </p>
              }
            />

            <PolicySection
              number={8}
              titleEn="Google Play Data Safety"
              titleBn="Google Play Data Safety"
              childrenEn={
                <p>
                  The Google Play Data Safety declaration for the released app
                  must reflect both the app&apos;s own behaviour and data handled by
                  Google Mobile Ads. This policy describes the reviewed source
                  configuration as of its effective date. If SDKs, permissions,
                  server features or data practices change, RIT will review and
                  update both the declaration and this policy before or with the
                  relevant release.
                </p>
              }
              childrenBn={
                <p>
                  Released app-এর Google Play Data Safety declaration-এ app-এর
                  নিজস্ব আচরণ এবং Google Mobile Ads যে data পরিচালনা করে—দুটিই
                  প্রতিফলিত হতে হবে। এই policy effective date-এর যাচাইকৃত source
                  configuration বর্ণনা করে। SDK, permission, server feature বা
                  data practice পরিবর্তিত হলে সংশ্লিষ্ট release-এর আগে বা সঙ্গে
                  RIT declaration ও এই policy পর্যালোচনা এবং update করবে।
                </p>
              }
            />

            <PolicySection
              number={9}
              titleEn="Data retention and deletion"
              titleBn="Data retention ও deletion"
              childrenEn={
                <p>
                  Locally stored preferences, history and profile information
                  remain until you change them, clear app data or uninstall the
                  app. Advertising data retention is controlled by Google and
                  its partners under their policies. Email correspondence may be
                  retained only as reasonably necessary to answer requests,
                  maintain security or meet applicable legal obligations. You
                  may contact RIT to request access to, correction of or deletion
                  of personal information held directly by RIT.
                </p>
              }
              childrenBn={
                <p>
                  স্থানীয় preference, history ও profile information আপনি
                  পরিবর্তন, app data clear বা app uninstall না করা পর্যন্ত থাকে।
                  Advertising data retention Google ও তার partners-এর policy
                  অনুযায়ী নিয়ন্ত্রিত হয়। Email correspondence অনুরোধের উত্তর,
                  security বা প্রযোজ্য আইনগত প্রয়োজনের জন্য যুক্তিসঙ্গত সময় পর্যন্ত
                  রাখা হতে পারে। RIT সরাসরি ধারণ করা personal information access,
                  correction বা deletion-এর অনুরোধ করতে যোগাযোগ করতে পারেন।
                </p>
              }
            />

            <PolicySection
              number={10}
              titleEn="Security"
              titleBn="নিরাপত্তা"
              childrenEn={
                <p>
                  We use reasonable measures to protect information under our
                  control. The app disables cleartext network traffic and Android
                  backup in the reviewed production manifest. You should protect
                  your device with appropriate access controls. No electronic
                  storage or internet transmission method can be guaranteed to
                  be completely secure.
                </p>
              }
              childrenBn={
                <p>
                  আমাদের নিয়ন্ত্রণাধীন তথ্য সুরক্ষায় যুক্তিসঙ্গত ব্যবস্থা নেওয়া
                  হয়। যাচাইকৃত production manifest-এ cleartext network traffic ও
                  Android backup বন্ধ রাখা হয়েছে। উপযুক্ত access control দিয়ে
                  device সুরক্ষিত রাখা উচিত। Electronic storage বা internet
                  transmission-এর কোনো পদ্ধতিই সম্পূর্ণ নিরাপদ—এমন নিশ্চয়তা দেওয়া
                  যায় না।
                </p>
              }
            />

            <PolicySection
              number={11}
              titleEn="Children&apos;s privacy"
              titleBn="শিশুদের গোপনীয়তা"
              childrenEn={
                <p>
                  Unit Converter is a general-purpose utility and is not directed
                  specifically to children under 13. RIT does not knowingly ask
                  children under 13 to submit personal information. If a parent
                  or guardian believes a child has sent personal information to
                  RIT, please contact us so that we can review and take
                  appropriate action.
                </p>
              }
              childrenBn={
                <p>
                  Unit Converter একটি general-purpose utility; এটি বিশেষভাবে ১৩
                  বছরের কম বয়সী শিশুদের লক্ষ্য করে তৈরি নয়। RIT জেনেশুনে ১৩ বছরের
                  কম বয়সী শিশুকে personal information জমা দিতে বলে না। কোনো
                  অভিভাবক মনে করলে শিশু RIT-এর কাছে personal information পাঠিয়েছে,
                  যোগাযোগ করুন; আমরা যাচাই করে উপযুক্ত ব্যবস্থা নেব।
                </p>
              }
            />

            <PolicySection
              number={12}
              titleEn="External services and links"
              titleBn="External services ও links"
              childrenEn={
                <p>
                  The app may open the RIT website, Google&apos;s privacy information
                  or other external services. RIT does not control a third
                  party&apos;s availability, security, content or privacy practices.
                  Review the third party&apos;s policy before providing information.
                  App stores and operating-system providers may also process
                  information independently under their own terms.
                </p>
              }
              childrenBn={
                <p>
                  App থেকে RIT website, Google-এর privacy information বা অন্য
                  external service খোলা হতে পারে। তৃতীয় পক্ষের availability,
                  security, content বা privacy practice RIT নিয়ন্ত্রণ করে না।
                  তথ্য দেওয়ার আগে সংশ্লিষ্ট পক্ষের policy পর্যালোচনা করুন। App
                  store ও operating-system provider-ও তাদের নিজস্ব terms অনুযায়ী
                  স্বাধীনভাবে তথ্য প্রক্রিয়া করতে পারে।
                </p>
              }
            />

            <PolicySection
              number={13}
              titleEn="Changes to this Privacy Policy"
              titleBn="এই Privacy Policy-এর পরিবর্তন"
              childrenEn={
                <p>
                  We may update this policy when the app, SDKs, permissions,
                  services, legal requirements or data practices change. The
                  updated policy will be published at this URL with a revised
                  effective date. Please review this page periodically.
                </p>
              }
              childrenBn={
                <p>
                  App, SDK, permission, service, আইনগত প্রয়োজন বা data practice
                  পরিবর্তিত হলে এই policy update করা হতে পারে। সংশোধিত policy
                  revised effective date-সহ এই URL-এ প্রকাশ করা হবে। সময় সময় এই
                  page পর্যালোচনা করার অনুরোধ রইল।
                </p>
              }
            />

            <PolicySection
              number={14}
              titleEn="Contact us"
              titleBn="যোগাযোগ"
              childrenEn={
                <p>
                  For questions, privacy requests or concerns about Unit
                  Converter, contact:
                  <br />
                  <strong>Developer:</strong> Md. Rasel Ahmed
                  <br />
                  <strong>Organization:</strong> Rasel Innovation &amp;
                  Technology (RIT)
                  <br />
                  <strong>Email:</strong>{" "}
                  <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
                </p>
              }
              childrenBn={
                <p>
                  Unit Converter সম্পর্কিত প্রশ্ন, privacy request বা উদ্বেগের
                  জন্য যোগাযোগ করুন:
                  <br />
                  <strong>Developer:</strong> Md. Rasel Ahmed
                  <br />
                  <strong>Organization:</strong> Rasel Innovation &amp;
                  Technology (RIT)
                  <br />
                  <strong>Email:</strong>{" "}
                  <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
                </p>
              }
            />
          </Container>
        </article>
      </main>

      <Footer />
    </>
  );
}
