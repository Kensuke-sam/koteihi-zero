"use client";

import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import {
  ATTRIBUTION_STORAGE_KEY,
  buildCampaignAttribution,
  hasAttribution,
  type CampaignAttribution,
} from "@/lib/campaign-attribution";

type AnalyticsWindow = Window & {
  dataLayer?: Array<Record<string, unknown>>;
  gtag?: (command: string, eventName: string, params?: Record<string, unknown>) => void;
};

function readStoredAttribution(): CampaignAttribution | undefined {
  if (typeof window === "undefined") {
    return undefined;
  }

  try {
    const raw = window.localStorage.getItem(ATTRIBUTION_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as CampaignAttribution) : undefined;
  } catch {
    return undefined;
  }
}

function persistAttribution(snapshot: CampaignAttribution) {
  if (typeof window === "undefined") {
    return;
  }

  const existing = readStoredAttribution();
  const hasExplicitCampaign = Boolean(
    snapshot.utmSource ||
      snapshot.utmCampaign ||
      snapshot.utmContent ||
      snapshot.utmMedium ||
      snapshot.utmTerm,
  );

  const nextSnapshot = hasExplicitCampaign
    ? snapshot
    : existing
      ? existing
      : snapshot;

  try {
    window.localStorage.setItem(
      ATTRIBUTION_STORAGE_KEY,
      JSON.stringify(nextSnapshot),
    );
  } catch {
    return;
  }
}

function sendLandingEvent(snapshot: CampaignAttribution, path: string) {
  if (typeof window === "undefined") {
    return;
  }

  const markerKey = `koteihi_zero_landing_seen:${path}`;

  try {
    if (window.sessionStorage.getItem(markerKey)) {
      return;
    }
    window.sessionStorage.setItem(markerKey, "1");
  } catch {
    return;
  }

  const payload = {
    eventName: "campaign_landing",
    area: "campaign_landing",
    label: snapshot.utmCampaign ?? snapshot.referrerHost ?? "direct_landing",
    destination: path,
    path,
    timestamp: new Date().toISOString(),
    ...snapshot,
  };

  const analyticsWindow = window as AnalyticsWindow;

  analyticsWindow.dataLayer?.push({
    event: "campaign_landing",
    ...payload,
  });

  analyticsWindow.gtag?.("event", "campaign_landing", payload);

  void fetch("/api/track-click", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
    keepalive: true,
  }).catch(() => {
    return undefined;
  });
}

export default function CampaignAttributionTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    const query = searchParams.toString();
    const currentPath = query ? `${pathname}?${query}` : pathname;
    const snapshot = buildCampaignAttribution({
      searchParams: new URLSearchParams(query),
      path: currentPath,
      referrer: document.referrer,
    });

    persistAttribution(snapshot);

    if (pathname === "/start" || hasAttribution(snapshot)) {
      sendLandingEvent(snapshot, currentPath);
    }
  }, [pathname, searchParams]);

  return null;
}
