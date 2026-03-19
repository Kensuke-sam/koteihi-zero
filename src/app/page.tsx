import type { Metadata } from "next";
import Link from "next/link";
import EditorialVisual from "@/components/EditorialVisual";
import FAQSection from "@/components/FAQSection";
import { categories, getCategoryPath } from "@/lib/categories";
import { BASE_URL, SITE_NAME } from "@/lib/constants";
import KeyPointPanel from "@/components/KeyPointPanel";
import ArticleCTABanner from "@/components/ArticleCTABanner";
import HomeStickyOfferCTA from "@/components/HomeStickyOfferCTA";
import HomeOfferSprintSection from "@/components/HomeOfferSprintSection";
import HomeIntentSection from "@/components/HomeIntentSection";
import MarketSignalsSection from "@/components/MarketSignalsSection";
import PostCard from "@/components/PostCard";
import RankingSection from "@/components/RankingSection";
import SavingsSimulatorSection from "@/components/SavingsSimulator";
import {
  getFeaturedPost,
  getPriorityEntryPosts,
  posts,
  sortPostsForRevenueFlow,
  sortPostsForReadingFlow,
} from "@/lib/posts";
import {
  formatDate,
  getOverview,
  homeFaqItems,
  homePageContent,
  rankingContent,
} from "@/lib/site-content";

