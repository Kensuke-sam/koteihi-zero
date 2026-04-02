import AffiliateComplianceNote from "@/components/AffiliateComplianceNote";
import OfferVisual from "@/components/OfferVisual";
import TrackedLink from "@/components/TrackedLink";
import {
  getOfferSalesContext,
  type AffiliateOffer,
} from "@/lib/offers";

type OfferMomentumPanelProps = {
  offer: AffiliateOffer;
  postSlug: string;
  articleType: string;
  categoryLabel: string;
};

export default function OfferMomentumPanel({
  offer,
  postSlug,
  articleType,
  categoryLabel,
}: OfferMomentumPanelProps) {
  const context = getOfferSalesContext(offer);
  const title =
    articleType === "申込前記事"
      ? "確認が済んだら、そのまま条件確認へ進める。"
      : "比較で止める前に、候補を1つだけ開いておく。";

  return (
    <section className="paper-panel reveal rounded-[2rem] px-6 py-8 sm:px-10 sm:py-10">
      <OfferVisual
        offerId={offer.id}
        tag={offer.tag}
        provider={offer.provider}
        variant="wide"
        className="mb-6"
      />

      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <p className="section-kicker">Decision Assist</p>
            <span className="pr-badge">PR</span>
          </div>
          <h2 className="display-face mt-3 text-2xl font-semibold leading-tight text-[var(--ink)] sm:text-3xl">
            {title}
          </h2>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-[var(--ink-muted)]">
            {offer.keyBenefit}
          </p>
        </div>

        <TrackedLink
          href={offer.ctaHref}
          target="_blank"
          rel="noopener noreferrer nofollow sponsored"
          className="affiliate-cta-button affiliate-cta-button--accent shrink-0"
          tracking={{
            area: "post_primary_cta",
            slotId: `offer_momentum_${postSlug}_${offer.id}`,
            label: offer.ctaLabel,
            offerId: offer.id,
            offerName: offer.name,
            postSlug,
            articleType,
            categoryLabel,
            variant: "secondary",
            funnelStep: "decision",
            segment: "balanced",
            destination: offer.ctaHref,
          }}
        >
          {offer.ctaLabel}
          <span className="ml-2">&#x2192;</span>
        </TrackedLink>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <div className="rounded-[1.4rem] border border-[var(--line)] bg-[rgba(255,250,242,0.78)] px-5 py-5">
          <p className="text-[0.72rem] font-black uppercase tracking-[0.14em] text-[var(--accent)]">
            向いている人
          </p>
          <p className="mt-3 text-sm leading-7 text-[var(--ink)]">
            {context.bestFor}
          </p>
        </div>
        <div className="rounded-[1.4rem] border border-[var(--line)] bg-[rgba(255,250,242,0.78)] px-5 py-5">
          <p className="text-[0.72rem] font-black uppercase tracking-[0.14em] text-[var(--accent)]">
            確認の目安
          </p>
          <p className="mt-3 text-sm leading-7 text-[var(--ink)]">
            {context.decisionWindow}
          </p>
        </div>
        <div className="rounded-[1.4rem] border border-[var(--line)] bg-[rgba(255,250,242,0.78)] px-5 py-5">
          <p className="text-[0.72rem] font-black uppercase tracking-[0.14em] text-[var(--accent)]">
            先に見る理由
          </p>
          <p className="mt-3 text-sm leading-7 text-[var(--ink)]">
            {context.pushReason}
          </p>
        </div>
      </div>

      <AffiliateComplianceNote className="mt-5" />
    </section>
  );
}
