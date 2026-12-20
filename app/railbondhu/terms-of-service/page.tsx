import type { Metadata } from "next";

import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import RailBondhuTermsOfService from "@/components/legal/RailBondhuTermsOfService";

const canonicalUrl =
  "https://www.raselinnovation.com/railbondhu/terms-of-service";

const title = "RailBondhu Terms of Service";
const description =
  "রেলবন্ধু (RailBondhu) Android অ্যাপ ব্যবহারের শর্তাবলি—Google Sign-In, train information, controlled passenger-reported GPS tracking এবং user responsibilities সম্পর্কে বাংলা ও English তথ্য।";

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
  name: "RailBondhu Terms of Service",
  alternateName: "রেলবন্ধু পরিষেবার শর্তাবলি",
  url: canonicalUrl,
  inLanguage: ["bn-BD", "en"],
  datePublished: "2026-12-20",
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
    applicationSubCategory: "Railway travel information",
  },
  publisher: {
    "@type": "Organization",
    name: "Rasel Innovation & Technology (RIT)",
  },
};

export default function RailBondhuTermsOfServicePage() {
  return (
    <>
      <PageHeader />
      <main id="main-content">
        <RailBondhuTermsOfService />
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
