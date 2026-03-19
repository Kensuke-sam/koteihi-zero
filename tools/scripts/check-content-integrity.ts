import { readFile } from "node:fs/promises";
import path from "node:path";

type CategoryDefinition = {
  slug: string;
  label: string;
  description: string;
};

type Post = {
  slug: string;
  title: string;
  date: string;
  category: string;
  excerpt: string;
  content: string;
  articleType: string;
  moneyTopic: string;
  refreshCycleDays: number;
};

type PostAction = {
  label: string;
  href: string;
  description: string;
  providerName?: string;
  external?: boolean;
  affiliate?: boolean;
};

type FAQItem = {
  question: string;
  answer: string;
};

type SearchIntentRoute = {
  label: string;
  headline: string;
  description: string;
  href: string;
  ctaLabel: string;
  stat: string;
  statLabel: string;
};

type MarketSignal = {
  title: string;
  stat: string;
  description: string;
  implication: string;
  href: string;
  ctaLabel: string;
  sourceLabel: string;
  sourceHref: string;
};

type AffiliateOffer = {
  id: string;
  tag: string;
  name: string;
  provider: string;
  keyBenefit: string;
  annualValue: string;
  annualValueLabel: string;
  annualValueNote: string;
  features: string[];
  ctaLabel: string;
  ctaHref: string;
  isExternal: true;
  isAffiliate: true;
};

type SitemapEntry = {
  url: string;
};

type RobotsConfig = {
  sitemap?: string | string[];
};

type PageMetadata = {
  alternates?: {
    canonical?: string | URL | null;
  } | null;
  openGraph?: {
    url?: string | URL | null;
  } | null;
};

type ValidationResult = {
  errors: string[];
  warnings: string[];
  checked: string[];
};

const articleTypes = ["入口記事", "比較記事", "申込前記事"] as const;
const moneyTopics = [
  "支払い導線",
  "通信費",
  "電力・ガス",
  "クレジットカード",
  "投資",
  "サブスク",
  "保険",
  "節約術",
] as const;

function isValidIsoDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const date = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
}

function unwrapModule<T>(module: T): T {
  let current: unknown = module;

  while (current && typeof current === "object") {
    const record = current as Record<string, unknown>;

    if (!("default" in record) || Object.keys(record).length !== 1) {
      break;
    }

    current = record.default;
  }

  return current as T;
}

function findDuplicates(values: string[]) {
  const seen = new Set<string>();
  const duplicates = new Set<string>();

  for (const value of values) {
    if (seen.has(value)) {
      duplicates.add(value);
      continue;
    }

    seen.add(value);
  }

  return [...duplicates].sort();
}

