import { ArrowRight } from "lucide-react";
import { TestimonialsCarousel } from "@/components/home/testimonials-carousel";
import { LinkButton } from "@/components/ui/link-button";
import { Card, CardContent } from "@/components/ui/card";
import { createMetadata } from "@/lib/metadata";
import { services, stats } from "@/lib/site-data";

export const metadata = createMetadata({
  title: "Home",
  description:
    "Professional removals and storage across the UK — fast, friendly, and affordable. Get your free quote from Henderson Removals today.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <section className="relative flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center px-4 py-20 text-center">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(201,168,76,0.08)_0%,_transparent_70%)]" />
        <div className="relative z-10 mx-auto max-w-4xl">
          <p className="mb-4 text-sm font-medium uppercase tracking-widest text-brand-gold">
            Henderson Removals
          </p>
          <h1 className="font-heading text-4xl font-bold leading-tight text-brand-text sm:text-5xl md:text-6xl lg:text-7xl">
            Moving made simple
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-brand-muted sm:text-xl">
            Professional removals &amp; storage across the UK — fast, friendly,
            and affordable
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <LinkButton
              href="/quote"
              size="lg"
              className="min-w-[200px] bg-brand-gold text-base font-medium text-brand-black hover:bg-brand-gold-light"
            >
              Get a free quote
              <ArrowRight className="size-4" />
            </LinkButton>
            <LinkButton
              href="/booking"
              size="lg"
              variant="outline"
              className="min-w-[200px] border-brand-gold text-base text-brand-gold hover:bg-brand-gold/10"
            >
              Book a move
            </LinkButton>
          </div>
        </div>
        <div className="relative z-10 mx-auto mt-16 h-px w-full max-w-3xl gold-divider" />
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-heading text-3xl font-bold text-brand-text sm:text-4xl">
            Our Services
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-brand-muted">
            From single-item deliveries to full international relocations, we
            have the expertise and equipment to handle it all.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <Card
                key={service.id}
                className="group border-brand-border bg-brand-card transition-all hover:border-brand-gold"
              >
                <CardContent className="p-6">
                  <div className="mb-4 inline-flex rounded-lg border border-brand-border bg-brand-surface p-3 text-brand-gold transition-colors group-hover:border-brand-gold">
                    <Icon className="size-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-heading text-xl font-bold text-brand-text">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm text-brand-muted">
                    {service.shortDescription}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      <section className="border-y border-brand-border bg-brand-surface py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-heading text-3xl font-bold text-brand-text">
            Why choose us
          </h2>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-full border border-brand-border bg-brand-card px-6 py-3 text-sm font-medium text-brand-text"
              >
                <span className="text-brand-gold">{stat.value}</span>
                <span className="mx-2 text-brand-muted">·</span>
                {stat.label}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-heading text-3xl font-bold text-brand-text sm:text-4xl">
            What our customers say
          </h2>
          <p className="mt-4 text-brand-muted">
            Trusted by families and businesses across the Midlands and beyond.
          </p>
        </div>
        <TestimonialsCarousel />
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="rounded-2xl gold-gradient px-6 py-16 text-center sm:px-12">
          <h2 className="font-heading text-3xl font-bold text-brand-black sm:text-4xl">
            Ready to move?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-brand-black/80">
            Get a free, no-obligation quote in minutes. Our team responds
            within 2 hours on weekdays.
          </p>
          <LinkButton
            href="/quote"
            size="lg"
            className="mt-8 bg-brand-black text-brand-gold hover:bg-brand-surface"
          >
            Get your free quote
            <ArrowRight className="size-4" />
          </LinkButton>
        </div>
      </section>
    </>
  );
}
