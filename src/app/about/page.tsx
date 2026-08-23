import { Award, Heart, Shield, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { createMetadata } from "@/lib/metadata";
import { accreditations, teamMembers, values } from "@/lib/site-data";

const valueIcons = [Shield, Heart, Award, Zap];

export const metadata = createMetadata({
  title: "About Us",
  description:
    "Learn about Henderson Removals — a family-run UK removals company with over 15 years of experience delivering care, reliability, and transparent pricing.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-brand-border bg-brand-surface px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="font-heading text-4xl font-bold text-brand-text sm:text-5xl">
            About Henderson Removals
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="space-y-6 text-brand-muted leading-relaxed">
          <p>
            Henderson Removals was founded in 2008 by David Henderson, who
            started with a single van and a simple belief: moving home should
            not be one of life&apos;s most stressful experiences. What began
            as a local man-and-van service in Birmingham has grown into one of
            the Midlands&apos; most trusted removal companies, completing over
            1,000 moves for families and businesses across the UK.
          </p>
          <p>
            As a family-run business, we understand that every move is personal.
            Whether you are relocating your family home, downsizing after the
            children have flown the nest, or moving your business to new
            premises, our team treats your belongings with the same care we
            would our own. We invest in ongoing training, modern vehicles, and
            quality packing materials because we know that details matter.
          </p>
          <p>
            Today, Henderson Removals offers a complete range of services
            including house and office moves, professional packing, secure
            storage, and international relocations. Our commitment remains
            unchanged: transparent pricing, reliable service, and a friendly
            team that goes the extra mile — every single time.
          </p>
        </div>
      </section>

      <section className="border-y border-brand-border bg-brand-surface py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-heading text-3xl font-bold text-brand-text">
            Meet the team
          </h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {teamMembers.map((member) => (
              <Card
                key={member.name}
                className="border-brand-border bg-brand-card text-center"
              >
                <CardContent className="p-8">
                  <div className="mx-auto flex size-20 items-center justify-center rounded-full border-2 border-brand-gold bg-brand-surface font-heading text-2xl font-bold text-brand-gold">
                    {member.initials}
                  </div>
                  <h3 className="mt-4 font-heading text-xl font-bold text-brand-text">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-sm text-brand-muted">{member.role}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="text-center font-heading text-3xl font-bold text-brand-text">
          Our values
        </h2>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value, index) => {
            const Icon = valueIcons[index];
            return (
              <Card
                key={value.title}
                className="border-brand-border bg-brand-card"
              >
                <CardContent className="p-6">
                  <div className="mb-4 inline-flex rounded-lg border border-brand-border bg-brand-surface p-3 text-brand-gold">
                    <Icon className="size-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-brand-text">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm text-brand-muted">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      <section className="border-t border-brand-border bg-brand-surface py-12">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-4 px-4">
          {accreditations.map((badge) => (
            <Badge
              key={badge}
              variant="outline"
              className="border-brand-gold px-4 py-2 text-sm text-brand-gold"
            >
              {badge}
            </Badge>
          ))}
        </div>
      </section>
    </>
  );
}
