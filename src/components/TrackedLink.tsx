"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import {
  buildAffiliateHref,
  type TrackingPayload,
} from "@/lib/track-click";
import {
  markAffiliateClickOnPath,
  sendTrackingEvent,
} from "@/lib/tracking-client";

type TrackedLinkProps = {
  href: string;
  className?: string;
  children: ReactNode;
  target?: string;
  rel?: string;
  tracking: TrackingPayload;
};

const sentImpressionKeys = new Set<string>();

export default function TrackedLink({
  href,
  className,
  children,
  target,
  rel,
  tracking,
}: TrackedLinkProps) {
  const linkRef = useRef<HTMLAnchorElement>(null);
  const resolvedHref = buildAffiliateHref(href, tracking);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    if (!("IntersectionObserver" in window) || !linkRef.current) {
      return;
    }

    const impressionKey = `${window.location.pathname}:${tracking.area}:${tracking.slotId}`;
    if (sentImpressionKeys.has(impressionKey)) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const targetEntry = entries[0];

        if (!targetEntry?.isIntersecting) {
          return;
        }

        sentImpressionKeys.add(impressionKey);
        observer.disconnect();

        try {
          sendTrackingEvent({
            ...tracking,
            eventType: "impression",
            destination: resolvedHref,
          });
        } catch {
          // Tracking failures must never block navigation.
        }
      },
      {
        threshold: 0.35,
      },
    );

    observer.observe(linkRef.current);
    return () => observer.disconnect();
  }, [resolvedHref, tracking]);

  return (
    <Link
      ref={linkRef}
      href={resolvedHref}
      className={className}
      target={target}
      rel={rel}
      onClick={() => {
        try {
          if (typeof window !== "undefined") {
            markAffiliateClickOnPath(window.location.pathname);
          }

          sendTrackingEvent({
            ...tracking,
            eventType: "click",
            destination: resolvedHref,
          });
        } catch {
          // Tracking failures must never block navigation.
        }
      }}
    >
      {children}
    </Link>
  );
}
