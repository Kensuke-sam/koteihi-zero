import AffiliateComplianceNote from "@/components/AffiliateComplianceNote";
import OfferVisual from "@/components/OfferVisual";
import TrackedLink from "@/components/TrackedLink";
import {
  getFeaturedOffersForCategory,
  getOfferSalesContext,
  type AffiliateOffer,
} from "@/lib/offers";

type CategoryOfferPanelProps = {
  categoryLabel: string;
};

function SecondaryOfferCard({
  offer,
  categoryLabel,
}: {
  offer: AffiliateOffer;
  categoryLabel: string;
}) {
  const context = getOfferSalesContext(offer);

  return (
    <div className="rounded-[1.4rem] border border-[var(--line)] bg-[rgba(255,250,242,0.78)] px-5 py-5">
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
      <h3 className="mt-4 text-lg font-black leading-tight text-[var(--ink)]">
        {offer.name}
      </h3>
      <p className="mt-1 text-xs font-bold text-[var(--ink-subtle)]">
        {offer.provider}
      </p>
      <p className="mt-3 text-[0.72rem] font-black uppercase tracking-[0.14em] text-[var(--accent)]">
        {context.bestFor}
      </p>
      <p className="mt-3 text-sm leading-7 text-[var(--ink-muted)]">
        {offer.keyBenefit}
      </p>
      <p className="mt-3 text-xs leading-6 text-[var(--ink-subtle)]">
        {context.decisionWindow}
      </p>
      <TrackedLink
        href={offer.ctaHref}
        target="_blank"
        rel="noopener noreferrer nofollow sponsored"
        className="affiliate-cta-button affiliate-cta-button--accent mt-5"
        tracking={{
          area: "category_offer",
          slotId: `category_secondary_${offer.id}`,
          label: offer.ctaLabel,
          offerId: offer.id,
          offerName: offer.name,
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
  );
}

export default function CategoryOfferPanel({
  categoryLabel,
}: CategoryOfferPanelProps) {
  const [primaryOffer, ...secondaryOffers] = getFeaturedOffersForCategory(
    categoryLabel,
    3,
  );
  const primaryContext = primaryOffer
    ? getOfferSalesContext(primaryOffer)
    : undefined;

  if (!primaryOffer) {
    return null;
  }

  return (
    <section className="paper-panel reveal rounded-[2rem] px-6 py-8 sm:px-10 sm:py-10">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="section-kicker">Top Offer</p>
          <h2 className="display-face mt-3 text-3xl font-semibold leading-tight text-[var(--ink)]">
            このカテゴリで先に見る案件
          </h2>
        </div>
        <p className="max-w-md text-sm leading-7 text-[var(--ink-muted)]">
          比較しやすく、条件確認まで進みやすい候補を先にまとめています。
        </p>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-[minmax(0,1.12fr)_minmax(320px,0.88fr)]">
        <div className="ink-panel rounded-[1.75rem] px-6 py-7 sm:px-7">
          <OfferVisual
            offerId={primaryOffer.id}
            tag={primaryOffer.tag}
            provider={primaryOffer.provider}
            variant="wide"
            dark
            className="mb-6"
          />

          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[rgba(255,246,234,0.12)] px-3 py-1 text-xs font-bold tracking-[0.13em] text-[var(--ink-inverse-muted)]">
              {primaryOffer.tag}
            </span>
            <span className="pr-badge">PR</span>
          </div>

          <h3 className="display-face mt-5 text-2xl font-semibold leading-tight text-[var(--ink-inverse)]">
            {primaryOffer.name}
          </h3>
          <p className="mt-1 text-[0.78rem] font-bold text-[rgba(255,246,234,0.68)]">
            {primaryOffer.provider}
          </p>
          <p className="mt-4 text-sm leading-7 text-[var(--ink-inverse-muted)]">
            {primaryOffer.keyBenefit}
          </p>

          {primaryContext ? (
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              <div className="rounded-[1rem] bg-[rgba(255,246,234,0.08)] px-4 py-4">
            <p className="text-[0.72rem] font-black uppercase tracking-[0.14em] text-[rgba(255,246,234,0.62)]">
                  向いている人
                </p>
                <p className="mt-2 text-sm leading-6 text-[var(--ink-inverse)]">
                  {primaryContext.bestFor}
                </p>
              </div>
              <div className="rounded-[1rem] bg-[rgba(255,246,234,0.08)] px-4 py-4">
                <p className="text-[0.72rem] font-black uppercase tracking-[0.14em] text-[rgba(255,246,234,0.62)]">
                  確認の目安
                </p>
                <p className="mt-2 text-sm leading-6 text-[var(--ink-inverse)]">
                  {primaryContext.decisionWindow}
                </p>
              </div>
              <div className="rounded-[1rem] bg-[rgba(255,246,234,0.08)] px-4 py-4">
                <p className="text-[0.72rem] font-black uppercase tracking-[0.14em] text-[rgba(255,246,234,0.62)]">
                  先に見る理由
                </p>
                <p className="mt-2 text-sm leading-6 text-[var(--ink-inverse)]">
                  {primaryContext.pushReason}
                </p>
              </div>
            </div>
          ) : null}

          <ul className="mt-5 space-y-2.5">
            {primaryOffer.features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2 text-sm leading-6 text-[rgba(255,246,234,0.82)]"
              >
                <span className="mt-0.5 text-xs font-black text-[#8ecfaa]">
                  &#x2713;
                </span>
                {feature}
              </li>
            ))}
          </ul>

          <TrackedLink
            href={primaryOffer.ctaHref}
            target="_blank"
            rel="noopener noreferrer nofollow sponsored"
            className="affiliate-cta-button affiliate-cta-button--light mt-7"
            tracking={{
              area: "category_offer",
              slotId: `category_primary_${primaryOffer.id}`,
              label: primaryOffer.ctaLabel,
              offerId: primaryOffer.id,
              offerName: primaryOffer.name,
              categoryLabel,
              variant: "primary",
              funnelStep: "decision",
              segment: "balanced",
              destination: primaryOffer.ctaHref,
            }}
          >
            {primaryOffer.ctaLabel}
            <span className="ml-2">&#x2192;</span>
          </TrackedLink>
          {primaryContext ? (
            <p className="mt-3 text-xs leading-6 text-[rgba(255,246,234,0.68)]">
              {primaryContext.reassurance}
            </p>
          ) : null}
        </div>

        <div className="grid gap-4">
          {secondaryOffers.map((offer) => (
            <SecondaryOfferCard
              key={offer.id}
              offer={offer}
              categoryLabel={categoryLabel}
            />
          ))}

          <AffiliateComplianceNote />
        </div>
      </div>
    </section>
  );
}
