"use client";

import Link from "next/link";
import { useState } from "react";

import Container from "@/components/site/Container";
import styles from "@/app/railbondhu/privacy-policy/privacy-policy.module.css";

type Language = "bn" | "en";

type TermsSection = {
  id: string;
  title: Record<Language, string>;
  paragraphs: Record<Language, string[]>;
};

const contactEmail = "raselengr8075@gmail.com";

const sections: TermsSection[] = [
  {
    id: "acceptance",
    title: { bn: "১. শর্তাবলি গ্রহণ", en: "1. Acceptance of these terms" },
    paragraphs: {
      bn: [
        "রেলবন্ধু (RailBondhu) অ্যাপ ডাউনলোড, প্রবেশ বা ব্যবহার করলে আপনি এই শর্তাবলি এবং প্রযোজ্য Privacy Policy মেনে চলতে সম্মত হন। আপনি সম্মত না হলে অ্যাপ ব্যবহার করবেন না। Google Sign-In বা GPS contribution বাধ্যতামূলক নয়; train information guest হিসেবেও দেখা যায়।",
        "এই শর্তাবলি আপনার আইনগতভাবে পরিত্যাগ করা যায় না—এমন বাধ্যতামূলক ভোক্তা অধিকার সীমিত করে না।",
      ],
      en: [
        "By downloading, accessing, or using RailBondhu, you agree to these Terms and the applicable Privacy Policy. If you do not agree, do not use the app. Google Sign-In and GPS contribution are optional; train information can be viewed as a guest.",
        "These Terms do not limit mandatory consumer rights that cannot lawfully be waived.",
      ],
    },
  },
  {
    id: "eligibility",
    title: { bn: "২. যোগ্যতা ও অনুমোদিত ব্যবহার", en: "2. Eligibility and permitted use" },
    paragraphs: {
      bn: [
        "আপনাকে প্রযোজ্য আইনে চুক্তিতে সম্মত হওয়ার সক্ষম হতে হবে। অপ্রাপ্তবয়স্ক হলে প্রযোজ্য আইন অনুযায়ী parent বা legal guardian-এর তত্ত্বাবধান/সম্মতি প্রয়োজন।",
        "আপনি personal, lawful railway-travel information ও স্বেচ্ছাসেবী passenger-reporting উদ্দেশ্যে অ্যাপ ব্যবহার করতে পারেন। জরুরি সেবা, operational railway control, নিরাপত্তা-গুরুত্বপূর্ণ সিদ্ধান্ত বা guaranteed arrival information-এর একমাত্র উৎস হিসেবে অ্যাপ ব্যবহার করবেন না।",
      ],
      en: [
        "You must be legally capable of agreeing to these Terms. If you are a minor, use the app only with the supervision or consent of a parent or legal guardian where required by applicable law.",
        "You may use the app for personal, lawful railway-travel information and voluntary passenger reporting. Do not use it as the sole source for emergency services, operational railway control, safety-critical decisions, or guaranteed arrival information.",
      ],
    },
  },
  {
    id: "accounts",
    title: { bn: "৩. Google Sign-In ও account দায়িত্ব", en: "3. Google Sign-In and account responsibilities" },
    paragraphs: {
      bn: [
        "Guest browsing-এর জন্য login প্রয়োজন নেই। GPS contribution ও account-specific feature-এর জন্য Google Sign-In প্রয়োজন হতে পারে। Google account, device এবং session নিরাপদ রাখা, সঠিক তথ্য ব্যবহার করা এবং unauthorized access সন্দেহ হলে RIT-কে জানানো আপনার দায়িত্ব।",
        "আপনি অন্যের account ব্যবহার, পরিচয় গোপন/ভুল উপস্থাপন, access token ভাগ বা security control এড়িয়ে যেতে পারবেন না। Google-এর সেবা Google-এর নিজস্ব terms ও privacy policy-এর অধীন।",
      ],
      en: [
        "Login is not required for guest browsing. Google Sign-In may be required for GPS contribution and account-specific features. You are responsible for protecting your Google account, device, and session, using accurate information, and notifying RIT if you suspect unauthorized access.",
        "You must not use another person’s account, misrepresent identity, share access tokens, or evade security controls. Google services are also governed by Google’s own terms and privacy policy.",
      ],
    },
  },
  {
    id: "information-limitations",
    title: { bn: "৪. সময়সূচি ও অবস্থান তথ্যের সীমাবদ্ধতা", en: "4. Train schedules and position limitations" },
    paragraphs: {
      bn: [
        "Train schedule, route, station, coach এবং estimated progress তথ্য offline dataset, published information বা user-selected context থেকে আসতে পারে। পরিবর্তন, বিলম্ব, cancellation, data gap বা human/technical error-এর কারণে এগুলো অসম্পূর্ণ বা পুরোনো হতে পারে। ভ্রমণের আগে বাংলাদেশ রেলওয়ের official source বা station থেকে গুরুত্বপূর্ণ তথ্য যাচাই করুন।",
        "Scheduled বা estimated position বাস্তব live GPS নয়। App কোনো অবস্থানকে live হিসেবে দেখাবে কেবল প্রাসঙ্গিক data freshness ও server validation পূরণ হলে; label ও update time অবশ্যই বিবেচনা করুন।",
      ],
      en: [
        "Train schedules, routes, stations, coach information, and estimated progress may come from offline datasets, published information, or user-selected context. They may be incomplete or outdated because of changes, delays, cancellations, data gaps, or human or technical error. Verify important journey information through an official Bangladesh Railway source or station before travel.",
        "A scheduled or estimated position is not real live GPS. The app shows a position as live only when applicable data-freshness and server-validation checks are met; always consider its label and update time.",
      ],
    },
  },
  {
    id: "passenger-location",
    title: { bn: "৫. Passenger Reported — Unverified GPS", en: "5. Passenger Reported — Unverified GPS" },
    paragraphs: {
      bn: [
        "‘আমি এই ট্রেনে আছি’ চালু করলে, স্পষ্ট disclosure দেখার পর সম্মতি দিলে এবং Android permission দিলে app active session-এ precise বা approximate location, accuracy, speed, heading ও timestamp সংগ্রহ করতে পারে। Screen locked বা app background-এ থাকলেও visible foreground-service notification সহ collection চলতে পারে। Switch/notification দিয়ে Stop, logout, permission প্রত্যাহার বা session expiry হলে sharing বন্ধ হয়।",
        "Passenger contribution থেকে প্রকাশিত train-level অবস্থান সবসময় Passenger Reported — Unverified। এটি যাত্রীর raw personal location নয়, official Bangladesh Railway position নয় এবং independent verification-এর নিশ্চয়তা নয়। সর্বশেষ update পুরোনো, ভুল, route-mismatched বা unavailable হতে পারে।",
      ],
      en: [
        "When you turn on ‘I am in this train,’ accept the prominent disclosure, and grant Android permissions, the app may collect precise or approximate location, accuracy, speed, heading, and timestamps during an active session. Collection may continue with a visible foreground-service notification while the screen is locked or the app is in the background. Sharing stops through the switch or notification Stop action, logout, permission withdrawal, or session expiry.",
        "Any train-level location published from passenger contributions is always labelled Passenger Reported — Unverified. It is not the passenger’s public raw location, an official Bangladesh Railway position, or a guarantee of independent verification. The latest update may be stale, inaccurate, route-mismatched, or unavailable.",
      ],
    },
  },
  {
    id: "pilot-consent",
    title: { bn: "৬. Controlled pilot ও সম্মতি", en: "6. Controlled pilot and consent" },
    paragraphs: {
      bn: [
        "GPS contribution পর্যায়ক্রমে, time-limited controlled pilot, allowlisted account এবং নির্দিষ্ট train run-এ সীমিত থাকতে পারে। Pilot access কোনো স্থায়ী অধিকার নয়; নিরাপত্তা, capacity, misuse বা test completion-এর কারণে RIT access বন্ধ বা সীমিত করতে পারে।",
        "Location sharing সম্পূর্ণ user-initiated। Consent না দিলে বা প্রত্যাহার করলে guest information feature ব্যবহার করা যাবে। Android permission দেওয়া মানেই session স্বয়ংক্রিয়ভাবে শুরু নয়; আপনাকে নির্দিষ্ট train-এর switch চালু করতে হবে।",
      ],
      en: [
        "GPS contribution may be rolled out gradually and limited to a time-bound controlled pilot, allowlisted accounts, and selected train runs. Pilot access is not a permanent entitlement; RIT may pause or limit it for security, capacity, misuse, or completion of testing.",
        "Location sharing is entirely user initiated. If you do not consent or later withdraw consent, you may continue using guest information features. Granting an Android permission does not automatically start a session; you must enable the switch for a selected train.",
      ],
    },
  },
  {
    id: "prohibited",
    title: { bn: "৭. নিষিদ্ধ কার্যক্রম", en: "7. Prohibited activities" },
    paragraphs: {
      bn: [
        "Fake/mock/spoofed GPS, ভুল train selection, পুরোনো sample, automation, duplicate account/installation, false consensus বা অন্য কোনোভাবে বিভ্রান্তিকর অবস্থান পাঠানো নিষিদ্ধ। App, API, authentication, rate limit, RLS, validation, pilot allowlist বা service availability ক্ষতিগ্রস্ত/এড়িয়ে যাওয়ার চেষ্টা করা যাবে না।",
        "Scraping, reverse engineering (আইনে অনুমোদিত সীমা ছাড়া), malware, unauthorized access, harassment, unlawful content, third-party rights লঙ্ঘন বা অ্যাপের তথ্য প্রতারণামূলক/বাণিজ্যিক অপব্যবহার নিষিদ্ধ।",
      ],
      en: [
        "You must not submit fake, mocked, spoofed, stale, automated, or misleading GPS; select a train falsely; use duplicate accounts or installations to create false consensus; or otherwise falsify a train position. Do not damage or evade the app, API, authentication, rate limits, RLS, validation, pilot allowlist, or service availability.",
        "Scraping, reverse engineering except where law permits it, malware, unauthorized access, harassment, unlawful content, infringement of third-party rights, or fraudulent or commercial misuse of app information is prohibited.",
      ],
    },
  },
  {
    id: "independence",
    title: { bn: "৮. বাংলাদেশ রেলওয়ে থেকে স্বাধীনতা", en: "8. No official Bangladesh Railway affiliation" },
    paragraphs: {
      bn: [
        "RailBondhu Rasel Innovation & Technology (RIT)-এর স্বাধীন application। এটি বাংলাদেশ রেলওয়ে, রেলপথ মন্ত্রণালয় বা কোনো সরকারি সংস্থার official, endorsed, sponsored বা verified service নয়। Railway নাম, route বা public information বর্ণনামূলক interoperability ও যাত্রী-তথ্যের উদ্দেশ্যে ব্যবহৃত হয়।",
      ],
      en: [
        "RailBondhu is an independent application developed by Rasel Innovation & Technology (RIT). It is not an official, endorsed, sponsored, or verified service of Bangladesh Railway, the Ministry of Railways, or another government authority. Railway names, routes, and public information are used descriptively for interoperability and passenger information.",
      ],
    },
  },
  {
    id: "intellectual-property",
    title: { bn: "৯. Intellectual property ও third-party service", en: "9. Intellectual property and third-party services" },
    paragraphs: {
      bn: [
        "RIT-এর নিজস্ব app code, branding, interface, text ও original assets প্রযোজ্য intellectual-property আইনে সুরক্ষিত। এই শর্তাবলি আপনাকে app-এর personal use-এর সীমিত, non-exclusive, revocable অধিকার দেয়; ownership transfer করে না।",
        "Google Sign-In, Supabase, OpenStreetMap map tiles এবং external Bangladesh Railway e-ticket link-এর মতো third-party service তাদের নিজস্ব terms, privacy, licence ও availability-এর অধীন। OpenStreetMap data contributor-দের copyright এবং Open Database License অনুযায়ী ব্যবহৃত হয়। External link কোনো endorsement নয়; RIT third-party system নিয়ন্ত্রণ করে না।",
      ],
      en: [
        "RIT’s own app code, branding, interface, text, and original assets are protected by applicable intellectual-property laws. These Terms give you a limited, non-exclusive, revocable right to use the app personally; they do not transfer ownership.",
        "Third-party services such as Google Sign-In, Supabase, OpenStreetMap tiles, and the external Bangladesh Railway e-ticket link are governed by their own terms, privacy rules, licences, and availability. OpenStreetMap data is used under its contributors’ copyright and the Open Database License. An external link is not an endorsement, and RIT does not control third-party systems.",
      ],
    },
  },
  {
    id: "availability",
    title: { bn: "১০. Service availability ও পরিবর্তন", en: "10. Service availability and modifications" },
    paragraphs: {
      bn: [
        "Internet, GPS, map tiles, authentication, backend, device restrictions, maintenance বা free-service quota-এর কারণে কিছু feature সাময়িকভাবে unavailable হতে পারে। RIT uninterrupted, error-free বা সব device/network-এ সমান availability guarantee করে না।",
        "নিরাপত্তা, আইন, product improvement বা operational প্রয়োজন অনুযায়ী app/feature পরিবর্তন, suspend বা discontinue করা হতে পারে। Material terms change হলে updated date ও উপযুক্ত notice দেওয়া হবে; পরিবর্তনের পরে ব্যবহার চালালে updated terms প্রযোজ্য হতে পারে, তবে mandatory rights অক্ষত থাকবে।",
      ],
      en: [
        "Some features may be temporarily unavailable because of internet, GPS, map tiles, authentication, backend services, device restrictions, maintenance, or free-service quotas. RIT does not guarantee uninterrupted, error-free, or identical availability on every device or network.",
        "The app or a feature may be changed, suspended, or discontinued for security, legal, product-improvement, or operational reasons. Material changes to these Terms will be reflected through the updated date and appropriate notice; continued use may be subject to the updated Terms, while mandatory rights remain unaffected.",
      ],
    },
  },
  {
    id: "liability",
    title: { bn: "১১. Disclaimer ও দায়সীমা", en: "11. Disclaimers and limitation of liability" },
    paragraphs: {
      bn: [
        "আইনে অনুমোদিত সর্বোচ্চ সীমায় app ও তথ্য ‘as available’ ভিত্তিতে দেওয়া হয়। Schedule, route, map, estimated progress বা Passenger Reported — Unverified location-এর accuracy, completeness, timeliness বা journey outcome-এর কোনো warranty নেই।",
        "প্রযোজ্য আইনে অনুমোদিত সীমায় RIT indirect, incidental, special বা consequential loss-এর জন্য দায়ী হবে না, বিশেষত unverified/estimated information-এর ওপর নির্ভরতা, network/device failure বা third-party service interruption থেকে সৃষ্ট ক্ষতির ক্ষেত্রে। তবে fraud, wilful misconduct, death/personal injury যেখানে আইনত সীমিত করা যায় না, বা অন্য কোনো non-excludable consumer right/দায় এই clause সীমিত করে না।",
      ],
      en: [
        "To the maximum extent permitted by law, the app and its information are provided on an ‘as available’ basis. No warranty is given for the accuracy, completeness, timeliness, or journey outcome of schedules, routes, maps, estimated progress, or Passenger Reported — Unverified locations.",
        "To the extent permitted by applicable law, RIT is not liable for indirect, incidental, special, or consequential loss, particularly loss arising from reliance on unverified or estimated information, network or device failure, or third-party interruption. This clause does not limit liability for fraud, wilful misconduct, death or personal injury where it cannot lawfully be limited, or any other non-excludable consumer right or liability.",
      ],
    },
  },
  {
    id: "termination-deletion",
    title: { bn: "১২. Account termination ও deletion", en: "12. Account termination and deletion" },
    paragraphs: {
      bn: [
        "আপনি যেকোনো সময় GPS sharing বন্ধ, logout, app uninstall বা verified account/data deletion request করতে পারেন। Uninstall করলে server-held account data স্বয়ংক্রিয়ভাবে delete হয় না; account deletion page-এর নির্দেশনা অনুসরণ করুন।",
        "Terms বা security control লঙ্ঘন, abuse, legal requirement বা service protection-এর জন্য RIT contribution/session/account access suspend বা terminate করতে পারে। সম্ভব ও আইনসম্মত হলে উপযুক্ত notice দেওয়া হবে। Termination-এর পরও ownership, disclaimer, liability এবং dispute সংক্রান্ত যেসব clause স্বভাবত বহাল থাকা উচিত সেগুলো বহাল থাকবে।",
      ],
      en: [
        "You may stop GPS sharing, sign out, uninstall the app, or submit a verified account and data deletion request at any time. Uninstalling does not automatically delete server-held account data; follow the account-deletion page instructions.",
        "RIT may suspend or terminate contribution, session, or account access for breach of these Terms or security controls, abuse, legal requirements, or protection of the service. Appropriate notice will be provided where practical and lawful. Provisions concerning ownership, disclaimers, liability, and disputes survive where their nature requires it.",
      ],
    },
  },
  {
    id: "law-disputes",
    title: { bn: "১৩. প্রযোজ্য আইন ও বিরোধ নিষ্পত্তি", en: "13. Applicable law and dispute resolution" },
    paragraphs: {
      bn: [
        "এই শর্তাবলি বাংলাদেশের প্রযোজ্য আইন অনুযায়ী পরিচালিত হবে, conflict-of-law rule বাদে। বিরোধ হলে প্রথমে নিচের email-এ যোগাযোগ করে সৎভাবে informal resolution-এর চেষ্টা করুন। সমাধান না হলে বাংলাদেশের competent court বা প্রযোজ্য আইন নির্ধারিত forum-এ বিষয়টি উত্থাপন করা যেতে পারে।",
        "এই clause আপনার বসবাসের স্থানের বাধ্যতামূলক consumer protection, statutory remedy বা competent regulator/court-এ যাওয়ার অধিকার কেড়ে নেয় না।",
      ],
      en: [
        "These Terms are governed by the applicable laws of Bangladesh, excluding conflict-of-law rules. If a dispute arises, first contact us at the email below and attempt an informal resolution in good faith. If unresolved, the matter may be brought before a competent court in Bangladesh or another forum required by applicable law.",
        "This clause does not remove mandatory consumer protections, statutory remedies, or your right to approach a competent regulator or court where applicable law provides it.",
      ],
    },
  },
  {
    id: "contact",
    title: { bn: "১৪. যোগাযোগ", en: "14. Contact" },
    paragraphs: {
      bn: [
        "এই Terms, app use বা account বিষয়ে প্রশ্ন থাকলে Rasel Innovation & Technology (RIT)-এর সঙ্গে যোগাযোগ করুন। App: RailBondhu (রেলবন্ধু); Android package: com.rit.railbondhu।",
      ],
      en: [
        "For questions about these Terms, app use, or your account, contact Rasel Innovation & Technology (RIT). App: RailBondhu (রেলবন্ধু); Android package: com.rit.railbondhu.",
      ],
    },
  },
];

