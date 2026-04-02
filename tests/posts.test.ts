import { describe, expect, it } from "vitest";
import { articleTypePriority, posts } from "@/lib/posts";

describe("posts ordering", () => {
  it("keeps posts sorted by date desc, then article stage", () => {
    for (let index = 1; index < posts.length; index += 1) {
      const previous = posts[index - 1];
      const current = posts[index];

      if (previous.date === current.date) {
        expect(
          articleTypePriority[previous.articleType],
          `${previous.slug} should not come after ${current.slug}`,
        ).toBeLessThanOrEqual(articleTypePriority[current.articleType]);
        continue;
      }

      expect(
        previous.date.localeCompare(current.date),
        `${previous.slug} should not come after ${current.slug}`,
      ).toBeGreaterThanOrEqual(0);
    }
  });
});
