import { NextResponse } from "next/server";
import {
  buildGa4AffiliateClickRequest,
  getGa4MeasurementConfigFromEnv,
  getGa4MeasurementUrl,
  normalizeTrackClickPayload,
  type TrackingPayload,
} from "@/lib/track-click";
import { BASE_URL } from "@/lib/constants";

const MAX_TRACKING_BODY_BYTES = 8_192;
const TRUSTED_TRACKING_HOSTS = new Set([
  new URL(BASE_URL).host,
  "localhost:3000",
  "127.0.0.1:3000",
]);

function hasJsonContentType(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  return contentType.toLowerCase().includes("application/json");
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isTrustedTrackingRequest(request: Request) {
  const headersToCheck = ["origin", "referer"] as const;

  for (const headerName of headersToCheck) {
    const headerValue = request.headers.get(headerName);

    if (!headerValue) {
      continue;
    }

    try {
      const url = new URL(headerValue);

      if (!TRUSTED_TRACKING_HOSTS.has(url.host)) {
        return false;
      }
    } catch {
      return false;
    }
  }

  return true;
}

async function sendToGa4(payload: ReturnType<typeof normalizeTrackClickPayload>) {
  if (!payload) {
    return false;
  }

  const config = getGa4MeasurementConfigFromEnv();
  if (!config) {
    return false;
  }

  const ga4Payload = buildGa4AffiliateClickRequest(payload);
  if (!ga4Payload) {
    return false;
  }

  try {
    const response = await fetch(getGa4MeasurementUrl(config), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(ga4Payload),
    });

    if (!response.ok) {
      console.warn(`GA4 delivery failed with status ${response.status}.`);
      return false;
    }

    return true;
  } catch (error) {
    console.error("GA4 delivery failed.", error);
    return false;
  }
}

export async function POST(request: Request) {
  if (!hasJsonContentType(request)) {
    return NextResponse.json(
      { ok: false, error: "unsupported_media_type" },
      { status: 415 },
    );
  }

  if (!isTrustedTrackingRequest(request)) {
    return NextResponse.json(
      { ok: false, error: "untrusted_origin" },
      { status: 403 },
    );
  }

  let payload: Partial<TrackingPayload>;

  try {
    const rawBody = await request.text();

    if (!rawBody || new TextEncoder().encode(rawBody).length > MAX_TRACKING_BODY_BYTES) {
      return NextResponse.json(
        { ok: false, error: "payload_too_large" },
        { status: 413 },
      );
    }

    const parsed = JSON.parse(rawBody) as unknown;

    if (!isRecord(parsed)) {
      throw new Error("Tracking payload must be an object.");
    }

    payload = parsed as Partial<TrackingPayload>;
  } catch {
    return NextResponse.json(
      { ok: false, error: "invalid_json" },
      { status: 400 },
    );
  }

  const normalizedPayload = normalizeTrackClickPayload(payload);

  if (!normalizedPayload) {
    return NextResponse.json(
      { ok: false, error: "invalid_fields" },
      { status: 400 },
    );
  }

  const delivered = await sendToGa4(normalizedPayload);

  console.info(
    JSON.stringify({
      type: "affiliate_click",
      delivered,
      ...normalizedPayload,
    }),
  );

  return NextResponse.json({ ok: true, delivered });
}