const copy = {
  bn: {
    eyebrow: "RailBondhu • Android",
    title: "পরিষেবার শর্তাবলি",
    intro: "RailBondhu ব্যবহার, train information এবং স্বেচ্ছাসেবী Passenger Reported — Unverified GPS contribution-এর জন্য সহজ ভাষার শর্তাবলি।",
    effective: "কার্যকর: ২০ ডিসেম্বর ২০২৬ • সর্বশেষ হালনাগাদ: ২০ ডিসেম্বর ২০২৬",
    notice: "গুরুত্বপূর্ণ ব্যবহারবিধি",
    status: "RailBondhu বাংলাদেশ রেলওয়ের সরকারি অ্যাপ নয়। সময়সূচি, estimated position এবং Passenger Reported — Unverified location গুরুত্বপূর্ণ ভ্রমণ বা নিরাপত্তা সিদ্ধান্তের আগে official source থেকে যাচাই করুন।",
    contents: "এই পেজে",
    skip: "শর্তাবলি পড়ুন",
    privacy: "গোপনীয়তা নীতি",
    deletion: "অ্যাকাউন্ট ও ডেটা মুছুন",
    appDetails: "RailBondhu অ্যাপ তথ্য",
    language: "শর্তাবলির ভাষা",
    breadcrumbHome: "হোম",
    breadcrumbCurrent: "পরিষেবার শর্তাবলি",
  },
  en: {
    eyebrow: "RailBondhu • Android",
    title: "Terms of Service",
    intro: "Plain-language terms for using RailBondhu, train information, and voluntary Passenger Reported — Unverified GPS contribution.",
    effective: "Effective: December 20, 2026 • Last updated: December 20, 2026",
    notice: "Important usage notice",
    status: "RailBondhu is not an official Bangladesh Railway app. Verify schedules, estimated positions, and Passenger Reported — Unverified locations through an official source before important travel or safety decisions.",
    contents: "On this page",
    skip: "Read the terms",
    privacy: "Privacy Policy",
    deletion: "Account and data deletion",
    appDetails: "RailBondhu app details",
    language: "Terms language",
    breadcrumbHome: "Home",
    breadcrumbCurrent: "Terms of Service",
  },
};

