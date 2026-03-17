import { NextResponse } from "next/server";

type TrackClickPayload = {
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

  console.info(
    JSON.stringify({
      type: "affiliate_click",
      ...payload,
    }),
  );

  return NextResponse.json({ ok: true });
}
