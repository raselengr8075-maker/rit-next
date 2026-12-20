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
    title: { bn: "১. পরিচিতি ও পরিধি", en: "1. Introduction and scope" },
    paragraphs: {
      bn: [
        "রেলবন্ধু (RailBondhu) হলো Rasel Innovation & Technology (RIT)-এর Android railway travel utility; production package com.rit.railbondhu। এটি train ও station information, route/map, external ticketing access এবং অনুমোদিত pilot-এ যাত্রীর স্বেচ্ছাসেবী GPS contribution support করে। রেলবন্ধু বাংলাদেশ রেলওয়ের সরকারি বা অনুমোদিত live-tracking service নয়।",
        "এই নীতি production release ও deployed Supabase controls-এর যাচাইকৃত আচরণ বর্ণনা করে। Controlled pilot-এর বাইরে unrestricted GPS contribution এবং Verified train-position publication চালু নেই। অনুমোদিত report সবসময় Passenger Reported — Unverified হিসেবে দেখানো হয়।",
      ],
      en: [
        "RailBondhu is an Android railway travel utility from Rasel Innovation & Technology (RIT), with production package com.rit.railbondhu. It provides train and station information, routes/maps, external ticketing access, and voluntary passenger GPS contribution in an authorized pilot. RailBondhu is not an official Bangladesh Railway application or an official or verified live-tracking service.",
        "This policy describes the verified behaviour of the production release and deployed Supabase controls. Unrestricted GPS contribution and Verified train-position publication are not enabled outside the controlled pilot. Any permitted report is labelled Passenger Reported — Unverified.",
      ],
    },
  },
  {
    id: "information",
    title: { bn: "২. যে তথ্য সংগ্রহ ও প্রক্রিয়া করা হয়", en: "2. Information collected and processed" },
    paragraphs: {
      bn: [
        "আপনি optional Google Sign-In ব্যবহার করলে Google identity token Supabase Authentication-এ পাঠানো হয়। RIT/Supabase user ID, authentication/session identifiers এবং Google থেকে পাওয়া নাম, email address, profile-image URL ও basic profile metadata প্রক্রিয়া করতে পারে। RIT Google profile photo file upload বা Supabase Storage-এ সংরক্ষণ করে না; app কেবল Google-provided URL থেকে ছবিটি দেখাতে পারে।",
        "Guest হিসেবে timetable, train, station, route ও map browse করতে Google login প্রয়োজন নেই। বর্তমান release signInAnonymously call করে না এবং guest browsing-এর জন্য স্বয়ংক্রিয় Supabase anonymous account তৈরি করে না। Production-এ থাকা legacy anonymous Auth records নতুন guest flow-এর প্রমাণ নয় এবং protected tracking feature anonymous session গ্রহণ করে না।",
        "আপনি অনুমোদিত tracking session স্বেচ্ছায় চালু করলে app approximate বা precise location এবং latitude, longitude, accuracy, speed, heading, mocked-location status ও timestamp প্রক্রিয়া করে। নির্বাচিত train/train run, service date, tracking session, contribution status এবং related app interaction-ও প্রক্রিয়া হয়।",
        "App secure storage-এ random installation-scoped identifier রাখে এবং security, rate-limit, quota ও integrity-related record তৈরি করতে পারে। এটি IMEI, Android ID বা advertising ID থেকে তৈরি নয়। Chat/community feature বর্তমান release-এ disabled; RIT advertising SDK, Firebase Analytics বা আলাদা analytics SDK ব্যবহার করছে—এমন evidence audited source-এ পাওয়া যায়নি।",
      ],
      en: [
        "If you use optional Google Sign-In, a Google identity token is sent to Supabase Authentication. RIT/Supabase may process a user ID, authentication/session identifiers, and the name, email address, profile-image URL, and basic profile metadata supplied by Google. RIT does not upload the Google profile-photo file to Supabase Storage; the app may display it directly from the Google-provided URL.",
        "Google login is not required to browse timetables, trains, stations, routes, or maps as a guest. The current release does not call signInAnonymously and does not automatically create a Supabase anonymous account for guest browsing. Legacy anonymous Auth records in production do not describe the current guest flow, and protected tracking features reject anonymous sessions.",
        "When you voluntarily start an authorized tracking session, the app processes approximate or precise location and latitude, longitude, accuracy, speed, heading, mocked-location status, and timestamps. It also processes the selected train/train run, service date, tracking session, contribution status, and related app interaction.",
        "The app keeps a random installation-scoped identifier in secure storage and may create security, rate-limit, quota, and integrity-related records. It is not derived from an IMEI, Android ID, or advertising ID. Chat/community is disabled in the current release, and the audited source contains no advertising SDK, Firebase Analytics, or separate analytics SDK.",
      ],
    },
  },
  {
    id: "purposes",
    title: { bn: "৩. ব্যবহার, প্রয়োজনীয়তা ও optional data", en: "3. Uses, necessity, and optional data" },
    paragraphs: {
      bn: [
        "Name, email, user ID ও profile metadata account management, authentication এবং tracking-session ownership-এর জন্য ব্যবহৃত হয়। Train selection, session interaction ও location data user-requested passenger reporting, route validation, duplicate/implausible sample rejection, abuse prevention, rate limiting এবং app functionality-এর জন্য ব্যবহৃত হয়।",
        "Google account data, user ID, App interactions এবং location Google Play Data Safety অর্থে optional: সব user login বা GPS contribution ছাড়াই app-এর guest information features ব্যবহার করতে পারেন। তবে passenger GPS contribute করতে Google-backed account, active authorized session এবং location permission আবশ্যক।",
        "RIT raw location বিজ্ঞাপন, marketing profile, data sale বা ব্যক্তির সার্বিক movement history তৈরির জন্য ব্যবহার করে না।",
      ],
      en: [
        "Name, email, user ID, and profile metadata are used for account management, authentication, and tracking-session ownership. Train selections, session interactions, and location data are used for user-requested passenger reporting, route validation, rejection of duplicate or implausible samples, abuse prevention, rate limiting, and app functionality.",
        "Google account data, User IDs, App interactions, and location are optional in Google Play Data Safety terms: every user can use the guest information features without login or GPS contribution. A Google-backed account, active authorized session, and location permission are nevertheless required to contribute passenger GPS.",
        "RIT does not use raw location for advertising, marketing profiles, sale of data, or a general history of an individual’s movements.",
      ],
    },
  },
  {
    id: "background-location",
    title: { bn: "৪. Background location disclosure", en: "4. Background location disclosure" },
    paragraphs: {
      bn: [
        "আপনি ‘আমি এই ট্রেনে আছি’ চালু করে prominent disclosure দেখার পর সম্মতি দিলে এবং Android location/notification permission দিলে তবেই passenger tracking শুরু হয়। Railway track, কাছাকাছি station ও চলমান train আলাদা করার জন্য feature precise location চায়; device approximate-only access দিলে সেই কম নির্ভুল location-ও প্রক্রিয়াকৃত হতে পারে।",
        "Authorized tracking session active থাকলে app বন্ধ, background-এ বা screen locked/not in use থাকলেও location সংগ্রহ চলতে পারে। তখন Android একটি দৃশ্যমান ongoing foreground-service notification দেখায়। App-এর switch বা notification-এর Stop action ব্যবহার করলে, logout করলে, permission প্রত্যাহার করলে বা server session শেষ হলে sharing বন্ধ হয়। Device boot বা app update-এর পরে service নিজে থেকে শুরু হয় না।",
        "Background collection guest browsing, advertising বা analytics-এর জন্য চলে না। Raw passenger GPS public নয়। অনুমোদিত train-level output Passenger Reported — Unverified হিসেবে সীমিত user-কে দেখানো হতে পারে; এটি official, independently verified বা guaranteed live position নয়।",
      ],
      en: [
        "Passenger tracking starts only after you turn on ‘I am in this train,’ view the prominent disclosure, consent, and grant Android location and notification permissions. The feature requests precise location to distinguish railway tracks, nearby stations, and train movement; if the device grants approximate-only access, that less precise location may also be processed.",
        "While an authorized tracking session is active, location collection may continue when the app is closed, in the background, or the screen is locked/not in use. Android displays a visible ongoing foreground-service notification. Sharing stops when you use the in-app switch or notification Stop action, sign out, revoke permission, or the server session ends. The service does not start itself after device boot or an app update.",
        "Background collection does not run for guest browsing, advertising, or analytics. Raw passenger GPS is not public. An authorized train-level output may be shown to limited users as Passenger Reported — Unverified; it is not an official, independently verified, or guaranteed live position.",
      ],
    },
  },
  {
    id: "sharing",
    title: { bn: "৫. Data flow, sharing ও service-provider exemption", en: "5. Data flows, sharing, and service-provider exemption" },
    paragraphs: {
      bn: [
        "Google: আপনি Sign in with Google বেছে নিলে app Google-এর কাছে authentication request করে এবং email/profile scopes চায়। Google app-কে identity token ও basic profile fields দেয়; token Supabase Auth-এ যাচাই হয়। RIT raw GPS Google-এ পাঠায় না। Google sign-in transfer আপনার নির্দিষ্ট user-initiated action ও Google-এর terms-এর অধীন।",
        "Supabase: RIT-এর নির্দেশনায় Supabase Auth, Database ও Edge Functions account/profile, session, journey, location ও security data process করে। Supabase-এর Data Processing Addendum-এ Supabase processor/service provider এবং customer controller হিসেবে কাজ করে; audited implementation-এ Supabase data RIT-এর behalf-এ host/process করে। তাই Google Play Data Safety-তে Supabase transfer service-provider sharing exemption-এর যোগ্য, যদিও data-টি RIT-এর পক্ষে collected হিসেবে declare করতে হয়।",
        "OpenStreetMap: interactive map standard OSM tile endpoint-এ HTTPS request পাঠায়। Tile server IP address, request time, app-identifying User-Agent এবং requested zoom/x/y tile coordinates পেতে পারে। App account ID বা raw GPS sample field tile request-এ যোগ করে না; তবে map আপনার অবস্থান follow করলে requested tile viewed area-এর সঙ্গে সম্পর্কিত হতে পারে। এই transfer user-initiated map display-এর জন্য এবং OSM-এর privacy/usage terms-এর অধীন।",
        "Controlled pilot-এ সম্মত passenger contribution থেকে তৈরি train-level coordinate, speed/heading ও time authorized viewer-কে Passenger Reported — Unverified label-সহ দেখানো হতে পারে, user identity ছাড়া। RIT personal data বিক্রি করে না এবং raw passenger GPS অন্য user-কে দেয় না। আইনগত বাধ্যবাধকতা, বৈধ আদেশ, নিরাপত্তা বা অধিকার রক্ষায় প্রয়োজন হলে সীমিত disclosure হতে পারে।",
      ],
      en: [
        "Google: when you choose Sign in with Google, the app makes an authentication request to Google and asks for email/profile scopes. Google returns an identity token and basic profile fields to the app, and Supabase Auth verifies the token. RIT does not send raw GPS to Google. The Google sign-in transfer follows your specific user-initiated action and Google’s terms.",
        "Supabase: acting on RIT’s instructions, Supabase Auth, Database, and Edge Functions process account/profile, session, journey, location, and security data. Supabase’s Data Processing Addendum identifies Supabase as a processor/service provider and the customer as controller; in the audited implementation, Supabase hosts/processes data on RIT’s behalf. The Supabase transfer therefore qualifies for Google Play Data Safety’s service-provider sharing exemption, although the data must still be declared as collected on RIT’s behalf.",
        "OpenStreetMap: the interactive map sends HTTPS requests to the standard OSM tile endpoint. The tile server may receive the IP address, request time, app-identifying User-Agent, and requested zoom/x/y tile coordinates. The app does not add an account ID or raw GPS sample fields to a tile request, but requested tiles may correspond to the viewed area when the map follows your location. This transfer supports a user-initiated map display and is governed by OSM’s privacy and usage terms.",
        "In the controlled pilot, a train-level coordinate, speed/heading, and time derived from a consented passenger contribution may be shown to an authorized viewer without user identity and with the Passenger Reported — Unverified label. RIT does not sell personal data or provide raw passenger GPS to another user. Limited disclosure may occur when required by law, a valid order, security, or protection of rights.",
      ],
    },
  },
  {
    id: "retention",
    title: { bn: "৬. Retention", en: "6. Retention" },
    paragraphs: {
      bn: [
        "Production cleanup raw location sample ২৪ ঘণ্টার বেশি রাখে না। Ended/expired tracking session ২৪ ঘণ্টার boundary-তে delete হয়। Sanitized Passenger Reported — Unverified train position সর্বোচ্চ ৩০ মিনিট থাকে; পাঁচ মিনিটের পরে এটি current live নয়। Cleanup job প্রতি মিনিটে চলে।",
        "Encrypted local GPS queue ২৪ ঘণ্টার বেশি পুরোনো sample গ্রহণ করে না এবং tracking stop হলে সংশ্লিষ্ট queued sample delete করে। Website-এ deletion email পাঠালে device-এর local app data মুছে যায় না; Android Settings থেকে app data clear বা app uninstall করতে হবে।",
        "Hourly tracking rate-limit record এক ঘণ্টার বেশি পুরোনো হলে cleanup হয়। Daily quota record current date-এর দুই দিনের আগের হলে পরবর্তী quota operation-এ delete হয়। Auth account, Google profile fields, user journey এবং disabled chat/community table-এর account-linked record-এর জন্য আলাদা automatic time expiry পাওয়া যায়নি; verified account deletion না হওয়া পর্যন্ত এগুলো থাকতে পারে। Supabase Storage-এ বর্তমানে কোনো RailBondhu object নেই।",
        "Deletion-request correspondence request process/document করা ও applicable legal obligation পূরণের প্রয়োজন অনুযায়ী রাখা হয়। কোনো fixed request-completion deadline নেই; request promptly handle করা হয়। Supabase operational logs/backups provider lifecycle ও applicable legal/security requirement অনুযায়ী সীমিত সময়ের জন্য থাকতে পারে এবং active application table হিসেবে ব্যবহার করা হয় না।",
      ],
      en: [
        "Production cleanup retains raw location samples for no more than 24 hours. Ended/expired tracking sessions are deleted at the 24-hour boundary. A sanitized Passenger Reported — Unverified train position remains for no more than 30 minutes and is no longer current live data after five minutes. The cleanup job runs every minute.",
        "The encrypted local GPS queue rejects samples older than 24 hours and deletes the relevant queued samples when tracking stops. Sending a deletion email from the website does not erase local app data; clear app data in Android Settings or uninstall the app for that.",
        "Hourly tracking rate-limit records are cleaned after they are more than one hour old. Daily quota records older than the previous two calendar days are deleted during a later quota operation. No separate automatic time expiry was found for the Auth account, Google profile fields, user journeys, or account-linked records in the disabled chat/community tables; they may remain until verified account deletion. Supabase Storage currently contains no RailBondhu objects.",
        "Deletion-request correspondence is retained only as needed to process and document the request and meet applicable legal obligations. No fixed completion deadline is defined; requests are handled promptly. Supabase operational logs/backups may remain for a limited period under provider lifecycle and applicable legal/security requirements and are not used as active application-table data.",
      ],
    },
  },
  {
    id: "security",
    title: { bn: "৭. Security", en: "7. Security" },
    paragraphs: {
      bn: [
        "Production network traffic HTTPS/TLS ব্যবহার করে। Authentication credentials ও installation identity Android secure storage-এ থাকে; offline GPS queue AES-256-GCM encryption ব্যবহার করে। Sensitive raw-location tables-এ Row Level Security আছে এবং direct app-role read access নেই।",
        "GPS upload-এর জন্য Google-backed non-anonymous session, active owned tracking session, server runtime gate, pilot allowlist, validation এবং rate/quota limits প্রয়োজন। কোনো security control শতভাগ guarantee নয়; unauthorized access সন্দেহ হলে RIT তদন্ত ও প্রয়োজনীয় action নেবে।",
      ],
      en: [
        "Production network traffic uses HTTPS/TLS. Authentication credentials and the installation identity are kept in Android secure storage, and the offline GPS queue uses AES-256-GCM encryption. Sensitive raw-location tables use Row Level Security and have no direct app-role read access.",
        "GPS upload requires a Google-backed non-anonymous session, an active owned tracking session, server runtime gate, pilot allowlist, validation, and rate/quota limits. No security control is an absolute guarantee; RIT will investigate and take appropriate action if unauthorized access is suspected.",
      ],
    },
  },
  {
    id: "deletion-rights",
    title: { bn: "৮. Account deletion ও আপনার অধিকার", en: "8. Account deletion and your rights" },
    paragraphs: {
      bn: [
        "আপনি location/notification permission বদলানো বা প্রত্যাহার, tracking বন্ধ, logout, local data clear, uninstall এবং RIT-এর কাছে access/correction/deletion concern জানাতে পারেন। Logout বা uninstall server account/data delete করে না।",
        "App-এ automatic বা self-service deletion নেই এবং partial-data deletion option verified নয়। Public deletion page থেকে registered email ব্যবহার করে request পাঠান। RIT email control ও identity যাচাই করবে; authorized operator verified Supabase Auth user delete করবে; cascade-linked record check করে deletion confirm করবে; তারপর completion email পাঠাবে। এটি Google account, external ticketing account বা device-এর অন্য data delete করে না।",
      ],
      en: [
        "You may change or revoke location/notification permission, stop tracking, sign out, clear local data, uninstall, and raise an access, correction, or deletion concern with RIT. Signing out or uninstalling does not delete the server account/data.",
        "The app has no automatic or self-service deletion, and no partial-data deletion option has been verified. Submit a request from the public deletion page using the registered email. RIT verifies control of that email and identity; an authorized operator deletes the verified Supabase Auth user, checks cascade-linked records, confirms deletion, and then sends a completion email. This does not delete a Google account, external ticketing account, or other device data.",
      ],
    },
  },
  {
    id: "children-ticketing",
    title: { bn: "৯. শিশু ও external ticketing", en: "9. Children and external ticketing" },
    paragraphs: {
      bn: [
        "রেলবন্ধু সাধারণ railway travel utility এবং ১৩ বছরের কম বয়সী শিশুদের জন্য বিশেষভাবে তৈরি নয়। কোনো guardian মনে করলে শিশু account বা location data পাঠিয়েছে, review ও উপযুক্ত deletion-এর জন্য RIT-এর সঙ্গে যোগাযোগ করুন।",
        "Ticket action external https://eticket.railway.gov.bd site/app খোলে। RailBondhu ticket payment, card, mobile-financial-service credential বা official ticketing-account data collect করে না। External site-এ দেওয়া data সেই service ও payment provider-এর policy অনুযায়ী process হয়।",
      ],
      en: [
        "RailBondhu is a general railway travel utility and is not designed specifically for children under 13. A parent or guardian who believes a child submitted account or location data should contact RIT for review and appropriate deletion.",
        "The ticket action opens the external https://eticket.railway.gov.bd site/app. RailBondhu does not collect ticket payment, card, mobile-financial-service credentials, or official ticketing-account data. Data entered there is processed under that service’s and its payment providers’ policies.",
      ],
    },
  },
  {
    id: "changes-contact",
    title: { bn: "১০. Policy পরিবর্তন ও যোগাযোগ", en: "10. Policy changes and contact" },
    paragraphs: {
      bn: [
        "App, SDK, permission, backend behavior বা আইনগত requirement বদলালে এই policy এবং last-updated date revise করা হবে। Material change হলে app বা website-এ উপযুক্ত notice দেওয়ার চেষ্টা করা হবে।",
        "Privacy question, data request বা account deletion-এর জন্য Rasel Innovation & Technology (RIT)-কে raselengr8075@gmail.com-এ লিখুন।",
      ],
      en: [
        "This policy and its last-updated date will be revised when the app, SDKs, permissions, backend behaviour, or legal requirements change. RIT will seek to provide appropriate notice in the app or on the website for a material change.",
        "For a privacy question, data request, or account deletion, contact Rasel Innovation & Technology (RIT) at raselengr8075@gmail.com.",
      ],
    },
  },
];

