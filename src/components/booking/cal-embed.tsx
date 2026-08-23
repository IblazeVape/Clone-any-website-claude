"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { Calendar } from "lucide-react";
import { CONTACT_PHONE } from "@/lib/site-data";

const DEFAULT_CAL_LINK = "hendersonremovals/consultation";

const Cal = dynamic(
  () => import("@calcom/embed-react").then((mod) => mod.default),
  {
    ssr: false,
    loading: () => <CalLoadingSkeleton />,
  },
);

function CalLoadingSkeleton() {
  return (
    <div className="flex min-h-[700px] flex-col items-center justify-center gap-4 bg-brand-card">
      <div className="size-10 animate-spin rounded-full border-2 border-brand-border border-t-brand-gold" />
      <p className="text-sm text-brand-muted">Loading booking calendar…</p>
    </div>
  );
}

function CalPlaceholder() {
  return (
    <div className="flex min-h-[700px] flex-col items-center justify-center gap-4 bg-brand-card px-6 text-center">
      <div className="flex size-16 items-center justify-center rounded-full border border-brand-gold bg-brand-gold/10 text-brand-gold">
        <Calendar className="size-8" aria-hidden="true" />
      </div>
      <h2 className="font-heading text-xl font-bold text-brand-text">
        Online booking coming soon
      </h2>
      <p className="max-w-md text-sm text-brand-muted">
        The live booking calendar will appear here once Cal.com is connected.
        For now, call us to arrange your free consultation.
      </p>
      <a
        href={`tel:${CONTACT_PHONE.replace(/\s/g, "")}`}
        className="mt-2 inline-flex h-10 items-center justify-center rounded-lg bg-brand-gold px-6 text-sm font-medium text-brand-black transition-colors hover:bg-brand-gold-light"
      >
        Call {CONTACT_PHONE}
      </a>
    </div>
  );
}

function getCalLink(): string | null {
  const envLink = process.env.NEXT_PUBLIC_CAL_LINK?.trim();
  if (envLink) return envLink;
  return null;
}

export function CalEmbed() {
  const [ready, setReady] = useState(false);
  const calLink = getCalLink();

  useEffect(() => {
    if (!calLink) {
      setReady(true);
      return;
    }

    void (async () => {
      const { getCalApi } = await import("@calcom/embed-react");
      const cal = await getCalApi();
      cal("ui", {
        theme: "dark",
        styles: {
          branding: { brandColor: "#C9A84C" },
        },
      });
      setReady(true);
    })();
  }, [calLink]);

  return (
    <div className="relative min-h-[700px] w-full overflow-hidden rounded-xl border border-brand-border bg-brand-card">
      {!calLink ? (
        <CalPlaceholder />
      ) : !ready ? (
        <CalLoadingSkeleton />
      ) : (
        <Cal
          calLink={calLink || DEFAULT_CAL_LINK}
          config={{ theme: "dark" }}
          style={{ width: "100%", height: "100%", minHeight: "700px" }}
        />
      )}
    </div>
  );
}
