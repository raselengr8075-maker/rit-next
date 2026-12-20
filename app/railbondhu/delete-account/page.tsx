import type { Metadata } from "next";

import Footer from "@/components/Footer";
import RailBondhuAccountDeletion from "@/components/legal/RailBondhuAccountDeletion";
import PageHeader from "@/components/PageHeader";

const canonicalUrl =
  "https://raselinnovation.com/railbondhu/delete-account";

const title = "RailBondhu Account and Data Deletion";
const description =
  "Request deletion of a RailBondhu account and associated data from Rasel Innovation & Technology, with instructions in Bengali and English.";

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
  twitter: { card: "summary", title, description },
  robots: { index: true, follow: true },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: title,
  alternateName: "রেলবন্ধু অ্যাকাউন্ট ও ডেটা মুছে ফেলা",
  description,
  url: canonicalUrl,
  inLanguage: ["bn-BD", "en"],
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
    author: {
      "@type": "Organization",
      name: "Rasel Innovation & Technology",
    },
  },
};

export default function RailBondhuDeleteAccountPage() {
  return (
    <>
      <PageHeader />
      <main id="main-content">
        <RailBondhuAccountDeletion />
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
