import AffiliateComplianceNote from "@/components/AffiliateComplianceNote";
import OfferVisual from "@/components/OfferVisual";
import TrackedLink from "@/components/TrackedLink";
import type { AffiliateOffer } from "@/lib/offers";

type PostOfferPanelProps = {
  offers: AffiliateOffer[];
  postSlug: string;
  articleType?: string;
  categoryLabel?: string;
  heading?: string;
  subheading?: string;
};

export default function PostOfferPanel({
  offers,
  postSlug,
  articleType,
  categoryLabel,
  heading = "この記事で紹介した案件",
  subheading = "比較・検討が済んだら、ここから条件を確認できます。",
}: PostOfferPanelProps) {
  if (offers.length === 0) {
    return null;
  }

  return (
    <section className="paper-panel reveal rounded-[2rem] px-6 py-8 sm:px-10 sm:py-10">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="section-kicker">Recommended</p>
          <h2 className="display-face mt-3 text-2xl font-semibold leading-tight text-[var(--ink)] sm:text-3xl">
            {heading}
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--ink-muted)]">
            {subheading}
          </p>
        </div>
        <span className="pr-badge mt-1 shrink-0">PR</span>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {offers.map((offer, index) => (
          <div
            key={offer.id}
            className="flex flex-col rounded-[1.5rem] border border-[var(--line)] bg-[rgba(255,250,242,0.85)] px-5 py-5"
          >
            <OfferVisual
              offerId={offer.id}
              tag={offer.tag}
              provider={offer.provider}
              variant="compact"
              className="mb-4"
            />

            <div className="flex items-center gap-2">
              <span className="rounded-full bg-[var(--forest-soft)] px-2.5 py-1 text-[0.76rem] font-bold tracking-[0.04em] text-[var(--forest)]">
                {offer.tag}
              </span>
              <span className="pr-badge">PR</span>
            </div>
            <h3 className="mt-3 text-lg font-black leading-tight text-[var(--ink)]">
              {offer.name}
            </h3>
            <p className="mt-1 text-xs font-bold text-[var(--ink-subtle)]">
              {offer.provider}
            </p>
            <p className="mt-3 flex-1 text-sm leading-7 text-[var(--ink-muted)]">
              {offer.keyBenefit}
            </p>
            <ul className="mt-3 space-y-1.5">
              {offer.features.slice(0, 2).map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2 text-sm leading-6 text-[var(--ink-muted)]"
                >
                  <span className="mt-0.5 text-xs font-black text-[var(--forest)]">
                    &#x2713;
                  </span>
                  {feature}
                </li>
              ))}
            </ul>
            <TrackedLink
              href={offer.ctaHref}
              target="_blank"
              rel="noopener noreferrer nofollow sponsored"
              className="affiliate-cta-button affiliate-cta-button--accent mt-5"
              tracking={{
                area: "post_primary_cta",
                slotId: `post_offer_panel_${index + 1}_${offer.id}`,
                label: offer.ctaLabel,
                offerId: offer.id,
                offerName: offer.name,
                postSlug,
                articleType,
                categoryLabel,
                variant: index === 0 ? "primary" : "secondary",
                funnelStep: "decision",
                segment: "balanced",
                destination: offer.ctaHref,
              }}
            >
              {offer.ctaLabel}
              <span className="ml-2">&#x2192;</span>
            </TrackedLink>
          </div>
        ))}
      </div>

      <AffiliateComplianceNote className="mt-5" />
    </section>
  );
}
