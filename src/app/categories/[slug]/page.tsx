import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CategoryOfferPanel from "@/components/CategoryOfferPanel";
import EditorialVisual from "@/components/EditorialVisual";
import KeyPointPanel from "@/components/KeyPointPanel";
import PostCard from "@/components/PostCard";
import {
  categories,
  getCategoryBySlug,
  getCategoryLabel,
  getCategoryPath,
  isValidCategorySlug,
} from "@/lib/categories";
import { BASE_URL, SITE_NAME } from "@/lib/constants";
import {
  posts,
  sortPostsForReadingFlow,
  sortPostsForRevenueFlow,
} from "@/lib/posts";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

function getPostsForCategorySlug(slug: string) {
  const label = getCategoryLabel(slug);
  return sortPostsForReadingFlow(
    posts.filter((post) => post.category === label),
  );
}

function getCategorySnapshot(slug: string) {
  const categoryPosts = getPostsForCategorySlug(slug);
  const articleTypes = Array.from(
    new Set(categoryPosts.map((post) => post.articleType)),
  );
  const topics = Array.from(new Set(categoryPosts.map((post) => post.moneyTopic)));

  return [
    {
      title: "公開記事数",
      body: `${categoryPosts.length}本`,
    },
    {
      title: "記事の段階",
      body: articleTypes.join(" / "),
    },
    {
      title: "主要テーマ",
      body: topics.join(" / "),
    },
    {
      title: "次に狙うこと",
      body: "検索流入を拾って、比較記事と申込前記事へ送る。",
    },
  ];
}

export async function generateStaticParams() {
  const usedSlugs = Array.from(
    new Set(posts.map((post) => categories.find((cat) => cat.label === post.category)?.slug)),
  ).filter((slug): slug is string => Boolean(slug) && slug !== "all");

  return usedSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  const categoryPosts = getPostsForCategorySlug(slug);

  if (!category || categoryPosts.length === 0) {
    return {
      title: "カテゴリが見つかりません",
    };
  }

  const topicKeywords = Array.from(
    new Set(categoryPosts.flatMap((post) => [post.moneyTopic, post.articleType])),
  );
  const categoryTitle = `${category.label}の見直し・比較ガイド`;
  const categoryDescription = `${category.description} 最新${categoryPosts.length}本を、入口記事・比較記事・申込前記事までつなげて整理しています。`;

  return {
    title: categoryTitle,
    description: categoryDescription,
    keywords: [
      category.label,
      `${category.label} 見直し`,
      `${category.label} 比較`,
      ...topicKeywords,
      "固定費",
      "節約",
    ],
    alternates: {
      canonical: `${BASE_URL}${getCategoryPath(slug)}`,
    },
    openGraph: {
      type: "website",
      url: `${BASE_URL}${getCategoryPath(slug)}`,
      title: `${categoryTitle} | ${SITE_NAME}`,
      description: categoryDescription,
      locale: "ja_JP",
    },
    twitter: {
      card: "summary_large_image",
      title: `${categoryTitle} | ${SITE_NAME}`,
      description: categoryDescription,
    },
  };
}

