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
  status: "active" | "paused" | "ended";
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

type HtmlAnchor = {
  href?: string;
  rel?: string;
  target?: string;
  text: string;
};

type HtmlTagAttributes = {
  tag: string;
  attributes: string[];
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

function stripHtml(value: string) {
  return value.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
}

function getAttribute(attributes: string, name: string) {
  return attributes.match(new RegExp(`${name}=(["'])(.*?)\\1`, "i"))?.[2]?.trim();
}

function extractTagNames(content: string) {
  return [...content.matchAll(/<\/?([a-zA-Z0-9-]+)\b/g)]
    .map((match) => match[1].toLowerCase())
    .filter(Boolean);
}

function extractTagAttributes(content: string): HtmlTagAttributes[] {
  return [...content.matchAll(/<([a-zA-Z0-9-]+)\b([^>]*)>/g)]
    .map((match) => ({
      tag: match[1].toLowerCase(),
      attributes: [...match[2].matchAll(/\s([^\s"'<>/=]+)\s*=/g)]
        .map((attributeMatch) => attributeMatch[1])
        .filter(Boolean),
    }))
    .filter((entry) => !entry.tag.startsWith("/"));
}

function extractAnchors(content: string): HtmlAnchor[] {
  return [...content.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)].map((match) => ({
    href: getAttribute(match[1], "href"),
    rel: getAttribute(match[1], "rel"),
    target: getAttribute(match[1], "target"),
    text: stripHtml(match[2]),
  }));
}

function extractH2Texts(content: string) {
  return [...content.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/gi)]
    .map((match) => stripHtml(match[1]))
    .filter(Boolean);
}

function extractExplicitH2Ids(content: string) {
  return [...content.matchAll(/<h2\b([^>]*)>/gi)]
    .map((match) => getAttribute(match[1], "id"))
    .filter((value): value is string => Boolean(value));
}

function isAffiliateHref(href: string) {
  try {
    const url = new URL(href, "https://koteihi-zero.com");
    return ["px.a8.net", "rpx.a8.net"].includes(url.hostname);
  } catch {
    return false;
  }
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
  const sanitizePostHtmlMod = unwrapModule(
    await import("../../src/lib/sanitize-post-html"),
  ) as unknown as {
    allowedAnchorRelTokens: readonly string[];
    allowedPostHtmlAttributes: Record<string, readonly string[]>;
    allowedPostHtmlTags: readonly string[];
  };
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
  const offersMod = unwrapModule(await import("../../src/lib/offers")) as unknown as {
    affiliateOffers: AffiliateOffer[];
    offerIdsByPostSlug: Record<string, string[]>;
    offerIdsByCategoryLabel: Record<string, string[]>;
    getHomeRankingOffers: () => Array<{ id: string }>;
    getHomeSprintOffers: (limit?: number) => Array<{ id: string }>;
    getHomeStickyOffer: () => { id: string } | undefined;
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
  const affiliateOffers = offersMod.affiliateOffers;
  const offerIdsByPostSlug = offersMod.offerIdsByPostSlug;
  const offerIdsByCategoryLabel = offersMod.offerIdsByCategoryLabel;
  const homeRankingIds = offersMod.getHomeRankingOffers().map((offer) => offer.id);
  const homeSprintOfferIds = offersMod.getHomeSprintOffers(20).map((offer) => offer.id);
  const homeStickyOfferId = offersMod.getHomeStickyOffer()?.id;
  const sitemapFactory = unwrapModule(
    await import("../../src/app/sitemap"),
  ) as unknown as () => SitemapEntry[];
  const aboutPageMod = unwrapModule(
    await import("../../src/app/about/page"),
  ) as unknown as {
    metadata: PageMetadata;
  };
  const privacyPageMod = unwrapModule(
    await import("../../src/app/privacy/page"),
  ) as unknown as {
    metadata: PageMetadata;
  };
  const startPageMod = unwrapModule(
    await import("../../src/app/start/page"),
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
    ...sanitizePostHtmlMod,
    affiliateOffers,
    aboutMetadata: aboutPageMod.metadata,
    faqBySlug,
    privacyMetadata: privacyPageMod.metadata,
    startMetadata: startPageMod.metadata,
    offerIdsByPostSlug,
    offerIdsByCategoryLabel,
    homeRankingIds,
    homeStickyOfferId,
    homeSprintOfferIds,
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
    allowedAnchorRelTokens,
    allowedPostHtmlAttributes,
    allowedPostHtmlTags,
    affiliateOffers,
    aboutMetadata,
    categories,
    categoryGenerateMetadata,
    categoryGenerateStaticParams,
    faqBySlug,
    getPostPrimaryAction,
    getCategoryByLabel,
    getCategoryPath,
    getCategorySlug,
    homeRankingIds,
    homeSprintOfferIds,
    homeStickyOfferId,
    offerIdsByCategoryLabel,
    offerIdsByPostSlug,
    postGenerateMetadata,
    postGenerateStaticParams,
    posts,
    privacyMetadata,
    startMetadata,
    robotsFactory,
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
  const offerHrefs = affiliateOffers.map((offer) => offer.ctaHref);
  const offerByHref = new Map(affiliateOffers.map((offer) => [offer.ctaHref, offer]));
  const usedOfferIds = new Set<string>();
  const postsByMoneyTopic = new Map<string, Post[]>();
  const offerStatuses = new Set<AffiliateOffer["status"]>([
    "active",
    "paused",
    "ended",
  ]);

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

  const duplicateOfferHrefs = findDuplicates(offerHrefs);
  if (duplicateOfferHrefs.length > 0) {
    errors.push(`duplicate offer.ctaHref: ${duplicateOfferHrefs.join(", ")}`);
  }

  const expectedStaticRoutes = new Set<string>([
    "/",
    "/about",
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

    const unsupportedTags = Array.from(
      new Set(
        extractTagNames(post.content).filter(
          (tag) => !allowedPostHtmlTags.includes(tag),
        ),
      ),
    ).sort();
    if (unsupportedTags.length > 0) {
      errors.push(
        `post "${post.slug}" uses unsupported HTML tags ${unsupportedTags.join(", ")}`,
      );
    }

    const globalAllowedAttributes = new Set(
      allowedPostHtmlAttributes["*"] ?? [],
    );
    for (const tagEntry of extractTagAttributes(post.content)) {
      if (!allowedPostHtmlTags.includes(tagEntry.tag)) {
        continue;
      }

      const allowedAttributes = new Set([
        ...globalAllowedAttributes,
        ...(allowedPostHtmlAttributes[tagEntry.tag] ?? []),
      ]);
      const unsupportedAttributes = Array.from(
        new Set(
          tagEntry.attributes.filter(
            (attribute) => !allowedAttributes.has(attribute),
          ),
        ),
      ).sort();

      if (unsupportedAttributes.length > 0) {
        errors.push(
          `post "${post.slug}" <${tagEntry.tag}> uses unsupported attributes ${unsupportedAttributes.join(", ")}`,
        );
      }
    }

    const duplicateH2Texts = findDuplicates(
      extractH2Texts(post.content).map((heading) => heading.toLowerCase()),
    );
    if (duplicateH2Texts.length > 0) {
      errors.push(
        `post "${post.slug}" has duplicate h2 headings ${duplicateH2Texts.join(", ")}`,
      );
    }

    const duplicateExplicitH2Ids = findDuplicates(extractExplicitH2Ids(post.content));
    if (duplicateExplicitH2Ids.length > 0) {
      errors.push(
        `post "${post.slug}" has duplicate explicit h2 ids ${duplicateExplicitH2Ids.join(", ")}`,
      );
    }

    for (const [index, anchor] of extractAnchors(post.content).entries()) {
      if (!anchor.href) {
        errors.push(`post "${post.slug}" anchor[${index}] is missing href`);
        continue;
      }

      if (anchor.text.length === 0) {
        errors.push(`post "${post.slug}" anchor[${index}] has empty text`);
      }

      const relTokens = new Set(
        (anchor.rel ?? "")
          .split(/\s+/)
          .map((token) => token.trim().toLowerCase())
          .filter(Boolean),
      );

      if (anchor.target === "_blank") {
        for (const token of ["noopener", "noreferrer"]) {
          if (!relTokens.has(token)) {
            errors.push(
              `post "${post.slug}" anchor[${index}] is missing rel="${token}" for target="_blank"`,
            );
          }
        }

        const unexpectedRelTokens = [...relTokens].filter(
          (token) => !allowedAnchorRelTokens.includes(token),
        );
        if (unexpectedRelTokens.length > 0) {
          errors.push(
            `post "${post.slug}" anchor[${index}] has unsupported rel tokens ${unexpectedRelTokens.join(", ")}`,
          );
        }
      }

      if (isAffiliateHref(anchor.href)) {
        for (const token of ["nofollow", "sponsored"]) {
          if (!relTokens.has(token)) {
            errors.push(
              `post "${post.slug}" affiliate anchor[${index}] is missing rel="${token}"`,
            );
          }
        }

        const linkedOffer = offerByHref.get(anchor.href);
        if (!linkedOffer) {
          errors.push(
            `post "${post.slug}" affiliate anchor[${index}] links unmanaged offer url "${anchor.href}"`,
          );
        } else if (linkedOffer.status !== "active") {
          errors.push(
            `post "${post.slug}" affiliate anchor[${index}] links ${linkedOffer.status} offer "${linkedOffer.id}"`,
          );
        }
      }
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

      if (primaryAction.affiliate && isAffiliateHref(primaryAction.href)) {
        const linkedOffer = offerByHref.get(primaryAction.href);
        if (!linkedOffer) {
          errors.push(
            `post "${post.slug}" has affiliate primary action to unmanaged offer url "${primaryAction.href}"`,
          );
        } else if (linkedOffer.status !== "active") {
          errors.push(
            `post "${post.slug}" has affiliate primary action to ${linkedOffer.status} offer "${linkedOffer.id}"`,
          );
        }
      }
      continue;
    }

    if (!expectedStaticRoutes.has(toInternalHrefKey(primaryAction.href))) {
      errors.push(
        `post "${post.slug}" has primary action to missing route "${primaryAction.href}"`,
      );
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

    if (!offerStatuses.has(offer.status)) {
      errors.push(`offer "${offer.id}" has invalid status "${offer.status}"`);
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

  const unusedActiveOffers = affiliateOffers
    .filter((offer) => offer.status === "active")
    .map((offer) => offer.id)
    .filter((id) => !usedOfferIds.has(id))
    .sort();
  if (unusedActiveOffers.length > 0) {
    warnings.push(`unused active offers: ${unusedActiveOffers.join(", ")}`);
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
    "/about",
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

  validateMetadataPaths("about metadata", aboutMetadata, "/about", errors);
  validateMetadataPaths("start metadata", startMetadata, "/start", errors);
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
      "post primary actions",
      "post/category static params",
      "page metadata routes",
      "robots sitemap",
      "sitemap coverage",
      "internal content links",
      "post html safety",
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
