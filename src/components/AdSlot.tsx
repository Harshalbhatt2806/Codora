"use client";

import { useEffect, useRef } from "react";
import { siteConfig } from "@config";

export type AdSlotKey = keyof typeof siteConfig.ads.slots;

declare global {
  interface Window {
    adsbygoogle?: Array<Record<string, unknown>>;
  }
}

interface AdSlotProps {
  slot: AdSlotKey;
  className?: string;
}

/**
 * Safe, non-intrusive ad banner component.
 * Renders NOTHING until `siteConfig.ads.enabled` is true AND both `clientId`
 * and the matching slot ID are configured in `site.config.ts`.
 * Always keeps generous separation away from buttons and interactive controls.
 */
export function AdSlot({ slot, className = "" }: AdSlotProps) {
  const pushedRef = useRef(false);
  const slotId = siteConfig.ads.slots[slot];
  const active = Boolean(siteConfig.ads.enabled && siteConfig.ads.clientId && slotId);

  useEffect(() => {
    if (!active || pushedRef.current) return;
    try {
      window.adsbygoogle = window.adsbygoogle || [];
      window.adsbygoogle.push({});
      pushedRef.current = true;
    } catch {
      // Ad blockers or offline mode should never break the site
    }
  }, [active]);

  if (!active) {
    return null;
  }

  const sizeClass =
    slot === "sidebar"
      ? "min-h-[250px] w-full"
      : "min-h-[90px] w-full max-w-4xl mx-auto";

  return (
    <aside
      aria-label={siteConfig.ads.label}
      className={`no-print my-8 px-4 sm:px-6 ${className}`}
    >
      <div className={`mx-auto rounded-xl border border-border/80 bg-surface p-3 ${sizeClass}`}>
        <p className="mb-2 text-center text-[10px] font-medium uppercase tracking-widest text-muted">
          {siteConfig.ads.label}
        </p>
        <div className="flex items-center justify-center overflow-hidden">
          <ins
            className="adsbygoogle block w-full"
            data-ad-client={siteConfig.ads.clientId}
            data-ad-slot={slotId}
            data-ad-format={slot === "sidebar" ? "rectangle" : "auto"}
            data-full-width-responsive="true"
          />
        </div>
      </div>
    </aside>
  );
}
