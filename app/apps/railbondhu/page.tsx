import Link from "next/link";

import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import BilingualText from "@/components/site/BilingualText";
import Container from "@/components/site/Container";
import PageHero from "@/components/site/PageHero";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata(
  "RailBondhu Android application",
  "Verified product, privacy, support, and account-deletion information for the RailBondhu Android application.",
  "/apps/railbondhu",
);

export default function RailBondhuApplicationPage() {
  return (
    <>
      <PageHeader />
      <main id="main-content">
        <PageHero
          eyebrowEn="Android application"
          eyebrowBn="Android অ্যাপ্লিকেশন"
          titleEn="RailBondhu"
          titleBn="রেলবন্ধু"
          textEn="A railway travel utility for information, maps, external ticketing access, and controlled passenger-reported location features in Bangladesh."
          textBn="বাংলাদেশে ট্রেন ভ্রমণের তথ্য, মানচিত্র, বাহ্যিক টিকিটিং এবং নিয়ন্ত্রিত passenger-reported location feature-এর জন্য একটি অ্যাপ।"
          crumbs={[
            { label: "Home", href: "/" },
            { label: "Applications", href: "/apps" },
            { label: "RailBondhu" },
          ]}
        />
        <article className="site-section legal">
          <Container>
            <h2><BilingualText en="Verified application information" bn="যাচাইকৃত অ্যাপ তথ্য" /></h2>
            <p>
              <BilingualText
                en="RailBondhu is developed by Rasel Innovation & Technology (RIT). Its production package is com.rit.railbondhu. RailBondhu is independent and is not an official Bangladesh Railway application."
                bn="রেলবন্ধু Rasel Innovation & Technology (RIT) নির্মিত। এর production package com.rit.railbondhu। রেলবন্ধু একটি স্বাধীন অ্যাপ; এটি বাংলাদেশ রেলওয়ের সরকারি অ্যাপ নয়।"
              />
            </p>
            <h2><BilingualText en="Privacy and account controls" bn="গোপনীয়তা ও অ্যাকাউন্ট নিয়ন্ত্রণ" /></h2>
            <p>
              <BilingualText
                en="Google sign-in can provide basic profile information. Controlled location sharing requires an authenticated user action and permission. Account deletion is currently handled as a verified manual request; it is not automatic."
                bn="Google sign-in থেকে basic profile information পাওয়া যেতে পারে। নিয়ন্ত্রিত location sharing-এর জন্য authenticated user action ও permission প্রয়োজন। Account deletion বর্তমানে verified manual request হিসেবে পরিচালিত হয়; এটি automatic নয়।"
              />
            </p>
            <div className="hero-actions">
              <Link className="site-button" href="/railbondhu/terms-of-service">
                <BilingualText en="Read Terms of Service" bn="পরিষেবার শর্তাবলি পড়ুন" />
              </Link>
              <Link className="site-button" href="/railbondhu/delete-account">
                <BilingualText en="Request account and data deletion" bn="অ্যাকাউন্ট ও ডেটা মুছতে অনুরোধ করুন" />
              </Link>
              <Link className="site-button secondary" href="/railbondhu/privacy-policy">
                <BilingualText en="Read privacy policy" bn="গোপনীয়তা নীতি পড়ুন" />
              </Link>
            </div>
          </Container>
        </article>
      </main>
      <Footer />
    </>
  );
}
