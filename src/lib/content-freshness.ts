import type { Post } from "@/lib/posts";

export type FreshnessStatus = "overdue" | "due_soon" | "fresh";

export type FreshnessRow = {
  slug: string;
  title: string;
  updatedAt: string;
  refreshCycleDays: number;
  nextReviewDate: string;
  status: FreshnessStatus;
  daysUntilDue: number;
};

const DAY_IN_MS = 24 * 60 * 60 * 1000;

function parseIsoDate(date: string) {
  const [year, month, day] = date.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day));
}

function formatIsoDate(date: Date) {
  return [
    date.getUTCFullYear(),
    String(date.getUTCMonth() + 1).padStart(2, "0"),
    String(date.getUTCDate()).padStart(2, "0"),
  ].join("-");
}

export function addDaysToIsoDate(date: string, days: number) {
  const next = parseIsoDate(date);
  next.setUTCDate(next.getUTCDate() + days);
  return formatIsoDate(next);
}

export function differenceInIsoDays(from: string, to: string) {
  const diff = parseIsoDate(to).getTime() - parseIsoDate(from).getTime();
  return Math.round(diff / DAY_IN_MS);
}

export function buildFreshnessRows(
  posts: Post[],
  referenceDate: string,
  dueSoonDays: number,
): FreshnessRow[] {
  return posts
    .map((post) => {
      const nextReviewDate = addDaysToIsoDate(post.date, post.refreshCycleDays);
      const daysUntilDue = differenceInIsoDays(referenceDate, nextReviewDate);
      const status: FreshnessStatus =
        daysUntilDue < 0
          ? "overdue"
          : daysUntilDue <= dueSoonDays
            ? "due_soon"
            : "fresh";

      return {
        slug: post.slug,
        title: post.title,
        updatedAt: post.date,
        refreshCycleDays: post.refreshCycleDays,
        nextReviewDate,
        status,
        daysUntilDue,
      };
    })
    .sort((left, right) => {
      const statusWeight: Record<FreshnessStatus, number> = {
        overdue: 0,
        due_soon: 1,
        fresh: 2,
      };

      return (
        statusWeight[left.status] - statusWeight[right.status] ||
        left.daysUntilDue - right.daysUntilDue ||
        left.slug.localeCompare(right.slug, "ja")
      );
    });
}
