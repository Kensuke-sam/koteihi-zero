import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-[var(--line-strong)]">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 py-8 text-sm text-[var(--ink-muted)] sm:flex-row sm:items-end sm:justify-between sm:px-8 lg:px-10">
        <div className="max-w-xl">
          <p className="section-kicker">Lean Monthly Life</p>
          <p className="mt-3 leading-7">
            節約を気合いで続けるより、毎月の支払い導線を先に整える。そのための実践メモをまとめています。
          </p>
        </div>

        <div className="flex flex-col items-start gap-2 sm:items-end">
          <Link
            href="/privacy"
            className="font-semibold text-[var(--ink)] underline decoration-[rgba(165,75,42,0.28)] underline-offset-4 transition hover:text-[var(--accent)]"
          >
            プライバシーポリシー
          </Link>
          <p>© 2026 固定費ゼロ研究所</p>
        </div>
      </div>
    </footer>
  );
}
