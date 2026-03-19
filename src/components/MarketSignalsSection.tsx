import Link from "next/link";
import { marketSignals } from "@/lib/site-content";

export default function MarketSignalsSection() {
  return (
    <section id="market-signals" className="space-y-6 scroll-mt-28">
      <div className="paper-panel relative overflow-hidden rounded-[2rem] px-6 py-7 sm:px-8 sm:py-8">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-24 bg-[radial-gradient(circle_at_top_left,rgba(165,75,42,0.16),transparent_42%),radial-gradient(circle_at_top_right,rgba(39,70,58,0.12),transparent_38%)]"
        />
        <div className="relative flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="section-kicker">Market Signals</p>
            <h2 className="display-face mt-3 text-3xl font-semibold leading-tight text-[var(--ink)] sm:text-4xl">
              直近調査で、需要が強い切り口だけを前に出す。
            </h2>
            <p className="mt-4 text-sm leading-7 text-[var(--ink-muted)] sm:text-base">
              固定費の見直し市場は広いですが、実際に動く理由はかなり絞られます。直近の調査では、通信・電気・ネット・決済の4領域で「料金」「比較」「乗り換え」が強いままでした。
            </p>
          </div>

          <div className="rounded-[1.2rem] border border-[rgba(20,32,21,0.08)] bg-[rgba(255,250,242,0.82)] px-4 py-4 text-sm leading-7 text-[var(--ink-muted)] lg:max-w-sm">
            AI Overview と通常検索の両方で拾われるには、広い抽象論より「誰が」「なぜ」「どの条件で選ぶか」が明確なページ群に寄せた方が強いです。
          </div>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {marketSignals.map((signal, index) => (
          <article
            key={signal.title}
            className={`paper-panel reveal rounded-[1.75rem] px-6 py-6 sm:px-7 ${
              index % 2 === 1 ? "lg:translate-y-5" : ""
            }`}
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="max-w-xl">
                <p className="text-[0.78rem] font-black uppercase tracking-[0.16em] text-[var(--accent)]">
                  Demand Signal
                </p>
                <h3 className="mt-3 text-xl font-black leading-tight text-[var(--ink)]">
                  {signal.title}
                </h3>
              </div>
              <div className="rounded-[1rem] border border-[rgba(165,75,42,0.14)] bg-[rgba(165,75,42,0.06)] px-4 py-3 text-right">
                <p className="text-2xl font-black tracking-tight text-[var(--accent)]">
                  {signal.stat}
                </p>
                <p className="mt-1 text-[0.68rem] uppercase tracking-[0.14em] text-[var(--ink-subtle)]">
                  observed
                </p>
              </div>
            </div>

            <p className="mt-4 text-sm leading-7 text-[var(--ink-muted)]">
              {signal.description}
            </p>

            <div className="mt-4 rounded-[1.2rem] border border-[rgba(39,70,58,0.14)] bg-[rgba(39,70,58,0.06)] px-4 py-4">
              <p className="text-[0.76rem] font-black uppercase tracking-[0.16em] text-[var(--forest)]">
                Site Implication
              </p>
              <p className="mt-2 text-sm leading-7 text-[var(--ink-muted)]">
                {signal.implication}
              </p>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <Link
                href={signal.href}
                className="inline-flex items-center gap-2 text-sm font-bold text-[var(--accent)]"
              >
                {signal.ctaLabel}
                <span>→</span>
              </Link>
              <a
                href={signal.sourceHref}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold text-[var(--ink-subtle)] underline decoration-[rgba(20,32,21,0.2)] underline-offset-4"
              >
                出典: {signal.sourceLabel}
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
