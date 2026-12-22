"use client";

import { useEffect, useState } from "react";
import { christmasCopy } from "@/config/theme";
import { GiftIcon, StripSprig, TreeIcon } from "./Svg";

interface ContentResponse {
  success: boolean;
  data?: Record<string, string>;
}

function splitLead(text: string): { lead: string; rest: string } {
  const idx = text.indexOf(":");
  if (idx > 0 && idx <= 32) {
    return { lead: text.slice(0, idx + 1), rest: text.slice(idx + 1).trim() };
  }
  return { lead: "", rest: text };
}

export default function ChristmasStrip() {
  const [text, setText] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/admin/content")
      .then((r) => r.json())
      .then((json: ContentResponse) => {
        if (cancelled) return;
        const d = json.success ? json.data : undefined;
        const enabled = !!d && d.announcement_enabled === "true" && !!d.announcement_text?.trim();
        setText(enabled && d ? d.announcement_text.trim() : christmasCopy.fallbackBanner);
      })
      .catch(() => {
        if (!cancelled) setText(christmasCopy.fallbackBanner);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const parts = text ? splitLead(text) : null;

  return (
    <div
      role="region"
      aria-label="Seasonal announcement"
      className="fixed left-0 right-0 z-50 h-8 overflow-hidden border-y border-[#d4af6a]/70 text-white"
      style={{
        top: "var(--announce-h, 0px)",
        background: "linear-gradient(90deg,#3b0f66 0%,#6B21A8 50%,#3b0f66 100%)",
      }}
    >
      <StripSprig className="pointer-events-none absolute left-0 top-0 h-full w-14 sm:w-36 lg:w-44" aria-hidden="true" />
      <StripSprig className="pointer-events-none absolute right-0 top-0 h-full w-14 -scale-x-100 sm:w-36 lg:w-44" />
      <div className="relative flex h-full items-center justify-center px-16 sm:px-36 lg:px-44">
        <p
          className={`flex min-w-0 items-center gap-2 text-[11px] leading-none transition-opacity duration-500 sm:text-sm ${
            parts ? "opacity-100" : "opacity-0"
          }`}
        >
          <TreeIcon className="hidden h-4 w-4 shrink-0 sm:block" />
          <span className="truncate">
            {parts?.lead && (
              <span className="mr-1.5 font-bold uppercase tracking-wide text-[#f1d38a]">{parts.lead}</span>
            )}
            <span className="font-medium">{parts?.rest}</span>
          </span>
          <GiftIcon className="hidden h-4 w-4 shrink-0 sm:block" />
        </p>
      </div>
    </div>
  );
}
