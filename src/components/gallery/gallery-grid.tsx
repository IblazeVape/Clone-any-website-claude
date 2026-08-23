"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { galleryImages } from "@/lib/site-data";

export function GalleryGrid() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const goToPrev = useCallback(() => {
    setLightboxIndex((current) =>
      current === null
        ? null
        : (current - 1 + galleryImages.length) % galleryImages.length,
    );
  }, []);

  const goToNext = useCallback(() => {
    setLightboxIndex((current) =>
      current === null ? null : (current + 1) % galleryImages.length,
    );
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") goToPrev();
      if (e.key === "ArrowRight") goToNext();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIndex, closeLightbox, goToPrev, goToNext]);

  return (
    <>
      <div className="masonry-grid">
        {galleryImages.map((image, index) => (
          <button
            key={image.id}
            type="button"
            className="masonry-item block w-full overflow-hidden rounded-xl border border-brand-border bg-brand-card transition-all hover:border-brand-gold focus-visible:ring-2 focus-visible:ring-brand-gold"
            onClick={() => setLightboxIndex(index)}
            aria-label={`View ${image.alt}`}
          >
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              className="h-auto w-full object-cover"
              placeholder="blur"
              blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAn/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCwAA8A/9k="
            />
          </button>
        ))}
      </div>

      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-brand-black/95 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Image lightbox"
        >
          <button
            type="button"
            onClick={closeLightbox}
            className="absolute right-4 top-4 inline-flex size-10 items-center justify-center rounded-lg border border-brand-border text-brand-text hover:border-brand-gold hover:text-brand-gold"
            aria-label="Close lightbox"
          >
            <X className="size-5" />
          </button>
          <button
            type="button"
            onClick={goToPrev}
            className="absolute left-4 inline-flex size-10 items-center justify-center rounded-lg border border-brand-border text-brand-text hover:border-brand-gold hover:text-brand-gold"
            aria-label="Previous image"
          >
            <ChevronLeft className="size-5" />
          </button>
          <div className="relative max-h-[85vh] max-w-5xl">
            <Image
              src={galleryImages[lightboxIndex].src}
              alt={galleryImages[lightboxIndex].alt}
              width={galleryImages[lightboxIndex].width}
              height={galleryImages[lightboxIndex].height}
              className="max-h-[85vh] w-auto object-contain"
              priority
            />
          </div>
          <button
            type="button"
            onClick={goToNext}
            className="absolute right-4 inline-flex size-10 items-center justify-center rounded-lg border border-brand-border text-brand-text hover:border-brand-gold hover:text-brand-gold sm:right-16"
            aria-label="Next image"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
      )}
    </>
  );
}
