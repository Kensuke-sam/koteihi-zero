import Link from "next/link";
import TrackedLink from "@/components/TrackedLink";
import { SITE_NAME } from "@/lib/constants";
import { getHomeRankingOffers } from "@/lib/offers";

export default function Footer() {
  const topOffers = getHomeRankingOffers().slice(0, 3);

  return (
    <footer className="mt-16 border-t border-[var(--line-strong)]">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto_auto]">
          <div className="max-w-xl">
            <p className="section-kicker">Lean Monthly Life</p>
            <Link
              href="/"
              className="display-face mt-3 inline-block text-lg font-semibold text-[var(--ink)] transition hover:text-[var(--accent)]"
            >
              {SITE_NAME}
            </Link>
            <p className="mt-3 text-sm leading-7 text-[var(--ink-muted)]">
              節約を気合いで続けるより、毎月の支払い導線を先に整える。そのための実践メモをまとめています。
            </p>

            <div className="mt-5 border-l-2 border-[var(--line-strong)] pl-3">
              <p className="text-[0.78rem] font-bold uppercase tracking-[0.1em] text-[var(--accent)]">
                広告掲載について
              </p>
              <p className="mt-1.5 text-xs leading-6 text-[var(--ink-subtle)]">
                本サイトの記事・ランキングにはアフィリエイト広告（PR）が含まれています。
                掲載内容は公正な情報提供を目的としており、広告主から内容の指示を受けることはありません。
                広告配信・効果計測のため外部事業者へ情報送信される場合があります。
              </p>
            </div>
          </div>

          <div className="flex flex-col items-start gap-3">
            <p className="text-xs font-black uppercase tracking-[0.14em] text-[var(--accent)]">
              注目案件
            </p>
            {topOffers.map((offer) => (
              <TrackedLink
                key={offer.id}
                href={offer.ctaHref}
                target="_blank"
                rel="noopener noreferrer nofollow sponsored"
                className="group flex items-center gap-2 text-sm font-bold text-[var(--ink-soft)] transition hover:text-[var(--accent)]"
                tracking={{
                  area: "home_ranking",
                  slotId: `footer_rank_${offer.rank}`,
                  label: offer.ctaLabel,
                  offerId: offer.id,
                  offerName: offer.name,
                  rank: offer.rank,
                  variant: "secondary",
                  funnelStep: "consider",
                  segment: "balanced",
                  destination: offer.ctaHref,
                }}
              >
                <span className="text-[0.78rem] font-black text-[var(--accent)]">
                  {offer.rank}位
                </span>
                {offer.provider}
              </TrackedLink>
            ))}
            <span className="pr-disclosure">PR</span>
          </div>

          <div className="flex flex-col items-start gap-4 sm:items-end">
            <nav className="flex flex-col items-start gap-2 sm:items-end">
              <Link
                href="/#ranking"
                className="text-sm font-bold text-[var(--accent)] transition hover:text-[var(--accent-deep)]"
              >
                ★ おすすめランキング
              </Link>
              <Link
                href="/#quick-start"
                className="text-sm font-semibold text-[var(--ink-soft)] transition hover:text-[var(--accent)]"
              >
                最初に読む記事
              </Link>
              <Link
                href="/#archive"
                className="text-sm font-semibold text-[var(--ink-soft)] transition hover:text-[var(--accent)]"
              >
                記事一覧
              </Link>
              <Link
                href="/about"
                className="text-sm font-semibold text-[var(--ink-soft)] underline decoration-[rgba(165,75,42,0.28)] underline-offset-4 transition hover:text-[var(--accent)]"
              >
                運営者情報
              </Link>
              <Link
                href="/privacy"
                className="text-sm font-semibold text-[var(--ink-soft)] underline decoration-[rgba(165,75,42,0.28)] underline-offset-4 transition hover:text-[var(--accent)]"
              >
                プライバシーポリシー
              </Link>
            </nav>
            <p className="text-xs text-[var(--ink-subtle)]">
              © 2026 {SITE_NAME}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
