import type { Metadata } from "next";
import type { ReactNode } from "react";

import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import BilingualText from "@/components/site/BilingualText";
import Container from "@/components/site/Container";
import PageHero from "@/components/site/PageHero";

const canonicalUrl =
  "https://www.raselinnovation.com/mechanic-bondhu/privacy-policy";
const contactEmail = "raselengr8075@gmail.com";

const title = "মেকানিক বন্ধু Privacy Policy | Mechanic Bondhu";
const description =
  "মেকানিক বন্ধু (Mechanic Bondhu) Android অ্যাপের বাংলা ও ইংরেজি গোপনীয়তা নীতি—local data, Google AdMob, consent এবং user privacy সম্পর্কিত তথ্য।";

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
  return (
    <section aria-labelledby={`policy-section-${number}`}>
      <h2 id={`policy-section-${number}`}>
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

export default function MechanicBondhuPrivacyPolicyPage() {
  return (
    <>
      <PageHeader />

      <main id="main-content">
        <PageHero
          eyebrowEn="Mechanic Bondhu"
          eyebrowBn="মেকানিক বন্ধু"
          titleEn="Privacy Policy"
          titleBn="গোপনীয়তা নীতি"
          textEn="How the Mechanic Bondhu Android application handles local information, advertising data and privacy choices."
          textBn="মেকানিক বন্ধু Android অ্যাপ স্থানীয় তথ্য, বিজ্ঞাপন-সংক্রান্ত ডেটা ও privacy choice কীভাবে পরিচালনা করে তার বিবরণ।"
          crumbs={[
            { label: "Home", href: "/" },
            { label: "Mechanic Bondhu" },
            { label: "Privacy Policy" },
          ]}
        />

        <article className="site-section legal">
          <Container>
            <p className="lang-en" lang="en">
              <strong>Effective date:</strong> November 4, 2026
            </p>
            <p className="lang-bn" lang="bn">
              <strong>কার্যকর হওয়ার তারিখ:</strong> ৪ নভেম্বর ২০২৬
            </p>

            <p className="lang-en" lang="en">
              This Privacy Policy applies to the <strong>Mechanic Bondhu</strong>{" "}
              Android application (package: <code>com.rit.mechanicbondhu</code>),
              developed by <strong>Md. Rasel Ahmed</strong> and published by{" "}
              <strong>Rasel Innovation &amp; Technology (RIT)</strong>.
            </p>
            <p className="lang-bn" lang="bn">
              এই গোপনীয়তা নীতি <strong>মেকানিক বন্ধু (Mechanic Bondhu)</strong>{" "}
              Android অ্যাপের (package: <code>com.rit.mechanicbondhu</code>)
              ক্ষেত্রে প্রযোজ্য। অ্যাপটির Developer <strong>Md. Rasel Ahmed</strong>{" "}
              এবং প্রকাশক <strong>Rasel Innovation &amp; Technology (RIT)</strong>।
            </p>

            <PolicySection
              number={1}
              titleEn="About the application"
              titleBn="অ্যাপের পরিচিতি ও উদ্দেশ্য"
              childrenEn={
                <p>
                  Mechanic Bondhu is an educational and reference application
                  for learning about mechanical topics, tools, machines and
                  practical workshop concepts. Its content is provided for
                  general learning and must not replace qualified professional
                  advice, formal training or workplace safety procedures.
                </p>
              }
              childrenBn={
                <p>
                  মেকানিক বন্ধু যান্ত্রিক বিষয়, টুলস, মেশিন ও ব্যবহারিক
                  ওয়ার্কশপ ধারণা শেখার জন্য তৈরি একটি শিক্ষামূলক ও reference
                  অ্যাপ। এর তথ্য সাধারণ শিক্ষার জন্য; এটি যোগ্য পেশাজীবীর
                  পরামর্শ, প্রাতিষ্ঠানিক প্রশিক্ষণ বা কর্মক্ষেত্রের নিরাপত্তা
                  বিধির বিকল্প নয়।
                </p>
              }
            />

            <PolicySection
              number={2}
              titleEn="Information you provide"
              titleBn="আপনার দেওয়া তথ্য"
              childrenEn={
                <p>
                  The app lets you optionally enter a profile name, mobile
                  number and email address and select a profile photo. These
                  details are used to personalize your experience inside the
                  app. The reviewed app configuration does not provide an RIT
                  account, developer-operated cloud sync or a form that sends
                  this profile information to RIT. If you contact us by email,
                  we receive the information you voluntarily include in that
                  message and use it to respond to your request.
                </p>
              }
              childrenBn={
                <p>
                  অ্যাপে আপনি ঐচ্ছিকভাবে profile name, mobile number, email
                  address এবং profile photo দিতে পারেন। এগুলো অ্যাপের ভেতরে
                  আপনার অভিজ্ঞতা ব্যক্তিগত করতে ব্যবহৃত হয়। যাচাইকৃত বর্তমান
                  configuration-এ RIT account, developer-operated cloud sync
                  বা এই profile তথ্য RIT-এ পাঠানোর form নেই। আপনি email-এ
                  যোগাযোগ করলে স্বেচ্ছায় পাঠানো তথ্যটি আমরা আপনার অনুরোধের
                  উত্তর দেওয়ার জন্য গ্রহণ ও ব্যবহার করি।
                </p>
              }
            />

            <PolicySection
              number={3}
              titleEn="Local data storage"
              titleBn="স্থানীয় ডেটা সংরক্ষণ"
              childrenEn={
                <p>
                  Profile details, the selected profile image, language and
                  theme settings, read-notification state and saved tool
                  favourites are stored locally in the app&apos;s private storage
                  on your device. This data normally remains on the device until
                  you change or remove it, clear the app&apos;s data or uninstall
                  the app. Device backups may be handled by your operating
                  system according to your device and account settings.
                </p>
              }
              childrenBn={
                <p>
                  Profile-এর তথ্য ও নির্বাচিত ছবি, language ও theme settings,
                  পড়া notification-এর অবস্থা এবং পছন্দের tool-এর তালিকা আপনার
                  device-এ অ্যাপের private storage-এ স্থানীয়ভাবে সংরক্ষিত হয়।
                  আপনি তথ্য পরিবর্তন বা মুছে না দেওয়া, app data clear না করা বা
                  app uninstall না করা পর্যন্ত সাধারণত এগুলো device-এ থাকে।
                  Device ও account settings অনুযায়ী operating system backup
                  পরিচালনা করতে পারে।
                </p>
              }
            />

            <PolicySection
              number={4}
              titleEn="Google AdMob and third-party data"
              titleBn="Google AdMob ও তৃতীয় পক্ষের ডেটা"
              childrenEn={
                <>
                  <p>
                    The app uses Google Mobile Ads SDK to display advertisements,
                    including banner, native and interstitial formats. Google and
                    its advertising partners may process information such as the
                    advertising ID, IP address, device identifiers, approximate
                    location derived from an IP address, app interactions,
                    advertising data and diagnostic information to deliver and
                    measure ads, prevent fraud and maintain security.
                  </p>
                  <p>
                    Ads may be personalized or non-personalized depending on your
                    consent, region, device settings and applicable law. Google
                    User Messaging Platform (UMP) is used where required to
                    request consent and provide privacy choices. Processing by
                    Google is governed by the{" "}
                    <a
                      href="https://policies.google.com/privacy"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Google Privacy Policy
                    </a>{" "}
                    and Google&apos;s advertising policies.
                  </p>
                </>
              }
              childrenBn={
                <>
                  <p>
                    অ্যাপে banner, native ও interstitial format-এর বিজ্ঞাপন
                    দেখাতে Google Mobile Ads SDK ব্যবহার করা হয়। বিজ্ঞাপন
                    প্রদান ও পরিমাপ, fraud প্রতিরোধ এবং নিরাপত্তা বজায় রাখতে
                    Google ও তার advertising partners advertising ID, IP
                    address, device identifiers, IP থেকে নির্ণীত আনুমানিক
                    location, app interactions, advertising data এবং diagnostic
                    information প্রক্রিয়া করতে পারে।
                  </p>
                  <p>
                    আপনার consent, অঞ্চল, device settings ও প্রযোজ্য আইন
                    অনুযায়ী বিজ্ঞাপন personalized বা non-personalized হতে পারে।
                    প্রয়োজন হলে consent নেওয়া ও privacy choices দেওয়ার জন্য
                    Google User Messaging Platform (UMP) ব্যবহার করা হয়। Google
                    কর্তৃক data processing{" "}
                    <a
                      href="https://policies.google.com/privacy"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Google Privacy Policy
                    </a>{" "}
                    এবং Google-এর advertising policies-এর অধীন।
                  </p>
                </>
              }
            />

            <PolicySection
              number={5}
              titleEn="Analytics, Firebase and cookies"
              titleBn="Analytics, Firebase ও cookies"
              childrenEn={
                <p>
                  At the effective date of this policy, the reviewed app
                  dependencies do not include Firebase or a separate analytics
                  SDK. The app does not use traditional browser cookies for its
                  core offline features. Google Mobile Ads and UMP may use SDK
                  storage, advertising identifiers or similar technologies for
                  consent, ad delivery, frequency control, measurement and
                  security under Google&apos;s policies.
                </p>
              }
              childrenBn={
                <p>
                  এই নীতির কার্যকর হওয়ার তারিখে যাচাইকৃত app dependencies-এ
                  Firebase বা আলাদা analytics SDK নেই। অ্যাপের মূল offline
                  feature-এ প্রচলিত browser cookies ব্যবহৃত হয় না। Google-এর
                  নীতি অনুযায়ী consent, ad delivery, frequency control,
                  measurement ও security-এর জন্য Google Mobile Ads ও UMP SDK
                  storage, advertising identifiers বা অনুরূপ প্রযুক্তি ব্যবহার
                  করতে পারে।
                </p>
              }
            />

            <PolicySection
              number={6}
              titleEn="Data Safety and user choices"
              titleBn="Data Safety ও ব্যবহারকারীর পছন্দ"
              childrenEn={
                <p>
                  Our Google Play Data Safety responses should be read together
                  with this policy and must reflect the released app version and
                  the data handled by Google Mobile Ads. Where available, you may
                  review or change advertising consent through the app&apos;s privacy
                  options, adjust advertising settings on your device or Google
                  account, edit locally stored profile information, clear the
                  app&apos;s data, or uninstall the app. You may contact us about
                  information held directly by RIT.
                </p>
              }
              childrenBn={
                <p>
                  Google Play Data Safety declaration এই নীতির সঙ্গে মিলিয়ে
                  পড়তে হবে এবং released app version ও Google Mobile Ads যে data
                  পরিচালনা করে তা declaration-এ প্রতিফলিত হতে হবে। সুবিধাটি
                  পাওয়া গেলে app-এর privacy options থেকে advertising consent
                  পর্যালোচনা বা পরিবর্তন, device বা Google account-এর ad
                  settings নিয়ন্ত্রণ, স্থানীয় profile তথ্য edit, app data clear
                  অথবা app uninstall করতে পারেন। RIT-এর কাছে সরাসরি থাকা কোনো
                  তথ্যের বিষয়ে আমাদের সঙ্গে যোগাযোগ করতে পারেন।
                </p>
              }
            />

            <PolicySection
              number={7}
              titleEn="Privacy and security"
              titleBn="গোপনীয়তা ও নিরাপত্তা"
              childrenEn={
                <p>
                  We use reasonable measures to protect information under our
                  control and limit the app&apos;s permissions to functions it needs.
                  You should protect your device with appropriate access
                  controls. No method of electronic storage or internet
                  transmission can be guaranteed to be completely secure.
                </p>
              }
              childrenBn={
                <p>
                  আমাদের নিয়ন্ত্রণাধীন তথ্য সুরক্ষায় যুক্তিসঙ্গত ব্যবস্থা নেওয়া
                  হয় এবং প্রয়োজনীয় feature-এর মধ্যেই app permission সীমিত রাখা
                  হয়। উপযুক্ত screen lock বা access control দিয়ে আপনার device
                  সুরক্ষিত রাখা উচিত। Electronic storage বা internet
                  transmission-এর কোনো পদ্ধতিই সম্পূর্ণ নিরাপদ—এমন নিশ্চয়তা
                  দেওয়া যায় না।
                </p>
              }
            />

            <PolicySection
              number={8}
              titleEn="Children&apos;s privacy"
              titleBn="শিশুদের গোপনীয়তা"
              childrenEn={
                <p>
                  Mechanic Bondhu is a general educational application and is
                  not directed specifically to children under 13. RIT does not
                  knowingly request personal information from children under
                  13. If a parent or guardian believes that a child has sent us
                  personal information, please contact us so that we can review
                  and take appropriate action.
                </p>
              }
              childrenBn={
                <p>
                  মেকানিক বন্ধু একটি সাধারণ শিক্ষামূলক অ্যাপ; এটি বিশেষভাবে ১৩
                  বছরের কম বয়সী শিশুদের লক্ষ্য করে তৈরি নয়। RIT জেনেশুনে ১৩
                  বছরের কম বয়সী শিশুর ব্যক্তিগত তথ্য চায় না। কোনো অভিভাবক মনে
                  করলে শিশু আমাদের কাছে ব্যক্তিগত তথ্য পাঠিয়েছে, অনুগ্রহ করে
                  যোগাযোগ করুন; আমরা বিষয়টি যাচাই করে উপযুক্ত ব্যবস্থা নেব।
                </p>
              }
            />

            <PolicySection
              number={9}
              titleEn="External links and services"
              titleBn="External links ও services"
              childrenEn={
                <p>
                  The app may open external websites or services. RIT does not
                  control their content, availability, security or privacy
                  practices. Review the privacy policy of a third-party service
                  before providing information to it.
                </p>
              }
              childrenBn={
                <p>
                  অ্যাপ থেকে external website বা service খোলা হতে পারে। এসব
                  সেবার content, availability, security বা privacy practices
                  RIT নিয়ন্ত্রণ করে না। তৃতীয় পক্ষের কোনো সেবায় তথ্য দেওয়ার আগে
                  তাদের privacy policy পর্যালোচনা করুন।
                </p>
              }
            />

            <PolicySection
              number={10}
              titleEn="Changes to this Privacy Policy"
              titleBn="এই Privacy Policy-এর পরিবর্তন"
              childrenEn={
                <p>
                  We may update this policy when the app, its SDKs, data
                  practices or legal requirements change. The revised policy
                  will be published at this URL and its effective date will be
                  updated. Please review this page periodically.
                </p>
              }
              childrenBn={
                <p>
                  অ্যাপ, SDK, data practice বা আইনগত প্রয়োজন পরিবর্তিত হলে এই
                  নীতি হালনাগাদ করা হতে পারে। সংশোধিত নীতি এই URL-এ প্রকাশ করা
                  হবে এবং কার্যকর হওয়ার তারিখ পরিবর্তন করা হবে। সময় সময় পেজটি
                  পর্যালোচনা করার অনুরোধ রইল।
                </p>
              }
            />

            <PolicySection
              number={11}
              titleEn="Contact us"
              titleBn="যোগাযোগ"
              childrenEn={
                <p>
                  For questions, privacy requests or concerns about Mechanic
                  Bondhu, contact:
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
                  মেকানিক বন্ধু সম্পর্কিত প্রশ্ন, privacy request বা উদ্বেগের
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
