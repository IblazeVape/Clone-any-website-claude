"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { testimonials } from "@/lib/site-data";
import { cn } from "@/lib/utils";

export function TestimonialsCarousel() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const goTo = (index: number) => {
    setActive((index + testimonials.length) % testimonials.length);
  };

  return (
    <div className="relative mx-auto mt-12 max-w-3xl">
      <div className="overflow-hidden rounded-2xl border border-brand-border bg-brand-card p-8 sm:p-10">
        {testimonials.map((testimonial, index) => (
          <blockquote
            key={testimonial.name}
            className={cn(
              "transition-opacity duration-500",
              index === active
                ? "opacity-100"
                : "pointer-events-none absolute inset-0 p-8 opacity-0 sm:p-10",
            )}
            aria-hidden={index !== active}
          >
            <div className="flex gap-1" aria-label={`${testimonial.rating} out of 5 stars`}>
              {Array.from({ length: testimonial.rating }).map((_, i) => (
                <Star
                  key={i}
                  className="size-5 fill-brand-gold text-brand-gold"
                  aria-hidden="true"
                />
              ))}
            </div>
            <p className="mt-4 text-lg leading-relaxed text-brand-text">
              &ldquo;{testimonial.text}&rdquo;
            </p>
            <footer className="mt-6">
              <cite className="not-italic">
                <span className="font-medium text-brand-gold">
                  {testimonial.name}
                </span>
                <span className="text-brand-muted"> — {testimonial.location}</span>
              </cite>
            </footer>
          </blockquote>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => goTo(active - 1)}
          className="inline-flex size-10 items-center justify-center rounded-lg border border-brand-border text-brand-muted transition-colors hover:border-brand-gold hover:text-brand-gold"
          aria-label="Previous testimonial"
        >
          <ChevronLeft className="size-5" />
        </button>
        <div className="flex gap-2" role="tablist" aria-label="Testimonials">
          {testimonials.map((_, index) => (
            <button
              key={index}
              type="button"
              role="tab"
              aria-selected={index === active}
              aria-label={`Go to testimonial ${index + 1}`}
              onClick={() => goTo(index)}
              className={cn(
                "size-2.5 rounded-full transition-colors",
                index === active ? "bg-brand-gold" : "bg-brand-border",
              )}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => goTo(active + 1)}
          className="inline-flex size-10 items-center justify-center rounded-lg border border-brand-border text-brand-muted transition-colors hover:border-brand-gold hover:text-brand-gold"
          aria-label="Next testimonial"
        >
          <ChevronRight className="size-5" />
        </button>
      </div>
    </div>
  );
}
