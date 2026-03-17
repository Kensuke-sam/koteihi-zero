import Link from "next/link";
import { rankingContent, type RankingItem } from "@/lib/site-content";

type ArticleCTABannerProps = {
  relevantRanks?: number[];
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
      <Link
        href={item.ctaHref}
        className="affiliate-cta-button affiliate-cta-button--accent shrink-0 px-4 py-2.5 text-sm"
        {...linkProps}
      >
        {item.ctaLabel} &#x2192;
      </Link>
    </div>
  );
}

export default function ArticleCTABanner({
  relevantRanks = [1, 2],
}: ArticleCTABannerProps) {
  const items = relevantRanks
    .map((rank) => rankingContent.items.find((item) => item.rank === rank))
    .filter((item): item is RankingItem => Boolean(item));
  const hasAffiliateItems = items.some((item) => item.isAffiliate);

  return (
    <div className="paper-panel rounded-[1.75rem] px-6 py-7 sm:px-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="section-kicker">この記事のおすすめ</p>
          <h3 className="display-face mt-3 text-xl font-semibold leading-tight text-[var(--ink)]">
            次に読むガイド
          </h3>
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
