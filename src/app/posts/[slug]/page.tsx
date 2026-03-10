import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPostBySlug, posts } from "@/lib/posts";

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
    <div className="space-y-10">
      <Link
        href="/"
        className="inline-flex items-center text-sm font-bold text-indigo-300 transition hover:text-indigo-200"
      >
        ← 記事一覧に戻る
      </Link>

      <article className="rounded-3xl border border-slate-800 bg-slate-900/60 p-6 sm:p-10">
        <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-slate-400">
          <span className="rounded-full bg-indigo-500/15 px-3 py-1 text-indigo-200">
            {post.category}
          </span>
          <span>{post.date}</span>
        </div>
        <h1 className="mt-5 text-3xl font-black leading-tight sm:text-4xl">
          {post.title}
        </h1>
        <p className="mt-5 text-sm leading-7 text-slate-400 sm:text-base">
          {post.excerpt}
        </p>
        <div
          className="mt-10"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
      </article>

      {relatedPosts.length > 0 ? (
        <section className="space-y-4">
          <h2 className="text-xl font-black text-white">関連記事</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {relatedPosts.map((relatedPost) => (
              <Link
                key={relatedPost.slug}
                href={`/posts/${relatedPost.slug}`}
                className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 transition hover:border-indigo-500 hover:bg-slate-900"
              >
                <p className="text-xs font-bold text-slate-400">
                  {relatedPost.category} / {relatedPost.date}
                </p>
                <h3 className="mt-3 text-lg font-black text-white">
                  {relatedPost.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">
                  {relatedPost.excerpt}
                </p>
              </Link>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
