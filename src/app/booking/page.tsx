import { CalEmbed } from "@/components/booking/cal-embed";
import { createMetadata } from "@/lib/metadata";
import { CONTACT_PHONE } from "@/lib/site-data";

export const metadata = createMetadata({
  title: "Book a Consultation",
  description:
    "Book your free consultation call with Henderson Removals. Discuss your move requirements with our experienced team.",
  path: "/booking",
});

export default function BookingPage() {
  return (
    <>
      <section className="border-b border-brand-border bg-brand-surface px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="font-heading text-4xl font-bold text-brand-text sm:text-5xl">
            Book your free consultation call
          </h1>
          <p className="mt-4 text-lg text-brand-muted">
            Choose a convenient time to speak with our move coordinator. We
            will discuss your requirements, answer questions, and provide
            guidance on the best approach for your move.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <CalEmbed />
        <p className="mt-8 text-center text-sm text-brand-muted">
          Need a same-day booking? Call us directly on{" "}
          <a
            href={`tel:${CONTACT_PHONE.replace(/\s/g, "")}`}
            className="font-medium text-brand-gold hover:underline"
          >
            {CONTACT_PHONE}
          </a>
          .
        </p>
      </section>
    </>
  );
}
