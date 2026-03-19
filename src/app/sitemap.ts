import type { MetadataRoute } from "next";
import { categories } from "@/lib/categories";
import { BASE_URL } from "@/lib/constants";
import { posts } from "@/lib/posts";
const PRIVACY_UPDATED_AT = "2026-03-06";

function getLatestSiteUpdate() {
  const dates = posts.map((post) => post.date);
  dates.push(PRIVACY_UPDATED_AT);
  return dates.sort().at(-1) ?? PRIVACY_UPDATED_AT;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const latestSiteUpdate = getLatestSiteUpdate();
  const postEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${BASE_URL}/posts/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: post.articleType === "申込前記事" ? "weekly" : "monthly",
    priority:
      post.articleType === "申込前記事"
        ? 0.9
        : post.articleType === "比較記事"
          ? 0.85
          : 0.8,
  }));
  const usedCategoryLabels = new Set(posts.map((post) => post.category));
  const categoryEntries: MetadataRoute.Sitemap = categories
    .filter(
      (category) => category.slug !== "all" && usedCategoryLabels.has(category.label),
    )
    .map((category) => ({
      url: `${BASE_URL}/categories/${category.slug}`,
      lastModified: new Date(latestSiteUpdate),
      changeFrequency: "weekly",
      priority: 0.7,
    }));

  return [
    {
      url: BASE_URL,
      lastModified: new Date(latestSiteUpdate),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${BASE_URL}/start`,
      lastModified: new Date(latestSiteUpdate),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/privacy`,
      lastModified: new Date(PRIVACY_UPDATED_AT),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    ...categoryEntries,
    ...postEntries,
  ];
}
