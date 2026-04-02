"use client";

import { useEffect, useRef } from "react";
import type { TrackingPayload } from "@/lib/track-click";
import {
  AFFILIATE_CLICK_EVENT_NAME,
  getClickedAffiliateStorageKey,
  hasClickedAffiliateOnPath,
  sendTrackingEvent,
} from "@/lib/tracking-client";

type PostExitTrackerProps = {
  postSlug: string;
  articleType: string;
  categoryLabel: string;
};

type AffiliateClickEventDetail = {
  path?: string;
};

function computeScrollDepthPercent() {
  const documentElement = document.documentElement;
  const body = document.body;
  const scrollTop = window.scrollY || documentElement.scrollTop || 0;
  const fullHeight = Math.max(
    documentElement.scrollHeight,
    body.scrollHeight,
    documentElement.offsetHeight,
    body.offsetHeight,
  );
  const viewportHeight = window.innerHeight || documentElement.clientHeight || 0;
  const scrollable = Math.max(1, fullHeight - viewportHeight);

  return Math.max(0, Math.min(100, Math.round((scrollTop / scrollable) * 100)));
}

export default function PostExitTracker({
  postSlug,
  articleType,
  categoryLabel,
}: PostExitTrackerProps) {
  const startedAtRef = useRef<number>(0);
  const maxScrollDepthRef = useRef<number>(0);
  const clickedAnyAffiliateRef = useRef<boolean>(false);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const currentPath = window.location.pathname;
    const clickStorageKey = getClickedAffiliateStorageKey(currentPath);
    startedAtRef.current = Date.now();
    maxScrollDepthRef.current = computeScrollDepthPercent();
    clickedAnyAffiliateRef.current = false;
    try {
      window.sessionStorage.removeItem(clickStorageKey);
    } catch {
      // Ignore storage access failures.
    }

    const updateScrollDepth = () => {
      maxScrollDepthRef.current = Math.max(
        maxScrollDepthRef.current,
        computeScrollDepthPercent(),
      );
    };

    const handleAffiliateClick = (event: Event) => {
      const detail = (event as CustomEvent<AffiliateClickEventDetail>).detail;
      if (!detail?.path || detail.path === currentPath) {
        clickedAnyAffiliateRef.current = true;
      }
    };

    const handlePageHide = () => {
      updateScrollDepth();
      const elapsedSec = Math.max(
        0,
        Math.round((Date.now() - startedAtRef.current) / 1000),
      );
      const payload: TrackingPayload = {
        area: "post_exit",
        slotId: "post_exit_summary",
        label: "記事離脱",
        destination: currentPath,
        eventType: "exit",
        postSlug,
        articleType,
        categoryLabel,
        maxScrollDepth: maxScrollDepthRef.current,
        clickedAnyAffiliate:
          clickedAnyAffiliateRef.current || hasClickedAffiliateOnPath(currentPath),
        timeOnPageSec: elapsedSec,
      };

      sendTrackingEvent(payload);
    };

    window.addEventListener("scroll", updateScrollDepth, { passive: true });
    window.addEventListener(
      AFFILIATE_CLICK_EVENT_NAME,
      handleAffiliateClick as EventListener,
    );
    window.addEventListener("pagehide", handlePageHide);

    return () => {
      window.removeEventListener("scroll", updateScrollDepth);
      window.removeEventListener(
        AFFILIATE_CLICK_EVENT_NAME,
        handleAffiliateClick as EventListener,
      );
      window.removeEventListener("pagehide", handlePageHide);
    };
  }, [articleType, categoryLabel, postSlug]);

  return null;
}
