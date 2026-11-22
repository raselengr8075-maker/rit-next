"use client";

import Link from "next/link";
import { useState } from "react";

import Container from "@/components/site/Container";
import styles from "@/app/railbondhu/privacy-policy/privacy-policy.module.css";

type Language = "bn" | "en";

type PolicySection = {
  id: string;
  title: Record<Language, string>;
  paragraphs: Record<Language, string[]>;
};

const contactEmail = "raselengr8075@gmail.com";

const sections: PolicySection[] = [
  {
    id: "introduction",
    title: { bn: "১. পরিচিতি ও নীতির পরিধি", en: "1. Introduction and scope" },
    paragraphs: {
      bn: [
        "রেলবন্ধু (RailBondhu), production package com.rit.railbondhu, বাংলাদেশে ট্রেন-ভ্রমণসংক্রান্ত তথ্য, মানচিত্র, বাহ্যিক টিকিটিং লিংক এবং প্রস্তুত হলে ব্যবহারকারীর সম্মতিনির্ভর live location sharing দেওয়ার জন্য তৈরি একটি Android অ্যাপ। অ্যাপটি Rasel Innovation & Technology (RIT) তৈরি ও পরিচালনা করে।",
        "এই নীতি অ্যাপ কোন তথ্য বর্তমানে প্রক্রিয়া করে এবং কিছু প্রস্তুত কিন্তু production-এ নিষ্ক্রিয় feature চালু হলে কোন তথ্য প্রক্রিয়া করতে পারে—দুটির পার্থক্য ব্যাখ্যা করে। রেলবন্ধু বাংলাদেশ রেলওয়ের সরকারি অ্যাপ নয় এবং বাংলাদেশ রেলওয়ের পক্ষ থেকে অনুমোদিত বা পরিচালিত বলে দাবি করে না।",
      ],
      en: [
        "RailBondhu (production package com.rit.railbondhu) is an Android application designed to provide railway travel information, maps, an external ticketing link and, when production-ready, consent-based live location sharing in Bangladesh. It is developed and operated by Rasel Innovation & Technology (RIT).",
        "This policy distinguishes data the app processes now from data that prepared but production-inactive features may process if enabled later. RailBondhu is independent and is not an official Bangladesh Railway application or represented as endorsed or operated by Bangladesh Railway.",
      ],
    },
  },
  {
    id: "information",
    title: { bn: "২. আমরা যে তথ্য প্রক্রিয়া করি", en: "2. Information we process" },
    paragraphs: {
      bn: [
        "Google sign-in production build-এ সঠিকভাবে configure ও ব্যবহার করা হলে Google/Supabase থেকে আপনার নাম, email address, profile image URL এবং authentication identifiers পাওয়া যেতে পারে। Source code কেবল email ও profile scope চায়। Effective date-এ production database-এ কোনো Google-authenticated identity পাওয়া যায়নি এবং default build configuration-এ Google web client ID খালি; তাই production sign-in বর্তমানে কার্যকর হিসেবে দাবি করা হচ্ছে না।",
        "Live tracking সক্রিয় করা হলে এবং আপনি নিজে Start করলে latitude, longitude, accuracy, speed, heading, mocked-location indicator ও timestamp; নির্বাচিত train number, service date এবং tracking session identifier প্রক্রিয়া হতে পারে। অ্যাপ একটি random, app-installation-scoped UUID তৈরি করে secure storage-এ রাখে। এটি IMEI, Android ID, advertising ID, account বা hardware থেকে তৈরি নয় এবং স্থায়ী physical device ID নয়।",
        "Chat/community-এর প্রস্তুত source schema message content, user identity ও timestamp প্রক্রিয়া করার জন্য তৈরি হলেও production database-এ chat/community table বা service নেই। তাই এই feature বর্তমানে data collect করে বলে দাবি করা হচ্ছে না। Support email করলে আপনার পাঠানো message ও contact details আমরা উত্তর দেওয়ার জন্য পাব।",
      ],
      en: [
        "If Google sign-in is correctly configured and used in a production build, Google/Supabase may provide your name, email address, profile-image URL and authentication identifiers. The source requests only the email and profile scopes. At the effective date, no Google-authenticated identity was found in the production database and the default build configuration has no Google web client ID, so production sign-in is not represented as operational.",
        "If live tracking is enabled and you actively start it, the app may process latitude, longitude, accuracy, speed, heading, a mocked-location indicator and timestamp, together with the selected train number, service date and tracking-session identifier. The app creates a random, app-installation-scoped UUID in secure storage. It is not derived from an IMEI, Android ID, advertising ID, account or hardware and is not a permanent physical device ID.",
        "Although prepared source schema exists for chat/community message content, user identity and timestamps, production currently has no chat/community table or service. We therefore do not represent that feature as collecting data now. If you email support, we receive the message and contact details you choose to send so we can respond.",
      ],
    },
  },
  {
    id: "use",
    title: { bn: "৩. তথ্য ব্যবহারের উদ্দেশ্য", en: "3. How information is used" },
    paragraphs: {
      bn: [
        "প্রযোজ্য feature সক্রিয় থাকলে তথ্য ব্যবহার করা হবে: user authentication; ব্যবহারকারীর বেছে নেওয়া train-এর tracking session পরিচালনা; GPS sample যাচাই, duplicate ও অযৌক্তিক sample প্রতিরোধ; একাধিক গ্রহণযোগ্য sample থেকে নির্ভরযোগ্য aggregate train position তৈরি; security, fraud ও abuse prevention; app functionality; এবং support request-এর উত্তর দেওয়ার জন্য।",
        "Raw location কোনো ব্যক্তির চলাচলের profile তৈরি, বিজ্ঞাপন target বা বিক্রি করার জন্য ব্যবহার করার উদ্দেশ্য নেই। Source audit-এ Google Mobile Ads, Firebase বা আলাদা analytics SDK পাওয়া যায়নি।",
      ],
      en: [
        "Where the relevant feature is active, information is intended for user authentication; managing a tracking session for the selected train; validating GPS samples and rejecting duplicate or implausible samples; deriving a reliable aggregate train position from acceptable samples; security, fraud and abuse prevention; app functionality; and responding to support requests.",
        "Raw location is not intended for movement profiling, targeted advertising or sale. The reviewed source contains no Google Mobile Ads, Firebase or separate analytics SDK.",
      ],
    },
  },
  {
    id: "location",
    title: { bn: "৪. Location data ও background tracking", en: "4. Location data and background tracking" },
    paragraphs: {
      bn: [
        "Location sharing স্বয়ংক্রিয়ভাবে শুরু হয় না। ব্যবহারকারীকে নিজে tracking Start করতে হয়, প্রয়োজনীয় Google session সম্পন্ন করতে হয় এবং Android location (background-এর জন্য ‘Allow all the time’) ও notification permission দিতে হয়। GPS চালু না থাকলে বা permission না দিলে tracking শুরু হয় না।",
        "Tracking চললে Android-এ দৃশ্যমান foreground-service notification থাকে। App control বা notification-এর ‘বন্ধ করুন’ action, logout, authentication failure অথবা session stop হলে collection বন্ধ করার ব্যবস্থা আছে। App boot বা package update-এর পরে service auto-start বন্ধ রাখা হয়েছে।",
        "Offline sample encrypted local queue-তে সর্বোচ্চ ২৪ ঘণ্টা রাখা হয় এবং session বন্ধ হলে সংশ্লিষ্ট queue মুছে যায়। Remote raw GPS-এর জন্য ২৪ ঘণ্টার cleanup migration source-এ প্রস্তুত ও local test করা হলেও production-এ deploy করা হয়নি। Production-এ upload Edge Functions/config-ও নেই; তাই remote GPS upload বা ২৪ ঘণ্টার remote deletion বর্তমানে কার্যকর বলে দাবি করা হচ্ছে না। এগুলো deploy ও verify না হওয়া পর্যন্ত tracking production-ready নয়।",
        "Raw GPS ব্যক্তিগত sample; অন্যদিকে verified/aggregated train position একাধিক গ্রহণযোগ্য signal থেকে train-level result হওয়ার কথা এবং এতে user account প্রকাশ করার কথা নয়। Production verified publication বর্তমানে বন্ধ। GPS unavailable বা পর্যাপ্ত verified sample না থাকলে app অনুমানভিত্তিক live অবস্থানকে verified location হিসেবে প্রকাশ করার জন্য configure করা হয়নি।",
      ],
      en: [
        "Location sharing does not start automatically. A user must actively start tracking, complete the required Google session, and grant Android location permission (including ‘Allow all the time’ for background operation) plus notification permission. Tracking does not start if GPS is off or permission is refused.",
        "While tracking, Android shows a visible foreground-service notification. Collection is designed to stop through the in-app control or the notification’s Stop action, on logout, authentication failure or session termination. Automatic service start after device boot or package replacement is disabled.",
        "Offline samples are held in an encrypted local queue for no more than 24 hours and the relevant queue is removed when its session is stopped. A 24-hour remote raw-GPS cleanup migration is prepared and locally tested in source but is not deployed to production. Production also has no upload Edge Functions/configuration, so remote GPS upload and remote 24-hour deletion are not represented as operational. Tracking is not production-ready until those controls are deployed and verified.",
        "Raw GPS is a personal sample. A verified/aggregated train position is intended to be a train-level result derived from multiple acceptable signals without exposing a user account. Production verified publication is currently disabled. When GPS or sufficient verified samples are unavailable, the app is not configured to publish an estimated position as a verified live location.",
      ],
    },
  },
  {
    id: "storage-security",
    title: { bn: "৫. সংরক্ষণ ও নিরাপত্তা", en: "5. Storage and security" },
    paragraphs: {
      bn: [
        "Backend feature Supabase ব্যবহার করে। Production-এ বিদ্যমান tables-এ Row Level Security চালু। Raw location_samples-এর সরাসরি public/client access policy নেই; tracking session কেবল মালিকের read access-এর জন্য সীমিত, এবং public table কেবল train-level position দেওয়ার উদ্দেশ্যে।",
        "Network transmission HTTPS/TLS-এর মাধ্যমে করার জন্য production configuration তৈরি। Authentication token ও installation identity secure storage-এ এবং offline location queue AES-256-GCM encryption-এ রাখা হয়। কোনো electronic storage বা transmission শতভাগ নিরাপদ নয়; তাই প্রয়োজনীয়তার বাইরে data না রাখা এবং production enable করার আগে access/retention controls verify করা আমাদের নীতি।",
      ],
      en: [
        "Backend features use Supabase. Row Level Security is enabled on existing production tables. There is no direct public/client policy for raw location_samples; tracking-session reads are restricted to the owner, and the public table is intended only for train-level positions.",
        "Production configuration is designed to transmit data over HTTPS/TLS. Authentication credentials and the installation identity are kept in secure storage, while the offline location queue uses AES-256-GCM encryption. No electronic storage or transmission is perfectly secure, so our approach is to avoid unnecessary data and verify access and retention controls before production activation.",
      ],
    },
  },
  {
    id: "sharing",
    title: { bn: "৬. Data sharing ও disclosure", en: "6. Data sharing and disclosure" },
    paragraphs: {
      bn: [
        "Feature ব্যবহারের জন্য প্রয়োজন হলে authentication data Google ও Supabase-এর মাধ্যমে এবং map request সংশ্লিষ্ট map-tile provider-এর মাধ্যমে প্রক্রিয়াকৃত হয়। RIT personal data বিক্রি করে না। Raw personal GPS অন্য ব্যবহারকারীর কাছে প্রকাশ করার জন্য design করা হয়নি। যথেষ্ট যাচাইকরণ শেষে কেবল train-level aggregate position public হতে পারে; এটি বর্তমানে production-এ চালু নয়।",
        "আইন, আদালতের বৈধ আদেশ, নিরাপত্তা বা অধিকার রক্ষার জন্য প্রয়োজন হলে সীমিত তথ্য disclose করা হতে পারে। AdMob, advertising SDK বা আলাদা analytics SDK audited release source-এ নেই। ভবিষ্যতে এমন SDK যোগ করলে release-এর আগে এই policy ও Google Play Data Safety declaration update করতে হবে।",
      ],
      en: [
        "Where required for an active feature, authentication data is processed through Google and Supabase, and map requests are processed by the relevant map-tile provider. RIT does not sell personal data. Raw personal GPS is not designed to be disclosed to other users. Only a train-level aggregate position may become public after sufficient verification; that publication is not active in production now.",
        "Limited information may be disclosed where required by law, a valid court order, security needs or the protection of rights. No AdMob, advertising SDK or separate analytics SDK is present in the audited release source. If one is added later, this policy and the Google Play Data Safety declaration must be updated before that release.",
      ],
    },
  },
  {
    id: "integrity",
    title: { bn: "৭. App integrity ও installation identity", en: "7. App integrity and installation identity" },
    paragraphs: {
      bn: [
        "Source-এ anti-abuse checks, mocked-location rejection এবং Play Integrity-এর জন্য readiness architecture/test code আছে। তবে বাস্তব Android-to-Google-to-server Play Integrity token flow বা server verification production-এ implement ও validate হয়নি। তাই আমরা বর্তমানে Play Integrity API active বলে দাবি করি না।",
        "Local installation identity একটি random UUID, যা app data reset বা reinstall করলে বদলে যায়। এটি physical device-এর স্থায়ী পরিচয় নয়। ভবিষ্যতে Play Integrity ব্যবহার করলে তা app authenticity, abuse prevention ও security verification-এর সীমিত উদ্দেশ্যে হবে; permanent hardware tracking-এর জন্য নয়।",
      ],
      en: [
        "The source includes anti-abuse checks, mocked-location rejection and readiness architecture/test code for Play Integrity. However, a real Android-to-Google-to-server Play Integrity token flow and server verification have not been implemented and validated in production. We therefore do not state that Play Integrity API is currently active.",
        "The local installation identity is a random UUID that changes after app-data reset or reinstall. It is not a permanent physical-device identifier. If Play Integrity is used later, it will be limited to app authenticity, abuse prevention and security verification—not permanent hardware tracking.",
      ],
    },
  },
  {
    id: "rights",
    title: { bn: "৮. আপনার অধিকার ও নিয়ন্ত্রণ", en: "8. Your rights and controls" },
    paragraphs: {
      bn: [
        "আপনি Android Settings থেকে location/notification permission পরিবর্তন বা প্রত্যাহার, app বা notification থেকে tracking বন্ধ, Google/RailBondhu session থেকে logout, local app data clear এবং app uninstall করতে পারেন। Google account-এর তথ্য Google account settings থেকে নিয়ন্ত্রণ করতে পারবেন।",
        "বর্তমান app-এ self-service account deletion flow নেই। Logout account বা আগে সংরক্ষিত server data delete করে—এমন দাবি করা হচ্ছে না। RIT-এর নিয়ন্ত্রণে থাকা account/data সম্পর্কে access বা deletion request করতে নিচের email-এ যোগাযোগ করুন। পরিচয় ও request-এর বৈধতা যাচাই করে প্রযোজ্য আইন ও বাস্তবে সংরক্ষিত data অনুযায়ী ব্যবস্থা নেওয়া হবে; Google account মুছতে Google-এর নিজস্ব controls ব্যবহার করতে হবে।",
      ],
      en: [
        "You can change or revoke location/notification permission in Android Settings, stop tracking in the app or notification, sign out of the Google/RailBondhu session, clear local app data and uninstall the app. Google account information can be controlled through Google account settings.",
        "The current app has no self-service account-deletion flow. We do not represent logout as deleting an account or previously stored server data. To request access to or deletion of account/data under RIT’s control, email us below. We will verify the identity and validity of the request and act according to applicable law and data actually retained. Use Google’s own controls to delete a Google account.",
      ],
    },
  },
  {
    id: "retention",
    title: { bn: "৯. Retention ও deletion", en: "9. Retention and deletion" },
    paragraphs: {
      bn: [
        "Local encrypted GPS queue ২৪ ঘণ্টার বেশি পুরোনো sample গ্রহণ করে না এবং expired row purge করে; active tracking session বন্ধ হলে সেই session-এর queued sample delete হয়। Secure credentials logout/stop-এর সময় clear করার ব্যবস্থা আছে।",
        "Production-এ বর্তমানে remote GPS upload নেই। Remote ২৪ ঘণ্টার deletion job, chat retention period এবং account-deletion automation deploy হয়নি। Chat/community চালুর আগে নির্দিষ্ট retention/deletion rule এবং production cleanup যাচাই করতে হবে। Support email প্রয়োজনমতো request নিষ্পত্তি ও আইনগত বাধ্যবাধকতার জন্য রাখা হতে পারে।",
      ],
      en: [
        "The encrypted local GPS queue rejects samples older than 24 hours and purges expired rows; queued samples for an active session are deleted when that session is stopped. Secure credentials are designed to be cleared on logout/stop.",
        "Production currently has no remote GPS upload. The remote 24-hour deletion job, a chat-retention period and account-deletion automation are not deployed. Specific retention/deletion rules and production cleanup must be verified before chat/community is enabled. Support email may be retained as needed to resolve the request and meet legal obligations.",
      ],
    },
  },
  {
    id: "children",
    title: { bn: "১০. শিশুদের গোপনীয়তা", en: "10. Children’s privacy" },
    paragraphs: {
      bn: [
        "রেলবন্ধু একটি সাধারণ railway travel utility; বিশেষভাবে ১৩ বছরের কম বয়সী শিশুদের লক্ষ্য করে তৈরি নয়। RIT জেনেশুনে ১৩ বছরের কম বয়সী শিশুর personal location বা account information সংগ্রহ করতে চায় না। কোনো অভিভাবক মনে করলে শিশু আমাদের কাছে তথ্য পাঠিয়েছে, review ও উপযুক্ত deletion action-এর জন্য যোগাযোগ করুন। Google Play Console-এর final target-audience declaration release-এর আগে এই disclosure-এর সঙ্গে মিলিয়ে যাচাই করতে হবে।",
      ],
      en: [
        "RailBondhu is a general railway travel utility and is not designed specifically for children under 13. RIT does not seek to knowingly collect personal location or account information from a child under 13. A parent or guardian who believes a child sent information to us should contact us for review and appropriate deletion action. The final Google Play Console target-audience declaration must be checked against this disclosure before release.",
      ],
    },
  },
  {
    id: "third-parties",
    title: { bn: "১১. Third-party services", en: "11. Third-party services" },
    paragraphs: {
      bn: [
        "Google Sign-In (configure করা হলে) authentication এবং basic profile data দেয়; Supabase Auth, Database ও সম্ভাব্য Edge Functions backend service দেয়। Map screen OpenStreetMap standard tiles এবং Esri/ArcGIS World Imagery tiles ব্যবহার করে। Tile request-এর সময় provider IP address, request time, user agent, tile coordinates এবং সাধারণ network/device metadata পেতে পারে। App-এ Google Maps SDK পাওয়া যায়নি।",
        "এই provider-গুলোর data handling তাদের নিজস্ব privacy terms-এর অধীন। External service ব্যবহার করার আগে তাদের policy পর্যালোচনা করুন। Android/Google Play app distribution ও operating-system permission controls-ও Google-এর terms-এর অধীন।",
      ],
      en: [
        "Google Sign-In (when configured) provides authentication and basic profile data; Supabase provides Auth, Database and potential Edge Function backend services. The map screen uses OpenStreetMap standard tiles and Esri/ArcGIS World Imagery tiles. A tile provider may receive the IP address, request time, user agent, requested tile coordinates and ordinary network/device metadata. No Google Maps SDK was found in the app.",
        "These providers handle data under their own privacy terms. Review their policies before using an external service. Android/Google Play distribution and operating-system permission controls are also governed by Google’s terms.",
      ],
    },
  },
  {
    id: "ticketing",
    title: { bn: "১২. External railway ticketing", en: "12. External railway ticketing" },
    paragraphs: {
      bn: [
        "App-এর ticket action https://eticket.railway.gov.bd URL-টি external browser বা উপযুক্ত app-এ খোলে। RailBondhu ticket payment, card, mobile-financial-service credential বা official ticketing account information নিজে collect বা process করে না। External site-এ দেওয়া তথ্য বাংলাদেশ রেলওয়ে/সংশ্লিষ্ট payment provider-এর policy অনুযায়ী প্রক্রিয়াকৃত হয়।",
      ],
      en: [
        "The app’s ticket action opens https://eticket.railway.gov.bd in an external browser or suitable application. RailBondhu does not itself collect or process ticket-payment details, card data, mobile-financial-service credentials or official ticketing-account information. Information entered on the external site is handled under Bangladesh Railway’s and the relevant payment provider’s policies.",
      ],
    },
  },
  {
    id: "changes-contact",
    title: { bn: "১৩. পরিবর্তন ও যোগাযোগ", en: "13. Changes and contact" },
    paragraphs: {
      bn: [
        "App, SDK, permission, production feature বা আইনগত প্রয়োজন পরিবর্তিত হলে এই policy update করা হবে এবং উপরের effective date পরিবর্তন করা হবে। Material change হলে app বা এই page-এর মাধ্যমে যথাযথ notice দেওয়ার চেষ্টা করা হবে।",
        "Privacy question, access/deletion request বা concern-এর জন্য যোগাযোগ: Rasel Innovation & Technology (RIT), email: raselengr8075@gmail.com।",
      ],
      en: [
        "We will update this policy when the app, SDKs, permissions, production features or legal requirements change, and will revise the effective date above. We will seek to provide appropriate notice in the app or on this page for a material change.",
        "For a privacy question, access/deletion request or concern, contact Rasel Innovation & Technology (RIT) at raselengr8075@gmail.com.",
      ],
    },
  },
];

