import { describe, expect, it } from "vitest";
import {
  addDaysToIsoDate,
  buildFreshnessRows,
  differenceInIsoDays,
} from "@/lib/content-freshness";
import type { Post } from "@/lib/posts";

describe("content freshness helpers", () => {
  it("adds days without JST/UTC off-by-one drift", () => {
    expect(addDaysToIsoDate("2026-03-13", 30)).toBe("2026-04-12");
    expect(addDaysToIsoDate("2026-12-31", 1)).toBe("2027-01-01");
  });

  it("calculates day differences on date boundaries", () => {
    expect(differenceInIsoDays("2026-04-02", "2026-04-12")).toBe(10);
    expect(differenceInIsoDays("2026-04-12", "2026-04-02")).toBe(-10);
  });

  it("builds due-soon and overdue rows from date-only comparisons", () => {
    const samplePosts: Post[] = [
      {
        slug: "fresh-post",
        title: "Fresh",
        date: "2026-03-13",
        category: "固定費削減",
        excerpt: "fresh",
        content: "<p>fresh</p>",
        articleType: "入口記事",
        moneyTopic: "通信費",
        refreshCycleDays: 30,
      },
      {
        slug: "overdue-post",
        title: "Overdue",
        date: "2026-03-01",
        category: "固定費削減",
        excerpt: "overdue",
        content: "<p>overdue</p>",
        articleType: "比較記事",
        moneyTopic: "通信費",
        refreshCycleDays: 30,
      },
    ];

    const rows = buildFreshnessRows(samplePosts, "2026-04-02", 7);

    expect(rows).toContainEqual(
      expect.objectContaining({
        slug: "fresh-post",
        nextReviewDate: "2026-04-12",
        daysUntilDue: 10,
        status: "fresh",
      }),
    );
    expect(rows).toContainEqual(
      expect.objectContaining({
        slug: "overdue-post",
        nextReviewDate: "2026-03-31",
        daysUntilDue: -2,
        status: "overdue",
      }),
    );
  });
});
