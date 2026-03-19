import Link from "next/link";
import { searchIntentRoutes } from "@/lib/site-content";

export default function HomeIntentSection() {
  return (
    <section id="intent-map" className="space-y-6 scroll-mt-28">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="section-kicker">Intent Map</p>
          <h2 className="display-face mt-3 text-3xl font-semibold leading-tight text-[var(--ink)] sm:text-4xl">
            検索されやすい悩みから入る。
          </h2>
        </div>
        <p className="max-w-xl text-sm leading-7 text-[var(--ink-muted)]">
          市場調査で強かったのは、抽象的な節約より「スマホ代が高い」「一人暮らしのネットを比べたい」「大学生向けカードを知りたい」のような悩み語でした。入口をその言葉に合わせます。
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {searchIntentRoutes.map((route, index) => (
          <Link
            key={route.headline}
            href={route.href}
            className={`paper-panel reveal rounded-[1.75rem] px-6 py-6 transition hover:-translate-y-0.5 ${
              index % 2 === 1 ? "xl:translate-y-5" : ""
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[0.78rem] font-black uppercase tracking-[0.16em] text-[var(--accent)]">
                  {route.label}
                </p>
                <h3 className="mt-3 text-xl font-black leading-tight text-[var(--ink)]">
                  {route.headline}
                </h3>
              </div>
              <div className="rounded-[1rem] border border-[rgba(39,70,58,0.14)] bg-[rgba(39,70,58,0.07)] px-3 py-2 text-right">
                <p className="text-sm font-black text-[var(--forest)]">{route.stat}</p>
                <p className="mt-1 max-w-[7rem] text-[0.68rem] leading-5 text-[var(--ink-subtle)]">
                  {route.statLabel}
                </p>
              </div>
            </div>

            <p className="mt-4 text-sm leading-7 text-[var(--ink-muted)]">
              {route.description}
            </p>

            <div className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[var(--accent)]">
              {route.ctaLabel}
              <span>→</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
