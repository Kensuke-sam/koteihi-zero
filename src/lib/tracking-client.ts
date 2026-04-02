"use client";

import type { TrackingPayload } from "@/lib/track-click";

const CLIENT_ID_STORAGE_KEY = "koteihi_zero_client_id";
const SESSION_ID_STORAGE_KEY = "koteihi_zero_session_id";
const CLICKED_AFFILIATE_PATH_PREFIX = "koteihi_zero_clicked_affiliate_";
const DEFAULT_EXPERIMENT_ID = "monetize_v2";
const DEFAULT_ENGAGEMENT_TIME_MSEC = 100;

export const AFFILIATE_CLICK_EVENT_NAME = "koteihi_zero_affiliate_click";

type AffiliateClickEventDetail = {
  path: string;
};

function readStorage(storage: Storage, key: string) {
  try {
    return storage.getItem(key) ?? undefined;
  } catch {
    return undefined;
  }
}

function writeStorage(storage: Storage, key: string, value: string) {
  try {
    storage.setItem(key, value);
  } catch {
    // Safari private mode and strict privacy settings can block storage access.
  }
}

function createNumericIdentifier() {
  if (typeof window !== "undefined" && window.crypto?.getRandomValues) {
    const random = new Uint32Array(1);
    window.crypto.getRandomValues(random);
    return `${Date.now()}.${random[0]}`;
  }

  return `${Date.now()}.${Math.floor(Math.random() * 1_000_000_000)}`;
}

function getGaClientIdFromCookie() {
  if (typeof document === "undefined") {
    return undefined;
  }

  const gaCookie = document.cookie
    .split(";")
    .map((value) => value.trim())
    .find((value) => value.startsWith("_ga="))
    ?.slice(4);

  if (!gaCookie) {
    return undefined;
  }

  const parts = gaCookie.split(".");
  return parts.length >= 4 ? `${parts[2]}.${parts[3]}` : undefined;
}

function getOrCreateClientId() {
  const cookieClientId = getGaClientIdFromCookie();

  if (cookieClientId) {
    return cookieClientId;
  }

  const stored = readStorage(window.localStorage, CLIENT_ID_STORAGE_KEY);
  if (stored) {
    return stored;
  }

  const created = createNumericIdentifier();
  writeStorage(window.localStorage, CLIENT_ID_STORAGE_KEY, created);
  return created;
}

function getOrCreateSessionId() {
  const stored = readStorage(window.sessionStorage, SESSION_ID_STORAGE_KEY);
  if (stored) {
    return stored;
  }

  const created = String(Math.floor(Date.now() / 1000));
  writeStorage(window.sessionStorage, SESSION_ID_STORAGE_KEY, created);
  return created;
}

function inferFunnelStep(area: TrackingPayload["area"]) {
  if (
    area === "post_primary_cta" ||
    area === "post_sticky_offer" ||
    area === "category_offer"
  ) {
    return "decision";
  }

  if (area === "offer_banner" || area === "post_diagnosis_offer") {
    return "consider";
  }

  return "discover";
}

export function getClickedAffiliateStorageKey(path: string) {
  return `${CLICKED_AFFILIATE_PATH_PREFIX}${path}`;
}

export function hasClickedAffiliateOnPath(path: string) {
  if (typeof window === "undefined") {
    return false;
  }

  return (
    readStorage(
      window.sessionStorage,
      getClickedAffiliateStorageKey(path),
    ) === "1"
  );
}

export function markAffiliateClickOnPath(path: string) {
  if (typeof window === "undefined") {
    return;
  }

  writeStorage(
    window.sessionStorage,
    getClickedAffiliateStorageKey(path),
    "1",
  );

  window.dispatchEvent(
    new CustomEvent<AffiliateClickEventDetail>(AFFILIATE_CLICK_EVENT_NAME, {
      detail: { path },
    }),
  );
}

export function sendTrackingEvent(payload: TrackingPayload) {
  if (typeof window === "undefined") {
    return;
  }

  const eventPayload: TrackingPayload = {
    ...payload,
    eventType: payload.eventType ?? "click",
    funnelStep: payload.funnelStep ?? inferFunnelStep(payload.area),
    segment: payload.segment ?? "balanced",
    experimentId: payload.experimentId ?? DEFAULT_EXPERIMENT_ID,
    path: window.location.pathname,
    pageTitle: document.title,
    timestamp: new Date().toISOString(),
    clientId: getOrCreateClientId(),
    sessionId: getOrCreateSessionId(),
    engagementTimeMsec:
      payload.engagementTimeMsec ?? DEFAULT_ENGAGEMENT_TIME_MSEC,
  };
  const body = JSON.stringify(eventPayload);

  if (navigator.sendBeacon) {
    const delivered = navigator.sendBeacon(
      "/api/track-click",
      new Blob([body], { type: "application/json" }),
    );

    if (delivered) {
      return;
    }
  }

  void fetch("/api/track-click", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body,
    keepalive: true,
  }).catch(() => undefined);
}
