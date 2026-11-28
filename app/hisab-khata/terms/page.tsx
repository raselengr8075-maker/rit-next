import type { Metadata } from "next";

import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import Container from "@/components/site/Container";
import PageHero from "@/components/site/PageHero";

const canonicalUrl = "https://raselinnovation.com/hisab-khata/terms";
const title = "Hisab Khata – Terms of Service";
const description =
  "Terms of Service for the Hisab Khata mobile application by Rasel Innovation & Technology.";

export const metadata: Metadata = {
  title: { absolute: title },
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

export default function HisabKhataTermsPage() {
  return (
    <>
      <PageHeader />

      <main id="main-content">
        <PageHero
          eyebrowEn="Hisab Khata"
          eyebrowBn="Hisab Khata"
          titleEn="Terms of Service"
          titleBn="Terms of Service"
          textEn="The terms that govern your access to and use of the Hisab Khata mobile application."
          textBn="The terms that govern your access to and use of the Hisab Khata mobile application."
          crumbs={[
            { label: "Home", href: "/" },
            { label: "Hisab Khata" },
            { label: "Terms of Service" },
          ]}
        />

        <article className="site-section legal" lang="en">
          <Container>
            <p>
              <strong>Effective Date:</strong> November 28, 2026
            </p>

            <p>
              Welcome to Hisab Khata. These Terms of Service
              (&ldquo;Terms&rdquo;) govern your access to and use of the Hisab
              Khata mobile application and related services provided by Rasel
              Innovation &amp; Technology (RIT).
            </p>

            <p>
              By downloading, installing, accessing, or using Hisab Khata, you
              agree to be bound by these Terms.
            </p>

            <section aria-labelledby="terms-about">
              <h2 id="terms-about">1. About Hisab Khata</h2>
              <p>
                Hisab Khata is a digital accounting and record-keeping
                application designed to help users manage personal and
                business transactions, including amounts given, amounts
                received, balances, transaction histories, and related
                reports.
              </p>
              <p>
                Hisab Khata is not a bank, financial institution, payment
                gateway, money transfer service, or professional accounting
                service.
              </p>
            </section>

            <section aria-labelledby="terms-eligibility">
              <h2 id="terms-eligibility">2. Eligibility</h2>
              <p>
                You may use Hisab Khata only if you are legally capable of
                entering into agreements under the laws applicable to you.
              </p>
              <p>
                You are responsible for ensuring that your use of the app
                complies with all applicable local laws and regulations.
              </p>
            </section>

            <section aria-labelledby="terms-account">
              <h2 id="terms-account">3. User Account</h2>
              <p>
                Some features of Hisab Khata may require you to create or sign
                in to an account.
              </p>
              <p>You are responsible for:</p>
              <ul>
                <li>Providing accurate information when creating your account.</li>
                <li>Keeping your login credentials secure.</li>
                <li>Maintaining the confidentiality of your account.</li>
                <li>
                  Informing us if you believe your account has been accessed
                  without authorization.
                </li>
              </ul>
              <p>
                You must not attempt to access another user&rsquo;s account
                without permission.
              </p>
            </section>

            <section aria-labelledby="terms-data">
              <h2 id="terms-data">4. Your Data and Records</h2>
              <p>
                You are responsible for the accuracy of any transaction,
                account, customer, balance, note, or other information that you
                enter into Hisab Khata.
              </p>
              <p>
                Hisab Khata is provided as a record-keeping tool. You should
                verify important financial information independently before
                making financial or business decisions.
              </p>
              <p>
                Where cloud synchronization or backup features are available,
                reasonable efforts may be made to store and synchronize your
                data. However, users are encouraged to maintain their own
                backup of important records where appropriate.
              </p>
            </section>

            <section aria-labelledby="terms-use">
              <h2 id="terms-use">5. Acceptable Use</h2>
              <p>You agree not to use Hisab Khata:</p>
              <ul>
                <li>For any illegal, fraudulent, deceptive, or abusive activity.</li>
                <li>To violate the rights of another person or organization.</li>
                <li>
                  To attempt unauthorized access to the app, servers,
                  databases, or user accounts.
                </li>
                <li>To introduce malware, harmful code, or other malicious content.</li>
                <li>To interfere with the normal operation or security of the app.</li>
                <li>
                  To reverse engineer, copy, modify, distribute, or exploit the
                  app except where permitted by applicable law.
                </li>
              </ul>
            </section>

            <section aria-labelledby="terms-advertising">
              <h2 id="terms-advertising">6. Advertisements</h2>
              <p>
                Hisab Khata may display advertisements through third-party
                advertising services such as Google AdMob.
              </p>
              <p>
                Third-party advertising providers may process certain
                information according to their own privacy policies and
                applicable laws.
              </p>
              <p>
                Advertisements displayed in the app do not constitute an
                endorsement by Rasel Innovation &amp; Technology of any
                advertised product or service.
              </p>
            </section>

            <section aria-labelledby="terms-third-party">
              <h2 id="terms-third-party">7. Third-Party Services</h2>
              <p>
                Hisab Khata may use or integrate third-party services,
                including but not limited to:
              </p>
              <ul>
                <li>Google Firebase</li>
                <li>Google AdMob</li>
                <li>Google Play Services</li>
                <li>
                  Other technical service providers required for app
                  functionality
                </li>
              </ul>
              <p>
                Your use of certain third-party services may also be subject to
                their respective terms and privacy policies.
              </p>
              <p>
                We are not responsible for the availability, content, or
                practices of third-party services.
              </p>
            </section>

            <section aria-labelledby="terms-advice">
              <h2 id="terms-advice">8. No Financial or Professional Advice</h2>
              <p>
                Information displayed in Hisab Khata is based primarily on
                information entered by the user.
              </p>
              <p>
                The app does not provide financial, tax, legal, investment,
                banking, or professional accounting advice.
              </p>
              <p>
                You are solely responsible for decisions made based on
                information stored or displayed in the app.
              </p>
              <p>
                For important financial, tax, or legal matters, you should
                consult an appropriately qualified professional.
              </p>
            </section>

            <section aria-labelledby="terms-availability">
              <h2 id="terms-availability">9. Availability of the Service</h2>
              <p>
                We aim to keep Hisab Khata available and functioning properly.
                However, we do not guarantee uninterrupted, error-free, or
                continuous availability.
              </p>
              <p>
                The app or certain features may occasionally be unavailable
                due to:
              </p>
              <ul>
                <li>Maintenance</li>
                <li>Software updates</li>
                <li>Internet or network problems</li>
                <li>Third-party service interruptions</li>
                <li>Technical failures</li>
                <li>Security requirements</li>
                <li>Events beyond our reasonable control</li>
              </ul>
            </section>

            <section aria-labelledby="terms-updates">
              <h2 id="terms-updates">10. Updates and Changes</h2>
              <p>We may update Hisab Khata from time to time to:</p>
              <ul>
                <li>Improve performance and security.</li>
                <li>Add or modify features.</li>
                <li>Fix errors or bugs.</li>
                <li>Comply with legal or Google Play requirements.</li>
              </ul>
              <p>
                Some updates may be necessary for continued use of certain
                features.
              </p>
            </section>

            <section aria-labelledby="terms-intellectual-property">
              <h2 id="terms-intellectual-property">11. Intellectual Property</h2>
              <p>
                Hisab Khata, including its software, design, branding, logo,
                interface, graphics, and other original content, is owned by or
                licensed to Rasel Innovation &amp; Technology (RIT), except
                where otherwise stated.
              </p>
              <p>
                You may use the app for its intended personal or business
                record-keeping purposes.
              </p>
              <p>
                These Terms do not transfer ownership of any intellectual
                property rights to you.
              </p>
            </section>

            <section aria-labelledby="terms-liability">
              <h2 id="terms-liability">12. Limitation of Liability</h2>
              <p>
                To the maximum extent permitted by applicable law, Rasel
                Innovation &amp; Technology will not be liable for indirect,
                incidental, special, consequential, or similar losses arising
                from the use of or inability to use Hisab Khata.
              </p>
              <p>This may include losses resulting from:</p>
              <ul>
                <li>Incorrect information entered by the user.</li>
                <li>Loss of business records.</li>
                <li>Device failure.</li>
                <li>Internet or synchronization problems.</li>
                <li>
                  Unauthorized access caused by failure to protect login
                  credentials.
                </li>
                <li>Reliance on information displayed in the app.</li>
              </ul>
              <p>
                Nothing in these Terms excludes or limits any liability that
                cannot legally be excluded under applicable law.
              </p>
            </section>

            <section aria-labelledby="terms-consumer-rights">
              <h2 id="terms-consumer-rights">13. Consumer Rights</h2>
              <p>
                Nothing in these Terms is intended to remove or restrict any
                mandatory consumer rights available to you under applicable
                law.
              </p>
              <p>
                Where consumer protection laws apply, those rights remain
                unaffected.
              </p>
            </section>

            <section aria-labelledby="terms-termination">
              <h2 id="terms-termination">14. Suspension or Termination</h2>
              <p>
                We may restrict or terminate access to Hisab Khata where
                reasonably necessary, including where:
              </p>
              <ul>
                <li>These Terms are seriously violated.</li>
                <li>The app is used for unlawful or abusive activity.</li>
                <li>Security of users or systems is at risk.</li>
                <li>Required by law or a competent authority.</li>
              </ul>
              <p>You may stop using the app at any time.</p>
            </section>

            <section aria-labelledby="terms-changes">
              <h2 id="terms-changes">15. Changes to These Terms</h2>
              <p>We may revise these Terms when necessary.</p>
              <p>
                If significant changes are made, the updated Terms may be made
                available through the app, website, Google Play listing, or
                another appropriate method.
              </p>
              <p>
                The effective date at the top of this page will be updated when
                these Terms are materially revised.
              </p>
            </section>

            <section aria-labelledby="terms-law">
              <h2 id="terms-law">16. Governing Law</h2>
              <p>
                These Terms are governed by the applicable laws of Bangladesh,
                subject to any mandatory consumer protection rights that may
                apply in the country where you reside.
              </p>
            </section>

            <section aria-labelledby="terms-contact">
              <h2 id="terms-contact">17. Contact Us</h2>
              <p>
                <strong>Rasel Innovation &amp; Technology (RIT)</strong>
                <br />
                <strong>Developer:</strong> MD RASEL AHMED
                <br />
                <strong>Email:</strong>{" "}
                <a href="mailto:raselengr8075@gmail.com">
                  raselengr8075@gmail.com
                </a>
                <br />
                <strong>Country:</strong> Bangladesh
              </p>
              <p>
                For support related to Hisab Khata, please contact us by email
                and include a clear description of your issue.
              </p>
            </section>
          </Container>
        </article>
      </main>

      <Footer />
    </>
  );
}