export default function RailBondhuTermsOfService() {
  const [language, setLanguage] = useState<Language>("bn");
  const text = copy[language];

  return (
    <div className={styles.page} lang={language === "bn" ? "bn-BD" : "en"}>
      <section className={styles.hero} aria-labelledby="railbondhu-terms-title">
        <Container className={styles.heroInner}>
          <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
            <Link href="/">{text.breadcrumbHome}</Link>
            <span aria-hidden="true">/</span>
            <Link href="/apps/railbondhu">RailBondhu</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{text.breadcrumbCurrent}</span>
          </nav>

          <div className={styles.heroGrid}>
            <div>
              <span className={styles.eyebrow}>{text.eyebrow}</span>
              <h1 id="railbondhu-terms-title">{text.title}</h1>
              <p>{text.intro}</p>
              <p className={styles.effective}>{text.effective}</p>
            </div>
            <div className={styles.languageCard}>
              <span id="terms-language-label">{text.language}</span>
              <div className={styles.languageSwitch} role="group" aria-labelledby="terms-language-label">
                <button type="button" className={language === "bn" ? styles.activeLanguage : ""} aria-pressed={language === "bn"} onClick={() => setLanguage("bn")}>বাংলা</button>
                <button type="button" className={language === "en" ? styles.activeLanguage : ""} aria-pressed={language === "en"} onClick={() => setLanguage("en")}>English</button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className={styles.policySection}>
        <Container>
          <div className={styles.status} role="note" aria-label={text.notice}>
            <span aria-hidden="true">!</span>
            <div><strong>{text.notice}</strong><p>{text.status}</p></div>
          </div>
          <div className={styles.layout}>
            <aside className={styles.sidebar}>
              <nav aria-label={text.contents}>
                <strong>{text.contents}</strong>
                <ol>{sections.map((section) => <li key={section.id}><a href={`#${section.id}`}>{section.title[language].replace(/^\d+\.\s|^\d+।\s/, "")}</a></li>)}</ol>
              </nav>
              <Link className={styles.contactLink} href="/railbondhu/privacy-policy">{text.privacy}</Link>
              <Link className={styles.contactLink} href="/railbondhu/delete-account">{text.deletion}</Link>
              <Link className={styles.contactLink} href="/apps/railbondhu">{text.appDetails}</Link>
            </aside>

            <article className={styles.article}>
              <a className={styles.skipToPolicy} href="#acceptance">{text.skip}</a>
              {sections.map((section) => (
                <section id={section.id} key={section.id}>
                  <h2>{section.title[language]}</h2>
                  {section.paragraphs[language].map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  {section.id === "intellectual-property" ? (
                    <ul className={styles.externalLinks}>
                      <li><a href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer">Google Terms of Service</a></li>
                      <li><a href="https://supabase.com/terms" target="_blank" rel="noopener noreferrer">Supabase Terms of Service</a></li>
                      <li><a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap copyright &amp; licence</a></li>
                    </ul>
                  ) : null}
                  {section.id === "termination-deletion" ? <Link className={styles.deletionButton} href="/railbondhu/delete-account">{text.deletion}</Link> : null}
                  {section.id === "contact" ? (
                    <div className={styles.contactCard}>
                      <strong>Rasel Innovation &amp; Technology (RIT)</strong>
                      <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
                    </div>
                  ) : null}
                </section>
              ))}
            </article>
          </div>
        </Container>
      </section>
    </div>
  );
}
