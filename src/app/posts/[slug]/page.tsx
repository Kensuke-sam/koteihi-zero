import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import TrackedLink from "@/components/TrackedLink";
import { getCategoryPath, getCategorySlug } from "@/lib/categories";
import KeyPointPanel from "@/components/KeyPointPanel";
import PostCard from "@/components/PostCard";
import PostOfferPanel from "@/components/PostOfferPanel";
import StickyBottomCTA from "@/components/StickyBottomCTA";
import TopicJourneyPanel from "@/components/TopicJourneyPanel";
import { getFeaturedOffersForPost } from "@/lib/offers";
import {
  getPostBySlug,
  getPostPrimaryAction,
  getRelatedPosts,
  posts,
} from "@/lib/posts";
import {
  formatDate,
  getQuickReadItems,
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
  const postOffers = getFeaturedOffersForPost(post, 3);
  const categoryPath = getCategoryPath(getCategorySlug(post.category));
  const primaryAction = getPostPrimaryAction(post);
  const stickyOffer = primaryAction?.affiliate
    ? {
        label: primaryAction.label,
        href: primaryAction.href,
        providerName: primaryAction.providerName ?? primaryAction.label,
        offerId: postOffers[0]?.id,
        offerName: postOffers[0]?.name,
      }
    : postOffers[0]
      ? {
          label: postOffers[0].ctaLabel,
          href: postOffers[0].ctaHref,
          providerName: postOffers[0].provider,
          offerId: postOffers[0].id,
          offerName: postOffers[0].name,
        }
      : undefined;
  const primaryActionLinkProps = primaryAction?.external
    ? {
        target: "_blank",
        rel: primaryAction.affiliate
          ? "noopener noreferrer nofollow sponsored"
          : "noopener noreferrer",
      }
    : {};
  const actionHeading = primaryAction?.affiliate
    ? post.articleType === "申込前記事"
      ? "確認が済んだら、このまま進める。"
      : "比較で止めず、ここで動く。"
    : "次の一歩をここで固定する。";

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

        {primaryAction ? (
          <section className="paper-panel reveal reveal-delay rounded-[1.75rem] px-6 py-7 sm:px-8">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <div className="flex items-center gap-3">
                  <p className="section-kicker">
                    {post.articleType === "申込前記事" ? "Take Action" : "Next Step"}
                  </p>
                  {primaryAction.affiliate ? (
                    <span className="pr-badge">PR</span>
                  ) : null}
                </div>
                <h2 className="display-face mt-3 text-2xl font-semibold leading-tight text-[var(--ink)]">
                  {actionHeading}
                </h2>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--ink-muted)]">
                  {primaryAction.description}
                </p>
              </div>

              {primaryAction.affiliate ? (
                <TrackedLink
                  href={primaryAction.href}
                  className="affiliate-cta-button affiliate-cta-button--accent shrink-0"
                  target={primaryActionLinkProps.target}
                  rel={primaryActionLinkProps.rel}
                  tracking={{
                    area: "post_primary_cta",
                    label: primaryAction.label,
                    postSlug: post.slug,
                    articleType: post.articleType,
                    categoryLabel: post.category,
                    variant: "primary",
                    destination: primaryAction.href,
                  }}
                >
                  {primaryAction.label}
                  <span className="ml-2">&#x2192;</span>
                </TrackedLink>
              ) : (
                <Link
                  href={primaryAction.href}
                  className="affiliate-cta-button affiliate-cta-button--accent shrink-0"
                  {...primaryActionLinkProps}
                >
                  {primaryAction.label}
                  <span className="ml-2">&#x2192;</span>
                </Link>
              )}
            </div>

            {primaryAction.affiliate ? (
              <p className="mt-4 text-[0.72rem] leading-5 text-[var(--ink-subtle)]">
                &#x203B; 上記リンクはアフィリエイト広告（PR）です。
              </p>
            ) : null}
          </section>
        ) : null}

        <article className="paper-panel reveal reveal-delay rounded-[2rem] px-6 py-8 sm:px-10 sm:py-12 lg:px-14">
          <div className="mx-auto max-w-3xl">
            <div
              className="rich-copy mt-2"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          </div>
        </article>

        <PostOfferPanel
          offers={postOffers}
          postSlug={post.slug}
          heading={
            post.articleType === "申込前記事"
              ? "確認が済んだら、ここから進める。"
              : "この記事のおすすめ案件"
          }
          subheading={
            post.articleType === "申込前記事"
              ? "不安が解消できたら、そのまま条件確認に進めます。"
              : "比較・検討が済んだら、ここから条件を確認できます。"
          }
        />

        {post.articleType !== "申込前記事" ? (
          <TopicJourneyPanel post={post} className="reveal reveal-delay" />
        ) : null}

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

        <div className="flex items-center justify-center pt-2 pb-16">
          <Link
            href="/#archive"
            className="inline-flex items-center gap-2 text-sm font-bold text-[var(--accent)] transition hover:text-[var(--accent-deep)]"
          >
            <span>←</span>
            記事一覧に戻る
          </Link>
        </div>
      </div>

      {stickyOffer ? (
        <StickyBottomCTA
          ctaLabel={stickyOffer.label}
          ctaHref={stickyOffer.href}
          providerName={stickyOffer.providerName}
          offerId={stickyOffer.offerId}
          offerName={stickyOffer.offerName}
          isAffiliate
          postSlug={post.slug}
          articleType={post.articleType}
          categoryLabel={post.category}
        />
      ) : null}
    </>
  );
}
