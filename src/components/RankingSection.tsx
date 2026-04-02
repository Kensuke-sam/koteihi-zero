import AffiliateComplianceNote from "@/components/AffiliateComplianceNote";
import OfferVisual from "@/components/OfferVisual";
import TrackedLink from "@/components/TrackedLink";
import { getOfferSalesContext } from "@/lib/offers";
import { rankingContent, type RankingItem } from "@/lib/site-content";

const medalColors = ["#C9960C", "#7A8E91", "#A0673A"];

function RankingCard({ item }: { item: RankingItem }) {
  const isDark = item.rank === 1;
  const medalColor = medalColors[item.rank - 1] ?? "#A0673A";
  const context = getOfferSalesContext(item);
  const linkProps = item.isExternal
    ? {
        target: "_blank",
        rel: item.isAffiliate
          ? "noopener noreferrer nofollow sponsored"
          : "noopener noreferrer",
      }
    : {};

  const cardClass = [
    "relative flex flex-col rounded-[1.75rem] px-6 py-7 sm:px-7",
    isDark ? "ink-panel" : "paper-panel",
    item.rank === 1 ? "ring-1 ring-[rgba(201,150,12,0.35)] lg:scale-[1.025]" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={cardClass}>
      {item.isAffiliate ? (
        <span className="pr-badge absolute right-5 top-5">PR</span>
      ) : null}

      <div className="flex items-center gap-3">
        <span
          className="ranking-medal"
          style={{ borderColor: medalColor, color: medalColor }}
        >
          <span className="ranking-medal-number">{item.rank}</span>
          <span className="ranking-medal-suffix">位</span>
        </span>
        <span
          className={`rounded-full px-3 py-1 text-xs font-bold tracking-[0.13em] ${
            isDark
              ? "bg-[rgba(255,246,234,0.12)] text-[var(--ink-inverse-muted)]"
              : "bg-[var(--forest-soft)] text-[var(--forest)]"
          }`}
        >
          {item.tag}
        </span>
      </div>

      <OfferVisual
        offerId={item.id}
        tag={item.tag}
        provider={item.provider}
        variant="card"
        dark={isDark}
        className="mt-5"
      />

      <h3
        className={`display-face mt-5 text-2xl font-semibold leading-tight ${
          isDark ? "text-[var(--ink-inverse)]" : "text-[var(--ink)]"
        }`}
      >
        {item.name}
      </h3>
      <p
        className={`mt-1 text-[0.78rem] font-bold ${
          isDark ? "text-[rgba(255,246,234,0.68)]" : "text-[var(--ink-subtle)]"
        }`}
      >
        {item.provider}
      </p>

      <p
        className={`mt-4 text-sm font-bold leading-6 ${
          isDark ? "text-[var(--ink-inverse-muted)]" : "text-[var(--ink-soft)]"
        }`}
      >
        {item.keyBenefit}
      </p>

      <div
        className={`mt-5 rounded-[1rem] px-4 py-4 ${
          isDark
            ? "bg-[rgba(255,246,234,0.07)]"
            : "border border-[rgba(165,75,42,0.12)] bg-[rgba(165,75,42,0.06)]"
        }`}
      >
        <p
          className={`mt-0.5 text-[0.78rem] font-bold ${
            isDark ? "text-[rgba(255,246,234,0.74)]" : "text-[var(--accent)]"
          }`}
        >
          向いている人
        </p>
        <p
          className={`mt-0.5 text-[0.78rem] leading-5 ${
            isDark
              ? "text-[rgba(255,246,234,0.62)]"
              : "text-[var(--ink-subtle)]"
          }`}
        >
          {context.bestFor}
        </p>
        <p
          className={`mt-3 text-[0.78rem] font-bold ${
            isDark ? "text-[rgba(255,246,234,0.74)]" : "text-[var(--accent)]"
          }`}
        >
          確認の目安
        </p>
        <p
          className={`mt-0.5 text-[0.78rem] leading-5 ${
            isDark
              ? "text-[rgba(255,246,234,0.62)]"
              : "text-[var(--ink-subtle)]"
          }`}
        >
          {context.decisionWindow}
        </p>
      </div>

      <ul className="mt-5 flex-1 space-y-2.5">
        {item.features.map((feature) => (
          <li
            key={feature}
            className={`flex items-start gap-2 text-sm leading-6 ${
              isDark
                ? "text-[rgba(255,246,234,0.82)]"
                : "text-[var(--ink-muted)]"
            }`}
          >
            <span
              className={`mt-0.5 text-xs font-black ${
                isDark ? "text-[#8ecfaa]" : "text-[var(--forest)]"
              }`}
            >
              &#x2713;
            </span>
            {feature}
          </li>
        ))}
      </ul>

      <TrackedLink
        href={item.ctaHref}
        className={`affiliate-cta-button mt-7 ${
          isDark
            ? "affiliate-cta-button--light"
            : "affiliate-cta-button--accent"
        }`}
        target={linkProps.target}
        rel={linkProps.rel}
        tracking={{
          area: "home_ranking",
          slotId: `home_ranking_${item.rank}`,
          label: item.ctaLabel,
          offerId: item.id,
          offerName: item.name,
          rank: item.rank,
          variant: item.rank === 1 ? "primary" : "secondary",
          funnelStep: "discover",
          segment: "balanced",
          destination: item.ctaHref,
        }}
      >
        {item.ctaLabel}
        <span className="ml-2">&#x2192;</span>
      </TrackedLink>
    </div>
  );
}

export default function RankingSection() {
  const hasAffiliateItems = rankingContent.items.some((item) => item.isAffiliate);

  return (
    <section id="ranking" className="space-y-6 scroll-mt-28">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="section-kicker">{rankingContent.kicker}</p>
          <h2 className="display-face mt-3 text-3xl font-semibold leading-tight text-[var(--ink)] sm:text-4xl">
            {rankingContent.title}
          </h2>
        </div>
        <div className="flex flex-col items-start gap-2 sm:items-end">
          <p className="max-w-xs text-sm leading-7 text-[var(--ink-muted)]">
            {rankingContent.body}
          </p>
          {hasAffiliateItems ? (
            <span className="pr-disclosure">
              &#x203B; 本セクションはアフィリエイト広告を含みます
            </span>
          ) : null}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {rankingContent.items.map((item) => (
          <RankingCard key={item.rank} item={item} />
        ))}
      </div>

      {hasAffiliateItems ? (
        <AffiliateComplianceNote />
      ) : null}
    </section>
  );
}