export const metadata: Metadata = {
  title: "固定費見直し・節約・乗り換えガイド",
  description:
    "固定費の見直しを実務寄りに整理。格安SIM、電気・ガス、サブスク、クレジットカード、自宅ネットまで、料金比較と乗り換え前チェックをまとめています。",
  keywords: [
    "固定費 見直し",
    "固定費 節約",
    "格安SIM おすすめ",
    "電気会社 比較",
    "一人暮らし ネット",
    "大学生 クレジットカード",
    "サブスク 見直し",
  ],
  alternates: {
    canonical: BASE_URL,
  },
  openGraph: {
    type: "website",
    url: BASE_URL,
    title: `${SITE_NAME} | 固定費見直し・節約・乗り換えガイド`,
    description:
      "固定費の見直しを実務寄りに整理。格安SIM、電気・ガス、サブスク、クレジットカード、自宅ネットまで、料金比較と乗り換え前チェックをまとめています。",
    locale: "ja_JP",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} | 固定費見直し・節約・乗り換えガイド`,
    description:
      "格安SIM、電気・ガス、サブスク、クレジットカード、自宅ネットまで、固定費見直しの入口をまとめたサイトです。",
  },
};

export default function Home() {
  const featuredPost = getFeaturedPost();
  const quickStartPosts = getPriorityEntryPosts(6);
  const revenuePriorityPosts = sortPostsForRevenueFlow(posts).slice(0, 4);
  const guidedArchivePosts = sortPostsForReadingFlow(posts);
  const latestPosts = posts.slice(0, 8);
  const overview = getOverview(posts);
  const archiveStats = [
    {
      label: "全記事",
      value: `${String(posts.length).padStart(2, "0")}本`,
    },
    {
      label: "入口記事",
      value: `${String(
        posts.filter((post) => post.articleType === "入口記事").length,
      ).padStart(2, "0")}本`,
    },
    {
      label: "最終更新",
      value: formatDate(latestPosts[0]?.date ?? posts[0]?.date ?? ""),
    },
  ];
  const categoryHubs = categories
    .filter((category) => category.slug !== "all")
    .map((category) => {
      const categoryPosts = posts.filter((post) => post.category === category.label);

      return {
        ...category,
        count: categoryPosts.length,
        latestPost: categoryPosts[0],
      };
    })
    .filter((category) => category.count > 0);
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: SITE_NAME,
      url: BASE_URL,
      description:
        "固定費を減らしてお金を増やす研究所。通信費、電気ガス、サブスク、保険、クレジットカード、投資の見直し情報を実務寄りに整理しています。",
      inLanguage: "ja-JP",
    },
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: `${SITE_NAME} トップページ`,
      url: BASE_URL,
      description:
        "固定費見直しの入口、料金比較、乗り換え前チェックをまとめたトップページ。",
      about: [
        { "@type": "Thing", name: "格安SIM" },
        { "@type": "Thing", name: "電気・ガス" },
        { "@type": "Thing", name: "クレジットカード" },
        { "@type": "Thing", name: "サブスク見直し" },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: rankingContent.title,
      itemListElement: rankingContent.items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        url: item.ctaHref.startsWith("/")
          ? `${BASE_URL}${item.ctaHref}`
          : item.ctaHref,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: homeFaqItems.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="space-y-8 pb-24 sm:space-y-12">
        <section className="paper-panel reveal overflow-hidden rounded-[2rem] px-6 py-8 sm:px-10 sm:py-12">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(300px,0.8fr)]">
            <div className="relative z-10">
              <p className="section-kicker">{homePageContent.hero.kicker}</p>
              <h1 className="display-face mt-5 max-w-4xl text-4xl leading-[1.15] font-semibold sm:text-5xl lg:text-6xl">
                {homePageContent.hero.title.map((line, index) => (
                  <span key={line}>
                    {line}
                    {index < homePageContent.hero.title.length - 1 ? (
                      <br />
                    ) : null}
                  </span>
                ))}
              </h1>

              <EditorialVisual
                category={featuredPost?.category ?? "固定費削減"}
                articleType={featuredPost?.articleType}
                variant="card"
                className="mt-6 sm:hidden"
              />

              <p className="mt-6 max-w-2xl text-base leading-8 text-[var(--ink-muted)] sm:text-[1.05rem]">
                {homePageContent.hero.body}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="#intent-map" className="action-button">
                  悩み別に入口を探す
                </Link>
                <Link href="#ranking" className="secondary-button">
                  おすすめ候補を見る
                </Link>
              </div>
            </div>

            <div className="grid gap-4">
              <EditorialVisual
                category={featuredPost?.category ?? "固定費削減"}
                articleType={featuredPost?.articleType}
                variant="hero"
                className="hidden sm:block reveal reveal-delay"
              />

              <div className="ink-panel reveal reveal-delay rounded-[1.75rem] p-6 sm:p-7">
                <p className="ink-kicker">{homePageContent.focus.kicker}</p>
                <p className="display-face mt-4 text-2xl leading-snug text-[var(--ink-inverse)]">
                  {homePageContent.focus.title.map((line, index) => (
                    <span key={line}>
                      {line}
                      {index < homePageContent.focus.title.length - 1 ? (
                        <br />
                      ) : null}
                    </span>
                  ))}
                </p>
                <ul className="ink-copy mt-5 space-y-3 text-sm leading-7">
                  {homePageContent.focus.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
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

      <HomeOfferSprintSection />

      <HomeIntentSection />

      <section id="quick-start" className="space-y-5 scroll-mt-28">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="section-kicker">Quick Start</p>
            <h2 className="display-face mt-3 text-3xl font-semibold leading-tight text-[var(--ink)] sm:text-4xl">
              まずは、入口記事から入る。
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-[var(--ink-muted)]">
            初見で迷いやすい人向けに、優先テーマごとの入口だけを先に並べています。記事一覧まで降りなくても、ここからそのまま読めます。
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {quickStartPosts.map((post, index) => (
            <PostCard
              key={post.slug}
              post={post}
              compact
              tone={index % 2 === 0 ? "accent" : "forest"}
              className={`reveal ${index % 2 === 1 ? "lg:translate-y-4" : ""}`}
            />
          ))}
        </div>
      </section>

      <section className="space-y-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="section-kicker">Smart Route</p>
            <h2 className="display-face mt-3 text-3xl font-semibold leading-tight text-[var(--ink)] sm:text-4xl">
              比較と確認がしやすい記事から使う。
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-[var(--ink-muted)]">
            申込前記事と比較記事を優先し、条件確認まで距離が短い記事を前に出しています。迷いを減らしたいときの近道です。
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {revenuePriorityPosts.map((post, index) => (
            <PostCard
              key={post.slug}
              post={post}
              compact
              tone={index % 2 === 0 ? "forest" : "accent"}
              className={`reveal ${index % 2 === 1 ? "lg:translate-y-4" : ""}`}
            />
          ))}
        </div>
      </section>

      <RankingSection />

      <SavingsSimulatorSection />

      <MarketSignalsSection />

      <section className="grid gap-4 md:grid-cols-3">
        {homePageContent.principles.map((item, index) => (
          <div
            key={item.title}
            className={`paper-panel reveal rounded-[1.75rem] px-6 py-6 sm:px-7 ${
              index === 1 ? "md:translate-y-6" : ""
            }`}
          >
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--accent)]">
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

      <section className="space-y-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="section-kicker">{homePageContent.categoryHubs.kicker}</p>
            <h2 className="display-face mt-3 text-3xl font-semibold leading-tight text-[var(--ink)] sm:text-4xl">
              {homePageContent.categoryHubs.title}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-[var(--ink-muted)]">
            {homePageContent.categoryHubs.body}
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {categoryHubs.map((category, index) => (
            <Link
              key={category.slug}
              href={getCategoryPath(category.slug)}
              className={`paper-panel reveal rounded-[1.75rem] px-5 py-5 transition hover:-translate-y-0.5 ${
                index % 2 === 1 ? "lg:translate-y-6" : ""
              }`}
            >
              <EditorialVisual
                category={category.label}
                articleType={category.latestPost?.articleType}
                variant="card"
                className="mb-5"
              />

              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-black tracking-[0.06em] text-[var(--accent)]">
                  {category.label}
                </p>
                <span className="rounded-full border border-[var(--line)] px-2.5 py-1 text-[0.7rem] font-bold text-[var(--ink-subtle)]">
                  {category.count}本
                </span>
              </div>
              <p className="mt-4 text-sm leading-7 text-[var(--ink-muted)]">
                {category.description}
              </p>
              {category.latestPost ? (
                <div className="mt-5 border-t border-[var(--line)] pt-4">
                  <p className="text-[0.72rem] font-bold uppercase tracking-[0.14em] text-[var(--ink-subtle)]">
                    Latest
                  </p>
                  <p className="mt-2 text-sm font-bold leading-6 text-[var(--ink)]">
                    {category.latestPost.title}
                  </p>
                </div>
              ) : null}
              <div className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[var(--accent)]">
                カテゴリを見る
                <span>→</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {featuredPost ? (
        <section className="grid gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(300px,0.85fr)] lg:items-start">
          <Link
            href={`/posts/${featuredPost.slug}`}
            className="ink-panel reveal group rounded-[2rem] px-6 py-7 transition hover:-translate-y-0.5 sm:px-8 sm:py-10"
          >
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(240px,0.56fr)] lg:items-center">
              <div>
                <p className="ink-kicker">Feature Story</p>
                <div className="ink-meta mt-6 flex flex-wrap items-center gap-3 text-xs font-bold">
                  <span className="rounded-full border border-[rgba(255,246,234,0.22)] px-3 py-1">
                    {featuredPost.category}
                  </span>
                  <span>{formatDate(featuredPost.date)}</span>
                </div>
                <h2 className="display-face mt-6 max-w-3xl text-3xl leading-[1.2] font-semibold text-[var(--ink-inverse)] sm:text-4xl">
                  {featuredPost.title}
                </h2>
                <p className="ink-copy mt-5 max-w-2xl text-sm leading-8 sm:text-base">
                  {featuredPost.excerpt}
                </p>
                <div className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-[var(--ink-inverse)]">
                  記事を開く
                  <span className="transition group-hover:translate-x-1">→</span>
                </div>
              </div>

              <EditorialVisual
                category={featuredPost.category}
                articleType={featuredPost.articleType}
                variant="feature"
                dark
              />
            </div>
          </Link>

          <KeyPointPanel
            kicker="What You Fix"
            items={homePageContent.improvementPoints}
            className="reveal reveal-delay"
          />
        </section>
      ) : null}

      <ArticleCTABanner
        relevantRanks={[1, 2]}
        kicker={homePageContent.offerBanner.kicker}
        title={homePageContent.offerBanner.title}
        body={homePageContent.offerBanner.body}
      />

      <section id="archive" className="space-y-5 scroll-mt-28">
        <div className="paper-panel overflow-hidden rounded-[2rem] px-6 py-7 sm:px-8 sm:py-8">
          <div className="absolute inset-x-0 top-0 h-28 bg-[radial-gradient(circle_at_top_right,rgba(165,75,42,0.14),transparent_48%),radial-gradient(circle_at_top_left,rgba(39,70,58,0.12),transparent_42%)]" />
          <div className="relative flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="section-kicker">{homePageContent.archive.kicker}</p>
              <h2 className="display-face mt-3 text-3xl font-semibold leading-tight text-[var(--ink)] sm:text-4xl">
                {homePageContent.archive.title}
              </h2>
              <p className="mt-4 text-sm leading-7 text-[var(--ink-muted)] sm:text-base">
                {homePageContent.archive.body}
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-3 lg:min-w-[29rem]">
              {archiveStats.map((item) => (
                <div
                  key={item.label}
                  className="rounded-[1.25rem] border border-[rgba(20,32,21,0.08)] bg-[rgba(255,250,242,0.8)] px-4 py-4"
                >
                  <p className="text-[0.75rem] font-black uppercase tracking-[0.14em] text-[var(--ink-subtle)]">
                    {item.label}
                  </p>
                  <p className="mt-2 text-lg font-black text-[var(--ink)]">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid gap-5 xl:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <section className="paper-panel rounded-[1.75rem] px-6 py-7 sm:px-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="section-kicker">Reading Flow</p>
                <h3 className="display-face mt-3 text-2xl font-semibold leading-tight text-[var(--ink)]">
                  入口から順に追う
                </h3>
              </div>
              <p className="max-w-md text-sm leading-7 text-[var(--ink-muted)]">
                理解から比較、申込前まで止まりにくい並びにしています。何から読むか迷うときは、ここから入れば十分です。
              </p>
            </div>

            <div className="mt-6 grid gap-3">
              {guidedArchivePosts.map((post, index) => (
                <PostCard
                  key={post.slug}
                  post={post}
                  variant="archive"
                  tone="forest"
                  className={`reveal ${index % 2 === 1 ? "lg:translate-y-2" : ""}`}
                />
              ))}
            </div>
          </section>

          <div className="grid gap-5">
            <section className="paper-panel rounded-[1.75rem] px-6 py-7 sm:px-8">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="section-kicker">Latest Updates</p>
                  <h3 className="display-face mt-3 text-2xl font-semibold leading-tight text-[var(--ink)]">
                    更新順で見る
                  </h3>
                </div>
                <p className="max-w-md text-sm leading-7 text-[var(--ink-muted)]">
                  新しく直した記事から追いたい人向けに、更新日の新しい順でも残しています。
                </p>
              </div>

              <div className="mt-6 grid gap-3">
                {latestPosts.map((post, index) => (
                  <PostCard
                    key={post.slug}
                    post={post}
                    variant="archive"
                    className={`reveal ${index % 2 === 1 ? "lg:translate-y-2" : ""}`}
                  />
                ))}
              </div>
            </section>

            <section className="ink-panel rounded-[1.75rem] px-6 py-6 sm:px-8">
              <p className="ink-kicker">Browse By Topic</p>
              <h3 className="display-face mt-3 text-2xl leading-tight text-[var(--ink-inverse)]">
                先にテーマから絞る
              </h3>
              <p className="mt-4 max-w-xl text-sm leading-7 text-[rgba(255,246,234,0.84)]">
                支払い導線、通信費、電気ガス、保険。読みたい切り口が決まっているなら、カテゴリから入った方が一覧が散らかりません。
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                {categoryHubs.map((category) => (
                  <Link
                    key={category.slug}
                    href={getCategoryPath(category.slug)}
                    className="inline-flex items-center gap-2 rounded-full border border-[rgba(255,246,234,0.16)] bg-[rgba(255,246,234,0.08)] px-4 py-2 text-sm font-bold text-[var(--ink-inverse)] transition hover:bg-[rgba(255,246,234,0.14)]"
                  >
                    <span>{category.label}</span>
                    <span className="text-[rgba(255,246,234,0.72)]">
                      {String(category.count).padStart(2, "0")}
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          </div>
        </div>
      </section>

      <FAQSection items={homeFaqItems} />
      </div>

      <HomeStickyOfferCTA />
    </>
  );
}
