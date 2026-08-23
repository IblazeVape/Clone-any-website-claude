"use client";

import { useEffect, useState } from "react";
import Cal, { getCalApi } from "@calcom/embed-react";

export function CalEmbed() {
  const [loading, setLoading] = useState(true);
  const calLink =
    process.env.NEXT_PUBLIC_CAL_LINK ?? "hendersonremovals/consultation";

  useEffect(() => {
    void (async () => {
      const cal = await getCalApi();
      cal("ui", {
        theme: "dark",
        styles: {
          branding: { brandColor: "#C9A84C" },
        },
      });
      setLoading(false);
    })();
  }, []);

  return (
    <div className="relative min-h-[700px] w-full overflow-hidden rounded-xl border border-brand-border bg-brand-card">
      {loading && (
        <div
          className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-brand-card"
          aria-live="polite"
          aria-busy="true"
        >
          <div className="size-10 animate-spin rounded-full border-2 border-brand-border border-t-brand-gold" />
          <p className="text-sm text-brand-muted">Loading booking calendar…</p>
        </div>
      )}
      <Cal
        calLink={calLink}
        config={{ theme: "dark" }}
        style={{ width: "100%", height: "100%", minHeight: "700px" }}
      />
    </div>
  );
}
