import { NextResponse } from "next/server";

function isValidDestination(destination: string | undefined): boolean {
  if (!destination) return false;
  if (destination.startsWith("/")) return true;

  try {
    const url = new URL(destination);
    return url.protocol === "https:";
  } catch {
    return false;
  }
}

type TrackClickPayload = {
  eventName?: string;
  area?: string;
  label?: string;
  destination?: string;
  offerId?: string;
  offerName?: string;
  categoryLabel?: string;
  postSlug?: string;
  articleType?: string;
  rank?: number;
  variant?: string;
  path?: string;
  timestamp?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmContent?: string;
  utmTerm?: string;
  referrerHost?: string;
  landingPath?: string;
  firstSeenAt?: string;
};

export async function POST(request: Request) {
  let payload: TrackClickPayload;

  try {
    payload = (await request.json()) as TrackClickPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "invalid_json" },
      { status: 400 },
    );
  }

  if (!payload.area || !payload.label || !payload.destination) {
    return NextResponse.json(
      { ok: false, error: "missing_fields" },
      { status: 400 },
    );
  }

  if (!isValidDestination(payload.destination)) {
    return NextResponse.json(
      { ok: false, error: "invalid_destination" },
      { status: 400 },
    );
  }

  console.info(
    JSON.stringify({
      type: payload.eventName ?? "affiliate_click",
      ...payload,
    }),
  );

  return NextResponse.json({ ok: true });
}
