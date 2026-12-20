"use client";

import Link from "next/link";
import { CheckCircle2, Mail, ShieldCheck, Trash2 } from "lucide-react";
import { useState } from "react";

import Container from "@/components/site/Container";
import styles from "@/app/railbondhu/delete-account/delete-account.module.css";

type Language = "bn" | "en";

const contactEmail = "raselengr8075@gmail.com";
const emailHref = `mailto:${contactEmail}?subject=${encodeURIComponent(
  "RailBondhu Account and Data Deletion Request",
)}&body=${encodeURIComponent(
  "Hello RailBondhu Support,\n\nI am requesting deletion of my RailBondhu account and associated data.\n\nRailBondhu account email: \n\nPlease reply to this email with the identity-verification steps and the data currently associated with my account.\n\nI understand that this email starts a manual review and does not mean deletion is already complete.",
)}`;

const content = {
  bn: {
    breadcrumbHome: "হোম",
    breadcrumbCurrent: "অ্যাকাউন্ট মুছে ফেলা",
    eyebrow: "রেলবন্ধু • অ্যাকাউন্ট নিয়ন্ত্রণ",
    title: "অ্যাকাউন্ট ও ডেটা মুছে ফেলার অনুরোধ",
    intro:
      "লগইন ছাড়াই Rasel Innovation & Technology (RIT)-এর কাছে আপনার রেলবন্ধু অ্যাকাউন্ট এবং সংশ্লিষ্ট ডেটা মুছে ফেলার অনুরোধ শুরু করুন।",
    language: "পেজের ভাষা",
    noticeTitle: "ইমেইলটি একটি manual review শুরু করে",
    notice:
      "এটি স্বয়ংক্রিয় deletion নয়। RIT পরিচয় যাচাই, বাস্তবে সংরক্ষিত ডেটা নির্ধারণ এবং অনুরোধের ফলাফল ইমেইলে জানাবে।",
    requestTitle: "কীভাবে অনুরোধ করবেন",
    steps: [
      "নিচের ‘Deletion email পাঠান’ বাটন চাপুন। আপনার email app-এ আগে থেকে subject ও message তৈরি হবে।",
      "RailBondhu-তে ব্যবহার করা একই email address থেকে message পাঠান এবং message-এ সেই account email লিখুন।",
      "RIT-এর verification reply-এর উত্তর দিন। Password, OTP, recovery code বা payment information কখনো পাঠাবেন না।",
      "Verification-এর পরে RIT কোন data পাওয়া গেছে, কী action নেওয়া হয়েছে এবং deletion শেষ হয়েছে কি না—ইমেইলে জানাবে।",
    ],
    send: "Deletion email পাঠান",
    fallback: "Email app না খুললে লিখুন:",
    verificationTitle: "পরিচয় কীভাবে যাচাই হবে",
    verification:
      "প্রথমে account-এর সঙ্গে যুক্ত email address-এর নিয়ন্ত্রণ যাচাই করা হবে—সেই address-এ reply দিয়ে confirmation চাওয়া হতে পারে। প্রয়োজন হলে account সম্পর্কিত অতিরিক্ত non-sensitive তথ্য চাওয়া হতে পারে। পরিচয় যথেষ্টভাবে যাচাই করা না গেলে RIT অন্য কারও account বা data মুছবে না।",
    scopeTitle: "Deletion-এর আওতা",
    scopeIntro:
      "Verified request-এর ক্ষেত্রে RIT নিজের নিয়ন্ত্রণে থাকা এবং আপনার account-এর সঙ্গে যুক্ত data পরীক্ষা করবে। বাস্তবে থাকলে এর মধ্যে থাকতে পারে:",
    scope: [
      "Supabase Auth-এ থাকা RailBondhu account ও authentication identifier",
      "Google sign-in থেকে পাওয়া নাম, email address ও profile-image URL",
      "account-এর সঙ্গে যুক্ত journey, tracking session, raw location sample ও tracking security/rate-limit record",
      "account-এর সঙ্গে যুক্ত train chat ও community message",
    ],
    outsideTitle: "যা এই অনুরোধে মুছবে না",
    outside:
      "এতে আপনার Google account, device-এর অন্য data, বা external railway ticketing service-এর account/data মুছবে না। Google account মুছতে Google-এর নিজস্ব controls ব্যবহার করুন। App uninstall বা logout করাও server account deletion নয়।",
    retentionTitle: "Retention সম্পর্কে যাচাইকৃত তথ্য",
    retention: [
      "Production database-এর automated cleanup raw location sample ২৪ ঘণ্টার বেশি রাখে না; শেষ/মেয়াদোত্তীর্ণ tracking session-ও ২৪ ঘণ্টার boundary-তে মুছে দেয়। Sanitized train-level position সর্বোচ্চ ৩০ মিনিট পরে মুছে যায়। Cleanup job প্রতি মিনিটে চলে।",
      "Android app-এর encrypted local GPS queue ২৪ ঘণ্টার বেশি পুরোনো sample গ্রহণ করে না এবং tracking session বন্ধ হলে সেই session-এর queued sample মুছে দেয়। Website-এ email পাঠালে device-এর local data মুছে যায় না; app data clear বা uninstall করতে হবে।",
      "Auth account, Google profile fields, journey এবং chat/community message-এর জন্য আলাদা time-based expiry source বা deployed migration-এ পাওয়া যায়নি। এগুলো verified account deletion পর্যন্ত থাকতে পারে; Auth user delete হলে account-linked rows database foreign-key cascade-এর মাধ্যমে মুছে যাওয়ার জন্য configured। Production-এ বর্তমানে কোনো Storage object নেই। Automated self-service account deletion backend নেই। কোনো fixed completion deadline নির্ধারিত নেই; request দ্রুত handle করা হবে। Request correspondence কেবল request process ও document করা এবং প্রযোজ্য legal obligation পূরণের প্রয়োজন অনুযায়ী রাখা হয়।",
    ],
    privacy: "RailBondhu Privacy Policy পড়ুন",
    developer: "Developer",
    contact: "Deletion contact",
  },
  en: {
    breadcrumbHome: "Home",
    breadcrumbCurrent: "Delete account",
    eyebrow: "RailBondhu • Account control",
    title: "Request account and data deletion",
    intro:
      "Start a request to delete your RailBondhu account and associated data from Rasel Innovation & Technology (RIT), without signing in to this website.",
    language: "Page language",
    noticeTitle: "The email starts a manual review",
    notice:
      "This is not automatic deletion. RIT will verify identity, determine what data is actually retained, and report the outcome by email.",
    requestTitle: "How to submit a request",
    steps: [
      "Select ‘Send deletion email’ below. A subject and request message will be prepared in your email app.",
      "Send the message from the same email address used for RailBondhu and include that account email in the message.",
      "Reply to RIT’s verification email. Never send a password, OTP, recovery code, or payment information.",
      "After verification, RIT will email you about the data found, the action taken, and whether deletion has been completed.",
    ],
    send: "Send deletion email",
    fallback: "If your email app does not open, write to:",
    verificationTitle: "How identity is verified",
    verification:
      "Control of the email address associated with the account is checked first, normally by requesting confirmation through a reply sent to that address. Additional non-sensitive account information may be requested when necessary. RIT will not delete another person’s account or data when ownership cannot be sufficiently verified.",
    scopeTitle: "Deletion scope",
    scopeIntro:
      "For a verified request, RIT will check data under its control that is associated with your account. If it actually exists, this may include:",
    scope: [
      "the RailBondhu account and authentication identifier in Supabase Auth",
      "name, email address, and profile-image URL received through Google sign-in",
      "account-linked journeys, tracking sessions, raw location samples, and tracking security/rate-limit records",
      "account-linked train-chat and community messages",
    ],
    outsideTitle: "What this request does not delete",
    outside:
      "It does not delete your Google account, other data on your device, or an account/data held by an external railway ticketing service. Use Google’s own controls to delete a Google account. Uninstalling the app or logging out is not server account deletion.",
    retentionTitle: "Verified retention information",
    retention: [
      "The production database’s automated cleanup retains raw location samples for no more than 24 hours and removes ended or expired tracking sessions at the 24-hour boundary. Sanitized train-level positions are removed after no more than 30 minutes. The cleanup job runs every minute.",
      "The Android app’s encrypted local GPS queue rejects samples older than 24 hours and removes a session’s queued samples when tracking stops. Emailing this website does not erase local device data; clear the app data or uninstall the app for that.",
      "No separate time-based expiry was found in source or deployed migrations for the Auth account, Google profile fields, journeys, or chat/community messages. They may remain until a verified account deletion; deleting the Auth user is configured to remove account-linked rows through database foreign-key cascades. Production currently has no Storage objects. There is no automated self-service account-deletion backend. No fixed completion deadline is defined; requests are handled promptly. Request correspondence is retained only as needed to process and document the request and meet applicable legal obligations.",
    ],
    privacy: "Read the RailBondhu Privacy Policy",
    developer: "Developer",
    contact: "Deletion contact",
  },
} as const;

