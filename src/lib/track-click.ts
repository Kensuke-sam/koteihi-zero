import { BASE_URL } from "@/lib/constants";

export const TRACKING_AREAS = [
  "home_ranking",
  "home_offer_sprint",
  "home_sticky_offer",
  "home_diagnosis_offer",
  "post_card_offer",
  "post_sticky_offer",
  "post_diagnosis_offer",
  "post_primary_cta",
  "category_offer",
  "offer_banner",
  "post_exit",
] as const;

export type TrackingArea = (typeof TRACKING_AREAS)[number];
export type TrackingVariant = "primary" | "secondary" | "sticky";
export const TRACKING_EVENT_TYPES = [
  "click",
  "impression",
  "exit",
] as const;
export type TrackingEventType = (typeof TRACKING_EVENT_TYPES)[number];
export const TRACKING_FUNNEL_STEPS = [
  "discover",
  "consider",
  "decision",
  "recover",
] as const;
export type TrackingFunnelStep = (typeof TRACKING_FUNNEL_STEPS)[number];

const trackingAreas = new Set<string>(TRACKING_AREAS);
const trackingVariants = new Set<TrackingVariant>([
  "primary",
  "secondary",
  "sticky",
]);
const trackingEventTypes = new Set<TrackingEventType>(TRACKING_EVENT_TYPES);
const trackingFunnelSteps = new Set<TrackingFunnelStep>(TRACKING_FUNNEL_STEPS);

export type TrackingPayload = {
  area: TrackingArea;
  slotId: string;
  label: string;
  destination: string;
  eventType?: TrackingEventType;
  offerId?: string;
  offerName?: string;
  categoryLabel?: string;
  postSlug?: string;
  articleType?: string;
  rank?: number;
  variant?: TrackingVariant;
  funnelStep?: TrackingFunnelStep;
  segment?: string;
  experimentId?: string;
  path?: string;
  pageTitle?: string;
  timestamp?: string;
  clientId?: string;
  sessionId?: string;
  engagementTimeMsec?: number;
  maxScrollDepth?: number;
  clickedAnyAffiliate?: boolean;
  timeOnPageSec?: number;
};

export type NormalizedTrackClickPayload = {
  area: string;
  slotId: string;
  label: string;
  destination: string;
  eventType: TrackingEventType;
  offerId?: string;
  offerName?: string;
  categoryLabel?: string;
  postSlug?: string;
  articleType?: string;
  rank?: number;
  variant?: string;
  funnelStep?: string;
  segment?: string;
  experimentId?: string;
  path?: string;
  pageTitle?: string;
  timestamp?: string;
  clientId?: string;
  sessionId?: string;
  engagementTimeMsec?: number;
  maxScrollDepth?: number;
  clickedAnyAffiliate?: boolean;
  timeOnPageSec?: number;
};

export type Ga4MeasurementConfig = {
  measurementId: string;
  apiSecret: string;
  endpoint?: string;
};

const MAX_TEXT_LENGTH = 160;
const MAX_PATH_LENGTH = 256;
const MAX_URL_LENGTH = 2048;
const MAX_EVENT_PARAM_LENGTH = 100;
const MAX_SLOT_ID_LENGTH = 64;
const DEFAULT_ENGAGEMENT_TIME_MSEC = 100;

function sanitizeText(
  value: string | undefined,
  maxLength = MAX_TEXT_LENGTH,
) {
  if (typeof value !== "string") {
    return undefined;
  }

  const normalized = value.trim().replace(/\s+/g, " ");
  return normalized ? normalized.slice(0, maxLength) : undefined;
}

function sanitizeTrackingArea(value: string | undefined) {
  const area = sanitizeText(value, MAX_EVENT_PARAM_LENGTH);
  return area && trackingAreas.has(area) ? area : undefined;
}

function sanitizeSlotId(value: string | undefined) {
  const slotId = sanitizeText(value, MAX_SLOT_ID_LENGTH);
  if (!slotId) {
    return undefined;
  }

  const normalized = slotId.toLowerCase().replace(/[^a-z0-9_-]/g, "_");
  return normalized || undefined;
}

function sanitizeNumber(value: number | undefined) {
  return typeof value === "number" && Number.isInteger(value) && value > 0
    ? value
    : undefined;
}

function sanitizePath(value: string | undefined) {
  const path = sanitizeText(value, MAX_PATH_LENGTH);

  if (!path || !path.startsWith("/")) {
    return undefined;
  }

  return path;
}

