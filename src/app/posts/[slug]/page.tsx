import AffiliateComplianceNote from "@/components/AffiliateComplianceNote";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CostTypeDiagnosis from "@/components/CostTypeDiagnosis";
import CrossCategoryPanel from "@/components/CrossCategoryPanel";
import EditorialVisual from "@/components/EditorialVisual";
import FAQSection from "@/components/FAQSection";
import TrackedLink from "@/components/TrackedLink";
import { getCategoryPath, getCategorySlug } from "@/lib/categories";
import KeyPointPanel from "@/components/KeyPointPanel";
import OfferMomentumPanel from "@/components/OfferMomentumPanel";
import PostCard from "@/components/PostCard";
import PostExitTracker from "@/components/PostExitTracker";
import PostOfferPanel from "@/components/PostOfferPanel";
import StickyBottomCTA from "@/components/StickyBottomCTA";
import TopicJourneyPanel from "@/components/TopicJourneyPanel";
import { getFAQForPost } from "@/lib/faq";
import {
  getDiagnosisOffersForPost,
  getFeaturedOffersForPost,
  getOfferSalesContext,
  isOfferSegment,
} from "@/lib/offers";
import {
  getAdjacentPosts,
  getPostBySlug,
  getPostPrimaryAction,
  getRelatedPosts,
  posts,
} from "@/lib/posts";
import {
  formatDate,
  getReadingTime,
  getQuickReadItems,
  homePageContent,
} from "@/lib/site-content";
import { BASE_URL, SITE_NAME } from "@/lib/constants";
import { serializeJsonLd } from "@/lib/json-ld";
import {
  extractTableOfContents,
  injectHeadingIds,
  sanitizePostHtml,
} from "@/lib/sanitize-post-html";
import BackToTop from "@/components/BackToTop";
import ReadingProgressBar from "@/components/ReadingProgressBar";
import ShareButtons from "@/components/ShareButtons";
import TableOfContents from "@/components/TableOfContents";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
  searchParams?: Promise<{
    segment?: string | string[];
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

export default async function PostPage({ params, searchParams }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const resolvedSearchParams = (await searchParams) ?? {};
  const requestedSegment = Array.isArray(resolvedSearchParams.segment)
    ? resolvedSearchParams.segment[0]
    : resolvedSearchParams.segment;
  const activeSegment = requestedSegment && isOfferSegment(requestedSegment)
    ? requestedSegment
    : "balanced";

  const relatedPosts = getRelatedPosts(post, 2);
  const postOffers = getFeaturedOffersForPost(post, activeSegment, 2);
  const diagnosisOffers = getDiagnosisOffersForPost(post, 2);
  const directOffer = postOffers[0];
  const categoryPath = getCategoryPath(getCategorySlug(post.category));
  const primaryAction = getPostPrimaryAction(post);
  const showDirectOfferAlongsidePrimary = Boolean(
    primaryAction && !primaryAction.affiliate && directOffer,
  );
  const directOfferContext = directOffer
    ? getOfferSalesContext(directOffer)
    : undefined;
  const stickyOffer = primaryAction?.affiliate
    ? {
        label: primaryAction.label,
        href: primaryAction.href,
        providerName: primaryAction.providerName ?? primaryAction.label,
        offerId: postOffers[0]?.id,
        offerName: postOffers[0]?.name,
        supportingCopy: primaryAction.description,
        emphasis: postOffers[0]
          ? getOfferSalesContext(postOffers[0]).decisionWindow
          : undefined,
      }
    : directOffer
      ? {
          label: directOffer.ctaLabel,
          href: directOffer.ctaHref,
          providerName: directOffer.provider,
          offerId: directOffer.id,
          offerName: directOffer.name,
          supportingCopy: directOffer.keyBenefit,
          emphasis: directOfferContext?.decisionWindow,
        }
      : undefined;
  const recoveryOffer = postOffers.find((offer) => offer.id !== stickyOffer?.offerId);
  const { prev: prevPost, next: nextPost } = getAdjacentPosts(post);
  const faqItems = getFAQForPost(post.slug);
  const toc = extractTableOfContents(post.content);
  const contentWithIds = injectHeadingIds(post.content, toc);
  const sanitizedContent = sanitizePostHtml(contentWithIds);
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
    : showDirectOfferAlongsidePrimary
      ? "読む前でも、条件確認までは先に進める。"
    : "次の一歩をここで固定する。";
  const actionDescription = showDirectOfferAlongsidePrimary && directOfferContext
    ? `${primaryAction?.description} 先に条件確認だけ済ませるなら、${directOfferContext.decisionWindow}です。`
    : primaryAction?.description;

  const plainText = post.content.replace(/<[^>]*>/g, "").replace(/\s+/g, "");
  const readingMinutes = getReadingTime(post.content);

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
    wordCount: plainText.length,
    timeRequired: `PT${readingMinutes}M`,
    datePublished: post.date,
    dateModified: post.date,
    isAccessibleForFree: true,
    author: {
      "@type": "Organization",
      name: SITE_NAME,
      url: BASE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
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
  const faqJsonLd =
    faqItems.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqItems.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.answer,
            },
          })),
        }
      : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
      />
      {faqJsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqJsonLd) }}
        />
      ) : null}

      <ReadingProgressBar />
      <PostExitTracker
        postSlug={post.slug}
        articleType={post.articleType}
        categoryLabel={post.category}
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
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(220px,18rem)] lg:items-end">
              <div className="lg:col-span-2">
                <p className="ink-kicker">Editorial Note</p>
                <div className="ink-meta mt-6 flex flex-wrap items-center gap-3 text-xs font-bold">
                  <Link
                    href={categoryPath}
                    className="rounded-full border border-[rgba(255,246,234,0.22)] px-3 py-1 transition hover:text-[var(--ink-inverse)]"
                  >
                    {post.category}
                  </Link>
                  <span className="rounded-full border border-[rgba(255,246,234,0.22)] px-2.5 py-0.5 text-[0.68rem]">
                    {post.articleType}
                  </span>
                  <span>{formatDate(post.date)}</span>
                  <span className="opacity-40">|</span>
                  <span>約{readingMinutes}分で読める</span>
                </div>
                <h1 className="display-face mt-6 text-3xl font-semibold leading-[1.24] [text-wrap:pretty] text-[var(--ink-inverse)] sm:text-4xl lg:text-[2.8rem]">
                  {post.title}
                </h1>
              </div>

              <p className="ink-copy max-w-3xl text-sm leading-8 sm:text-base">
                {post.excerpt}
              </p>

              <EditorialVisual
                category={post.category}
                articleType={post.articleType}
                variant="feature"
                dark
                className="lg:justify-self-end lg:w-full lg:max-w-[18rem]"
              />
            </div>
          </div>

          <KeyPointPanel
            kicker="Quick Read"
            items={getQuickReadItems(post)}
            className="reveal reveal-delay"
          />
        </section>

        <CostTypeDiagnosis
          id="post-cost-diagnosis"
          kicker="30秒診断"
          title="今の状況に合う進め方を選ぶ。"
          body="通信費先行・光熱費先行・支払い集約・投資先行の4パターンで、この記事の訴求案件を切り替えます。"
          offersBySegment={diagnosisOffers}
          trackingArea="post_diagnosis_offer"
          slotPrefix={`post_diagnosis_${post.slug}`}
          postSlug={post.slug}
          articleType={post.articleType}
          categoryLabel={post.category}
          className="scroll-mt-28"
        />

        {primaryAction ? (
          <section className="paper-panel reveal reveal-delay rounded-[1.75rem] px-6 py-7 sm:px-8">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <div className="flex items-center gap-3">
                  <p className="section-kicker">
                    {post.articleType === "申込前記事" ? "Take Action" : "Next Step"}
                  </p>
                  {primaryAction.affiliate || showDirectOfferAlongsidePrimary ? (
                    <span className="pr-badge">PR</span>
                  ) : null}
                </div>
                <h2 className="display-face mt-3 text-2xl font-semibold leading-tight text-[var(--ink)]">
                  {actionHeading}
                </h2>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--ink-muted)]">
                  {actionDescription}
                </p>
              </div>

              <div className="flex shrink-0 flex-col gap-3 sm:items-end">
                {showDirectOfferAlongsidePrimary && directOffer ? (
                  <TrackedLink
                    href={directOffer.ctaHref}
                    className="affiliate-cta-button affiliate-cta-button--accent shrink-0"
                    target="_blank"
                    rel="noopener noreferrer nofollow sponsored"
                    tracking={{
                      area: "post_primary_cta",
                      slotId: "post_intro_primary_direct",
                      label: directOffer.ctaLabel,
                      offerId: directOffer.id,
                      offerName: directOffer.name,
                      postSlug: post.slug,
                      articleType: post.articleType,
                      categoryLabel: post.category,
                      variant: "primary",
                      funnelStep: "decision",
                      segment: activeSegment,
                      destination: directOffer.ctaHref,
                    }}
                  >
                    {directOffer.ctaLabel}
                    <span className="ml-2">&#x2192;</span>
                  </TrackedLink>
                ) : primaryAction.affiliate ? (
                  <TrackedLink
                    href={primaryAction.href}
                    className="affiliate-cta-button affiliate-cta-button--accent shrink-0"
                    target={primaryActionLinkProps.target}
                    rel={primaryActionLinkProps.rel}
                    tracking={{
                      area: "post_primary_cta",
                      slotId: "post_intro_primary",
                      label: primaryAction.label,
                      postSlug: post.slug,
                      articleType: post.articleType,
                      categoryLabel: post.category,
                      variant: "primary",
                      funnelStep: "decision",
                      segment: activeSegment,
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

                {showDirectOfferAlongsidePrimary ? (
                  <Link
                    href={primaryAction.href}
                    className="secondary-button shrink-0"
                    {...primaryActionLinkProps}
                  >
                    {primaryAction.label}
                    <span className="ml-2">&#x2192;</span>
                  </Link>
                ) : null}
              </div>
            </div>

            {primaryAction.affiliate || showDirectOfferAlongsidePrimary ? (
              <AffiliateComplianceNote className="mt-4" />
            ) : null}
          </section>
        ) : null}

        <article
          data-reading-root
          className="paper-panel reveal reveal-delay rounded-[2rem] px-6 py-8 sm:px-10 sm:py-12 lg:px-14"
        >
          <div className="mx-auto max-w-3xl">
            <TableOfContents items={toc} />
            <div
              className="rich-copy mt-2"
              dangerouslySetInnerHTML={{ __html: sanitizedContent }}
            />
          </div>
        </article>

        <div className="flex justify-end px-2">
          <ShareButtons title={post.title} slug={post.slug} />
        </div>

        {directOffer ? (
          <OfferMomentumPanel
            offer={directOffer}
            postSlug={post.slug}
            articleType={post.articleType}
            categoryLabel={post.category}
          />
        ) : null}

        <PostOfferPanel
          offers={postOffers}
          postSlug={post.slug}
          articleType={post.articleType}
          categoryLabel={post.category}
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

        <FAQSection items={faqItems} />

        <CrossCategoryPanel post={post} className="reveal reveal-delay" />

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

        {(prevPost || nextPost) ? (
          <nav
            aria-label="前後の記事"
            className="grid gap-4 sm:grid-cols-2"
          >
            {prevPost ? (
              <Link
                href={`/posts/${prevPost.slug}`}
                className="paper-panel group rounded-[1.5rem] px-5 py-5 transition hover:-translate-y-0.5"
              >
                <p className="text-[0.7rem] font-bold uppercase tracking-[0.14em] text-[var(--ink-subtle)]">
                  ← 前の記事
                </p>
                <p className="mt-2 text-sm font-bold leading-6 text-[var(--ink)] transition group-hover:text-[var(--accent)]">
                  {prevPost.title}
                </p>
              </Link>
            ) : (
              <div />
            )}
            {nextPost ? (
              <Link
                href={`/posts/${nextPost.slug}`}
                className="paper-panel group rounded-[1.5rem] px-5 py-5 text-right transition hover:-translate-y-0.5"
              >
                <p className="text-[0.7rem] font-bold uppercase tracking-[0.14em] text-[var(--ink-subtle)]">
                  次の記事 →
                </p>
                <p className="mt-2 text-sm font-bold leading-6 text-[var(--ink)] transition group-hover:text-[var(--accent)]">
                  {nextPost.title}
                </p>
              </Link>
            ) : null}
          </nav>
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
          supportingCopy={stickyOffer.supportingCopy}
          emphasis={stickyOffer.emphasis}
          offerId={stickyOffer.offerId}
          offerName={stickyOffer.offerName}
          recoveryLabel={recoveryOffer ? "無料で条件確認だけ先に済ませる" : undefined}
          recoveryHref={recoveryOffer?.ctaHref}
          recoveryOfferId={recoveryOffer?.id}
          recoveryOfferName={recoveryOffer?.name}
          isAffiliate
          postSlug={post.slug}
          articleType={post.articleType}
          categoryLabel={post.category}
        />
      ) : null}

      <BackToTop />
    </>
  );
}
