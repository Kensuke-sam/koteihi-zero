"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import {
  ATTRIBUTION_STORAGE_KEY,
  type CampaignAttribution,
} from "@/lib/campaign-attribution";

type TrackingPayload = {
  area:
    | "home_ranking"
    | "home_offer_sprint"
    | "home_sticky_offer"
    | "post_card_offer"
    | "post_sticky_offer"
    | "post_primary_cta"
    | "category_offer"
    | "offer_banner"
    | "start_hero_offer"
    | "start_route_offer"
    | "start_route_article";
  label: string;
  destination: string;
  offerId?: string;
  offerName?: string;
  categoryLabel?: string;
  postSlug?: string;
  articleType?: string;
  rank?: number;
  variant?: "primary" | "secondary" | "sticky";
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmContent?: string;
  utmTerm?: string;
  referrerHost?: string;
  landingPath?: string;
  firstSeenAt?: string;
};

type TrackedLinkProps = {
  href: string;
  className?: string;
  children: ReactNode;
  target?: string;
  rel?: string;
  tracking: TrackingPayload;
};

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

function sendTrackingEvent(payload: TrackingPayload) {
  if (typeof window === "undefined") {
    return;
  }

  const analyticsWindow = window as AnalyticsWindow;
  const attribution = readStoredAttribution();
  const eventPayload = {
    ...payload,
    ...attribution,
    path: window.location.pathname,
    timestamp: new Date().toISOString(),
  };
  const requestBody = JSON.stringify(eventPayload);

  analyticsWindow.dataLayer?.push({
    event: "affiliate_click",
    ...eventPayload,
  });

  analyticsWindow.gtag?.("event", "affiliate_click", eventPayload);

  if (
    typeof navigator !== "undefined" &&
    typeof navigator.sendBeacon === "function"
  ) {
    const body = new Blob([requestBody], { type: "application/json" });

    if (navigator.sendBeacon("/api/track-click", body)) {
      return;
    }
  }

  void fetch("/api/track-click", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: requestBody,
    keepalive: true,
  }).catch(() => {
    return undefined;
  });
}

export default function TrackedLink({
  href,
  className,
  children,
  target,
  rel,
  tracking,
}: TrackedLinkProps) {
  return (
    <Link
      href={href}
      className={className}
      target={target}
      rel={rel}
      onClick={() => {
        sendTrackingEvent({
          ...tracking,
          destination: href,
        });
      }}
    >
      {children}
    </Link>
  );
}
