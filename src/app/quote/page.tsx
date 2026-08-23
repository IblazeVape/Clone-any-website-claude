import { Suspense } from "react";
import { QuoteFormWrapper } from "@/components/quote/quote-form-wrapper";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "Get a Quote",
  description:
    "Request a free, no-obligation quote for your house move, office relocation, packing, storage, or international move.",
  path: "/quote",
});

export default function QuotePage() {
  return (
    <>
      <section className="border-b border-brand-border bg-brand-surface px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="font-heading text-4xl font-bold text-brand-text sm:text-5xl">
            Get a free quote
          </h1>
          <p className="mt-4 text-lg text-brand-muted">
            Tell us about your move and we will send you a personalised quote
            within 2 hours during business hours.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <Suspense
          fallback={
            <div className="flex justify-center py-12">
              <div className="size-10 animate-spin rounded-full border-2 border-brand-border border-t-brand-gold" />
            </div>
          }
        >
          <QuoteFormWrapper />
        </Suspense>
      </section>
    </>
  );
}
