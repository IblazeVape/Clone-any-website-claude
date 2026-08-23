import { ContactForm, ContactInfo } from "@/components/contact/contact-form";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "Contact Us",
  description:
    "Get in touch with Henderson Removals. Call, email, or send us a message — we are here to help with your move.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <section className="border-b border-brand-border bg-brand-surface px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="font-heading text-4xl font-bold text-brand-text sm:text-5xl">
            Contact us
          </h1>
          <p className="mt-4 text-lg text-brand-muted">
            Have a question about your move? We are here to help.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          <div className="rounded-2xl border border-brand-border bg-brand-card p-6 sm:p-8">
            <h2 className="font-heading text-xl font-bold text-brand-text">
              Send us a message
            </h2>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
          <ContactInfo />
        </div>

        <div className="mt-12 overflow-hidden rounded-2xl border border-brand-border">
          <iframe
            title="Henderson Removals location map"
            src="https://maps.google.com/maps?q=B12+0AB,+Birmingham,+UK&output=embed"
            className="h-[400px] w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </>
  );
}
