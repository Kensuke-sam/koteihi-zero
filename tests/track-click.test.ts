import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "@/app/api/track-click/route";
import {
  buildAffiliateHref,
  buildGa4AffiliateClickRequest,
  normalizeTrackClickPayload,
} from "@/lib/track-click";

describe("track click normalization", () => {
  it("rejects invalid destinations", () => {
    const payload = normalizeTrackClickPayload({
      area: "home_ranking",
      slotId: "home_ranking_1",
      label: "bad",
      destination: "javascript:alert(1)",
    });

    expect(payload).toBeNull();
  });

  it("rejects unknown tracking areas and variants", () => {
    expect(
      normalizeTrackClickPayload({
        area: "unknown_area" as never,
        slotId: "home_ranking_1",
        label: "bad",
        destination: "https://example.com",
      }),
    ).toBeNull();

    expect(
      normalizeTrackClickPayload({
        area: "home_ranking",
        slotId: "home_ranking_1",
        label: "bad",
        destination: "https://example.com",
        variant: "unknown" as never,
      }),
    ).toBeNull();
  });

  it("builds a GA4 request when a client id exists", () => {
    const payload = normalizeTrackClickPayload({
      area: "post_primary_cta",
      slotId: "post_intro_primary",
      label: "条件を確認する",
      destination: "https://px.a8.net/svt/ejp?a8mat=test",
      postSlug: "sample-post",
      offerId: "offer-1",
      clientId: "12345.67890",
      sessionId: "1742280000",
      path: "/posts/sample-post",
      pageTitle: "サンプル記事",
      timestamp: "2026-03-18T12:34:56.000Z",
    });

    expect(payload).not.toBeNull();
    expect(buildGa4AffiliateClickRequest(payload!)).toMatchObject({
      client_id: "12345.67890",
      events: [
        {
          name: "affiliate_click",
          params: {
            session_id: 1742280000,
            slot_id: "post_intro_primary",
            offer_id: "offer-1",
            post_slug: "sample-post",
          },
        },
      ],
    });
  });

  it("supports impression and exit event types", () => {
    const impressionPayload = normalizeTrackClickPayload({
      area: "home_ranking",
      slotId: "home_ranking_1",
      label: "表示",
      destination: "https://px.a8.net/svt/ejp?a8mat=test",
      eventType: "impression",
    });
    const exitPayload = normalizeTrackClickPayload({
      area: "post_exit",
      slotId: "post_exit_summary",
      label: "記事離脱",
      destination: "/posts/sample-post",
      eventType: "exit",
      maxScrollDepth: 72,
      clickedAnyAffiliate: false,
      timeOnPageSec: 98,
    });

    expect(impressionPayload?.eventType).toBe("impression");
    expect(exitPayload?.eventType).toBe("exit");
    expect(exitPayload?.maxScrollDepth).toBe(72);
    expect(exitPayload?.clickedAnyAffiliate).toBe(false);
    expect(exitPayload?.timeOnPageSec).toBe(98);
  });

  it("rejects invalid event types and incomplete exit payloads", () => {
    expect(
      normalizeTrackClickPayload({
        area: "home_ranking",
        slotId: "home_ranking_1",
        label: "bad",
        destination: "https://example.com",
        eventType: "unknown" as never,
      }),
    ).toBeNull();

    expect(
      normalizeTrackClickPayload({
        area: "post_exit",
        slotId: "post_exit_summary",
        label: "記事離脱",
        destination: "/posts/sample-post",
        eventType: "exit",
      }),
    ).toBeNull();
  });
});

