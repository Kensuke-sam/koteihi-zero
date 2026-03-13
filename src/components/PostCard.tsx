import Link from "next/link";
import type { Post } from "@/lib/posts";
import { formatDate } from "@/lib/site-content";

type PostCardProps = {
  post: Post;
  className?: string;
  compact?: boolean;
  tone?: "accent" | "forest";
};

export default function PostCard({
  post,
  className,
  compact = false,
  tone = "accent",
}: PostCardProps) {
  const rootClassName = [
    "paper-panel group flex h-full flex-col rounded-[1.75rem] px-6 py-6 transition hover:-translate-y-0.5 sm:px-7",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const badgeClassName =
    tone === "forest"
      ? "rounded-full bg-[var(--forest-soft)] px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-[var(--forest)]"
      : "rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent)]";

  const linkClassName =
    tone === "forest" ? "text-[var(--forest)]" : "text-[var(--accent)]";

  return (
    <Link href={`/posts/${post.slug}`} className={rootClassName}>
      <div className="flex items-start justify-between gap-4">
        <div className={badgeClassName}>{post.category}</div>
        <span className="text-xs font-bold text-[var(--ink-subtle)]">
          {formatDate(post.date)}
        </span>
      </div>

      <h3
        className={
          compact
            ? "mt-5 text-xl font-black leading-tight text-[var(--ink)]"
            : "mt-5 text-2xl font-black leading-tight text-[var(--ink)]"
        }
      >
        {post.title}
      </h3>
      <p
        className={
          compact
            ? "mt-4 text-sm leading-8 text-[var(--ink-muted)]"
            : "mt-4 flex-1 text-sm leading-8 text-[var(--ink-muted)] sm:text-base"
        }
      >
        {post.excerpt}
      </p>
      <div className={`mt-6 inline-flex items-center gap-2 text-sm font-bold ${linkClassName}`}>
        続きを読む
        <span className="transition group-hover:translate-x-1">→</span>
      </div>
    </Link>
  );
}
