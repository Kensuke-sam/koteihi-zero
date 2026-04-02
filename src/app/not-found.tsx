import Link from "next/link";
import TrackedLink from "@/components/TrackedLink";
import { getHomeRankingOffers } from "@/lib/offers";

export default function NotFound() {
  const topOffer = getHomeRankingOffers()[0];

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
      <p className="section-kicker">404 Not Found</p>

      <h1 className="display-face mt-5 text-5xl font-semibold leading-tight text-[var(--ink)] sm:text-6xl">
        ページが
        <br />
        見つかりません
      </h1>

      <p className="mt-6 max-w-sm text-sm leading-8 text-[var(--ink-muted)]">
        お探しのページは移動・削除されたか、URLが間違っている可能性があります。
      </p>

      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Link href="/" className="action-button">
          トップに戻る
        </Link>
        <Link href="/#ranking" className="secondary-button">
          おすすめ案件を見る
        </Link>
      </div>

      <div className="mt-12 w-full max-w-lg space-y-4">
        <div className="paper-panel rounded-[1.75rem] px-8 py-7">
          <p className="section-kicker">よく読まれている記事</p>
          <div className="mt-5 space-y-3">
            <Link
              href="/posts/tsushinhi-minaoshi-start-guide"
              className="group flex items-start gap-3 text-left"
            >
              <span className="mt-0.5 text-xs font-black text-[var(--accent)]">
                →
              </span>
              <span className="text-sm font-bold leading-6 text-[var(--ink)] transition group-hover:text-[var(--accent)]">
                通信費の見直しは何から始める？
              </span>
            </Link>
            <Link
              href="/posts/denki-gas-start-guide"
              className="group flex items-start gap-3 text-left"
            >
              <span className="mt-0.5 text-xs font-black text-[var(--accent)]">
                →
              </span>
              <span className="text-sm font-bold leading-6 text-[var(--ink)] transition group-hover:text-[var(--accent)]">
                電気代・ガス代の見直しはいつやる？
              </span>
            </Link>
            <Link
              href="/posts/kozafurikae-yamero-koteihi-cleca"
              className="group flex items-start gap-3 text-left"
            >
              <span className="mt-0.5 text-xs font-black text-[var(--accent)]">
                →
              </span>
              <span className="text-sm font-bold leading-6 text-[var(--ink)] transition group-hover:text-[var(--accent)]">
                固定費をクレカ1枚にまとめるだけで年間3万円浮く
              </span>
            </Link>
            <Link
              href="/posts/daigakusei-credit-card-3sen"
              className="group flex items-start gap-3 text-left"
            >
              <span className="mt-0.5 text-xs font-black text-[var(--accent)]">
                →
              </span>
              <span className="text-sm font-bold leading-6 text-[var(--ink)] transition group-hover:text-[var(--accent)]">
                大学生におすすめのクレジットカード3選
              </span>
            </Link>
          </div>
        </div>

        {topOffer ? (
          <div className="paper-panel rounded-[1.75rem] px-8 py-7">
            <div className="flex items-center gap-2">
              <p className="section-kicker">Today&apos;s Pick</p>
              <span className="pr-badge">PR</span>
            </div>
            <h2 className="mt-4 text-lg font-black leading-tight text-[var(--ink)]">
              {topOffer.name}
            </h2>
            <p className="mt-2 text-sm leading-7 text-[var(--ink-muted)]">
              {topOffer.keyBenefit}
            </p>
            <TrackedLink
              href={topOffer.ctaHref}
              target="_blank"
              rel="noopener noreferrer nofollow sponsored"
              className="affiliate-cta-button affiliate-cta-button--accent mt-5"
              tracking={{
                area: "offer_banner",
                slotId: "not_found_primary",
                label: topOffer.ctaLabel,
                offerId: topOffer.id,
                offerName: topOffer.name,
                rank: topOffer.rank,
                variant: "primary",
                funnelStep: "recover",
                segment: "balanced",
                destination: topOffer.ctaHref,
              }}
            >
              {topOffer.ctaLabel}
              <span className="ml-2">&#x2192;</span>
            </TrackedLink>
          </div>
        ) : null}
      </div>
    </div>
  );
}