const copy = {
  bn: {
    eyebrow: "রেলবন্ধু • Android",
    title: "গোপনীয়তা নীতি",
    intro:
      "Google sign-in, location permission, live tracking, data security এবং আপনার privacy controls সম্পর্কে স্বচ্ছ ও implementation-ভিত্তিক তথ্য।",
    effective: "কার্যকর ও সর্বশেষ পর্যালোচনা: ২২ নভেম্বর ২০২৬",
    audited: "Production অবস্থা যাচাই করা হয়েছে",
    status:
      "এই তারিখে production-এ GPS upload, chat/community, Play Integrity verification এবং verified train-location publication সক্রিয় নয়। নিচে বর্তমান আচরণ ও ভবিষ্যতে feature চালু হলে প্রযোজ্য শর্ত আলাদাভাবে বলা হয়েছে।",
    contents: "এই পেজে",
    skip: "নীতি পড়ুন",
    contact: "Privacy request পাঠান",
    language: "নীতির ভাষা",
    breadcrumbHome: "হোম",
    breadcrumbCurrent: "Privacy Policy",
  },
  en: {
    eyebrow: "RailBondhu • Android",
    title: "Privacy Policy",
    intro:
      "Transparent, implementation-based information about Google sign-in, location permissions, live tracking, data security and your privacy controls.",
    effective: "Effective and last reviewed: November 22, 2026",
    audited: "Production status verified",
    status:
      "As of this date, production GPS upload, chat/community, Play Integrity verification and verified train-location publication are not active. Current behaviour and conditions that apply only after a future activation are distinguished below.",
    contents: "On this page",
    skip: "Read the policy",
    contact: "Send a privacy request",
    language: "Policy language",
    breadcrumbHome: "Home",
    breadcrumbCurrent: "Privacy Policy",
  },
};

