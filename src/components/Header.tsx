import Link from "next/link";
import { categories, getCategoryPath } from "@/lib/categories";
import { SITE_NAME } from "@/lib/constants";
import { posts } from "@/lib/posts";

const usedCategoryLabels = new Set(posts.map((post) => post.category));
const categoryNavItems = [
  { label: "すべて", href: "/#archive" },
  ...categories
    .filter((category) => category.slug !== "all" && usedCategoryLabels.has(category.label))
    .map((category) => ({
      label: category.label,
      href: getCategoryPath(category.slug),
    })),
];

export default function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-[var(--line-strong)] bg-[rgba(255,250,242,0.94)] shadow-[0_12px_34px_-28px_rgba(24,35,25,0.45)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
        <div className="min-w-0">
          <p className="section-kicker">Fixed Cost Editorial</p>
          <Link
            href="/"
            className="display-face mt-2 inline-block text-[1.45rem] font-semibold tracking-[0.04em] text-[var(--ink)] transition hover:text-[var(--accent)]"
          >
            {SITE_NAME}
          </Link>
        </div>

        <nav className="flex flex-wrap items-center gap-2 sm:gap-3">
          <Link href="/start" className="nav-pill">
            5分で始める
          </Link>
          <Link href="/#intent-map" className="nav-pill">
            悩み別に探す
          </Link>
          <Link href="/#market-signals" className="nav-pill">
            市場動向
          </Link>
          <Link href="/#ranking" className="nav-pill ranking-nav-pill">
            ★ 比較候補
          </Link>
          <Link href="/#archive" className="nav-pill">
            記事一覧
          </Link>
        </nav>
      </div>

      <div className="header-category-strip border-t border-[var(--line)] bg-[rgba(255,250,242,0.7)]">
        <div className="header-category-fade header-category-fade--left sm:hidden" />
        <div className="header-category-fade header-category-fade--right sm:hidden" />
        <div className="header-category-scroller mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
          <div
            className="header-category-row flex min-w-max items-center gap-1"
            aria-label="カテゴリナビゲーション"
          >
            {categoryNavItems.map((cat) => (
              <Link
                key={cat.label}
                href={cat.href}
                className="category-pill snap-start whitespace-nowrap"
              >
                {cat.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
