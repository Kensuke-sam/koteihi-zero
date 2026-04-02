import AffiliateComplianceNote from "@/components/AffiliateComplianceNote";
import OfferVisual from "@/components/OfferVisual";
import TrackedLink from "@/components/TrackedLink";
import {
  getHomeSprintOffers,
  getOfferSalesContext,
} from "@/lib/offers";

export default function HomeOfferSprintSection() {
  const offers = getHomeSprintOffers();

  if (offers.length === 0) {
    return null;
  }

  return (
    <section id="money-route" className="space-y-5 scroll-mt-28">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="section-kicker">Quick Picks</p>
          <h2 className="display-face mt-3 text-3xl font-semibold leading-tight text-[var(--ink)] sm:text-4xl">
            迷う前に、条件確認だけ先に終わらせる。
          </h2>
        </div>
        <p className="max-w-xl text-sm leading-7 text-[var(--ink-muted)]">
          固定費の見直しと相性がよく、条件を確認しやすい候補だけを先にまとめています。全部読む前でも、候補整理まではここから進めます。
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {offers.map((offer, index) => {
          const context = getOfferSalesContext(offer);

          return (
            <div
              key={offer.id}
              className={`paper-panel reveal rounded-[1.75rem] px-6 py-6 sm:px-7 ${
                index === 1 ? "lg:translate-y-6" : ""
              }`}
            >
              <OfferVisual
                offerId={offer.id}
                tag={offer.tag}
                provider={offer.provider}
                variant="card"
                className="mb-5"
              />

              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[var(--forest-soft)] px-2.5 py-1 text-[0.76rem] font-bold tracking-[0.04em] text-[var(--forest)]">
                  {offer.tag}
                </span>
                <span className="pr-badge">PR</span>
              </div>

              <p className="mt-4 text-[0.72rem] font-black uppercase tracking-[0.14em] text-[var(--accent)]">
                向いている人
              </p>
              <h3 className="mt-2 text-xl font-black leading-tight text-[var(--ink)]">
                {context.bestFor}
              </h3>
              <p className="mt-3 text-sm font-bold leading-6 text-[var(--ink)]">
                {offer.name}
              </p>
              <p className="mt-3 text-sm leading-7 text-[var(--ink-muted)]">
                {offer.keyBenefit}
              </p>

              <div className="mt-5 space-y-3">
                <div className="rounded-[1rem] border border-[var(--line)] bg-[rgba(255,250,242,0.76)] px-4 py-3">
                  <p className="text-[0.72rem] font-black uppercase tracking-[0.14em] text-[var(--ink-subtle)]">
                    確認の目安
                  </p>
                  <p className="mt-2 text-sm leading-6 text-[var(--ink)]">
                    {context.decisionWindow}
                  </p>
                </div>
                <div className="rounded-[1rem] border border-[var(--line)] bg-[rgba(255,250,242,0.76)] px-4 py-3">
                  <p className="text-[0.72rem] font-black uppercase tracking-[0.14em] text-[var(--ink-subtle)]">
                    先に見る理由
                  </p>
                  <p className="mt-2 text-sm leading-6 text-[var(--ink)]">
                    {context.pushReason}
                  </p>
                </div>
              </div>

              <TrackedLink
                href={offer.ctaHref}
                target="_blank"
                rel="noopener noreferrer nofollow sponsored"
                className="affiliate-cta-button affiliate-cta-button--accent mt-6 w-full"
                tracking={{
                  area: "home_offer_sprint",
                  slotId: `home_offer_sprint_${index + 1}`,
                  label: offer.ctaLabel,
                  offerId: offer.id,
                  offerName: offer.name,
                  variant: index === 0 ? "primary" : "secondary",
                  funnelStep: "discover",
                  segment: "balanced",
                  destination: offer.ctaHref,
                }}
              >
                {offer.ctaLabel}
                <span className="ml-2">&#x2192;</span>
              </TrackedLink>

              <p className="mt-3 text-xs leading-6 text-[var(--ink-subtle)]">
                {context.reassurance}
              </p>
            </div>
          );
        })}
      </div>

      <AffiliateComplianceNote />
    </section>
  );
}
