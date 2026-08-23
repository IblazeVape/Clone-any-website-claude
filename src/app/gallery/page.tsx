import { GalleryGrid } from "@/components/gallery/gallery-grid";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "Gallery",
  description:
    "Browse photos from recent Henderson Removals projects — house moves, office relocations, and storage solutions across the UK.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <section className="border-b border-brand-border bg-brand-surface px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="font-heading text-4xl font-bold text-brand-text sm:text-5xl">
            Our Work
          </h1>
          <p className="mt-4 text-lg text-brand-muted">
            A glimpse at recent moves and storage projects handled by our
            professional team.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <GalleryGrid />
      </section>
    </>
  );
}
