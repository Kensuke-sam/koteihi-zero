import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCategoryPath, getCategorySlug } from "@/lib/categories";
import ArticleCTABanner from "@/components/ArticleCTABanner";
import KeyPointPanel from "@/components/KeyPointPanel";
import PostCard from "@/components/PostCard";
import TopicJourneyPanel from "@/components/TopicJourneyPanel";
import { getPostBySlug, getRelatedPosts, posts } from "@/lib/posts";
import {
  formatDate,
  getQuickReadItems,
  getRelevantRankingRanks,
  homePageContent,
} from "@/lib/site-content";

const BASE_URL = "https://koteihi-zero.com";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {
      title: "記事が見つかりません",
    };
  }

  return {
    title: post.title,
    description: post.excerpt,
    keywords: [post.category, post.moneyTopic, post.articleType, "固定費", "節約"],
    alternates: {
      canonical: `${BASE_URL}/posts/${post.slug}`,
    },
    openGraph: {
      type: "article",
      url: `${BASE_URL}/posts/${post.slug}`,
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
      locale: "ja_JP",
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
    },
  };
}

export default async function PostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = getRelatedPosts(post, 2);
  const categoryPath = getCategoryPath(getCategorySlug(post.category));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    articleSection: post.category,
    keywords: [post.category, post.moneyTopic, post.articleType, "固定費", "節約"],
    about: [
      {
        "@type": "Thing",
        name: post.moneyTopic,
      },
      {
        "@type": "Thing",
        name: post.category,
      },
    ],
    datePublished: post.date,
    dateModified: post.date,
    isAccessibleForFree: true,
    author: {
      "@type": "Organization",
      name: "固定費ゼロ研究所",
      url: BASE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: "固定費ゼロ研究所",
      url: BASE_URL,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${BASE_URL}/posts/${post.slug}`,
    },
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
        name: post.category,
        item: `${BASE_URL}${categoryPath}`,
      },
      {
        "@type": "ListItem",
        position: 4,
        name: post.title,
        item: `${BASE_URL}/posts/${post.slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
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
            <li>
              <Link
                href={categoryPath}
                className="transition hover:text-[var(--accent)]"
              >
                {post.category}
              </Link>
            </li>
            <li aria-hidden="true" className="opacity-40">
              /
            </li>
            <li className="max-w-[18rem] truncate text-[var(--ink-muted)]">
              {post.title}
            </li>
          </ol>
        </nav>

        <section className="grid gap-5 lg:grid-cols-[minmax(0,1.1fr)_minmax(300px,0.9fr)] lg:items-start">
          <div className="ink-panel reveal rounded-[2rem] px-6 py-7 sm:px-8 sm:py-10">
            <p className="ink-kicker">Editorial Note</p>
            <div className="ink-meta mt-6 flex flex-wrap items-center gap-3 text-xs font-bold">
              <Link
                href={categoryPath}
                className="rounded-full border border-[rgba(255,246,234,0.22)] px-3 py-1 transition hover:text-[var(--ink-inverse)]"
              >
                {post.category}
              </Link>
              <span>{formatDate(post.date)}</span>
            </div>
            <h1 className="display-face mt-6 text-3xl font-semibold leading-[1.2] text-[var(--ink-inverse)] sm:text-4xl lg:text-[2.8rem]">
              {post.title}
            </h1>
            <p className="ink-copy mt-5 max-w-3xl text-sm leading-8 sm:text-base">
              {post.excerpt}
            </p>
          </div>

          <KeyPointPanel
            kicker="Quick Read"
            items={getQuickReadItems(post)}
            className="reveal reveal-delay"
          />
        </section>

        <article className="paper-panel reveal reveal-delay rounded-[2rem] px-6 py-8 sm:px-10 sm:py-12 lg:px-14">
          <div className="mx-auto max-w-3xl">
            <div
              className="rich-copy mt-2"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          </div>
        </article>

        <TopicJourneyPanel post={post} className="reveal reveal-delay" />

        <ArticleCTABanner relevantRanks={getRelevantRankingRanks(post)} />

        {relatedPosts.length > 0 ? (
          <section className="space-y-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="section-kicker">
                  {homePageContent.related.kicker}
                </p>
                <h2 className="display-face mt-3 text-3xl font-semibold leading-tight text-[var(--ink)]">
                  {homePageContent.related.title}
                </h2>
              </div>
              <p className="max-w-md text-sm leading-7 text-[var(--ink-muted)]">
                {homePageContent.related.body}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {relatedPosts.map((relatedPost, index) => (
                <PostCard
                  key={relatedPost.slug}
                  post={relatedPost}
                  compact
                  tone="forest"
                  className={`reveal ${index === 1 ? "sm:translate-y-6" : ""}`}
                />
              ))}
            </div>
          </section>
        ) : null}

        <div className="flex items-center justify-center pt-2 pb-4">
          <Link
            href="/#archive"
            className="inline-flex items-center gap-2 text-sm font-bold text-[var(--accent)] transition hover:text-[var(--accent-deep)]"
          >
            <span>←</span>
            記事一覧に戻る
          </Link>
        </div>
      </div>
    </>
  );
}
