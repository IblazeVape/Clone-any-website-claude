import Link from "next/link";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "Terms & Conditions",
  description:
    "Terms and conditions for Henderson Removals services including liability, cancellation, insurance, and payment terms.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <section className="border-b border-brand-border bg-brand-surface px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="font-heading text-4xl font-bold text-brand-text sm:text-5xl">
            Terms &amp; Conditions
          </h1>
          <p className="mt-4 text-brand-muted">Last updated: August 2026</p>
        </div>
      </section>

      <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="prose prose-invert max-w-none space-y-8 text-brand-muted [&_h2]:font-heading [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-brand-gold [&_h3]:font-heading [&_h3]:text-lg [&_h3]:font-bold [&_h3]:text-brand-text">
          <section>
            <h2>1. Introduction</h2>
            <p>
              These Terms and Conditions (&quot;Terms&quot;) govern the provision of
              removal, packing, storage, and related services by Henderson
              Removals (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;) to you
              (&quot;the Customer&quot;). By booking our services, you agree to
              these Terms in full.
            </p>
          </section>

          <section>
            <h2>2. Quotations and bookings</h2>
            <p>
              All quotations are valid for 30 days from the date of issue unless
              otherwise stated. A quotation is based on the information you
              provide. If the actual requirements differ significantly from those
              described, we reserve the right to revise the price accordingly.
            </p>
            <p>
              A booking is confirmed once you accept our quotation and pay any
              required deposit. Deposits are non-refundable if you cancel within
              48 hours of the scheduled move date.
            </p>
          </section>

          <section>
            <h2>3. Customer responsibilities</h2>
            <p>You agree to:</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                Provide accurate information about the items to be moved,
                including access restrictions, parking, and any special
                requirements.
              </li>
              <li>
                Ensure all items are ready for collection at the agreed time.
              </li>
              <li>
                Disclose any items of exceptional value, hazardous materials, or
                goods requiring special handling before the move date.
              </li>
              <li>
                Arrange appropriate parking permits where required.
              </li>
              <li>
                Be present or appoint a responsible adult over 18 at both
                collection and delivery addresses.
              </li>
            </ul>
          </section>

          <section>
            <h2>4. Insurance and liability</h2>
            <p>
              All moves include goods-in-transit insurance as standard, subject
              to the terms of our insurance policy. Our liability for loss or
              damage is limited to £40 per item or £500 per consignment,
              whichever is lower, unless you have purchased additional cover.
            </p>
            <p>
              We accept no liability for damage to items that were not properly
              packed by our team, pre-existing damage, or damage caused by
              inherent defects in the items themselves.
            </p>
            <p>
              Claims for loss or damage must be reported in writing within 7 days
              of delivery. We will investigate all claims promptly and fairly.
            </p>
          </section>

          <section>
            <h2>5. Cancellation and rescheduling</h2>
            <p>
              Cancellations made more than 7 days before the scheduled move date
              will receive a full refund of any deposit paid. Cancellations
              between 7 days and 48 hours before the move date will forfeit 50%
              of the deposit. Cancellations within 48 hours will forfeit the full
              deposit.
            </p>
            <p>
              Rescheduling is free of charge if requested at least 48 hours in
              advance, subject to availability. We will work with you to find an
              alternative date.
            </p>
          </section>

          <section>
            <h2>6. Payment terms</h2>
            <p>
              Payment is due as follows unless otherwise agreed in writing:
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                A deposit of 25% is required to confirm your booking.
              </li>
              <li>
                The remaining balance is due on the day of the move, prior to
                unloading at the destination.
              </li>
              <li>
                We accept bank transfer, debit card, and credit card (Visa and
                Mastercard). A 2.5% surcharge applies to credit card payments.
              </li>
            </ul>
            <p>
              Storage accounts are billed weekly or monthly in advance. Late
              payment may result in restricted access to stored goods and
              applicable interest charges.
            </p>
          </section>

          <section>
            <h2>7. Storage services</h2>
            <p>
              Stored goods remain your property and responsibility. Minimum
              storage periods may apply as stated in your storage agreement. We
              require 7 days&apos; notice to retrieve items from storage. If
              storage fees remain unpaid for 90 days, we reserve the right to sell
              stored goods to recover outstanding charges, following written
              notice to you.
            </p>
          </section>

          <section>
            <h2>8. Force majeure</h2>
            <p>
              We shall not be liable for any failure or delay in performing our
              obligations where such failure or delay results from circumstances
              beyond our reasonable control, including but not limited to severe
              weather, road closures, industrial action, or government restrictions.
            </p>
          </section>

          <section>
            <h2>9. Complaints</h2>
            <p>
              If you are dissatisfied with any aspect of our service, please
              contact us at{" "}
              <a
                href="mailto:info@hendersonremovals.co.uk"
                className="text-brand-gold hover:underline"
              >
                info@hendersonremovals.co.uk
              </a>{" "}
              within 14 days. We aim to resolve all complaints within 10 working
              days.
            </p>
          </section>

          <section>
            <h2>10. Governing law</h2>
            <p>
              These Terms are governed by the laws of England and Wales. Any
              disputes shall be subject to the exclusive jurisdiction of the
              courts of England and Wales.
            </p>
          </section>
        </div>

        <p className="mt-12 text-sm text-brand-muted">
          Questions about these terms?{" "}
          <Link href="/contact" className="text-brand-gold hover:underline">
            Contact us
          </Link>
          .
        </p>
      </article>
    </>
  );
}
