import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center px-4 py-20 text-center">
      <p className="text-sm font-medium uppercase tracking-widest text-brand-gold">
        404
      </p>
      <h1 className="mt-4 font-heading text-4xl font-bold text-brand-text sm:text-5xl">
        Page not found
      </h1>
      <p className="mt-4 max-w-md text-brand-muted">
        Sorry, we couldn&apos;t find the page you&apos;re looking for. It may
        have been moved or no longer exists.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-brand-gold px-6 text-sm font-medium text-brand-black transition-colors hover:bg-brand-gold-light"
      >
        <ArrowLeft className="size-4" />
        Back to home
      </Link>
    </section>
  );
}