const copy = {
  bn: {
    eyebrow: "রেলবন্ধু • Android",
    title: "গোপনীয়তা নীতি",
    intro: "Google Sign-In, optional passenger GPS, background location, data flow, retention এবং account deletion সম্পর্কে production-verified তথ্য।",
    effective: "কার্যকর: ২২ নভেম্বর ২০২৬ • সর্বশেষ হালনাগাদ: ২০ ডিসেম্বর ২০২৬",
    audited: "Production আচরণ যাচাই করা হয়েছে",
    status: "Google Authentication ও authorized passenger GPS controlled pilot-এ সক্রিয়। Verified publication বন্ধ; সব অনুমোদিত অবস্থান Passenger Reported — Unverified এবং unrestricted public tracking চালু নয়।",
    contents: "এই পেজে",
    skip: "নীতি পড়ুন",
    contact: "Privacy request পাঠান",
    deletion: "Account ও data deletion page",
    language: "নীতির ভাষা",
    breadcrumbHome: "হোম",
    breadcrumbCurrent: "Privacy Policy",
  },
  en: {
    eyebrow: "RailBondhu • Android",
    title: "Privacy Policy",
    intro: "Production-verified information about Google Sign-In, optional passenger GPS, background location, data flows, retention, and account deletion.",
    effective: "Effective: November 22, 2026 • Last updated: December 20, 2026",
    audited: "Production behaviour verified",
    status: "Google Authentication and authorized passenger GPS are active in a controlled pilot. Verified publication is off; every permitted position is Passenger Reported — Unverified, and unrestricted public tracking is not enabled.",
    contents: "On this page",
    skip: "Read the policy",
    contact: "Send a privacy request",
    deletion: "Account and data deletion page",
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
            <Link href="/apps/railbondhu">RailBondhu</Link>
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
              <div className={styles.languageSwitch} role="group" aria-labelledby="policy-language-label">
                <button type="button" className={language === "bn" ? styles.activeLanguage : ""} aria-pressed={language === "bn"} onClick={() => setLanguage("bn")}>বাংলা</button>
                <button type="button" className={language === "en" ? styles.activeLanguage : ""} aria-pressed={language === "en"} onClick={() => setLanguage("en")}>English</button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className={styles.policySection}>
        <Container>
          <div className={styles.status} role="note" aria-label={text.audited}>
            <span aria-hidden="true">✓</span>
            <div><strong>{text.audited}</strong><p>{text.status}</p></div>
          </div>
          <div className={styles.layout}>
            <aside className={styles.sidebar}>
              <nav aria-label={text.contents}>
                <strong>{text.contents}</strong>
                <ol>{sections.map((section) => <li key={section.id}><a href={`#${section.id}`}>{section.title[language].replace(/^\d+\.\s|^\d+।\s/, "")}</a></li>)}</ol>
              </nav>
              <Link className={styles.contactLink} href="/railbondhu/delete-account">{text.deletion}</Link>
              <a className={styles.contactLink} href={`mailto:${contactEmail}`}>{text.contact}</a>
            </aside>

            <article className={styles.article}>
              <a className={styles.skipToPolicy} href="#introduction">{text.skip}</a>
              {sections.map((section) => (
                <section id={section.id} key={section.id}>
                  <h2>{section.title[language]}</h2>
                  {section.paragraphs[language].map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  {section.id === "sharing" ? (
                    <ul className={styles.externalLinks}>
                      <li><a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google Privacy Policy</a></li>
                      <li><a href="https://supabase.com/privacy" target="_blank" rel="noopener noreferrer">Supabase Privacy Policy</a></li>
                      <li><a href="https://supabase.com/legal/customer-resources/data-processing-addendum" target="_blank" rel="noopener noreferrer">Supabase Data Processing Addendum</a></li>
                      <li><a href="https://osmfoundation.org/wiki/Privacy_Policy" target="_blank" rel="noopener noreferrer">OpenStreetMap Foundation Privacy Policy</a></li>
                    </ul>
                  ) : null}
                  {section.id === "deletion-rights" ? <Link className={styles.deletionButton} href="/railbondhu/delete-account">{text.deletion}</Link> : null}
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
