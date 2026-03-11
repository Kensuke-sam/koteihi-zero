import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPostBySlug, posts } from "@/lib/posts";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

const formatDate = (date: string) => date.replaceAll("-", ".");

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

      <section className="grid gap-5 lg:grid-cols-[minmax(0,1.1fr)_minmax(260px,0.9fr)] lg:items-start">
        <div className="ink-panel reveal rounded-[2rem] px-6 py-7 text-[var(--paper-strong)] sm:px-8 sm:py-10">
          <p className="text-[0.73rem] font-bold uppercase tracking-[0.26em] text-[#dec9ae]">
            Editorial Note
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3 text-xs font-bold text-[rgba(255,243,228,0.72)]">
            <span className="rounded-full border border-[rgba(255,243,228,0.18)] px-3 py-1">
              {post.category}
            </span>
            <span>{formatDate(post.date)}</span>
          </div>
          <h1 className="display-face mt-6 text-3xl leading-[1.2] font-semibold sm:text-4xl lg:text-[2.8rem]">
            {post.title}
          </h1>
          <p className="mt-5 max-w-3xl text-sm leading-8 text-[rgba(255,243,228,0.8)] sm:text-base">
            {post.excerpt}
          </p>
        </div>

        <aside className="paper-panel reveal reveal-delay rounded-[1.75rem] px-6 py-7 sm:px-7">
          <p className="section-kicker">Quick Read</p>
          <div className="mt-6 space-y-5">
            <div className="border-b border-[var(--line)] pb-5">
              <p className="text-sm font-bold text-[var(--ink)]">この記事の軸</p>
              <p className="mt-2 text-sm leading-7 text-[var(--ink-muted)]">
                支出額より先に、支払いの仕組みを整理して固定費の取りこぼしを減らす。
              </p>
            </div>
            <div className="border-b border-[var(--line)] pb-5">
              <p className="text-sm font-bold text-[var(--ink)]">テーマ</p>
              <p className="mt-2 text-sm leading-7 text-[var(--ink-muted)]">
                {post.category}
              </p>
            </div>
            <div>
              <p className="text-sm font-bold text-[var(--ink)]">公開日</p>
              <p className="mt-2 text-sm leading-7 text-[var(--ink-muted)]">
                {formatDate(post.date)}
              </p>
            </div>
          </div>
        </aside>
      </section>

      <article className="paper-panel reveal reveal-delay rounded-[2rem] px-6 py-8 sm:px-10 sm:py-12 lg:px-14">
        <div
          className="rich-copy mt-2"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
      </article>

      {relatedPosts.length > 0 ? (
        <section className="space-y-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="section-kicker">Related Notes</p>
              <h2 className="display-face mt-3 text-3xl font-semibold leading-tight text-[var(--ink)]">
                関連記事
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-[var(--ink-muted)]">
              支払い方法を変えるときは、一つずつ切り替えるより関連する固定費をまとめて見直した方が速いです。
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {relatedPosts.map((relatedPost, index) => (
              <Link
                key={relatedPost.slug}
                href={`/posts/${relatedPost.slug}`}
                className={`paper-panel reveal group rounded-[1.75rem] px-6 py-6 transition hover:-translate-y-0.5 sm:px-7 ${
                  index === 1 ? "sm:translate-y-6" : ""
                }`}
              >
                <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-[var(--ink-muted)]">
                  <span className="rounded-full bg-[var(--forest-soft)] px-3 py-1 text-[var(--forest)]">
                    {relatedPost.category}
                  </span>
                  <span>{formatDate(relatedPost.date)}</span>
                </div>
                <h3 className="mt-5 text-xl font-black leading-tight text-[var(--ink)]">
                  {relatedPost.title}
                </h3>
                <p className="mt-4 text-sm leading-8 text-[var(--ink-muted)]">
                  {relatedPost.excerpt}
                </p>
                <div className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[var(--forest)]">
                  続きを読む
                  <span className="transition group-hover:translate-x-1">→</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
