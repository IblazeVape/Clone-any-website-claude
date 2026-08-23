import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/layout/logo";
import {
  CONTACT_ADDRESS,
  CONTACT_EMAIL,
  CONTACT_PHONE,
  footerQuickLinks,
  footerServiceLinks,
  SITE_TAGLINE,
} from "@/lib/site-data";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-brand-gold bg-brand-surface">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo showTagline />
            <p className="mt-4 text-sm leading-relaxed text-brand-muted">
              {SITE_TAGLINE}. Trusted removals and storage across the UK since
              2008.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex size-9 items-center justify-center rounded-lg border border-brand-border text-brand-muted transition-colors hover:border-brand-gold hover:text-brand-gold"
                aria-label="Facebook"
              >
                <span className="text-xs font-bold">Fb</span>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex size-9 items-center justify-center rounded-lg border border-brand-border text-brand-muted transition-colors hover:border-brand-gold hover:text-brand-gold"
                aria-label="Instagram"
              >
                <span className="text-xs font-bold">Ig</span>
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-brand-gold">
              Services
            </h3>
            <ul className="mt-4 space-y-2">
              {footerServiceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-brand-muted transition-colors hover:text-brand-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-brand-gold">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2">
              {footerQuickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-brand-muted transition-colors hover:text-brand-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-brand-gold">
              Contact
            </h3>
            <ul className="mt-4 space-y-3">
              <li className="flex gap-3 text-sm text-brand-muted">
                <MapPin className="mt-0.5 size-4 shrink-0 text-brand-gold" />
                <span>{CONTACT_ADDRESS}</span>
              </li>
              <li>
                <a
                  href={`tel:${CONTACT_PHONE.replace(/\s/g, "")}`}
                  className="flex gap-3 text-sm text-brand-muted transition-colors hover:text-brand-gold"
                >
                  <Phone className="mt-0.5 size-4 shrink-0 text-brand-gold" />
                  {CONTACT_PHONE}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="flex gap-3 text-sm text-brand-muted transition-colors hover:text-brand-gold"
                >
                  <Mail className="mt-0.5 size-4 shrink-0 text-brand-gold" />
                  {CONTACT_EMAIL}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-brand-border pt-8 sm:flex-row">
          <p className="text-sm text-brand-muted">
            © {year} Henderson Removals. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link
              href="/terms"
              className="text-sm text-brand-muted transition-colors hover:text-brand-gold"
            >
              Terms & Conditions
            </Link>
            <Link
              href="/privacy"
              className="text-sm text-brand-muted transition-colors hover:text-brand-gold"
            >
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
