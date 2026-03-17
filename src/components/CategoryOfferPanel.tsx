import TrackedLink from "@/components/TrackedLink";
import {
  getFeaturedOffersForCategory,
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
  return (
    <div className="rounded-[1.4rem] border border-[var(--line)] bg-[rgba(255,250,242,0.78)] px-5 py-5">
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
      <p className="mt-3 text-sm leading-7 text-[var(--ink-muted)]">
        {offer.keyBenefit}
      </p>
      <TrackedLink
        href={offer.ctaHref}
        target="_blank"
        rel="noopener noreferrer nofollow sponsored"
        className="affiliate-cta-button affiliate-cta-button--accent mt-5"
        tracking={{
          area: "category_offer",
          label: offer.ctaLabel,
          offerId: offer.id,
          offerName: offer.name,
          categoryLabel,
          variant: "secondary",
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
          カテゴリ流入は温度感が高いので、記事一覧の前に主導線の案件を置いて離脱を減らします。
        </p>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-[minmax(0,1.12fr)_minmax(320px,0.88fr)]">
        <div className="ink-panel rounded-[1.75rem] px-6 py-7 sm:px-7">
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

          <div className="mt-5 rounded-[1rem] bg-[rgba(255,246,234,0.08)] px-4 py-4">
            <p className="text-3xl font-black tracking-tight text-[var(--ink-inverse)]">
              {primaryOffer.annualValue}
            </p>
            <p className="mt-0.5 text-[0.78rem] font-bold text-[rgba(255,246,234,0.76)]">
              {primaryOffer.annualValueLabel}
            </p>
            <p className="mt-1 text-[0.78rem] leading-5 text-[rgba(255,246,234,0.62)]">
              {primaryOffer.annualValueNote}
            </p>
          </div>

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
              label: primaryOffer.ctaLabel,
              offerId: primaryOffer.id,
              offerName: primaryOffer.name,
              categoryLabel,
              variant: "primary",
              destination: primaryOffer.ctaHref,
            }}
          >
            {primaryOffer.ctaLabel}
            <span className="ml-2">&#x2192;</span>
          </TrackedLink>
        </div>

        <div className="grid gap-4">
          {secondaryOffers.map((offer) => (
            <SecondaryOfferCard
              key={offer.id}
              offer={offer}
              categoryLabel={categoryLabel}
            />
          ))}

          <p className="pr-disclosure">
            &#x203B; 上記リンクはアフィリエイト広告（PR）です。比較や判断材料を示したうえで、条件に合う案件を案内しています。
          </p>
        </div>
      </div>
    </section>
  );
}
