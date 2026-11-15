import type { Metadata } from "next";
import Link from "next/link";

import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import Container from "@/components/site/Container";
import PageHero from "@/components/site/PageHero";

const canonicalUrl =
  "https://www.raselinnovation.com/unit-converter/terms-of-service";
const contactEmail = "raselengr8075@gmail.com";

const title = "Unit Converter Terms of Service | RIT";
const description =
  "Terms governing use of the Unit Converter Android application, including conversion accuracy limitations, advertising, third-party services and user responsibilities.";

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

export default function UnitConverterTermsOfServicePage() {
  return (
    <>
      <PageHeader />

      <main id="main-content">
        <PageHero
          eyebrowEn="Unit Converter"
          eyebrowBn="Unit Converter"
          titleEn="Terms of Service"
          titleBn="Terms of Service"
          textEn="The terms that govern your access to and use of the Unit Converter Android application."
          textBn="The terms that govern your access to and use of the Unit Converter Android application."
          crumbs={[
            { label: "Home", href: "/" },
            { label: "Unit Converter" },
            { label: "Terms of Service" },
          ]}
        />

        <article className="site-section legal" lang="en">
          <Container>
            <p>
              <strong>Effective date:</strong> November 15, 2026
            </p>

            <p>
              These Terms of Service (&quot;Terms&quot;) govern your access to and
              use of the <strong>Unit Converter</strong> Android application
              (package: <code>com.rit.unitconverter</code>). The application is
              developed and provided by{" "}
              <strong>Rasel Innovation &amp; Technology (RIT)</strong>
              (&quot;RIT&quot;, &quot;we&quot;, &quot;our&quot;, or &quot;us&quot;).
              By installing, accessing, or using Unit Converter, you agree to
              these Terms. If you do not agree, do not use the application.
            </p>

            <section aria-labelledby="terms-purpose">
              <h2 id="terms-purpose">1. Purpose of the application</h2>
              <p>
                Unit Converter is a bilingual, offline-first utility intended
                to assist with everyday, educational, scientific, technical,
                and engineering unit conversions. Its features are provided as
                general calculation and reference tools. The application does
                not provide engineering certification, professional advice,
                regulated measurement services, or a guarantee that a result is
                suitable for a particular project or decision.
              </p>
            </section>

            <section aria-labelledby="terms-eligibility">
              <h2 id="terms-eligibility">2. Eligibility and acceptance</h2>
              <p>
                You may use the application only when you can lawfully agree to
                these Terms. If you use Unit Converter on behalf of an
                organization, you represent that you have authority to accept
                these Terms for that organization. A parent or legal guardian
                should supervise a minor&apos;s use where required by applicable
                law.
              </p>
            </section>

            <section aria-labelledby="terms-license">
              <h2 id="terms-license">3. Limited permission to use</h2>
              <p>
                Subject to these Terms, RIT grants you a limited, revocable,
                non-exclusive, non-transferable permission to install and use
                Unit Converter for lawful personal, educational, or internal
                professional purposes. This permission does not transfer
                ownership of the application, its source code, design, content,
                branding, or other intellectual property.
              </p>
            </section>

            <section aria-labelledby="terms-accuracy">
              <h2 id="terms-accuracy">
                4. Conversion accuracy and engineering limitations
              </h2>
              <p>
                We work to provide useful conversion factors and calculations,
                but we do not warrant that every value, formula, rounding rule,
                symbol, standard, or result is complete, current, or error-free.
                Results may be affected by rounding, floating-point precision,
                user input, unit definitions, regional conventions, software
                defects, or changes in applicable technical standards.
              </p>
              <p>
                You are responsible for reviewing the selected units, input
                values, decimal precision, and output before relying on a
                result. For engineering design, manufacturing, construction,
                laboratory work, safety calculations, procurement, calibration,
                regulatory submissions, or any other consequential use, verify
                the result using authoritative standards, calibrated tools, and
                a qualified professional. Unit Converter must not be the sole
                basis for a safety-critical or high-risk decision.
              </p>
            </section>

            <section aria-labelledby="terms-user-responsibilities">
              <h2 id="terms-user-responsibilities">5. User responsibilities</h2>
              <p>You agree that you will not:</p>
              <ul>
                <li>use the application for unlawful or fraudulent activity;</li>
                <li>
                  interfere with, damage, overload, or attempt unauthorized
                  access to the application or related services;
                </li>
                <li>
                  remove legal notices, misrepresent the origin of the
                  application, or impersonate RIT;
                </li>
                <li>
                  copy, redistribute, sell, sublicense, reverse engineer, or
                  create derivative works except where applicable law expressly
                  permits it; or
                </li>
                <li>
                  use automated or deceptive methods to manipulate advertising,
                  engagement, or application operation.
                </li>
              </ul>
            </section>

            <section aria-labelledby="terms-local-data">
              <h2 id="terms-local-data">6. Local data and device access</h2>
              <p>
                Unit Converter may store preferences, favourites, recent
                conversion history, update state, and optional profile details
                locally on your device. You are responsible for protecting your
                device and maintaining any information you choose to store in
                the application. Clearing app storage or uninstalling the
                application may permanently remove locally stored information.
              </p>
            </section>

            <section aria-labelledby="terms-advertising">
              <h2 id="terms-advertising">7. Google AdMob advertising</h2>
              <p>
                Unit Converter uses Google Mobile Ads SDK and may display
                banner, native, and interstitial advertisements. Advertising
                content is selected, delivered, and measured by Google and its
                advertising partners. Ads may be personalized or
                non-personalized depending on your location, consent choices,
                device settings, and applicable law. RIT does not control every
                advertisement, advertiser, destination, product, or claim shown
                through an advertisement.
              </p>
              <p>
                Your interaction with an advertisement may take you to a
                third-party service and is governed by that third party&apos;s terms
                and privacy practices. Where required, Google User Messaging
                Platform may request consent or provide privacy options. Ad
                blockers, network conditions, consent choices, or service
                availability may affect whether advertising appears.
              </p>
            </section>

            <section aria-labelledby="terms-third-parties">
              <h2 id="terms-third-parties">8. Third-party services and links</h2>
              <p>
                The application may interact with Google services, the Google
                Play Store, the Android operating system, the public RIT
                website, or other external websites and services. These third
                parties operate independently and may have their own terms,
                policies, availability, and security practices. RIT is not
                responsible for third-party content, advertising, products,
                services, availability, or data practices. Review the applicable
                third-party terms before using those services.
              </p>
            </section>

            <section aria-labelledby="terms-privacy">
              <h2 id="terms-privacy">9. Privacy</h2>
              <p>
                Our collection and handling of information associated with Unit
                Converter are described in the{" "}
                <Link href="/unit-converter/privacy-policy">
                  Unit Converter Privacy Policy
                </Link>
                . The Privacy Policy forms part of your understanding of these
                Terms and explains local storage, update checks, Google AdMob,
                consent, retention, and privacy choices.
              </p>
            </section>

            <section aria-labelledby="terms-intellectual-property">
              <h2 id="terms-intellectual-property">
                10. Intellectual property
              </h2>
              <p>
                Unit Converter, its original software, visual design, text,
                branding, and related materials are owned by or licensed to RIT
                and are protected by applicable intellectual-property laws.
                Third-party names, trademarks, SDKs, and content remain the
                property of their respective owners. No right to use an RIT name,
                logo, or trademark is granted except as necessary to identify
                the unmodified application.
              </p>
            </section>

            <section aria-labelledby="terms-updates">
              <h2 id="terms-updates">
                11. Updates, availability, and changes
              </h2>
              <p>
                We may correct, update, add, suspend, or discontinue application
                features when reasonably necessary. We do not guarantee that
                Unit Converter, advertising, update checks, or external links
                will always be available, compatible with every device, or free
                from interruption. You are responsible for installing official
                updates and maintaining a compatible, secure device.
              </p>
            </section>

            <section aria-labelledby="terms-warranty">
              <h2 id="terms-warranty">12. Disclaimer of warranties</h2>
              <p>
                To the maximum extent permitted by applicable law, Unit
                Converter is provided on an &quot;as is&quot; and &quot;as available&quot;
                basis. RIT disclaims warranties, whether express, implied, or
                statutory, including warranties of accuracy, reliability,
                availability, fitness for a particular purpose,
                merchantability, and non-infringement. Nothing in these Terms
                excludes a warranty or consumer right that cannot lawfully be
                excluded.
              </p>
            </section>

            <section aria-labelledby="terms-liability">
              <h2 id="terms-liability">13. Limitation of liability</h2>
              <p>
                To the maximum extent permitted by applicable law, RIT will not
                be liable for indirect, incidental, special, consequential, or
                punitive loss arising from use of or inability to use Unit
                Converter, including loss caused by an inaccurate conversion,
                incorrect input, reliance on a result, loss of local data,
                third-party advertising, or an external service. You remain
                responsible for independent verification and professional review
                of consequential calculations. This limitation does not apply
                where liability cannot legally be limited or excluded.
              </p>
            </section>

            <section aria-labelledby="terms-termination">
              <h2 id="terms-termination">14. Suspension and termination</h2>
              <p>
                These Terms remain effective while you use Unit Converter. You
                may stop using the application and uninstall it at any time. RIT
                may restrict or terminate access to related services where
                reasonably necessary to address unlawful use, security risks,
                material violations of these Terms, or discontinuation of the
                application. Provisions that by their nature should survive will
                remain effective after termination.
              </p>
            </section>

            <section aria-labelledby="terms-law">
              <h2 id="terms-law">15. Applicable law</h2>
              <p>
                These Terms are governed by the applicable laws of Bangladesh,
                without prejudice to mandatory consumer protections that apply
                in your place of residence. Any dispute should first be raised
                with RIT through the contact information below so that the
                parties can attempt a good-faith resolution.
              </p>
            </section>

            <section aria-labelledby="terms-severability">
              <h2 id="terms-severability">16. Severability and entire terms</h2>
              <p>
                If a provision of these Terms is found unenforceable, it will be
                limited or removed only to the extent necessary, and the
                remaining provisions will continue in effect. These Terms,
                together with the Unit Converter Privacy Policy, constitute the
                agreement concerning use of the application unless additional
                terms are expressly presented for a specific service.
              </p>
            </section>

            <section aria-labelledby="terms-changes">
              <h2 id="terms-changes">17. Changes to these Terms</h2>
              <p>
                We may revise these Terms to reflect application updates,
                service changes, legal requirements, or operational needs. The
                revised Terms will be published at this URL with an updated
                effective date. Continued use after revised Terms take effect
                constitutes acceptance to the extent permitted by law.
              </p>
            </section>

            <section aria-labelledby="terms-contact">
              <h2 id="terms-contact">18. Contact</h2>
              <p>
                Questions about these Terms may be sent to:
                <br />
                <strong>Developer:</strong> Rasel Innovation &amp; Technology
                (RIT)
                <br />
                <strong>Email:</strong>{" "}
                <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
                <br />
                <strong>Website:</strong>{" "}
                <a href="https://www.raselinnovation.com">
                  www.raselinnovation.com
                </a>
              </p>
            </section>
          </Container>
        </article>
      </main>

      <Footer />
    </>
  );
}
