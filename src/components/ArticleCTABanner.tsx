import TrackedLink from "@/components/TrackedLink";
import { rankingContent, type RankingItem } from "@/lib/site-content";

type ArticleCTABannerProps = {
  relevantRanks?: number[];
  kicker?: string;
  title?: string;
  body?: string;
};

function CompactCard({ item }: { item: RankingItem }) {
  const linkProps = item.isExternal
    ? {
        target: "_blank",
        rel: item.isAffiliate
          ? "noopener noreferrer nofollow sponsored"
          : "noopener noreferrer",
      }
    : {};

  return (
    <div className="flex items-center justify-between gap-4 rounded-[1.1rem] border border-[var(--line)] bg-[rgba(255,250,242,0.85)] px-4 py-4 transition hover:border-[rgba(165,75,42,0.22)]">
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-[0.7rem] font-black text-[var(--accent)]">
            {item.rank}位
          </span>
          <span className="rounded-full bg-[var(--forest-soft)] px-2 py-0.5 text-[0.7rem] font-bold text-[var(--forest)]">
            {item.tag}
          </span>
        </div>
        <p className="mt-1.5 text-sm font-black leading-tight text-[var(--ink)]">
          {item.name}
        </p>
        <p className="mt-0.5 text-xs leading-5 text-[var(--ink-muted)]">
          {item.keyBenefit}
        </p>
      </div>
      <TrackedLink
        href={item.ctaHref}
        className="affiliate-cta-button affiliate-cta-button--accent shrink-0 px-4 py-2.5 text-sm"
        target={linkProps.target}
        rel={linkProps.rel}
        tracking={{
          area: "offer_banner",
          label: item.ctaLabel,
          offerId: item.id,
          offerName: item.name,
          rank: item.rank,
          variant: item.rank === 1 ? "primary" : "secondary",
          destination: item.ctaHref,
        }}
      >
        {item.ctaLabel} &#x2192;
      </TrackedLink>
    </div>
  );
}

export default function ArticleCTABanner({
  relevantRanks = [1, 2],
  kicker = "High Value Offers",
  title = "今月の高単価案件を先に見る",
  body = "記事を読み切る前に、成果単価が大きい案件だけ先に確認できます。",
}: ArticleCTABannerProps) {
  const items = relevantRanks
    .map((rank) => rankingContent.items.find((item) => item.rank === rank))
    .filter((item): item is RankingItem => Boolean(item));
  const hasAffiliateItems = items.some((item) => item.isAffiliate);

  return (
    <div className="paper-panel rounded-[1.75rem] px-6 py-7 sm:px-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="section-kicker">{kicker}</p>
          <h3 className="display-face mt-3 text-xl font-semibold leading-tight text-[var(--ink)]">
            {title}
          </h3>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--ink-muted)]">
            {body}
          </p>
        </div>
        {hasAffiliateItems ? (
          <span className="pr-badge mt-1 shrink-0">PR</span>
        ) : null}
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {items.map((item) => (
          <CompactCard key={item.rank} item={item} />
        ))}
      </div>

      {hasAffiliateItems ? (
        <p className="mt-4 text-[0.72rem] leading-5 text-[var(--ink-subtle)]">
          &#x203B; 上記リンクはアフィリエイト広告（PR）です。掲載情報は公正な情報提供を目的としており、内容の指示を広告主から受けることはありません。
        </p>
      ) : null}
    </div>
  );
}
