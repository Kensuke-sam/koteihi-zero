import AffiliateComplianceNote from "@/components/AffiliateComplianceNote";
import Link from "next/link";
import TrackedLink from "@/components/TrackedLink";
import {
  getArticleStepLabel,
  getTopicJourney,
  type Post,
} from "@/lib/posts";
import {
  getOfferSalesContext,
  getPrimaryOfferForPost,
} from "@/lib/offers";

type TopicJourneyPanelProps = {
  post: Post;
  className?: string;
};

export default function TopicJourneyPanel({
  post,
  className,
}: TopicJourneyPanelProps) {
  const journeyPosts = getTopicJourney(post);
  const primaryOffer = getPrimaryOfferForPost(post);
  const offerContext = primaryOffer
    ? getOfferSalesContext(primaryOffer)
    : undefined;
  const panelClassName = [
    "paper-panel rounded-[1.75rem] px-6 py-7 sm:px-8",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section className={panelClassName}>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="section-kicker">Topic Journey</p>
          <h2 className="display-face mt-3 text-2xl font-semibold leading-tight text-[var(--ink)]">
            このテーマの進め方
          </h2>
        </div>
        <p className="max-w-md text-sm leading-7 text-[var(--ink-muted)]">
          同じテーマの記事を、入口、比較、申込前の順で追うと判断が止まりにくいです。
        </p>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {journeyPosts.map((journeyPost, index) => {
          const isCurrent = journeyPost.slug === post.slug;

          return (
            <div
              key={journeyPost.slug}
              className={`rounded-[1.4rem] border px-5 py-5 ${
                isCurrent
                  ? "border-[rgba(39,70,58,0.28)] bg-[rgba(39,70,58,0.08)]"
                  : "border-[var(--line)] bg-[rgba(255,250,242,0.75)]"
              } ${index === 1 ? "md:translate-y-4" : ""}`}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-[0.78rem] font-black uppercase tracking-[0.1em] text-[var(--accent)]">
                  {getArticleStepLabel(journeyPost.articleType)}
                </span>
                <span className="rounded-full border border-[var(--line)] px-2.5 py-1 text-[0.74rem] font-bold tracking-[0.04em] text-[var(--ink-subtle)]">
                  {journeyPost.articleType}
                </span>
              </div>

              <h3 className="mt-4 text-base font-black leading-7 text-[var(--ink)]">
                {journeyPost.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-[var(--ink-muted)]">
                {journeyPost.excerpt}
              </p>

              {isCurrent ? (
                <div className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[var(--forest)]">
                  いま読んでいる記事
                </div>
              ) : (
                <Link
                  href={`/posts/${journeyPost.slug}`}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[var(--accent)] transition hover:text-[var(--accent-deep)]"
                >
                  この段階へ進む
                  <span>→</span>
                </Link>
              )}
            </div>
          );
        })}
      </div>

      {primaryOffer ? (
        <div className="mt-6 rounded-[1.5rem] border border-[rgba(165,75,42,0.18)] bg-gradient-to-r from-[rgba(165,75,42,0.06)] to-[rgba(39,70,58,0.06)] px-5 py-5 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex items-center gap-2">
                <p className="text-[0.78rem] font-black uppercase tracking-[0.1em] text-[var(--accent)]">
                  Take Action
                </p>
                <span className="pr-badge">PR</span>
              </div>
              <p className="mt-2 text-base font-black leading-tight text-[var(--ink)]">
                {primaryOffer.name}
              </p>
              <p className="mt-1 text-sm leading-6 text-[var(--ink-muted)]">
                {primaryOffer.keyBenefit}
              </p>
              {offerContext ? (
                <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-[var(--ink-subtle)]">
                  <span className="rounded-full border border-[rgba(165,75,42,0.16)] px-2.5 py-1">
                    {offerContext.bestFor}
                  </span>
                  <span className="rounded-full border border-[rgba(39,70,58,0.16)] px-2.5 py-1">
                    {offerContext.decisionWindow}
                  </span>
                </div>
              ) : null}
            </div>
            <TrackedLink
              href={primaryOffer.ctaHref}
              target="_blank"
              rel="noopener noreferrer nofollow sponsored"
              className="affiliate-cta-button affiliate-cta-button--accent shrink-0"
              tracking={{
                area: "post_primary_cta",
                slotId: `topic_journey_${post.slug}_${primaryOffer.id}`,
                label: primaryOffer.ctaLabel,
                offerId: primaryOffer.id,
                offerName: primaryOffer.name,
                postSlug: post.slug,
                variant: "primary",
                funnelStep: "decision",
                segment: "balanced",
                destination: primaryOffer.ctaHref,
              }}
            >
              {primaryOffer.ctaLabel}
              <span className="ml-2">&#x2192;</span>
            </TrackedLink>
          </div>
          <AffiliateComplianceNote className="mt-4" />
        </div>
      ) : null}
    </section>
  );
}
