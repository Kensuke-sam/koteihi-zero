import { describe, expect, it } from "vitest";
import {
  affiliateOffers,
  getFeaturedOffersForCategory,
  getFeaturedOffersForPost,
  getHomeRankingOffers,
  getHomeSprintOffers,
  getHomeStickyOffer,
  getOfferRevenueScore,
} from "@/lib/offers";

describe("offers scoring", () => {
  it("sorts home ranking by score desc", () => {
    const ranking = getHomeRankingOffers();

    expect(ranking.length).toBeGreaterThan(0);
    for (let index = 1; index < ranking.length; index += 1) {
      expect(ranking[index - 1].score).toBeGreaterThanOrEqual(ranking[index].score);
      expect(ranking[index - 1].status).toBe("active");
    }
  });

  it("returns a higher score for stronger EPC/approval combos", () => {
    const baseline = getOfferRevenueScore({
      annualValue: "5,000円",
      epc: 80,
      approvalRate: 0.6,
    });
    const stronger = getOfferRevenueScore({
      annualValue: "20,000円",
      epc: 220,
      approvalRate: 0.8,
    });

    expect(stronger).toBeGreaterThan(baseline);
  });
});

describe("offers segment routing", () => {
  it("prioritizes utility offers when utility segment is selected", () => {
    const post = {
      slug: "tsushinhi-minaoshi-start-guide",
      category: "固定費削減",
      moneyTopic: "通信費",
    } as const;
    const offers = getFeaturedOffersForPost(post, "utility_first", 2);

    expect(offers.length).toBeGreaterThan(0);
    expect(["gas-window", "arcana-energy", "docomo-denki"]).toContain(offers[0].id);
  });

  it("excludes paused offers from selection", () => {
    const pausedOfferIds = affiliateOffers
      .filter((offer) => offer.status === "paused")
      .map((offer) => offer.id);
    const post = {
      slug: "kakuyasu-sim-dti-bbexcite-guide",
      category: "格安SIM",
      moneyTopic: "通信費",
    } as const;
    const offers = getFeaturedOffersForPost(post, "balanced", 5);

    pausedOfferIds.forEach((id) => {
      expect(offers.some((offer) => offer.id === id)).toBe(false);
    });
  });
});

describe("offers monetization policy", () => {
  const investmentOfferIds = new Set(["dmm-fx", "dmm-kabu"]);

  it("excludes investment offers from global slots", () => {
    const ranking = getHomeRankingOffers();
    const sprint = getHomeSprintOffers(5);
    const sticky = getHomeStickyOffer();

    [...ranking, ...sprint, ...(sticky ? [sticky] : [])].forEach((offer) => {
      expect(investmentOfferIds.has(offer.id)).toBe(false);
    });
  });

  it("prioritizes approval-rate threshold for global ranking", () => {
    const ranking = getHomeRankingOffers();

    expect(ranking.length).toBeGreaterThan(0);
    ranking.forEach((offer) => {
      expect(offer.approvalRate).toBeGreaterThanOrEqual(0.55);
    });
  });

  it("allows investment offers only in investment theme contexts", () => {
    const fixedCostPost = {
      slug: "koteihi-minaoshi-zenmap",
      category: "固定費削減",
      moneyTopic: "支払い導線",
    } as const;
    const investmentPost = {
      slug: "koteihi-go-invest-start-guide",
      category: "投資",
      moneyTopic: "投資",
    } as const;
    const fixedCostCategoryOffers = getFeaturedOffersForCategory("固定費削減", 5);
    const investmentCategoryOffers = getFeaturedOffersForCategory("投資", 5);
    const fixedCostPostOffers = getFeaturedOffersForPost(fixedCostPost, "balanced", 5);
    const investmentPostOffers = getFeaturedOffersForPost(
      investmentPost,
      "balanced",
      5,
    );

    [...fixedCostCategoryOffers, ...fixedCostPostOffers].forEach((offer) => {
      expect(investmentOfferIds.has(offer.id)).toBe(false);
    });

    expect(
      [...investmentCategoryOffers, ...investmentPostOffers].some((offer) =>
        investmentOfferIds.has(offer.id),
      ),
    ).toBe(true);
  });
});
