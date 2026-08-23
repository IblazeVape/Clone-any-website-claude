import Link from "next/link";
import { cn } from "@/lib/utils";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/site-data";

interface LogoProps {
  className?: string;
  showTagline?: boolean;
}

export function Logo({ className, showTagline = false }: LogoProps) {
  return (
    <Link
      href="/"
      className={cn("group flex items-center gap-3", className)}
      aria-label={`${SITE_NAME} home`}
    >
      <span
        className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-brand-gold bg-brand-card font-heading text-xl font-bold text-brand-gold transition-colors group-hover:bg-brand-gold group-hover:text-brand-black"
        aria-hidden="true"
      >
        H
      </span>
      <span className="flex flex-col">
        <span className="font-heading text-lg font-bold leading-tight text-brand-text sm:text-xl">
          Henderson Removals
        </span>
        {showTagline && (
          <span className="text-xs text-brand-muted">{SITE_TAGLINE}</span>
        )}
      </span>
    </Link>
  );
}
