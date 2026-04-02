import Link from "next/link";
import TrackedLink from "@/components/TrackedLink";
import type { Post } from "@/lib/posts";

type CrossCategoryStep = {
  label: string;
  description: string;
  linkHref: string;
  linkLabel: string;
  isAffiliate?: boolean;
  offerId?: string;
  offerName?: string;
};

const crossCategorySteps: Record<string, CrossCategoryStep[]> = {
  通信費: [
    {
      label: "次は電気・ガス",
      description:
        "通信費の見直しが済んだら、次は電気代・ガス代を見直すと効果が大きい。",
      linkHref: "/posts/denki-gas-start-guide",
      linkLabel: "電気・ガスの見直しを始める",
    },
    {
      label: "浮いたお金を投資へ",
      description:
        "通信費と光熱費で月5,000〜10,000円浮いたら、証券口座を開いて積立に回す。",
      linkHref: "/posts/koteihi-go-invest-start-guide",
      linkLabel: "投資の始め方を見る",
    },
  ],
  "電力・ガス": [
    {
      label: "支払いをクレカにまとめる",
      description:
        "電気・ガスの切り替えと同時に、支払い方法をクレカに変更してポイント回収も始める。",
      linkHref: "/posts/credit-card-start-guide",
      linkLabel: "固定費用のクレカを選ぶ",
    },
    {
      label: "浮いたお金を投資へ",
      description:
        "光熱費で月2,000〜5,000円浮いたら、消費に戻さず証券口座に積み立てる。",
      linkHref: "/posts/koteihi-go-invest-start-guide",
      linkLabel: "投資の始め方を見る",
    },
  ],
  クレジットカード: [
    {
      label: "通信費も見直す",
      description:
        "クレカを決めたら、スマホ代もクレカ払いにして格安SIMへの切り替えも検討する。",
      linkHref: "/posts/tsushinhi-minaoshi-start-guide",
      linkLabel: "通信費の見直しを始める",
    },
    {
      label: "次は光熱費も見直す",
      description:
        "電気・ガスは一度切り替えるだけで年間2〜5万円の削減が見込める。",
      linkHref: "/posts/denki-gas-start-guide",
      linkLabel: "電気・ガスの見直しを見る",
    },
  ],
  投資: [
    {
      label: "まだ固定費が残っているなら",
      description:
        "投資の原資を増やすために、まだ見直していない通信費や光熱費を先に整理する。",
      linkHref: "/posts/tsushinhi-minaoshi-start-guide",
      linkLabel: "通信費の見直しを始める",
    },
    {
      label: "支払い管理を固める",
      description:
        "投資と並行して、固定費の支払い先をクレカ1枚にまとめてポイントも回収する。",
      linkHref: "/posts/kozafurikae-yamero-koteihi-cleca",
      linkLabel: "クレカ1本化を見る",
    },
  ],
  サブスク: [
    {
      label: "通信費も見直す",
      description:
        "サブスクの次は、スマホ代と自宅ネット代を見直すと月数千円の追加削減が見込める。",
      linkHref: "/posts/tsushinhi-minaoshi-start-guide",
      linkLabel: "通信費の見直しを始める",
    },
    {
      label: "浮いたお金は投資へ",
      description:
        "サブスクと通信費で月3,000〜5,000円浮いたら、証券口座を開いて積立に回す。",
      linkHref: "/posts/koteihi-go-invest-start-guide",
      linkLabel: "投資の始め方を見る",
    },
  ],
  支払い導線: [
    {
      label: "通信費を見直す",
      description:
        "支払い方法を整えたら、次はスマホ代から見直すのが最も効果的。",
      linkHref: "/posts/tsushinhi-minaoshi-start-guide",
      linkLabel: "通信費の見直しを始める",
    },
    {
      label: "電気・ガスも一緒に",
      description:
        "電力・ガスの切り替えは一度やれば毎月効く。クレカ払いと合わせて二重に得する。",
      linkHref: "/posts/denki-gas-start-guide",
      linkLabel: "電気・ガスの見直しを見る",
    },
  ],
  保険: [
    {
      label: "通信費から見直す",
      description:
        "保険で浮いたお金を活かすなら、次は通信費を見直すと月数千円の追加削減が見込める。",
      linkHref: "/posts/tsushinhi-minaoshi-start-guide",
      linkLabel: "通信費の見直しを始める",
    },
    {
      label: "支払いをクレカにまとめる",
      description:
        "残った固定費をクレカ1枚にまとめて、明細管理とポイント回収を同時に進める。",
      linkHref: "/posts/credit-card-start-guide",
      linkLabel: "固定費用のクレカを選ぶ",
    },
  ],
  節約術: [
    {
      label: "通信費から見直す",
      description:
        "固定費の全体像を把握したら、まずは効果が大きい通信費から着手する。",
      linkHref: "/posts/tsushinhi-minaoshi-start-guide",
      linkLabel: "通信費の見直しを始める",
    },
    {
      label: "電気・ガスも見直す",
      description:
        "通信費の次は電気代・ガス代。比較サイトで条件を入れるだけで候補が出る。",
      linkHref: "/posts/denki-gas-start-guide",
      linkLabel: "電気・ガスの見直しを見る",
    },
  ],
};

type CrossCategoryPanelProps = {
  post: Post;
  className?: string;
};

export default function CrossCategoryPanel({
  post,
  className,
}: CrossCategoryPanelProps) {
  const steps = crossCategorySteps[post.moneyTopic];

  if (!steps || steps.length === 0) {
    return null;
  }

  return (
    <section
      className={`paper-panel rounded-[1.75rem] px-6 py-7 sm:px-8 ${className ?? ""}`}
    >
      <p className="section-kicker">Next Category</p>
      <h2 className="display-face mt-3 text-2xl font-semibold leading-tight text-[var(--ink)]">
        この見直しが済んだら、次はここ。
      </h2>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--ink-muted)]">
        固定費は1カテゴリで止めず、横に広げると月の削減額が加速します。
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {steps.map((step, index) => (
          <div
            key={step.label}
            className="rounded-[1.4rem] border border-[var(--line)] bg-[rgba(255,250,242,0.75)] px-5 py-5"
          >
            <p className="text-[0.78rem] font-black uppercase tracking-[0.1em] text-[var(--accent)]">
              {step.label}
            </p>
            <p className="mt-3 text-sm leading-7 text-[var(--ink-muted)]">
              {step.description}
            </p>
            {step.isAffiliate ? (
              <TrackedLink
                href={step.linkHref}
                target="_blank"
                rel="noopener noreferrer nofollow sponsored"
                className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[var(--accent)] transition hover:text-[var(--accent-deep)]"
                tracking={{
                  area: "post_primary_cta",
                  slotId: `cross_category_${post.slug}_${index + 1}`,
                  label: step.linkLabel,
                  offerId: step.offerId,
                  offerName: step.offerName,
                  postSlug: post.slug,
                  articleType: post.articleType,
                  categoryLabel: post.category,
                  variant: "secondary",
                  funnelStep: "consider",
                  segment: "balanced",
                  destination: step.linkHref,
                }}
              >
                {step.linkLabel}
                <span>→</span>
              </TrackedLink>
            ) : (
              <Link
                href={step.linkHref}
                className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[var(--accent)] transition hover:text-[var(--accent-deep)]"
              >
                {step.linkLabel}
                <span>→</span>
              </Link>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