function extractInternalHrefs(content: string) {
  return Array.from(
    new Set(
      [...content.matchAll(/href=(["'])(\/[^"']+)\1/g)].map((match) => match[2]),
    ),
  ).sort();
}

function compareSet(
  label: string,
  actual: Set<string>,
  expected: Set<string>,
  errors: string[],
) {
  const missing = [...expected].filter((value) => !actual.has(value)).sort();
  const extra = [...actual].filter((value) => !expected.has(value)).sort();

  if (missing.length > 0) {
    errors.push(`${label}: missing ${missing.join(", ")}`);
  }

  if (extra.length > 0) {
    errors.push(`${label}: unexpected ${extra.join(", ")}`);
  }
}

function toPath(url: string) {
  return new URL(url).pathname;
}

function toInternalHrefKey(href: string) {
  const url = new URL(href, "https://koteihi-zero.test");
  const pathname = url.pathname === "/" ? "/" : url.pathname.replace(/\/+$/, "");
  return `${pathname}${url.hash}`;
}

function validateMetadataUrl(
  label: string,
  value: string | URL | null | undefined,
  expectedPath: string,
  errors: string[],
) {
  if (!value) {
    errors.push(`${label} is missing`);
    return;
  }

  const url = new URL(String(value), "https://koteihi-zero.com");
  if (url.origin !== "https://koteihi-zero.com") {
    errors.push(`${label} points outside site origin "${url.toString()}"`);
    return;
  }

  if (url.pathname !== expectedPath) {
    errors.push(`${label} points to "${url.pathname}" instead of "${expectedPath}"`);
  }

  if (url.search || url.hash) {
    errors.push(`${label} should not include query or hash "${url.toString()}"`);
  }
}

function validateMetadataPaths(
  label: string,
  metadata: PageMetadata,
  expectedPath: string,
  errors: string[],
) {
  validateMetadataUrl(
    `${label} canonical`,
    metadata.alternates?.canonical,
    expectedPath,
    errors,
  );
  validateMetadataUrl(
    `${label} openGraph.url`,
    metadata.openGraph?.url,
    expectedPath,
    errors,
  );
}

function extractConstExpression(source: string, constName: string) {
  const pattern = new RegExp(
    `(?:export\\s+)?const\\s+${constName}(?::[^=]+)?\\s*=\\s*`,
    "m",
  );
  const match = pattern.exec(source);

  if (!match) {
    return undefined;
  }

  let index = match.index + match[0].length;
  while (/\s/.test(source[index] ?? "")) {
    index += 1;
  }

  const first = source[index];
  if (!first) {
    return undefined;
  }

  if (first === "[" || first === "{") {
    const stack = [first];
    let inString: "'" | '"' | "`" | null = null;
    let escaped = false;

    for (let i = index + 1; i < source.length; i += 1) {
      const char = source[i];

      if (inString) {
        if (escaped) {
          escaped = false;
          continue;
        }

        if (char === "\\") {
          escaped = true;
          continue;
        }

        if (char === inString) {
          inString = null;
        }
        continue;
      }

      if (char === "'" || char === '"' || char === "`") {
        inString = char;
        continue;
      }

      if (char === "[" || char === "{") {
        stack.push(char);
        continue;
      }

      if (char === "]") {
        if (stack.at(-1) === "[") {
          stack.pop();
        }
      }

      if (char === "}") {
        if (stack.at(-1) === "{") {
          stack.pop();
        }
      }

      if (stack.length === 0) {
        return source.slice(index, i + 1);
      }
    }
  }

  const semicolonIndex = source.indexOf(";", index);
  if (semicolonIndex === -1) {
    return undefined;
  }

  return source.slice(index, semicolonIndex).trim();
}

function evaluateLiteral<T>(expression: string | undefined, fallback: T): T {
  if (!expression) {
    return fallback;
  }

  return Function(`"use strict"; return (${expression});`)() as T;
}

async function loadData() {
  const categoriesMod = unwrapModule(await import("../../src/lib/categories")) as unknown as {
    categories: CategoryDefinition[];
    getCategoryByLabel: (label: string) => CategoryDefinition | undefined;
    getCategoryPath: (slug: string) => string;
    getCategorySlug: (label: string) => string;
  };
  const postsMod = unwrapModule(await import("../../src/lib/posts")) as unknown as {
    posts: Post[];
    getPostPrimaryAction: (post: Post) => PostAction | undefined;
  };
  const faqFilePath = path.resolve(
    process.cwd(),
    "src/lib/faq.ts",
  );
  const faqSource = await readFile(faqFilePath, "utf8");
  const faqBySlug = evaluateLiteral<Record<string, FAQItem[]>>(
    extractConstExpression(faqSource, "faqBySlug"),
    {},
  );
  const offersFilePath = path.resolve(
    process.cwd(),
    "src/lib/offers.ts",
  );
  const offersSource = await readFile(offersFilePath, "utf8");
  const affiliateOffers = evaluateLiteral<AffiliateOffer[]>(
    extractConstExpression(offersSource, "affiliateOffers"),
    [],
  );
  const offerIdsByPostSlug = evaluateLiteral<Record<string, string[]>>(
    extractConstExpression(offersSource, "offerIdsByPostSlug"),
    {},
  );
  const offerIdsByCategoryLabel = evaluateLiteral<Record<string, string[]>>(
    extractConstExpression(offersSource, "offerIdsByCategoryLabel"),
    {},
  );
  const homeRankingIds = evaluateLiteral<string[]>(
    extractConstExpression(offersSource, "homeRankingIds"),
    [],
  );
  const homeStickyOfferId = evaluateLiteral<string | undefined>(
    extractConstExpression(offersSource, "homeStickyOfferId"),
    undefined,
  );
  const homeSprintOfferIds = evaluateLiteral<string[]>(
    extractConstExpression(offersSource, "homeSprintOfferIds"),
    [],
  );
  const siteContentMod = unwrapModule(
    await import("../../src/lib/site-content"),
  ) as unknown as {
    searchIntentRoutes: SearchIntentRoute[];
    marketSignals: MarketSignal[];
    homeFaqItems: FAQItem[];
  };
  const sitemapFactory = unwrapModule(
    await import("../../src/app/sitemap"),
  ) as unknown as () => SitemapEntry[];
  const privacyPageMod = unwrapModule(
    await import("../../src/app/privacy/page"),
  ) as unknown as {
    metadata: PageMetadata;
  };
  const robotsFactory = unwrapModule(
    await import("../../src/app/robots"),
  ) as unknown as () => RobotsConfig;
  const categoryPageMod = unwrapModule(
    await import("../../src/app/categories/[slug]/page"),
  ) as unknown as {
    generateStaticParams: () => Promise<Array<{ slug: string }>>;
    generateMetadata: (props: {
      params: Promise<{ slug: string }>;
    }) => Promise<PageMetadata>;
  };
  const postPageMod = unwrapModule(
    await import("../../src/app/posts/[slug]/page"),
  ) as unknown as {
    generateStaticParams: () => Promise<Array<{ slug: string }>>;
    generateMetadata: (props: {
      params: Promise<{ slug: string }>;
    }) => Promise<PageMetadata>;
  };

  return {
    ...categoriesMod,
    ...postsMod,
    affiliateOffers,
    faqBySlug,
    privacyMetadata: privacyPageMod.metadata,
    offerIdsByPostSlug,
    offerIdsByCategoryLabel,
    homeRankingIds,
    homeStickyOfferId,
    homeSprintOfferIds,
    ...siteContentMod,
    robotsFactory,
    sitemapFactory,
    categoryGenerateStaticParams: categoryPageMod.generateStaticParams,
    categoryGenerateMetadata: categoryPageMod.generateMetadata,
    postGenerateStaticParams: postPageMod.generateStaticParams,
    postGenerateMetadata: postPageMod.generateMetadata,
  };
}

async function validate(): Promise<ValidationResult> {
  const errors: string[] = [];
  const warnings: string[] = [];
  const {
    affiliateOffers,
    categories,
    categoryGenerateMetadata,
    categoryGenerateStaticParams,
    faqBySlug,
    getPostPrimaryAction,
    getCategoryByLabel,
    getCategoryPath,
    getCategorySlug,
    homeRankingIds,
    homeFaqItems,
    homeSprintOfferIds,
    homeStickyOfferId,
    marketSignals,
    offerIdsByCategoryLabel,
    offerIdsByPostSlug,
    postGenerateMetadata,
    postGenerateStaticParams,
    posts,
    privacyMetadata,
    robotsFactory,
    searchIntentRoutes,
    sitemapFactory,
  } = await loadData();

  const categoryLabels = new Set(categories.map((category) => category.label));
  const categorySlugs = new Set(categories.map((category) => category.slug));
  const categoryLabelList = categories.map((category) => category.label);
  const categorySlugList = categories.map((category) => category.slug);
  const postSlugs = posts.map((post) => post.slug);
  const postSlugSet = new Set(postSlugs);
  const offerIds = affiliateOffers.map((offer) => offer.id);
  const offerIdSet = new Set(offerIds);
  const usedOfferIds = new Set<string>();
  const postsByMoneyTopic = new Map<string, Post[]>();

  const duplicateCategoryLabels = findDuplicates(categoryLabelList);
  if (duplicateCategoryLabels.length > 0) {
    errors.push(`duplicate category.label: ${duplicateCategoryLabels.join(", ")}`);
  }

  const duplicateCategorySlugs = findDuplicates(categorySlugList);
  if (duplicateCategorySlugs.length > 0) {
    errors.push(`duplicate category.slug: ${duplicateCategorySlugs.join(", ")}`);
  }

  const duplicatePostSlugs = findDuplicates(postSlugs);
  if (duplicatePostSlugs.length > 0) {
    errors.push(`duplicate post.slug: ${duplicatePostSlugs.join(", ")}`);
  }

  const duplicateOfferIds = findDuplicates(offerIds);
  if (duplicateOfferIds.length > 0) {
    errors.push(`duplicate offer.id: ${duplicateOfferIds.join(", ")}`);
  }

  const expectedStaticRoutes = new Set<string>([
    "/",
    "/start",
    "/privacy",
    "/#archive",
    ...posts.map((post) => `/posts/${post.slug}`),
  ]);
  const expectedCategorySlugs = new Set(
    posts
      .map((post) => getCategoryByLabel(post.category)?.slug)
      .filter((slug): slug is string => Boolean(slug) && slug !== "all"),
  );
  for (const slug of expectedCategorySlugs) {
    expectedStaticRoutes.add(getCategoryPath(slug));
  }

  for (const category of categories) {
    const resolvedSlug = getCategorySlug(category.label);
    if (resolvedSlug !== category.slug) {
      errors.push(
        `category "${category.label}" resolves to unexpected slug "${resolvedSlug}"`,
      );
    }

    if (category.slug !== "all" && getCategoryPath(category.slug) !== `/categories/${category.slug}`) {
      errors.push(
        `category "${category.label}" resolves to unexpected path "${getCategoryPath(category.slug)}"`,
      );
    }
  }

  for (const post of posts) {
    const topicPosts = postsByMoneyTopic.get(post.moneyTopic) ?? [];
    topicPosts.push(post);
    postsByMoneyTopic.set(post.moneyTopic, topicPosts);

    if (!isValidIsoDate(post.date)) {
      errors.push(`post "${post.slug}" has invalid date "${post.date}"`);
    }

    if (!articleTypes.includes(post.articleType as (typeof articleTypes)[number])) {
      errors.push(`post "${post.slug}" has invalid articleType "${post.articleType}"`);
    }

    if (!moneyTopics.includes(post.moneyTopic as (typeof moneyTopics)[number])) {
      errors.push(`post "${post.slug}" has invalid moneyTopic "${post.moneyTopic}"`);
    }

    if (post.title.trim().length === 0) {
      errors.push(`post "${post.slug}" has an empty title`);
    }

    if (post.excerpt.trim().length === 0) {
      errors.push(`post "${post.slug}" has an empty excerpt`);
    }

    if (!Number.isInteger(post.refreshCycleDays) || post.refreshCycleDays <= 0) {
      errors.push(
        `post "${post.slug}" has invalid refreshCycleDays "${post.refreshCycleDays}"`,
      );
    }

    if (!categoryLabels.has(post.category)) {
      errors.push(`post "${post.slug}" uses unknown category "${post.category}"`);
    }

    const categorySlug = getCategorySlug(post.category);
    if (!categorySlugs.has(categorySlug) || categorySlug === "all") {
      errors.push(
        `post "${post.slug}" resolves to invalid category slug "${categorySlug}"`,
      );
    }

    const categoryPath = getCategoryPath(categorySlug);
    if (categoryPath !== `/categories/${categorySlug}`) {
      errors.push(
        `post "${post.slug}" resolves to unexpected category path "${categoryPath}"`,
      );
    }

    for (const href of extractInternalHrefs(post.content)) {
      if (!expectedStaticRoutes.has(toInternalHrefKey(href))) {
        errors.push(`post "${post.slug}" links to missing route "${href}"`);
      }
    }

    const primaryAction = getPostPrimaryAction(post);
    if (!primaryAction) {
      continue;
    }

    if (primaryAction.label.trim().length === 0) {
      errors.push(`post "${post.slug}" has primary action with empty label`);
    }

    if (primaryAction.description.trim().length === 0) {
      errors.push(`post "${post.slug}" has primary action with empty description`);
    }

    if (primaryAction.external) {
      if (!primaryAction.href.startsWith("https://")) {
        errors.push(
          `post "${post.slug}" has non-https external primary action "${primaryAction.href}"`,
        );
      }
      continue;
    }

    if (!expectedStaticRoutes.has(toInternalHrefKey(primaryAction.href))) {
      errors.push(
        `post "${post.slug}" has primary action to missing route "${primaryAction.href}"`,
      );
    }
  }

  for (const [index, route] of searchIntentRoutes.entries()) {
    if (route.label.trim().length === 0) {
      errors.push(`searchIntentRoutes[${index}] has an empty label`);
    }

    if (route.headline.trim().length === 0) {
      errors.push(`searchIntentRoutes[${index}] has an empty headline`);
    }

    if (route.description.trim().length === 0) {
      errors.push(`searchIntentRoutes[${index}] has an empty description`);
    }

    if (route.ctaLabel.trim().length === 0) {
      errors.push(`searchIntentRoutes[${index}] has an empty ctaLabel`);
    }

    if (route.stat.trim().length === 0 || route.statLabel.trim().length === 0) {
      errors.push(`searchIntentRoutes[${index}] has an empty stat block`);
    }

    if (!expectedStaticRoutes.has(toInternalHrefKey(route.href))) {
      errors.push(
        `searchIntentRoutes[${index}] links to missing route "${route.href}"`,
      );
    }
  }

  for (const [index, signal] of marketSignals.entries()) {
    if (signal.title.trim().length === 0) {
      errors.push(`marketSignals[${index}] has an empty title`);
    }

    if (signal.description.trim().length === 0) {
      errors.push(`marketSignals[${index}] has an empty description`);
    }

    if (signal.implication.trim().length === 0) {
      errors.push(`marketSignals[${index}] has an empty implication`);
    }

    if (signal.ctaLabel.trim().length === 0) {
      errors.push(`marketSignals[${index}] has an empty ctaLabel`);
    }

    if (signal.sourceLabel.trim().length === 0) {
      errors.push(`marketSignals[${index}] has an empty sourceLabel`);
    }

    if (!signal.sourceHref.startsWith("https://")) {
      errors.push(
        `marketSignals[${index}] has non-https sourceHref "${signal.sourceHref}"`,
      );
    }

    if (!expectedStaticRoutes.has(toInternalHrefKey(signal.href))) {
      errors.push(`marketSignals[${index}] links to missing route "${signal.href}"`);
    }
  }

  if (homeFaqItems.length === 0) {
    warnings.push("homeFaqItems has no items");
  }

  for (const [index, item] of homeFaqItems.entries()) {
    if (item.question.trim().length === 0) {
      errors.push(`homeFaqItems[${index}] has an empty question`);
    }

    if (item.answer.trim().length === 0) {
      errors.push(`homeFaqItems[${index}] has an empty answer`);
    }
  }

  for (const [slug, items] of Object.entries(faqBySlug)) {
    if (!postSlugSet.has(slug)) {
      errors.push(`faqBySlug references missing post "${slug}"`);
    }

    if (items.length === 0) {
      warnings.push(`faqBySlug["${slug}"] has no items`);
    }

    for (const [index, item] of items.entries()) {
      if (item.question.trim().length === 0) {
        errors.push(`faqBySlug["${slug}"][${index}] has an empty question`);
      }

      if (item.answer.trim().length === 0) {
        errors.push(`faqBySlug["${slug}"][${index}] has an empty answer`);
      }
    }
  }

  for (const [slug, ids] of Object.entries(offerIdsByPostSlug)) {
    if (!postSlugSet.has(slug)) {
      errors.push(`offerIdsByPostSlug references missing post "${slug}"`);
    }

    const duplicateIds = findDuplicates(ids);
    if (duplicateIds.length > 0) {
      errors.push(
        `offerIdsByPostSlug["${slug}"] has duplicate offers ${duplicateIds.join(", ")}`,
      );
    }

    for (const id of ids) {
      usedOfferIds.add(id);
      if (!offerIdSet.has(id)) {
        errors.push(`offerIdsByPostSlug["${slug}"] references missing offer "${id}"`);
      }
    }
  }

  for (const [label, ids] of Object.entries(offerIdsByCategoryLabel)) {
    if (!categoryLabels.has(label)) {
      errors.push(
        `offerIdsByCategoryLabel references unknown category "${label}"`,
      );
    }

    const duplicateIds = findDuplicates(ids);
    if (duplicateIds.length > 0) {
      errors.push(
        `offerIdsByCategoryLabel["${label}"] has duplicate offers ${duplicateIds.join(", ")}`,
      );
    }

    for (const id of ids) {
      usedOfferIds.add(id);
      if (!offerIdSet.has(id)) {
        errors.push(
          `offerIdsByCategoryLabel["${label}"] references missing offer "${id}"`,
        );
      }
    }
  }

  for (const id of homeRankingIds) {
    usedOfferIds.add(id);
    if (!offerIdSet.has(id)) {
      errors.push(`homeRankingIds references missing offer "${id}"`);
    }
  }

  const duplicateHomeRankingIds = findDuplicates(homeRankingIds);
  if (duplicateHomeRankingIds.length > 0) {
    errors.push(`homeRankingIds has duplicates ${duplicateHomeRankingIds.join(", ")}`);
  }

  for (const id of homeSprintOfferIds) {
    usedOfferIds.add(id);
    if (!offerIdSet.has(id)) {
      errors.push(`homeSprintOfferIds references missing offer "${id}"`);
    }
  }

  const duplicateHomeSprintIds = findDuplicates(homeSprintOfferIds);
  if (duplicateHomeSprintIds.length > 0) {
    errors.push(`homeSprintOfferIds has duplicates ${duplicateHomeSprintIds.join(", ")}`);
  }

  if (homeStickyOfferId && !offerIdSet.has(homeStickyOfferId)) {
    errors.push(`homeStickyOfferId references missing offer "${homeStickyOfferId}"`);
  }
  if (homeStickyOfferId) {
    usedOfferIds.add(homeStickyOfferId);
  }

  for (const offer of affiliateOffers) {
    if (offer.name.trim().length === 0) {
      errors.push(`offer "${offer.id}" has an empty name`);
    }

    if (offer.ctaLabel.trim().length === 0) {
      errors.push(`offer "${offer.id}" has an empty ctaLabel`);
    }

    if (!offer.ctaHref.startsWith("https://")) {
      errors.push(`offer "${offer.id}" has non-https ctaHref "${offer.ctaHref}"`);
    }

    if (offer.features.length === 0) {
      warnings.push(`offer "${offer.id}" has no features`);
    }
  }

  for (const [topic, topicPosts] of postsByMoneyTopic) {
    const hasEntry = topicPosts.some((post) => post.articleType === "入口記事");
    if (!hasEntry) {
      errors.push(`moneyTopic "${topic}" has no 入口記事`);
    }
  }

  const unusedCategories = categories
    .filter(
      (category) =>
        category.slug !== "all" &&
        !posts.some((post) => post.category === category.label),
    )
    .map((category) => category.label)
    .sort();
  if (unusedCategories.length > 0) {
    warnings.push(`unused categories: ${unusedCategories.join(", ")}`);
  }

  const unusedOffers = affiliateOffers
    .map((offer) => offer.id)
    .filter((id) => !usedOfferIds.has(id))
    .sort();
  if (unusedOffers.length > 0) {
    warnings.push(`unused offers: ${unusedOffers.join(", ")}`);
  }

  const categoryStaticParams = new Set(
    (await categoryGenerateStaticParams()).map((item) => item.slug),
  );
  compareSet(
    "category generateStaticParams",
    categoryStaticParams,
    expectedCategorySlugs,
    errors,
  );

  const postStaticParams = new Set(
    (await postGenerateStaticParams()).map((item) => item.slug),
  );
  compareSet(
    "post generateStaticParams",
    postStaticParams,
    postSlugSet,
    errors,
  );

  const sitemapPaths = new Set(sitemapFactory().map((entry) => toPath(entry.url)));
  const expectedSitemapPaths = new Set<string>([
    "/",
    "/start",
    "/privacy",
    ...posts.map((post) => `/posts/${post.slug}`),
    ...[...expectedCategorySlugs].map((slug) => getCategoryPath(slug)),
  ]);
  compareSet("sitemap routes", sitemapPaths, expectedSitemapPaths, errors);

  const robotsSitemaps = robotsFactory().sitemap;
  const robotSitemapList = Array.isArray(robotsSitemaps)
    ? robotsSitemaps
    : robotsSitemaps
      ? [robotsSitemaps]
      : [];
  compareSet(
    "robots sitemap",
    new Set(robotSitemapList.map((url) => toPath(url))),
    new Set(["/sitemap.xml"]),
    errors,
  );

  validateMetadataPaths("privacy metadata", privacyMetadata, "/privacy", errors);

  for (const slug of expectedCategorySlugs) {
    const expectedPath = getCategoryPath(slug);
    const metadata = await categoryGenerateMetadata({
      params: Promise.resolve({ slug }),
    });
    validateMetadataPaths(
      `category "${slug}" metadata`,
      metadata,
      expectedPath,
      errors,
    );
  }

  for (const slug of postSlugs) {
    const metadata = await postGenerateMetadata({
      params: Promise.resolve({ slug }),
    });
    validateMetadataPaths(
      `post "${slug}" metadata`,
      metadata,
      `/posts/${slug}`,
      errors,
    );
  }

  return {
    errors,
    warnings,
    checked: [
      `${posts.length} posts`,
      `${categories.length} categories`,
      `${affiliateOffers.length} offers`,
      "post shape",
      "offer shape",
      "category slug/label uniqueness",
      "post date format",
      "FAQ mappings",
      "home intent routes",
      "market signals",
      "home FAQ items",
      "post primary actions",
      "post/category static params",
      "page metadata routes",
      "robots sitemap",
      "sitemap coverage",
      "internal content links",
      "offer mapping references",
      "home offer collections",
    ],
  };
}

async function main() {
  const result = await validate();

  if (result.errors.length > 0) {
    console.error("Content integrity check failed.");
    for (const error of result.errors) {
      console.error(`- ${error}`);
    }
    process.exit(1);
  }

  console.log("Content integrity check passed.");
  console.log(`Checked: ${result.checked.join(", ")}`);

  if (result.warnings.length > 0) {
    console.warn("Warnings:");
    for (const warning of result.warnings) {
      console.warn(`- ${warning}`);
    }
  }
}

void main().catch((error: unknown) => {
  console.error("Content integrity check crashed.");
  console.error(error);
  process.exit(1);
});