function sanitizeDestination(value: string | undefined) {
  const destination = sanitizeText(value, MAX_URL_LENGTH);

  if (!destination) {
    return undefined;
  }

  if (destination.startsWith("/")) {
    return destination;
  }

  try {
    const url = new URL(destination);
    return url.protocol === "http:" || url.protocol === "https:"
      ? url.toString()
      : undefined;
  } catch {
    return undefined;
  }
}

function sanitizeTimestamp(value: string | undefined) {
  if (typeof value !== "string") {
    return undefined;
  }

  const timestamp = new Date(value);
  return Number.isNaN(timestamp.getTime())
    ? undefined
    : timestamp.toISOString();
}

function sanitizeClientId(value: string | undefined) {
  const clientId = sanitizeText(value, 64);
  return clientId && /^\d+\.\d+$/.test(clientId) ? clientId : undefined;
}

function sanitizeSessionId(value: string | undefined) {
  const sessionId = sanitizeText(value, 32)?.replace(/\D/g, "");
  return sessionId ? sessionId.slice(0, 18) : undefined;
}

function sanitizeEngagementTime(value: number | undefined) {
  const normalized = sanitizeNumber(value);

  if (!normalized) {
    return DEFAULT_ENGAGEMENT_TIME_MSEC;
  }

  return Math.min(normalized, 60_000);
}

function truncateEventParam(value: string | undefined) {
  return sanitizeText(value, MAX_EVENT_PARAM_LENGTH);
}

function sanitizeTrackingVariant(value: string | undefined) {
  const variant = sanitizeText(value, MAX_EVENT_PARAM_LENGTH);
  return variant && trackingVariants.has(variant as TrackingVariant)
    ? variant
    : undefined;
}

function sanitizeTrackingEventType(
  value: string | undefined,
): TrackingEventType | undefined {
  const eventType = sanitizeText(value, MAX_EVENT_PARAM_LENGTH);
  return eventType && trackingEventTypes.has(eventType as TrackingEventType)
    ? (eventType as TrackingEventType)
    : undefined;
}

function sanitizeFunnelStep(value: string | undefined) {
  const funnelStep = sanitizeText(value, MAX_EVENT_PARAM_LENGTH);
  return funnelStep && trackingFunnelSteps.has(funnelStep as TrackingFunnelStep)
    ? funnelStep
    : undefined;
}

function sanitizeSegment(value: string | undefined) {
  const segment = sanitizeText(value, MAX_EVENT_PARAM_LENGTH);
  if (!segment) {
    return undefined;
  }

  const normalized = segment.toLowerCase().replace(/[^a-z0-9_-]/g, "_");
  return normalized || undefined;
}

function sanitizeExperimentId(value: string | undefined) {
  const experimentId = sanitizeText(value, MAX_EVENT_PARAM_LENGTH);
  if (!experimentId) {
    return undefined;
  }

  const normalized = experimentId.toLowerCase().replace(/[^a-z0-9_.-]/g, "_");
  return normalized || undefined;
}

function sanitizeScrollDepth(value: number | undefined) {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    return undefined;
  }

  const rounded = Math.round(value);
  if (rounded < 0 || rounded > 100) {
    return undefined;
  }

  return rounded;
}

function sanitizeBoolean(value: boolean | undefined) {
  return typeof value === "boolean" ? value : undefined;
}

function sanitizeTimeOnPageSeconds(value: number | undefined) {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    return undefined;
  }

  const rounded = Math.round(value);
  if (rounded < 0 || rounded > 86_400) {
    return undefined;
  }

  return rounded;
}

function normalizeMeasurementId(value: string | undefined) {
  const measurementId = value?.trim().replace(/[^a-zA-Z0-9-_]/g, "");
  return measurementId || undefined;
}

function normalizeApiSecret(value: string | undefined) {
  const apiSecret = value?.trim();
  return apiSecret ? apiSecret : undefined;
}

function toTimestampMicros(timestamp: string | undefined) {
  if (!timestamp) {
    return undefined;
  }

  const unixMillis = Date.parse(timestamp);
  return Number.isNaN(unixMillis) ? undefined : unixMillis * 1000;
}

function compactRecord<T extends Record<string, unknown>>(record: T) {
  return Object.fromEntries(
    Object.entries(record).filter(([, value]) => value !== undefined),
  );
}

