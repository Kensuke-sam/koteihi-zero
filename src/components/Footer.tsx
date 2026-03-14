import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-[var(--line-strong)]">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 lg:px-10">
        <div className="grid gap-8 sm:grid-cols-[1fr_auto]">
          <div className="max-w-xl">
            <p className="section-kicker">Lean Monthly Life</p>
            <Link
              href="/"
              className="display-face mt-3 inline-block text-lg font-semibold text-[var(--ink)] transition hover:text-[var(--accent)]"
            >
              固定費ゼロ研究所
            </Link>
            <p className="mt-3 text-sm leading-7 text-[var(--ink-muted)]">
              節約を気合いで続けるより、毎月の支払い導線を先に整える。そのための実践メモをまとめています。
            </p>

            <div className="mt-5 border-l-2 border-[var(--line-strong)] pl-3">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--accent)]">
                広告掲載について
              </p>
              <p className="mt-1.5 text-xs leading-6 text-[var(--ink-subtle)]">
                本サイトの記事・ランキングにはアフィリエイト広告（PR）が含まれています。
                掲載内容は公正な情報提供を目的としており、広告主から内容の指示を受けることはありません。
              </p>
            </div>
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
                href="/policy"
                className="text-sm font-semibold text-[var(--ink-soft)] transition hover:text-[var(--accent)]"
              >
                運用方針
              </Link>
              <Link
                href="/#archive"
                className="text-sm font-semibold text-[var(--ink-soft)] transition hover:text-[var(--accent)]"
              >
                記事一覧
              </Link>
              <Link
                href="/privacy"
                className="text-sm font-semibold text-[var(--ink-soft)] underline decoration-[rgba(165,75,42,0.28)] underline-offset-4 transition hover:text-[var(--accent)]"
              >
                プライバシーポリシー
              </Link>
            </nav>
            <p className="text-xs text-[var(--ink-subtle)]">
              © 2026 固定費ゼロ研究所
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
