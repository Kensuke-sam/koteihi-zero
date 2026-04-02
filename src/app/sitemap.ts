import type { MetadataRoute } from "next";
import { categories } from "@/lib/categories";
import { BASE_URL } from "@/lib/constants";
import { posts } from "@/lib/posts";
import { parseSiteDate } from "@/lib/site-date";

const PRIVACY_UPDATED_AT = "2026-03-06";
const ABOUT_UPDATED_AT = "2026-04-01";
const START_UPDATED_AT = "2026-04-03";

function getLatestSiteUpdate() {
  const dates = posts.map((post) => post.date);
  dates.push(ABOUT_UPDATED_AT);
  dates.push(PRIVACY_UPDATED_AT);
  dates.push(START_UPDATED_AT);
  return dates.sort().at(-1) ?? PRIVACY_UPDATED_AT;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const latestSiteUpdate = getLatestSiteUpdate();
  const postEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${BASE_URL}/posts/${post.slug}`,
    lastModified: parseSiteDate(post.date),
    changeFrequency: "weekly",
    priority: 0.8,
  }));
  const usedCategoryLabels = new Set(posts.map((post) => post.category));
  const categoryEntries: MetadataRoute.Sitemap = categories
    .filter(
      (category) => category.slug !== "all" && usedCategoryLabels.has(category.label),
    )
    .map((category) => ({
      url: `${BASE_URL}/categories/${category.slug}`,
      lastModified: parseSiteDate(latestSiteUpdate),
      changeFrequency: "weekly",
      priority: 0.7,
    }));

  return [
    {
      url: BASE_URL,
      lastModified: parseSiteDate(latestSiteUpdate),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${BASE_URL}/about`,
      lastModified: parseSiteDate(ABOUT_UPDATED_AT),
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/start`,
      lastModified: parseSiteDate(START_UPDATED_AT),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/privacy`,
      lastModified: parseSiteDate(PRIVACY_UPDATED_AT),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    ...categoryEntries,
    ...postEntries,
  ];
}
