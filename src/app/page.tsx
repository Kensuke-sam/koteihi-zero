import type { Metadata } from "next";
import Link from "next/link";
import { posts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "固定費を減らしてお金を増やす研究所",
  description:
    "固定費を減らしてお金を増やす研究所。クレジットカード活用・固定費削減の実践情報をお届けします。",
};

export default function Home() {
  const [featuredPost, ...otherPosts] = posts;

  return (
    <div className="space-y-12">
      <section className="rounded-3xl border border-indigo-500/20 bg-gradient-to-br from-gray-900 via-slate-950 to-indigo-950/40 px-6 py-10 shadow-2xl shadow-indigo-950/20 sm:px-10">
        <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-indigo-300">
          Fixed Cost Strategy
        </p>
        <h1 className="max-w-3xl text-3xl font-black tracking-tight text-white sm:text-5xl">
          固定費を減らして、
          <br />
          手取りを増やす。
        </h1>
        <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
          スマホ代、サブスク、クレジットカード、支払い方法。
          毎月自動で消えていくお金を見直して、生活レベルを落とさずにキャッシュを残す方法をまとめています。
        </p>
        {featuredPost ? (
          <Link
            href={`/posts/${featuredPost.slug}`}
            className="mt-8 inline-flex items-center rounded-full bg-white px-6 py-3 text-sm font-bold text-slate-950 transition hover:bg-slate-200"
          >
            最新記事を読む
          </Link>
        ) : null}
      </section>

      {featuredPost ? (
        <section className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-2xl font-black text-white">注目記事</h2>
            <span className="text-xs uppercase tracking-[0.25em] text-slate-500">
              Featured
            </span>
          </div>
          <Link
            href={`/posts/${featuredPost.slug}`}
            className="block rounded-2xl border border-indigo-500/30 bg-slate-900/80 p-6 transition hover:border-indigo-400 hover:bg-slate-900"
          >
            <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-slate-400">
              <span className="rounded-full bg-indigo-500/15 px-3 py-1 text-indigo-200">
                {featuredPost.category}
              </span>
              <span>{featuredPost.date}</span>
            </div>
            <h3 className="mt-4 text-2xl font-black leading-tight text-white">
              {featuredPost.title}
            </h3>
            <p className="mt-4 text-sm leading-7 text-slate-300">
              {featuredPost.excerpt}
            </p>
          </Link>
        </section>
      ) : null}

      <section className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-2xl font-black text-white">新着記事</h2>
          <span className="text-xs uppercase tracking-[0.25em] text-slate-500">
            Latest
          </span>
        </div>
        <div className="space-y-5">
          {otherPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/posts/${post.slug}`}
              className="block rounded-2xl border border-slate-800 bg-slate-900/70 p-6 transition hover:border-indigo-500 hover:bg-slate-900"
            >
              <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-slate-400">
                <span className="rounded-full border border-slate-700 px-3 py-1 text-slate-300">
                  {post.category}
                </span>
                <span>{post.date}</span>
              </div>
              <h3 className="mt-3 text-xl font-black leading-tight text-white">
                {post.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-400">
                {post.excerpt}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