export default function RailBondhuAccountDeletion() {
  const [language, setLanguage] = useState<Language>("bn");
  const text = content[language];

  return (
    <div className={styles.page} lang={language === "bn" ? "bn-BD" : "en"}>
      <section className={styles.hero} aria-labelledby="deletion-title">
        <Container>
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
              <h1 id="deletion-title">{text.title}</h1>
              <p>{text.intro}</p>
            </div>
            <div className={styles.languageCard}>
              <span id="deletion-language-label">{text.language}</span>
              <div className={styles.languageSwitch} role="group" aria-labelledby="deletion-language-label">
                <button type="button" className={language === "bn" ? styles.activeLanguage : ""} aria-pressed={language === "bn"} onClick={() => setLanguage("bn")}>বাংলা</button>
                <button type="button" className={language === "en" ? styles.activeLanguage : ""} aria-pressed={language === "en"} onClick={() => setLanguage("en")}>English</button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className={styles.content}>
        <Container className={styles.layout}>
          <aside className={styles.summary}>
            <Trash2 aria-hidden="true" />
            <dl>
              <div><dt>{text.developer}</dt><dd>Rasel Innovation &amp; Technology (RIT)</dd></div>
              <div><dt>{text.contact}</dt><dd><a href={`mailto:${contactEmail}`}>{contactEmail}</a></dd></div>
            </dl>
            <Link href="/railbondhu/privacy-policy">{text.privacy}</Link>
          </aside>

          <article className={styles.article}>
            <div className={styles.notice} role="note">
              <ShieldCheck aria-hidden="true" />
              <div><strong>{text.noticeTitle}</strong><p>{text.notice}</p></div>
            </div>

            <section>
              <h2>{text.requestTitle}</h2>
              <ol className={styles.steps}>
                {text.steps.map((step, index) => <li key={step}><span>{index + 1}</span><p>{step}</p></li>)}
              </ol>
              <a className={styles.emailButton} href={emailHref}><Mail aria-hidden="true" />{text.send}</a>
              <p className={styles.fallback}>{text.fallback} <a href={`mailto:${contactEmail}`}>{contactEmail}</a></p>
            </section>

            <section>
              <h2>{text.verificationTitle}</h2>
              <p>{text.verification}</p>
            </section>

            <section>
              <h2>{text.scopeTitle}</h2>
              <p>{text.scopeIntro}</p>
              <ul className={styles.checkList}>
                {text.scope.map((item) => <li key={item}><CheckCircle2 aria-hidden="true" />{item}</li>)}
              </ul>
              <h3>{text.outsideTitle}</h3>
              <p>{text.outside}</p>
            </section>

            <section>
              <h2>{text.retentionTitle}</h2>
              {text.retention.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </section>
          </article>
        </Container>
      </section>
    </div>
  );
}
