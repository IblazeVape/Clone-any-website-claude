"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/layout/logo";
import { LinkButton } from "@/components/ui/link-button";
import { cn } from "@/lib/utils";
import { navLinks } from "@/lib/site-data";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b transition-all duration-300",
          scrolled
            ? "border-brand-border bg-brand-black/95 backdrop-blur-md"
            : "border-transparent bg-brand-black/80 backdrop-blur-sm",
        )}
      >
        <nav
          className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
          aria-label="Main navigation"
        >
          <Logo />

          <div className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative text-sm font-medium transition-colors hover:text-brand-gold",
                  isActive(link.href) ? "text-brand-gold" : "text-brand-muted",
                )}
              >
                {link.label}
                {isActive(link.href) && (
                  <span className="absolute -bottom-1 left-0 h-0.5 w-full bg-brand-gold" />
                )}
              </Link>
            ))}
            <LinkButton
              href="/quote"
              className="bg-brand-gold font-medium text-brand-black hover:bg-brand-gold-light"
            >
              Get a quote
            </LinkButton>
          </div>

          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-lg border border-brand-border text-brand-text lg:hidden"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            aria-expanded={mobileOpen}
          >
            <Menu className="size-5" />
          </button>
        </nav>
      </header>

      <div
        className={cn(
          "fixed inset-0 z-50 bg-brand-black transition-transform duration-300 lg:hidden",
          mobileOpen ? "translate-y-0" : "-translate-y-full",
        )}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation menu"
      >
        <div className="flex h-16 items-center justify-between border-b border-brand-border px-4">
          <Logo />
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-lg border border-brand-border text-brand-text"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            <X className="size-5" />
          </button>
        </div>
        <div className="flex flex-col gap-2 px-4 py-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={cn(
                "rounded-lg px-4 py-3 text-lg font-medium transition-colors",
                isActive(link.href)
                  ? "bg-brand-card text-brand-gold"
                  : "text-brand-text hover:bg-brand-surface",
              )}
            >
              {link.label}
            </Link>
          ))}
          <LinkButton
            href="/quote"
            onClick={() => setMobileOpen(false)}
            size="lg"
            className="mt-4 bg-brand-gold text-brand-black hover:bg-brand-gold-light"
          >
            Get a quote
          </LinkButton>
        </div>
      </div>
    </>
  );
}