export default async function CategoryPage({ params }: PageProps) {
  const { slug } = await params;

  if (!isValidCategorySlug(slug) || slug === "all") {
    notFound();
  }

  const category = getCategoryBySlug(slug);
  const categoryPosts = getPostsForCategorySlug(slug);

  if (!category || categoryPosts.length === 0) {
    notFound();
  }

  const featuredPost =
    categoryPosts.find((post) => post.articleType === "入口記事") ??
    categoryPosts[0];
  const revenuePriorityPosts = sortPostsForRevenueFlow(categoryPosts).slice(0, 4);
  const snapshot = getCategorySnapshot(slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${category.label}の記事一覧`,
    description: category.description,
    url: `${BASE_URL}${getCategoryPath(slug)}`,
    isPartOf: {
      "@type": "WebSite",
      name: SITE_NAME,
      url: BASE_URL,
    },
    hasPart: categoryPosts.map((post, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${BASE_URL}/posts/${post.slug}`,
      name: post.title,
    })),
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "トップ",
        item: BASE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "記事一覧",
        item: `${BASE_URL}/#archive`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: category.label,
        item: `${BASE_URL}${getCategoryPath(slug)}`,
      },
    ],
  };

  function safeJsonLd(data: object): string {
    return JSON.stringify(data).replace(/<\//g, "<\\/");
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbJsonLd) }}
      />

      <div className="space-y-6 sm:space-y-8">
        <nav aria-label="パンくずリスト">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs font-bold text-[var(--ink-subtle)]">
            <li>
              <Link href="/" className="transition hover:text-[var(--accent)]">
                トップ
              </Link>
            </li>
            <li aria-hidden="true" className="opacity-40">
              /
            </li>
            <li>
              <Link
                href="/#archive"
                className="transition hover:text-[var(--accent)]"
              >
                記事一覧
              </Link>
            </li>
            <li aria-hidden="true" className="opacity-40">
              /
            </li>
            <li className="text-[var(--ink-muted)]">{category.label}</li>
          </ol>
        </nav>

        <section className="grid gap-5 lg:grid-cols-[minmax(0,1.12fr)_minmax(300px,0.88fr)] lg:items-start">
          <div className="ink-panel reveal rounded-[2rem] px-6 py-7 sm:px-8 sm:py-10">
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(220px,0.52fr)] lg:items-center">
              <div>
                <p className="ink-kicker">Category Archive</p>
                <div className="ink-meta mt-6 flex flex-wrap items-center gap-3 text-xs font-bold">
                  <span className="rounded-full border border-[rgba(255,246,234,0.22)] px-3 py-1">
                    {category.label}
                  </span>
                  <span>{categoryPosts.length}本</span>
                </div>
                <h1 className="display-face mt-6 text-3xl font-semibold leading-[1.2] text-[var(--ink-inverse)] sm:text-4xl lg:text-[2.8rem]">
                  {category.label}の記事一覧
                </h1>
                <p className="ink-copy mt-5 max-w-3xl text-sm leading-8 sm:text-base">
                  {category.description}
                </p>
              </div>

              <EditorialVisual
                category={category.label}
                articleType={featuredPost.articleType}
                variant="feature"
                dark
              />
            </div>
          </div>

          <KeyPointPanel
            kicker="Category Snapshot"
            items={snapshot}
            className="reveal reveal-delay"
          />
        </section>

        <CategoryOfferPanel categoryLabel={category.label} />

        <section className="space-y-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="section-kicker">Quick Route</p>
              <h2 className="display-face mt-3 text-3xl font-semibold leading-tight text-[var(--ink)]">
                条件確認まで最短で進みやすい記事
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-[var(--ink-muted)]">
              条件確認まで進みやすい記事を先に並べています。迷いが大きいときは、ここから読むと候補を絞りやすいです。
            </p>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            {revenuePriorityPosts.map((post, index) => (
              <PostCard
                key={post.slug}
                post={post}
                compact
                tone={index % 2 === 0 ? "accent" : "forest"}
                className={`reveal ${index % 2 === 1 ? "lg:translate-y-6" : ""}`}
              />
            ))}
          </div>
        </section>

        {featuredPost ? (
          <section className="paper-panel reveal rounded-[2rem] px-6 py-8 sm:px-10 sm:py-10">
            <p className="section-kicker">Featured In This Category</p>
            <h2 className="display-face mt-4 text-3xl font-semibold leading-tight text-[var(--ink)]">
              最初に読むならこの1本
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--ink-muted)]">
              このカテゴリの前提や選び方を先に整理したい人向けに、最初の1本を置いています。
            </p>
            <div className="mt-6">
              <PostCard post={featuredPost} tone="forest" />
            </div>
          </section>
        ) : null}

        <section className="space-y-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="section-kicker">All Articles</p>
              <h2 className="display-face mt-3 text-3xl font-semibold leading-tight text-[var(--ink)]">
                {category.label}の実践ログ
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-[var(--ink-muted)]">
              気になる記事から読み始めて、必要なら比較や確認に進める並びにしています。
            </p>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            {categoryPosts.map((post, index) => (
              <PostCard
                key={post.slug}
                post={post}
                className={`reveal ${index % 2 === 1 ? "lg:translate-y-6" : ""}`}
              />
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
