import type { Metadata } from "next";

import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import RailBondhuPrivacyPolicy from "@/components/legal/RailBondhuPrivacyPolicy";

const canonicalUrl =
  "https://www.raselinnovation.com/railbondhu/privacy-policy";

const title = "RailBondhu Privacy Policy";
const description =
  "রেলবন্ধু (RailBondhu) Android অ্যাপের Privacy Policy—Google sign-in, location permissions, live tracking, data security, retention এবং user controls সম্পর্কে যাচাইকৃত তথ্য।";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: canonicalUrl },
  openGraph: {
    title,
    description,
    url: canonicalUrl,
    siteName: "Rasel Innovation & Technology",
    locale: "bn_BD",
    alternateLocale: ["en_US"],
    type: "website",
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
  robots: { index: true, follow: true },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "RailBondhu Privacy Policy",
  alternateName: "রেলবন্ধু গোপনীয়তা নীতি",
  url: canonicalUrl,
  inLanguage: ["bn-BD", "en"],
  datePublished: "2026-11-22",
  dateModified: "2026-12-20",
  isPartOf: {
    "@type": "WebSite",
    name: "Rasel Innovation & Technology",
    url: "https://www.raselinnovation.com",
  },
  about: {
    "@type": "MobileApplication",
    name: "RailBondhu",
    alternateName: "রেলবন্ধু",
    operatingSystem: "Android",
    applicationCategory: "TravelApplication",
  },
};

export default function RailBondhuPrivacyPolicyPage() {
  return (
    <>
      <PageHeader />
      <main id="main-content">
        <RailBondhuPrivacyPolicy />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
