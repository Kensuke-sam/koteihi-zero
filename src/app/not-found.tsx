import Link from "next/link";

export default function NotFound() {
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
        <Link href="/#archive" className="secondary-button">
          記事一覧を見る
        </Link>
      </div>

      <div className="mt-16 paper-panel rounded-[1.75rem] px-8 py-7 max-w-md w-full">
        <p className="section-kicker">よく読まれています</p>
        <div className="mt-5 space-y-3">
          <Link
            href="/posts/daigakusei-credit-card-3sen"
            className="group flex items-start gap-3 text-left"
          >
            <span className="mt-0.5 text-xs font-black text-[var(--accent)]">→</span>
            <span className="text-sm font-bold leading-6 text-[var(--ink)] transition group-hover:text-[var(--accent)]">
              大学生におすすめのクレジットカード3選
            </span>
          </Link>
          <Link
            href="/posts/kozafurikae-yamero-koteihi-cleca"
            className="group flex items-start gap-3 text-left"
          >
            <span className="mt-0.5 text-xs font-black text-[var(--accent)]">→</span>
            <span className="text-sm font-bold leading-6 text-[var(--ink)] transition group-hover:text-[var(--accent)]">
              固定費をクレカ1枚にまとめるだけで年間3万円浮く
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}
