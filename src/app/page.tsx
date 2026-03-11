import type { Metadata } from "next";
import Link from "next/link";
import { posts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "固定費を減らしてお金を増やす研究所",
  description:
    "固定費を減らしてお金を増やす研究所。クレジットカード活用・固定費削減の実践情報をお届けします。",
};

const principles = [
  {
    title: "我慢より導線",
    body: "支出額を細かく詰める前に、支払いの流れを一本化してムダをあぶり出します。",
  },
  {
    title: "毎月の固定費を可視化",
    body: "スマホ代、サブスク、光熱費。自動で消える支出ほど、一覧で持てる形に直します。",
  },
  {
    title: "5分で変わる施策だけ",
    body: "気合いで続ける節約ではなく、設定を一度変えれば効き続ける改善を優先します。",
  },
];

const formatDate = (date: string) => date.replaceAll("-", ".");

export default function Home() {
  const [featuredPost] = posts;
  const categories = Array.from(new Set(posts.map((post) => post.category)));

  const overview = [
    {
      value: String(posts.length).padStart(2, "0"),
      label: "公開記事",
      note: "固定費とカード運用の実践ログ",
    },
    {
      value: String(categories.length).padStart(2, "0"),
      label: "重点テーマ",
      note: categories.join(" / "),
    },
    {
      value: "1本化",
      label: "最初の一手",
      note: "毎月の支払い先を1枚に集める",
    },
  ];

  return (
    <div className="space-y-8 sm:space-y-12">
      <section className="paper-panel reveal overflow-hidden rounded-[2rem] px-6 py-8 sm:px-10 sm:py-12">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(280px,0.8fr)]">
          <div className="relative z-10">
            <p className="section-kicker">Household Cost Rebuild</p>
            <h1 className="display-face mt-5 max-w-4xl text-4xl leading-[1.15] font-semibold sm:text-5xl lg:text-6xl">
              固定費は、
              <br />
              我慢ではなく
              <br />
              設計で減らす。
            </h1>
            <p className="mt-6 max-w-2xl text-[0.98rem] leading-8 text-[var(--ink-muted)] sm:text-[1.05rem]">
              スマホ代、サブスク、クレジットカード、支払い方法。
              生活レベルを落とさずに毎月のキャッシュを残すための見直しを、派手な煽りではなく実務寄りに整理しています。
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {featuredPost ? (
                <Link
                  href={`/posts/${featuredPost.slug}`}
                  className="action-button"
                >
                  最新記事を読む
                </Link>
              ) : null}
              <Link href="#archive" className="secondary-button">
                記事一覧を見る
              </Link>
            </div>
          </div>

          <div className="grid gap-4">
            <div className="ink-panel reveal reveal-delay rounded-[1.75rem] p-6 text-[var(--paper-strong)] sm:p-7">
              <p className="text-[0.73rem] font-bold uppercase tracking-[0.26em] text-[#dec9ae]">
                Focus This Month
              </p>
              <p className="display-face mt-4 text-2xl leading-snug text-[#fff3e4]">
                毎月勝手に消える支出ほど、
                <br />
                先に仕組みを直す。
              </p>
              <ul className="mt-5 space-y-3 text-sm leading-7 text-[rgba(255,243,228,0.82)]">
                <li>口座振替のまま放置している固定費を洗い出す</li>
                <li>還元率より先に、明細がまとまる支払い導線をつくる</li>
                <li>一度変えたら放っておいても効く改善だけを残す</li>
              </ul>
            </div>

            <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
              {overview.map((item) => (
                <div
                  key={item.label}
                  className="paper-panel reveal reveal-late rounded-[1.5rem] px-5 py-5"
                >
                  <p className="text-2xl font-black tracking-tight text-[var(--ink)]">
                    {item.value}
                  </p>
                  <p className="mt-1 text-sm font-bold text-[var(--ink)]">
                    {item.label}
                  </p>
                  <p className="mt-3 text-sm leading-6 text-[var(--ink-muted)]">
                    {item.note}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {principles.map((item, index) => (
          <div
            key={item.title}
            className={`paper-panel reveal rounded-[1.75rem] px-6 py-6 sm:px-7 ${
              index === 1 ? "md:translate-y-6" : ""
            }`}
          >
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[var(--accent)]">
              0{index + 1}
            </p>
            <h2 className="mt-4 text-xl font-black leading-tight text-[var(--ink)]">
              {item.title}
            </h2>
            <p className="mt-4 text-sm leading-7 text-[var(--ink-muted)]">
              {item.body}
            </p>
          </div>
        ))}
      </section>

      {featuredPost ? (
        <section className="grid gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(280px,0.85fr)] lg:items-start">
          <Link
            href={`/posts/${featuredPost.slug}`}
            className="ink-panel reveal group rounded-[2rem] px-6 py-7 text-[var(--paper-strong)] transition hover:-translate-y-0.5 sm:px-8 sm:py-10"
          >
            <p className="text-[0.73rem] font-bold uppercase tracking-[0.26em] text-[#dec9ae]">
              Feature Story
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3 text-xs font-bold text-[rgba(255,243,228,0.72)]">
              <span className="rounded-full border border-[rgba(255,243,228,0.18)] px-3 py-1">
                {featuredPost.category}
              </span>
              <span>{formatDate(featuredPost.date)}</span>
            </div>
            <h2 className="display-face mt-6 max-w-3xl text-3xl leading-[1.2] font-semibold sm:text-4xl">
              {featuredPost.title}
            </h2>
            <p className="mt-5 max-w-2xl text-sm leading-8 text-[rgba(255,243,228,0.78)] sm:text-base">
              {featuredPost.excerpt}
            </p>
            <div className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-[#fff3e4]">
              記事を開く
              <span className="transition group-hover:translate-x-1">→</span>
            </div>
          </Link>

          <div className="paper-panel reveal reveal-delay rounded-[1.75rem] px-6 py-7 sm:px-7">
            <p className="section-kicker">What You Fix</p>
            <div className="mt-6 space-y-5">
              <div className="border-b border-[var(--line)] pb-5">
                <p className="text-sm font-bold text-[var(--ink)]">
                  支払い方法を放置しない
                </p>
                <p className="mt-2 text-sm leading-7 text-[var(--ink-muted)]">
                  家賃以外の固定費は、口座振替のままにしているだけで取りこぼしが増えます。
                </p>
              </div>
              <div className="border-b border-[var(--line)] pb-5">
                <p className="text-sm font-bold text-[var(--ink)]">
                  ポイントは副産物として取る
                </p>
                <p className="mt-2 text-sm leading-7 text-[var(--ink-muted)]">
                  還元率だけを追わず、明細が見える状態を作ったあとに伸ばす方が強いです。
                </p>
              </div>
              <div>
                <p className="text-sm font-bold text-[var(--ink)]">
                  続く改善だけ残す
                </p>
                <p className="mt-2 text-sm leading-7 text-[var(--ink-muted)]">
                  一度の設定変更で効き続けるものを優先して、節約の疲弊を避けます。
                </p>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      <section id="archive" className="space-y-5 scroll-mt-28">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="section-kicker">Archive</p>
            <h2 className="display-face mt-3 text-3xl font-semibold leading-tight text-[var(--ink)] sm:text-4xl">
              新着の実践ログ
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-[var(--ink-muted)]">
            固定費を削るより前に、どこに何を払っているかを把握できる状態に戻す。そのための記事だけを残しています。
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {posts.map((post, index) => (
            <Link
              key={post.slug}
              href={`/posts/${post.slug}`}
              className={`paper-panel reveal group flex h-full flex-col rounded-[1.75rem] px-6 py-6 transition hover:-translate-y-0.5 sm:px-7 ${
                index % 2 === 1 ? "lg:translate-y-6" : ""
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent)]">
                  {post.category}
                </div>
                <span className="text-xs font-bold text-[var(--ink-muted)]">
                  {formatDate(post.date)}
                </span>
              </div>

              <h3 className="mt-5 text-2xl font-black leading-tight text-[var(--ink)]">
                {post.title}
              </h3>
              <p className="mt-4 flex-1 text-sm leading-8 text-[var(--ink-muted)] sm:text-base">
                {post.excerpt}
              </p>
              <div className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[var(--forest)]">
                続きを読む
                <span className="transition group-hover:translate-x-1">→</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