function getDestinationParts(destination: string) {
  if (destination.startsWith("/")) {
    return {
      host: "internal",
      path: destination,
    };
  }

  try {
    const url = new URL(destination);
    return {
      host: url.hostname,
      path: `${url.pathname}${url.search}`,
    };
  } catch {
    return {
      host: "unknown",
      path: destination,
    };
  }
}

export function normalizeTrackClickPayload(
  payload: Partial<TrackingPayload>,
): NormalizedTrackClickPayload | null {
  const normalizedPayload = {
    area: sanitizeTrackingArea(payload.area),
    slotId: sanitizeSlotId(payload.slotId),
    label: sanitizeText(payload.label),
    destination: sanitizeDestination(payload.destination),
    eventType: sanitizeTrackingEventType(payload.eventType ?? "click"),
    offerId: sanitizeText(payload.offerId),
    offerName: sanitizeText(payload.offerName),
    categoryLabel: sanitizeText(payload.categoryLabel),
    postSlug: sanitizeText(payload.postSlug),
    articleType: sanitizeText(payload.articleType),
    rank: sanitizeNumber(payload.rank),
    variant: sanitizeTrackingVariant(payload.variant),
    funnelStep: sanitizeFunnelStep(payload.funnelStep),
    segment: sanitizeSegment(payload.segment),
    experimentId: sanitizeExperimentId(payload.experimentId),
    path: sanitizePath(payload.path),
    pageTitle: sanitizeText(payload.pageTitle),
    timestamp: sanitizeTimestamp(payload.timestamp),
    clientId: sanitizeClientId(payload.clientId),
    sessionId: sanitizeSessionId(payload.sessionId),
    engagementTimeMsec: sanitizeEngagementTime(payload.engagementTimeMsec),
    maxScrollDepth: sanitizeScrollDepth(payload.maxScrollDepth),
    clickedAnyAffiliate: sanitizeBoolean(payload.clickedAnyAffiliate),
    timeOnPageSec: sanitizeTimeOnPageSeconds(payload.timeOnPageSec),
  };

  if (
    !normalizedPayload.area ||
    !normalizedPayload.slotId ||
    !normalizedPayload.label ||
    !normalizedPayload.eventType ||
    !normalizedPayload.destination ||
    (payload.variant !== undefined && !normalizedPayload.variant) ||
    (payload.funnelStep !== undefined && !normalizedPayload.funnelStep) ||
    (payload.segment !== undefined && !normalizedPayload.segment) ||
    (payload.experimentId !== undefined && !normalizedPayload.experimentId) ||
    (payload.maxScrollDepth !== undefined &&
      normalizedPayload.maxScrollDepth === undefined) ||
    (payload.clickedAnyAffiliate !== undefined &&
      normalizedPayload.clickedAnyAffiliate === undefined) ||
    (payload.timeOnPageSec !== undefined &&
      normalizedPayload.timeOnPageSec === undefined)
  ) {
    return null;
  }

  if (
    normalizedPayload.eventType === "exit" &&
    (normalizedPayload.maxScrollDepth === undefined ||
      normalizedPayload.clickedAnyAffiliate === undefined ||
      normalizedPayload.timeOnPageSec === undefined)
  ) {
    return null;
  }

  return {
    ...normalizedPayload,
    area: normalizedPayload.area,
    slotId: normalizedPayload.slotId,
    label: normalizedPayload.label,
    eventType: normalizedPayload.eventType,
    destination: normalizedPayload.destination,
  };
}

export function getGa4MeasurementConfigFromEnv(
  env: NodeJS.ProcessEnv = process.env,
): Ga4MeasurementConfig | null {
  const measurementId = normalizeMeasurementId(env.NEXT_PUBLIC_GA_MEASUREMENT_ID);
  const apiSecret = normalizeApiSecret(env.GA4_API_SECRET);

  if (!measurementId || !apiSecret) {
    return null;
  }

  return {
    measurementId,
    apiSecret,
  };
}

export function getGa4MeasurementUrl(config: Ga4MeasurementConfig) {
  const endpoint = config.endpoint ?? "https://www.google-analytics.com/mp/collect";
  const url = new URL(endpoint);
  url.searchParams.set("measurement_id", config.measurementId);
  url.searchParams.set("api_secret", config.apiSecret);
  return url.toString();
}

