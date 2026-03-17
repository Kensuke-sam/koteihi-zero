"use client";

import Link from "next/link";
import type { ReactNode } from "react";

type TrackingPayload = {
  area:
    | "home_ranking"
    | "home_offer_sprint"
    | "home_sticky_offer"
    | "post_card_offer"
    | "post_sticky_offer"
    | "post_primary_cta"
    | "category_offer"
    | "offer_banner";
  label: string;
  destination: string;
  offerId?: string;
  offerName?: string;
  categoryLabel?: string;
  postSlug?: string;
  articleType?: string;
  rank?: number;
  variant?: "primary" | "secondary" | "sticky";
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

function sendTrackingEvent(payload: TrackingPayload) {
  if (typeof window === "undefined") {
    return;
  }

  const analyticsWindow = window as AnalyticsWindow;
  const eventPayload = {
    ...payload,
    path: window.location.pathname,
    timestamp: new Date().toISOString(),
  };

  analyticsWindow.dataLayer?.push({
    event: "affiliate_click",
    ...eventPayload,
  });

  analyticsWindow.gtag?.("event", "affiliate_click", eventPayload);

  void fetch("/api/track-click", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(eventPayload),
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
