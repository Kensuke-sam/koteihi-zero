import Link from "next/link";
import EditorialVisual from "@/components/EditorialVisual";
import TrackedLink from "@/components/TrackedLink";
import {
  getOfferSalesContext,
  getPrimaryOfferForPost,
} from "@/lib/offers";
import type { Post } from "@/lib/posts";
import { formatDate, getReadingTime } from "@/lib/site-content";

type PostCardProps = {
  post: Post;
  className?: string;
  compact?: boolean;
  tone?: "accent" | "forest";
  variant?: "default" | "archive";
};

const categoryDotColor: Record<string, string> = {
  クレジットカード: "bg-[var(--accent)]",
  固定費削減: "bg-[var(--forest)]",
  格安SIM: "bg-[#3a7abf]",
  "電力・ガス": "bg-[#7a9e3a]",
  投資: "bg-[#9c6a1d]",
  保険: "bg-[#8a5abf]",
  節約術: "bg-[#bf8a2a]",
};

export default function PostCard({
  post,
  className,
  compact = false,
  tone = "accent",
  variant = "default",
}: PostCardProps) {
  const readingTime = getReadingTime(post.content);
  const dotColor = categoryDotColor[post.category] ?? "bg-[var(--ink-subtle)]";
  const primaryOffer = getPrimaryOfferForPost(post);
  const offerContext = primaryOffer
    ? getOfferSalesContext(primaryOffer)
    : undefined;
  const actionLabel =
    post.articleType === "入口記事"
      ? "ここから始める"
      : post.articleType === "比較記事"
        ? "比較を見る"
        : "申込前チェックを見る";
  const isArchive = variant === "archive";

  const rootClassName = [
    isArchive
      ? "paper-panel group flex h-full flex-col rounded-[1.4rem] px-5 py-5 transition hover:-translate-y-0.5 sm:px-6"
      : "paper-panel group flex h-full flex-col rounded-[1.75rem] px-6 py-6 transition hover:-translate-y-0.5 sm:px-7",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const badgeClassName =
    tone === "forest"
      ? "rounded-full bg-[var(--forest-soft)] px-3 py-1 text-[0.78rem] font-bold tracking-[0.08em] text-[var(--forest)]"
      : "rounded-full bg-[var(--accent-soft)] px-3 py-1 text-[0.78rem] font-bold tracking-[0.08em] text-[var(--accent)]";

  const typeBadgeClassName =
    "rounded-full border border-[var(--line)] bg-[rgba(255,250,242,0.78)] px-2.5 py-1 text-[0.74rem] font-bold tracking-[0.04em] text-[var(--ink-subtle)]";

  const linkClassName =
    tone === "forest" ? "text-[var(--forest)]" : "text-[var(--accent)]";

  if (isArchive) {
    return (
      <article className={rootClassName}>
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`inline-block h-2 w-2 flex-shrink-0 rounded-full ${dotColor}`}
          />
          <div className={badgeClassName}>{post.category}</div>
          <div className={typeBadgeClassName}>{post.articleType}</div>
          <div className="ml-auto flex flex-wrap items-center gap-2 text-[0.74rem] font-bold text-[var(--ink-subtle)]">
            <span>{formatDate(post.date)}</span>
            <span className="inline-flex items-center gap-1 rounded-full border border-[var(--line)] px-2 py-0.5">
              約{readingTime}分
            </span>
          </div>
        </div>

        <h3 className="mt-4 text-xl font-black leading-tight text-[var(--ink)] sm:text-[1.35rem]">
          <Link
            href={`/posts/${post.slug}`}
            className="transition hover:text-[var(--accent)]"
          >
            {post.title}
          </Link>
        </h3>

        <p className="mt-3 text-sm leading-7 text-[var(--ink-muted)]">
          {post.excerpt}
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[rgba(20,32,21,0.08)] pt-4">
          <div className="flex flex-wrap items-center gap-2 text-[0.78rem] font-bold text-[var(--ink-subtle)]">
            <span className="rounded-full bg-[rgba(20,32,21,0.05)] px-3 py-1">
              {post.moneyTopic}
            </span>
            <span className="rounded-full bg-[rgba(20,32,21,0.05)] px-3 py-1">
              {post.refreshCycleDays}日ごとに見直し
            </span>
          </div>

          <Link
            href={`/posts/${post.slug}`}
            className={`inline-flex items-center gap-2 text-sm font-bold ${linkClassName}`}
          >
            {actionLabel}
            <span className="transition group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </article>
    );
  }

  return (
    <article className={rootClassName}>
      <EditorialVisual
        category={post.category}
        articleType={post.articleType}
        variant="card"
        className="mb-5"
      />

      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`inline-block h-2 w-2 flex-shrink-0 rounded-full ${dotColor}`}
          />
          <div className={badgeClassName}>{post.category}</div>
          <div className={typeBadgeClassName}>{post.articleType}</div>
        </div>

        <div className="flex flex-shrink-0 items-center gap-2 text-[0.78rem] font-bold text-[var(--ink-subtle)]">
          <span className="hidden sm:inline">{formatDate(post.date)}</span>
          <span className="inline-flex items-center gap-1 rounded-full border border-[var(--line)] px-2 py-0.5 text-[0.74rem]">
            <svg
              width="10"
              height="10"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
            約{readingTime}分
          </span>
        </div>
      </div>

      <p className="mt-2 text-[0.78rem] font-bold text-[var(--ink-subtle)] sm:hidden">
        {formatDate(post.date)}
      </p>

      <h3
        className={
          compact
            ? "mt-4 text-xl font-black leading-tight text-[var(--ink)]"
            : "mt-5 text-2xl font-black leading-tight text-[var(--ink)]"
        }
      >
        <Link
          href={`/posts/${post.slug}`}
          className="transition hover:text-[var(--accent)]"
        >
          {post.title}
        </Link>
      </h3>

      <p
        className={
          compact
            ? "mt-3 text-sm leading-7 text-[var(--ink-muted)]"
            : "mt-4 flex-1 text-sm leading-7 text-[var(--ink-muted)] sm:text-base"
        }
      >
        {post.excerpt}
      </p>

      {primaryOffer && offerContext ? (
        <div className="mt-5 rounded-[1.25rem] border border-[rgba(165,75,42,0.14)] bg-[rgba(165,75,42,0.05)] px-4 py-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="pr-badge">PR</span>
            <span className="text-[0.72rem] font-black uppercase tracking-[0.14em] text-[var(--accent)]">
              {primaryOffer.provider}
            </span>
          </div>
          <p className="mt-3 text-sm font-bold leading-6 text-[var(--ink)]">
            {offerContext.bestFor}
          </p>
          <p className="mt-2 text-xs leading-6 text-[var(--ink-subtle)]">
            {offerContext.decisionWindow}
          </p>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <TrackedLink
              href={primaryOffer.ctaHref}
              target="_blank"
              rel="noopener noreferrer nofollow sponsored"
              className="affiliate-cta-button affiliate-cta-button--accent w-full justify-center text-sm"
              tracking={{
                area: "post_card_offer",
                slotId: `post_card_${post.slug}_${primaryOffer.id}`,
                label: primaryOffer.ctaLabel,
                offerId: primaryOffer.id,
                offerName: primaryOffer.name,
                postSlug: post.slug,
                articleType: post.articleType,
                categoryLabel: post.category,
                variant: "primary",
                funnelStep: "consider",
                segment: "balanced",
                destination: primaryOffer.ctaHref,
              }}
            >
              公式で条件確認
              <span className="ml-2">&#x2192;</span>
            </TrackedLink>
            <Link
              href={`/posts/${post.slug}`}
              className="secondary-button w-full justify-center text-sm"
            >
              {actionLabel}
              <span className="ml-2 transition group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </div>
      ) : (
        <Link
          href={`/posts/${post.slug}`}
          className={`mt-5 inline-flex items-center gap-2 text-sm font-bold ${linkClassName}`}
        >
          {actionLabel}
          <span className="transition group-hover:translate-x-1">→</span>
        </Link>
      )}
    </article>
  );
}
