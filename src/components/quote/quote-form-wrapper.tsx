"use client";

import { useSearchParams } from "next/navigation";
import { QuoteForm } from "@/components/quote/quote-form";
import type { ServiceId } from "@/lib/site-data";

const validServices: ServiceId[] = [
  "house-move",
  "office-move",
  "single-item",
  "packing",
  "storage",
  "international",
];

export function QuoteFormWrapper() {
  const searchParams = useSearchParams();
  const serviceParam = searchParams.get("service");
  const preselectedService =
    serviceParam && validServices.includes(serviceParam as ServiceId)
      ? (serviceParam as ServiceId)
      : undefined;

  return <QuoteForm preselectedService={preselectedService} />;
}