export default function RailBondhuPrivacyPolicy() {
  const [language, setLanguage] = useState<Language>("bn");
  const text = copy[language];

  return (
    <div className={styles.page} lang={language === "bn" ? "bn-BD" : "en"}>
      <section className={styles.hero} aria-labelledby="railbondhu-policy-title">
        <Container className={styles.heroInner}>
          <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
            <Link href="/">{text.breadcrumbHome}</Link>
            <span aria-hidden="true">/</span>
            <span>RailBondhu</span>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{text.breadcrumbCurrent}</span>
          </nav>

          <div className={styles.heroGrid}>
            <div>
              <span className={styles.eyebrow}>{text.eyebrow}</span>
              <h1 id="railbondhu-policy-title">{text.title}</h1>
              <p>{text.intro}</p>
              <p className={styles.effective}>{text.effective}</p>
            </div>

            <div className={styles.languageCard}>
              <span id="policy-language-label">{text.language}</span>
              <div
                className={styles.languageSwitch}
                role="group"
                aria-labelledby="policy-language-label"
              >
                <button
                  type="button"
                  className={language === "bn" ? styles.activeLanguage : ""}
                  aria-pressed={language === "bn"}
                  onClick={() => setLanguage("bn")}
                >
                  বাংলা
                </button>
                <button
                  type="button"
                  className={language === "en" ? styles.activeLanguage : ""}
                  aria-pressed={language === "en"}
                  onClick={() => setLanguage("en")}
                >
                  English
                </button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className={styles.policySection}>
        <Container>
          <div className={styles.status} role="note" aria-label={text.audited}>
            <span aria-hidden="true">✓</span>
            <div>
              <strong>{text.audited}</strong>
              <p>{text.status}</p>
            </div>
          </div>

          <div className={styles.layout}>
            <aside className={styles.sidebar}>
              <nav aria-label={text.contents}>
                <strong>{text.contents}</strong>
                <ol>
                  {sections.map((section) => (
                    <li key={section.id}>
                      <a href={`#${section.id}`}>
                        {section.title[language].replace(/^\d+\.\s|^\d+।\s/, "")}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
              <a className={styles.contactLink} href={`mailto:${contactEmail}`}>
                {text.contact}
              </a>
            </aside>

            <article className={styles.article}>
              <a className={styles.skipToPolicy} href="#introduction">
                {text.skip}
              </a>
              {sections.map((section) => (
                <section id={section.id} key={section.id}>
                  <h2>{section.title[language]}</h2>
                  {section.paragraphs[language].map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}

                  {section.id === "third-parties" ? (
                    <ul className={styles.externalLinks}>
                      <li>
                        <a
                          href="https://policies.google.com/privacy"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Google Privacy Policy
                        </a>
                      </li>
                      <li>
                        <a
                          href="https://supabase.com/privacy"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Supabase Privacy Policy
                        </a>
                      </li>
                      <li>
                        <a
                          href="https://osmfoundation.org/wiki/Privacy_Policy"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          OpenStreetMap Foundation Privacy Policy
                        </a>
                      </li>
                      <li>
                        <a
                          href="https://www.esri.com/en-us/privacy/privacy-statements/privacy-statement"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Esri Privacy Statement
                        </a>
                      </li>
                    </ul>
                  ) : null}

                  {section.id === "changes-contact" ? (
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
