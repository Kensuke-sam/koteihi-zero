import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-[var(--line-strong)] bg-[rgba(239,228,209,0.82)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-4 sm:px-8 lg:px-10">
        <div className="min-w-0">
          <p className="section-kicker">Fixed Cost Editorial</p>
          <Link
            href="/"
            className="display-face mt-2 inline-block text-[1.45rem] font-semibold tracking-[0.04em] text-[var(--ink)] transition hover:text-[var(--accent)]"
          >
            固定費ゼロ研究所
          </Link>
        </div>

        <nav className="hidden items-center gap-3 sm:flex">
          <Link href="/#archive" className="nav-pill">
            記事一覧
          </Link>
          <Link href="/privacy" className="nav-pill">
            プライバシー
          </Link>
        </nav>
      </div>
    </header>
  );
}
