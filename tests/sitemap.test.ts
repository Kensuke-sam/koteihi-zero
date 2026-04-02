import { describe, expect, it } from "vitest";
import sitemap from "@/app/sitemap";

function toIso(value: string | Date | undefined) {
  if (!value) {
    return undefined;
  }

  return (value instanceof Date ? value : new Date(value)).toISOString();
}

describe("sitemap", () => {
  it("includes the about page", () => {
    const paths = new Set(
      sitemap().map((entry) => new URL(entry.url).pathname),
    );

    expect(paths.has("/about")).toBe(true);
  });

  it("includes the start page", () => {
    const paths = new Set(
      sitemap().map((entry) => new URL(entry.url).pathname),
    );

    expect(paths.has("/start")).toBe(true);
  });

  it("uses the latest post/policy/about update for root and category lastModified", () => {
    const entries = sitemap();
    const rootEntry = entries.find((entry) => new URL(entry.url).pathname === "/");

    expect(rootEntry).toBeDefined();

    const sourceEntries = entries.filter((entry) => {
      const path = new URL(entry.url).pathname;
      return (
        path === "/about" ||
        path === "/start" ||
        path === "/privacy" ||
        path.startsWith("/posts/")
      );
    });
    const expectedLatestIso = sourceEntries
      .map((entry) => toIso(entry.lastModified))
      .filter((value): value is string => Boolean(value))
      .sort()
      .at(-1);

    expect(toIso(rootEntry?.lastModified)).toBe(expectedLatestIso);

    const categoryEntries = entries.filter((entry) =>
      new URL(entry.url).pathname.startsWith("/categories/"),
    );
    for (const categoryEntry of categoryEntries) {
      expect(toIso(categoryEntry.lastModified)).toBe(expectedLatestIso);
    }
  });
});