export function buildGa4AffiliateClickRequest(
  payload: NormalizedTrackClickPayload,
) {
  if (!payload.clientId) {
    return null;
  }

  const sessionId = Number(payload.sessionId ?? `${Math.floor(Date.now() / 1000)}`);
  const destination = getDestinationParts(payload.destination);
  const pagePath = payload.path ?? "/";
  const gaEventNameByType: Record<TrackingEventType, string> = {
    click: "affiliate_click",
    impression: "affiliate_impression",
    exit: "affiliate_exit",
  };
  const eventType = sanitizeTrackingEventType(payload.eventType) ?? "click";

  return compactRecord({
    client_id: payload.clientId,
    timestamp_micros: toTimestampMicros(payload.timestamp),
    events: [
      {
        name: gaEventNameByType[eventType],
        params: compactRecord({
          session_id: Number.isFinite(sessionId) ? sessionId : undefined,
          engagement_time_msec:
            payload.engagementTimeMsec ?? DEFAULT_ENGAGEMENT_TIME_MSEC,
          event_type: truncateEventParam(payload.eventType),
          area: truncateEventParam(payload.area),
          slot_id: truncateEventParam(payload.slotId),
          link_label: truncateEventParam(payload.label),
          destination_host: truncateEventParam(destination.host),
          destination_path: truncateEventParam(destination.path),
          page_path: truncateEventParam(pagePath),
          page_title: truncateEventParam(payload.pageTitle),
          offer_id: truncateEventParam(payload.offerId),
          offer_name: truncateEventParam(payload.offerName),
          category_label: truncateEventParam(payload.categoryLabel),
          post_slug: truncateEventParam(payload.postSlug),
          article_type: truncateEventParam(payload.articleType),
          variant: truncateEventParam(payload.variant),
          funnel_step: truncateEventParam(payload.funnelStep),
          segment: truncateEventParam(payload.segment),
          experiment_id: truncateEventParam(payload.experimentId),
          rank: payload.rank,
          max_scroll_depth: payload.maxScrollDepth,
          clicked_any_affiliate:
            payload.clickedAnyAffiliate === undefined
              ? undefined
              : payload.clickedAnyAffiliate
                ? 1
                : 0,
          time_on_page_sec: payload.timeOnPageSec,
          page_location: truncateEventParam(`${BASE_URL}${pagePath}`),
        }),
      },
    ],
  });
}

export type AffiliateTrackingContext = Pick<
  TrackingPayload,
  "slotId" | "postSlug" | "categoryLabel" | "variant" | "funnelStep" | "segment" | "experimentId"
>;

function sanitizeAffiliateParameter(value: string | undefined, maxLength = 48) {
  if (typeof value !== "string" || !value.trim()) {
    return undefined;
  }

  const normalized = value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_-]/g, "_")
    .replace(/_+/g, "_");
  return normalized ? normalized.slice(0, maxLength) : undefined;
}

function isTrackableAffiliateHost(hostname: string) {
  return hostname === "a8.net" || hostname.endsWith(".a8.net");
}

export function buildAffiliateHref(
  baseHref: string,
  trackingContext: AffiliateTrackingContext,
) {
  if (typeof baseHref !== "string" || !baseHref.trim()) {
    return baseHref;
  }

  let parsed: URL;
  try {
    parsed = new URL(baseHref);
  } catch {
    return baseHref;
  }

  if (
    (parsed.protocol !== "https:" && parsed.protocol !== "http:") ||
    !isTrackableAffiliateHost(parsed.hostname)
  ) {
    return parsed.toString();
  }

  const slotId = sanitizeAffiliateParameter(trackingContext.slotId);
  if (!slotId) {
    return parsed.toString();
  }

  parsed.searchParams.set("id1", slotId);

  const contentContext = sanitizeAffiliateParameter(
    trackingContext.postSlug ?? trackingContext.categoryLabel,
  );
  if (contentContext) {
    parsed.searchParams.set("id2", contentContext);
  }

  const journeyContext = sanitizeAffiliateParameter(
    [
      trackingContext.variant,
      trackingContext.funnelStep,
      trackingContext.segment,
    ]
      .filter(Boolean)
      .join("_"),
  );
  if (journeyContext) {
    parsed.searchParams.set("id3", journeyContext);
  }

  const experimentId = sanitizeAffiliateParameter(trackingContext.experimentId);
  if (experimentId) {
    parsed.searchParams.set("id4", experimentId);
  }

  return parsed.toString();
}
