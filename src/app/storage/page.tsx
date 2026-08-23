import { ArrowRight, Check } from "lucide-react";
import { LinkButton } from "@/components/ui/link-button";
import { Card, CardContent } from "@/components/ui/card";
import { createMetadata } from "@/lib/metadata";
import { storageFeatures, storagePricing } from "@/lib/site-data";

export const metadata = createMetadata({
  title: "Storage Solutions",
  description:
    "Safe, secure storage solutions with climate control, 24/7 CCTV, flexible contracts, and easy access. Get a storage quote from Henderson Removals.",
  path: "/storage",
});

export default function StoragePage() {
  return (
    <>
      <section className="border-b border-brand-border bg-brand-surface px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="font-heading text-4xl font-bold text-brand-text sm:text-5xl">
            Safe, secure storage solutions
          </h1>
          <p className="mt-4 text-lg text-brand-muted">
            Clean, dry storage units with flexible terms — perfect for
            house moves, renovations, or business overflow.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {storageFeatures.map((feature) => (
            <Card
              key={feature}
              className="border-brand-border bg-brand-card text-center"
            >
              <CardContent className="flex items-center justify-center gap-2 p-4">
                <Check className="size-4 shrink-0 text-brand-gold" aria-hidden="true" />
                <span className="text-sm text-brand-text">{feature}</span>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="border-y border-brand-border bg-brand-surface py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-heading text-3xl font-bold text-brand-text">
            Storage pricing
          </h2>
          <p className="mt-4 text-center text-brand-muted">
            Transparent weekly and monthly rates. Collection and delivery
            available on request.
          </p>
          <div className="mt-10 overflow-x-auto rounded-xl border border-brand-border">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead>
                <tr className="border-b border-brand-border bg-brand-card">
                  <th className="px-6 py-4 font-heading font-bold text-brand-gold">
                    Size
                  </th>
                  <th className="px-6 py-4 font-heading font-bold text-brand-gold">
                    Description
                  </th>
                  <th className="px-6 py-4 font-heading font-bold text-brand-gold">
                    Weekly
                  </th>
                  <th className="px-6 py-4 font-heading font-bold text-brand-gold">
                    Monthly
                  </th>
                </tr>
              </thead>
              <tbody>
                {storagePricing.map((tier) => (
                  <tr
                    key={tier.size}
                    className="border-b border-brand-border last:border-0"
                  >
                    <td className="px-6 py-4 font-medium text-brand-text">
                      {tier.size}
                    </td>
                    <td className="px-6 py-4 text-brand-muted">
                      {tier.description}
                    </td>
                    <td className="px-6 py-4 text-brand-gold">{tier.weekly}</td>
                    <td className="px-6 py-4 text-brand-gold">{tier.monthly}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 lg:px-8">
        <h2 className="font-heading text-2xl font-bold text-brand-text">
          Need storage space?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-brand-muted">
          Tell us what you need to store and we will recommend the right unit
          size with a free, no-obligation quote.
        </p>
        <LinkButton
          href="/quote?service=storage"
          size="lg"
          className="mt-8 bg-brand-gold text-brand-black hover:bg-brand-gold-light"
        >
          Get a storage quote
          <ArrowRight className="size-4" />
        </LinkButton>
      </section>
    </>
  );
}
