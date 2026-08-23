import Link from "next/link";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "Privacy Policy",
  description:
    "Privacy policy for Henderson Removals — how we collect, use, and protect your personal data in compliance with UK GDPR.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <section className="border-b border-brand-border bg-brand-surface px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="font-heading text-4xl font-bold text-brand-text sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-4 text-brand-muted">Last updated: August 2026</p>
        </div>
      </section>

      <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="prose prose-invert max-w-none space-y-8 text-brand-muted [&_h2]:font-heading [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-brand-gold [&_h3]:font-heading [&_h3]:text-lg [&_h3]:font-bold [&_h3]:text-brand-text">
          <section>
            <h2>1. Who we are</h2>
            <p>
              Henderson Removals (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;)
              is a UK removals and storage company based in Birmingham. We are the
              data controller responsible for your personal data. Our registered
              address is Unit 12, Henderson Industrial Estate, Birmingham, B12
              0AB. You can contact us at{" "}
              <a
                href="mailto:info@hendersonremovals.co.uk"
                className="text-brand-gold hover:underline"
              >
                info@hendersonremovals.co.uk
              </a>
              .
            </p>
          </section>

          <section>
            <h2>2. What data we collect</h2>
            <p>We may collect and process the following personal data:</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                Identity data: name, title, date of birth (where required for
                employment checks).
              </li>
              <li>
                Contact data: email address, telephone number, postal addresses
                (collection and delivery).
              </li>
              <li>
                Transaction data: details of services you have purchased, payment
                information, and correspondence.
              </li>
              <li>
                Technical data: IP address, browser type, and device information
                when you visit our website.
              </li>
              <li>
                Move data: inventory lists, access information, special
                requirements, and photographs of items (where necessary for
                insurance purposes).
              </li>
            </ul>
          </section>

          <section>
            <h2>3. How we use your data</h2>
            <p>We use your personal data to:</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>Provide quotations and deliver removal and storage services.</li>
              <li>Process payments and manage your account.</li>
              <li>Communicate with you about your booking and respond to enquiries.</li>
              <li>Comply with legal and insurance obligations.</li>
              <li>
                Send marketing communications where you have opted in (you may
                unsubscribe at any time).
              </li>
              <li>Improve our website and services through analytics.</li>
            </ul>
            <p>
              Our lawful bases for processing under UK GDPR include contract
              performance, legitimate interests, legal obligation, and consent
              (for marketing).
            </p>
          </section>

          <section>
            <h2>4. Data sharing</h2>
            <p>
              We do not sell your personal data. We may share it with trusted
              third parties only where necessary:
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                Service providers: payment processors, email services (Resend),
                booking platforms (Cal.com), and insurance underwriters.
              </li>
              <li>
                International move partners: where your move requires overseas
                agents, we share only the data necessary to complete your
                relocation.
              </li>
              <li>
                Legal authorities: where required by law or to protect our legal
                rights.
              </li>
            </ul>
            <p>
              All third-party processors are bound by data processing agreements
              and must handle your data in accordance with UK GDPR.
            </p>
          </section>

          <section>
            <h2>5. Data retention</h2>
            <p>
              We retain personal data only for as long as necessary to fulfil the
              purposes for which it was collected:
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                Customer records: 7 years after your last transaction (for tax and
                legal purposes).
              </li>
              <li>
                Quote enquiries not converted to bookings: 12 months.
              </li>
              <li>
                Marketing preferences: until you withdraw consent.
              </li>
              <li>
                Website analytics: 26 months.
              </li>
            </ul>
          </section>

          <section>
            <h2>6. Your rights</h2>
            <p>Under UK GDPR, you have the right to:</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>Access the personal data we hold about you.</li>
              <li>Request correction of inaccurate data.</li>
              <li>Request erasure of your data (subject to legal obligations).</li>
              <li>Object to processing based on legitimate interests.</li>
              <li>Request restriction of processing.</li>
              <li>Request data portability.</li>
              <li>Withdraw consent at any time (for marketing).</li>
            </ul>
            <p>
              To exercise any of these rights, email us at{" "}
              <a
                href="mailto:info@hendersonremovals.co.uk"
                className="text-brand-gold hover:underline"
              >
                info@hendersonremovals.co.uk
              </a>
              . We will respond within one month.
            </p>
            <p>
              You also have the right to lodge a complaint with the Information
              Commissioner&apos;s Office (ICO) at{" "}
              <a
                href="https://ico.org.uk"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-gold hover:underline"
              >
                ico.org.uk
              </a>
              .
            </p>
          </section>

          <section>
            <h2>7. Cookies</h2>
            <p>
              Our website uses essential cookies to ensure proper functionality
              and analytics cookies to understand how visitors use our site. You
              can manage cookie preferences through your browser settings. We do
              not use cookies for targeted advertising.
            </p>
          </section>

          <section>
            <h2>8. Security</h2>
            <p>
              We implement appropriate technical and organisational measures to
              protect your personal data against unauthorised access, alteration,
              disclosure, or destruction. These include encrypted connections
              (HTTPS), access controls, and staff training on data protection.
            </p>
          </section>

          <section>
            <h2>9. Changes to this policy</h2>
            <p>
              We may update this Privacy Policy from time to time. The latest
              version will always be available on this page with the date of the
              most recent update. We encourage you to review this policy
              periodically.
            </p>
          </section>
        </div>

        <p className="mt-12 text-sm text-brand-muted">
          Questions about your data?{" "}
          <Link href="/contact" className="text-brand-gold hover:underline">
            Contact us
          </Link>
          .
        </p>
      </article>
    </>
  );
}