describe("POST /api/track-click", () => {
  const infoSpy = vi.spyOn(console, "info").mockImplementation(() => undefined);
  const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => undefined);
  const errorSpy = vi.spyOn(console, "error").mockImplementation(() => undefined);

  beforeEach(() => {
    vi.stubEnv("NEXT_PUBLIC_GA_MEASUREMENT_ID", "G-TEST123");
    vi.stubEnv("GA4_API_SECRET", "secret-123");
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.clearAllMocks();
  });

  it("returns 400 for invalid payloads", async () => {
    const response = await POST(
      new Request("http://localhost/api/track-click", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          area: "home_ranking",
          slotId: "home_ranking_1",
          label: "broken",
          destination: "javascript:alert(1)",
        }),
      }),
    );

    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({
      ok: false,
      error: "invalid_fields",
    });
  });

  it("returns 400 for invalid event type payloads", async () => {
    const response = await POST(
      new Request("http://localhost/api/track-click", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          area: "home_ranking",
          slotId: "home_ranking_1",
          label: "broken",
          destination: "https://example.com",
          eventType: "invalid",
        }),
      }),
    );

    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({
      ok: false,
      error: "invalid_fields",
    });
  });

  it("forwards affiliate click events to GA4 when configured", async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(null, { status: 204 }),
    );
    vi.stubGlobal("fetch", fetchMock);

    const response = await POST(
      new Request("http://localhost/api/track-click", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          area: "post_primary_cta",
          slotId: "post_intro_primary",
          label: "条件を確認する",
          destination: "https://px.a8.net/svt/ejp?a8mat=test",
          offerId: "offer-1",
          offerName: "テスト案件",
          categoryLabel: "固定費削減",
          postSlug: "sample-post",
          articleType: "比較記事",
          variant: "primary",
          funnelStep: "decision",
          segment: "balanced",
          rank: 1,
          path: "/posts/sample-post",
          pageTitle: "サンプル記事",
          timestamp: "2026-03-18T12:34:56.000Z",
          clientId: "12345.67890",
          sessionId: "1742280000",
          engagementTimeMsec: 250,
        }),
      }),
    );

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ ok: true, delivered: true });
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock.mock.calls[0]?.[0]).toContain(
      "https://www.google-analytics.com/mp/collect",
    );

    const options = fetchMock.mock.calls[0]?.[1] as RequestInit;
    expect(options.method).toBe("POST");
    expect(JSON.parse(String(options.body))).toMatchObject({
      client_id: "12345.67890",
      events: [
        {
          name: "affiliate_click",
          params: {
            slot_id: "post_intro_primary",
            offer_id: "offer-1",
            article_type: "比較記事",
            page_path: "/posts/sample-post",
          },
        },
      ],
    });
    expect(infoSpy).toHaveBeenCalled();
    expect(warnSpy).not.toHaveBeenCalled();
    expect(errorSpy).not.toHaveBeenCalled();
  });

  it("forwards impression and exit events with event-specific GA4 names", async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(null, { status: 204 }),
    );
    vi.stubGlobal("fetch", fetchMock);

    const impressionResponse = await POST(
      new Request("http://localhost/api/track-click", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          area: "home_offer_sprint",
          slotId: "home_offer_sprint_1",
          label: "表示",
          destination: "https://px.a8.net/svt/ejp?a8mat=test",
          eventType: "impression",
          clientId: "12345.67890",
          sessionId: "1742280000",
        }),
      }),
    );

    const exitResponse = await POST(
      new Request("http://localhost/api/track-click", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          area: "post_exit",
          slotId: "post_exit_summary",
          label: "記事離脱",
          destination: "/posts/sample-post",
          eventType: "exit",
          postSlug: "sample-post",
          articleType: "比較記事",
          categoryLabel: "固定費削減",
          maxScrollDepth: 84,
          clickedAnyAffiliate: true,
          timeOnPageSec: 126,
          clientId: "12345.67890",
          sessionId: "1742280001",
        }),
      }),
    );

    expect(impressionResponse.status).toBe(200);
    expect(exitResponse.status).toBe(200);
    expect(fetchMock).toHaveBeenCalledTimes(2);

    const impressionBody = JSON.parse(
      String((fetchMock.mock.calls[0]?.[1] as RequestInit).body),
    );
    const exitBody = JSON.parse(
      String((fetchMock.mock.calls[1]?.[1] as RequestInit).body),
    );

    expect(impressionBody.events[0].name).toBe("affiliate_impression");
    expect(exitBody.events[0].name).toBe("affiliate_exit");
    expect(exitBody.events[0].params).toMatchObject({
      max_scroll_depth: 84,
      clicked_any_affiliate: 1,
      time_on_page_sec: 126,
    });
  });

  it("returns 415 when content type is not json", async () => {
    const response = await POST(
      new Request("http://localhost/api/track-click", {
        method: "POST",
        headers: {
          "Content-Type": "text/plain",
        },
        body: "plain text",
      }),
    );

    expect(response.status).toBe(415);
    expect(await response.json()).toEqual({
      ok: false,
      error: "unsupported_media_type",
    });
  });

  it("returns 403 for untrusted origins", async () => {
    const response = await POST(
      new Request("http://localhost/api/track-click", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Origin: "https://example.com",
        },
        body: JSON.stringify({
          area: "home_ranking",
          slotId: "home_ranking_1",
          label: "blocked",
          destination: "https://example.com",
        }),
      }),
    );

    expect(response.status).toBe(403);
    expect(await response.json()).toEqual({
      ok: false,
      error: "untrusted_origin",
    });
  });

  it("returns 413 for oversized payloads", async () => {
    const largeLabel = "a".repeat(8_193);
    const response = await POST(
      new Request("http://localhost/api/track-click", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          area: "home_ranking",
          slotId: "home_ranking_1",
          label: largeLabel,
          destination: "https://example.com",
        }),
      }),
    );

    expect(response.status).toBe(413);
    expect(await response.json()).toEqual({
      ok: false,
      error: "payload_too_large",
    });
  });
});

describe("buildAffiliateHref", () => {
  it("appends A8 parameter tracking context", () => {
    const href = buildAffiliateHref(
      "https://px.a8.net/svt/ejp?a8mat=4AZ702+7TM1WY+3SDQ+5YJRM",
      {
        slotId: "post_intro_primary",
        postSlug: "denki-gas-start-guide",
        variant: "primary",
        funnelStep: "decision",
        segment: "utility_first",
        experimentId: "monetize_v2",
      },
    );

    const parsed = new URL(href);
    expect(parsed.searchParams.get("id1")).toBe("post_intro_primary");
    expect(parsed.searchParams.get("id2")).toBe("denki-gas-start-guide");
    expect(parsed.searchParams.get("id3")).toContain("utility_first");
    expect(parsed.searchParams.get("id4")).toBe("monetize_v2");
  });

  it("keeps non-A8 urls unchanged", () => {
    const href = buildAffiliateHref("https://example.com/path", {
      slotId: "home_ranking_1",
    });

    expect(href).toBe("https://example.com/path");
  });
});
