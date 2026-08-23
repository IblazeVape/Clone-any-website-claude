import { ArrowRight, Check } from "lucide-react";
import { LinkButton } from "@/components/ui/link-button";
import { Card, CardContent } from "@/components/ui/card";
import { createMetadata } from "@/lib/metadata";
import { services } from "@/lib/site-data";

export const metadata = createMetadata({
  title: "Our Services",
  description:
    "Explore our full range of removal services including house moves, office relocations, packing, storage, and international moves.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <section className="border-b border-brand-border bg-brand-surface px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="font-heading text-4xl font-bold text-brand-text sm:text-5xl">
            Our Services
          </h1>
          <p className="mt-4 text-lg text-brand-muted">
            From local house moves to international relocations, Henderson
            Removals offers a complete range of professional moving services
            tailored to your needs and budget.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="space-y-12">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <Card
                key={service.id}
                id={service.id}
                className="scroll-mt-24 border-brand-border bg-brand-card"
              >
                <CardContent className="p-6 sm:p-8">
                  <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
                    <div className="inline-flex shrink-0 rounded-xl border border-brand-border bg-brand-surface p-4 text-brand-gold">
                      <Icon className="size-8" aria-hidden="true" />
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <h2 className="font-heading text-2xl font-bold text-brand-text sm:text-3xl">
                            {service.title}
                          </h2>
                          <p className="mt-3 text-brand-muted">
                            {service.description}
                          </p>
                        </div>
                        <p className="shrink-0 font-heading text-xl font-bold text-brand-gold">
                          {service.priceFrom}
                        </p>
                      </div>
                      <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                        {service.includes.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-sm text-brand-muted"
                          >
                            <Check
                              className="mt-0.5 size-4 shrink-0 text-brand-gold"
                              aria-hidden="true"
                            />
                            {item}
                          </li>
                        ))}
                      </ul>
                      <LinkButton
                        href={`/quote?service=${service.id}`}
                        className="mt-6 bg-brand-gold text-brand-black hover:bg-brand-gold-light"
                      >
                        Get a quote
                        <ArrowRight className="size-4" />
                      </LinkButton>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>
    </>
  );
}
