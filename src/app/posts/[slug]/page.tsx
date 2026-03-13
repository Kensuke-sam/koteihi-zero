import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import KeyPointPanel from "@/components/KeyPointPanel";
import PostCard from "@/components/PostCard";
import { getPostBySlug, posts } from "@/lib/posts";
import {
  formatDate,
  getQuickReadItems,
  homePageContent,
} from "@/lib/site-content";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {
      title: "記事が見つかりません",
    };
  }

  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function PostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = posts.filter((item) => item.slug !== post.slug).slice(0, 2);

  return (
    <div className="space-y-6 sm:space-y-8">
      <Link
        href="/#archive"
        className="inline-flex items-center gap-2 text-sm font-bold text-[var(--accent)] transition hover:text-[var(--accent-deep)]"
      >
        <span>←</span>
        記事一覧に戻る
      </Link>

      <section className="grid gap-5 lg:grid-cols-[minmax(0,1.1fr)_minmax(300px,0.9fr)] lg:items-start">
        <div className="ink-panel reveal rounded-[2rem] px-6 py-7 sm:px-8 sm:py-10">
          <p className="ink-kicker">Editorial Note</p>
          <div className="ink-meta mt-6 flex flex-wrap items-center gap-3 text-xs font-bold">
            <span className="rounded-full border border-[rgba(255,246,234,0.22)] px-3 py-1">
              {post.category}
            </span>
            <span>{formatDate(post.date)}</span>
          </div>
          <h1 className="display-face mt-6 text-3xl leading-[1.2] font-semibold text-[var(--ink-inverse)] sm:text-4xl lg:text-[2.8rem]">
            {post.title}
          </h1>
          <p className="ink-copy mt-5 max-w-3xl text-sm leading-8 sm:text-base">
            {post.excerpt}
          </p>
        </div>

        <KeyPointPanel
          kicker="Quick Read"
          items={getQuickReadItems(post)}
          className="reveal reveal-delay"
        />
      </section>

      <article className="paper-panel reveal reveal-delay rounded-[2rem] px-6 py-8 sm:px-10 sm:py-12 lg:px-14">
        <div className="mx-auto max-w-3xl">
          <div
            className="rich-copy mt-2"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </div>
      </article>

      {relatedPosts.length > 0 ? (
        <section className="space-y-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="section-kicker">{homePageContent.related.kicker}</p>
              <h2 className="display-face mt-3 text-3xl font-semibold leading-tight text-[var(--ink)]">
                {homePageContent.related.title}
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-[var(--ink-muted)]">
              {homePageContent.related.body}
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {relatedPosts.map((relatedPost, index) => (
              <PostCard
                key={relatedPost.slug}
                post={relatedPost}
                compact
                tone="forest"
                className={`reveal ${index === 1 ? "sm:translate-y-6" : ""}`}
              />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
