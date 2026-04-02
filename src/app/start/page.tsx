import type { Metadata } from "next";
import Link from "next/link";
import PostCard from "@/components/PostCard";
import { BASE_URL, SITE_NAME } from "@/lib/constants";
import { serializeJsonLd } from "@/lib/json-ld";
import {
  getPostBySlug,
  getPriorityEntryPosts,
  posts,
  type Post,
} from "@/lib/posts";

const START_PATH = "/start";

const stepSlugs = [
  "tsushinhi-minaoshi-start-guide",
  "denki-gas-start-guide",
  "credit-card-start-guide",
] as const;

const weekActionSlugs = [
  "tsushinhi-check-before-switch",
  "denki-gas-check-before-switch",
  "credit-card-check-before-apply",
  "koteihi-checklist-before-apply",
] as const;

const stepSlugSet = new Set<string>(stepSlugs);

function isPost(post: Post | undefined): post is Post {
  return Boolean(post);
}

export const metadata: Metadata = {
  title: "固定費見直しの始め方 | 迷った人向け3ステップ",
  description:
    "固定費見直しで何から始めるか迷う人向けに、通信費→電気ガス→クレカ集約の順で最短ルートを整理。まず読む3記事と今週やることをまとめています。",
  alternates: {
    canonical: `${BASE_URL}${START_PATH}`,
  },
  openGraph: {
    type: "website",
    url: `${BASE_URL}${START_PATH}`,
    title: "固定費見直しの始め方 | 迷った人向け3ステップ",
    description:
      "通信費→電気ガス→クレカ集約の順で、固定費見直しの最短ルートをまとめたスタートページ。",
    locale: "ja_JP",
  },
  twitter: {
    card: "summary_large_image",
    title: "固定費見直しの始め方 | 迷った人向け3ステップ",
    description:
      "固定費見直しの最短ルートを3ステップで整理。まず読む記事と今週やることをまとめています。",
  },
};

export default function StartPage() {
  const stepPosts = stepSlugs
    .map((slug) => getPostBySlug(slug))
    .filter(isPost);
  const weekActionPosts = weekActionSlugs
    .map((slug) => getPostBySlug(slug))
    .filter(isPost);
  const quickStarts = getPriorityEntryPosts(6).filter(
    (post) => !stepSlugSet.has(post.slug),
  );
  const starterSet = [...stepPosts, ...quickStarts].slice(0, 6);
  const latestUpdated = posts[0];

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: "固定費見直しの始め方",
      description:
        "固定費見直しで何から始めるか迷う人向けに、3ステップで導線を整理したスタートページ。",
      url: `${BASE_URL}${START_PATH}`,
      isPartOf: {
        "@type": "WebSite",
        name: SITE_NAME,
        url: BASE_URL,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "固定費見直し 3ステップ",
      itemListElement: stepPosts.map((post, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: post.title,
        url: `${BASE_URL}/posts/${post.slug}`,
      })),
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      <div className="space-y-8 pb-24 sm:space-y-10">
        <section className="ink-panel reveal rounded-[2rem] px-6 py-8 sm:px-9 sm:py-10">
          <p className="ink-kicker">Fixed Cost Start Guide</p>
          <h1 className="display-face mt-5 text-3xl font-semibold leading-[1.2] text-[var(--ink-inverse)] sm:text-4xl lg:text-[2.8rem]">
            固定費の見直しは
            <br />
            この順番で進めれば止まらない。
          </h1>
          <p className="ink-copy mt-6 max-w-3xl text-sm leading-8 sm:text-base">
            最初に全部やろうとすると止まるので、通信費、電気ガス、クレカ集約の順で進めます。
            迷ったらこのページだけ見れば、今週やることまで決まるように作っています。
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="#step-route" className="action-button">
              3ステップを見る
            </Link>
            <Link href="#week-actions" className="secondary-button">
              今週やること
            </Link>
            <Link href="/#archive" className="secondary-button">
              全記事を見る
            </Link>
          </div>
        </section>

        <section id="step-route" className="space-y-5 scroll-mt-28">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="section-kicker">Step Route</p>
              <h2 className="display-face mt-3 text-3xl font-semibold leading-tight text-[var(--ink)] sm:text-4xl">
                最短で効く3ステップ
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-[var(--ink-muted)]">
              入口記事から順に進める前提で、まず読むべき3本だけを固定しています。
            </p>
          </div>

          <div className="grid gap-4 lg:grid-cols-3">
            {stepPosts.map((post, index) => (
              <PostCard
                key={post.slug}
                post={post}
                compact
                tone={index % 2 === 0 ? "accent" : "forest"}
                className="reveal"
              />
            ))}
          </div>
        </section>

        <section id="week-actions" className="space-y-5 scroll-mt-28">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="section-kicker">This Week</p>
              <h2 className="display-face mt-3 text-3xl font-semibold leading-tight text-[var(--ink)] sm:text-4xl">
                今週やることを先に決める
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-[var(--ink-muted)]">
              比較で止まりやすい人向けに、申込前チェック系の記事を先に並べています。
            </p>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            {weekActionPosts.map((post, index) => (
              <PostCard
                key={post.slug}
                post={post}
                compact
                tone={index % 2 === 0 ? "forest" : "accent"}
                className="reveal"
              />
            ))}
          </div>
        </section>

        <section className="paper-panel reveal rounded-[2rem] px-6 py-7 sm:px-8 sm:py-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="section-kicker">Fresh Update</p>
              <h2 className="display-face mt-3 text-2xl font-semibold leading-tight text-[var(--ink)] sm:text-3xl">
                直近で更新した記事から読む
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--ink-muted)]">
                タイトルと導入を改善した記事を先に追いたい場合は、更新順の一覧を使うと速いです。
              </p>
            </div>

            {latestUpdated ? (
              <Link
                href={`/posts/${latestUpdated.slug}`}
                className="inline-flex items-center gap-2 text-sm font-bold text-[var(--accent)] transition hover:text-[var(--accent-deep)]"
              >
                最新記事を開く
                <span>→</span>
              </Link>
            ) : null}
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            {starterSet.slice(0, 4).map((post, index) => (
              <PostCard
                key={post.slug}
                post={post}
                compact
                tone={index % 2 === 0 ? "accent" : "forest"}
                variant="archive"
                className="reveal"
              />
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
