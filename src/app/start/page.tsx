import type { Metadata } from "next";
import Link from "next/link";
import TrackedLink from "@/components/TrackedLink";
import {
  deriveStartFocus,
  type StartFocus,
} from "@/lib/campaign-attribution";
import { BASE_URL } from "@/lib/constants";
import {
  getFeaturedOffersForPost,
  getOfferSalesContext,
} from "@/lib/offers";
import {
  getArticleStepLabel,
  getPostBySlug,
  getTopicJourney,
} from "@/lib/posts";

type StartPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

type StartRouteDefinition = {
  id: StartFocus;
  kicker: string;
  title: string;
  summary: string;
  signal: string;
  steps: string[];
  articleSlug: string;
};

type StartRouteViewModel = StartRouteDefinition & {
  post: NonNullable<ReturnType<typeof getPostBySlug>>;
  primaryOffer?: ReturnType<typeof getFeaturedOffersForPost>[number];
  offerContext?: ReturnType<typeof getOfferSalesContext>;
};

function getFirstParam(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

const startRoutes: StartRouteDefinition[] = [
  {
    id: "utilities",
    kicker: "固定費インパクト大",
    title: "電気・ガスをまとめて見直す",
    summary:
      "家の固定費を一気に触りたいなら、一人暮らしの電気とプロパンガスをどう分けて見るかから整理すると速いです。",
    signal: "電気代やガス代が高い、検針票を見るたびに重いと感じるならここが優先。",
    steps: [
      "入口記事で電気とガスの見直し方を分けて整理する",
      "検針票や請求明細が手元にある状態で候補を確認する",
      "最後に契約条件だけ確認して進む",
    ],
    articleSlug: "propane-gas-takai-hitori-guide",
  },
  {
    id: "internet",
    kicker: "新生活で動きやすい",
    title: "自宅ネット代を下げる",
    summary:
      "引っ越し前後や在宅時間が長い人は、通信費の中でも自宅回線から触る方が削減幅を取りやすいです。",
    signal: "回線が遅い、今の契約が高い、工事ありなしで迷っているならここ。",
    steps: [
      "入口記事で光回線と工事なし回線の違いを確認する",
      "住んでいる場所と使い方に合う候補を絞る",
      "提供エリアか月額条件を先に確認する",
    ],
    articleSlug: "wifi-vs-tethering-jitaku-guide",
  },
  {
    id: "phone",
    kicker: "今月から軽くしやすい",
    title: "スマホ代を先に下げる",
    summary:
      "毎月の支払いをすぐ軽くしたいなら、まずは楽天モバイル・Y!mobile・UQ mobile の定番3社から見るのが最短です。",
    signal: "大手キャリアのまま、月5,000円以上払っているなら優先度が高いです。",
    steps: [
      "定番3社の違いを先に確認する",
      "通話量とデータ量に合う候補を2社まで絞る",
      "月額だけでなく割引条件も見る",
    ],
    articleSlug: "kakuyasu-sim-rakuten-uq-ymobile-guide",
  },
  {
    id: "card",
    kicker: "見える化の起点",
    title: "固定費の支払い先を1枚に寄せる",
    summary:
      "何から削るか迷う人は、先に支払いカードを整えた方が明細がまとまり、その後の固定費見直しが進みやすくなります。",
    signal: "口座振替がバラバラで、何にいくら払っているか曖昧ならここ。",
    steps: [
      "入口記事で最初の1枚の選び方を確認する",
      "年会費無料と管理のしやすさで候補を決める",
      "スマホ代やサブスクから順に支払い先を切り替える",
    ],
    articleSlug: "credit-card-start-guide",
  },
  {
    id: "investment",
    kicker: "削減後の置き場",
    title: "固定費改善後のお金の置き場を作る",
    summary:
      "削減そのものより、その後にお金を残せる感覚を持ちたい人は投資導線まで見ておくと継続しやすいです。",
    signal: "固定費を下げる理由を作りたい、余剰資金の使い道まで決めたい人向けです。",
    steps: [
      "入口記事で固定費改善後の考え方を確認する",
      "証券口座の条件を整理する",
      "申込前チェックで迷いを減らす",
    ],
    articleSlug: "koteihi-go-invest-start-guide",
  },
];

function getOrderedRoutes(focus: StartFocus) {
  return [...startRoutes].sort((a, b) => {
    if (a.id === focus) {
      return -1;
    }

    if (b.id === focus) {
      return 1;
    }

    return 0;
  });
}

export const metadata: Metadata = {
  title: "5分で固定費の優先順位を決める",
  description:
    "固定費の見直しを何から始めるか迷う人向けに、電気・ガス、通信費、クレカ、投資の順路を5分で整理できる入口ページです。",
  alternates: {
    canonical: `${BASE_URL}/start`,
  },
  openGraph: {
    type: "website",
    url: `${BASE_URL}/start`,
    title: "5分で固定費の優先順位を決める",
    description:
      "電気・ガス、通信費、クレカ、投資の順路を5分で整理して、そのまま比較や条件確認まで進められる入口ページ。",
  },
  twitter: {
    card: "summary_large_image",
    title: "5分で固定費の優先順位を決める",
    description:
      "固定費の見直しを何から始めるか迷う人向けの最短入口。比較記事と案件確認までまとめています。",
  },
};

export default async function StartPage({ searchParams }: StartPageProps) {
  const resolvedSearchParams = await searchParams;
  const utmCampaign = getFirstParam(resolvedSearchParams.utm_campaign);
  const utmContent = getFirstParam(resolvedSearchParams.utm_content);
  const focus = deriveStartFocus({
    focus: getFirstParam(resolvedSearchParams.focus),
    utmCampaign,
    utmContent,
  });
  const orderedRoutes = getOrderedRoutes(focus).reduce<StartRouteViewModel[]>(
    (acc, route) => {
      const post = getPostBySlug(route.articleSlug);

      if (!post) {
        return acc;
      }

      const primaryOffer = getFeaturedOffersForPost(post, 1)[0];
      const offerContext = primaryOffer
        ? getOfferSalesContext(primaryOffer)
        : undefined;

      acc.push({
        ...route,
        post,
        primaryOffer,
        offerContext,
      });

      return acc;
    },
    [],
  );
  const heroRoute = orderedRoutes[0];
  const heroOffer = heroRoute?.primaryOffer;
  const heroOfferContext = heroRoute?.offerContext;
  const heroJourney = heroRoute ? getTopicJourney(heroRoute.post).slice(0, 4) : [];
  const heroArticleHref = heroRoute ? `/posts/${heroRoute.post.slug}` : undefined;
  const socialLead =
    utmCampaign || utmContent
      ? "投稿経由で来た人向けに、遠回りしない順番だけを前に出しています。"
      : "最短で比較と申込判断まで進めたい人向けに、優先順位だけを前に出しています。";
  const heroHighlights = [
    {
      label: "今の入口",
      value: heroRoute?.title ?? "支出に近い項目から進める",
      note: heroRoute?.summary ?? "迷ったら重い固定費から先に触る。",
    },
    {
      label: "条件確認の目安",
      value: heroOfferContext?.decisionWindow ?? "数分で確認",
      note:
        heroOfferContext?.pushReason ??
        "候補を1つだけ開いて判断材料を増やす。",
    },
    {
      label: "進め方",
      value: "記事 → 条件確認",
      note: "迷ったら1本読んで、温度感が合えばそのまま比較で十分です。",
    },
  ];

  return (
    <div className="space-y-8 pb-24 sm:space-y-12">
      <section className="paper-panel overflow-hidden rounded-[2rem] px-6 py-8 sm:px-10 sm:py-12">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(320px,0.85fr)]">
          <div>
            <p className="section-kicker">Fast Start</p>
            <h1 className="display-face mt-4 max-w-4xl text-4xl leading-[1.15] font-semibold sm:text-5xl lg:text-6xl">
              固定費は、
              <br />
              いちばん効く順から
              <br />
              片づける。
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-[var(--ink-muted)] sm:text-[1.05rem]">
              {socialLead}
              電気・ガス、自宅ネット、スマホ代、支払いカード、投資の順に、今の自分に近い入口だけ選べば大丈夫です。
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {heroRoute && heroArticleHref ? (
                <TrackedLink
                  href={heroArticleHref}
                  className="action-button"
                  tracking={{
                    area: "start_route_article",
                    label: heroRoute.post.title,
                    postSlug: heroRoute.post.slug,
                    articleType: heroRoute.post.articleType,
                    categoryLabel: heroRoute.post.category,
                    variant: "primary",
                    destination: heroArticleHref,
                  }}
                >
                  最短ルートを見る
                </TrackedLink>
              ) : (
                <Link href="#priority-route" className="action-button">
                  優先順位を決める
                </Link>
              )}
              {heroOffer ? (
                <TrackedLink
                  href={heroOffer.ctaHref}
                  target="_blank"
                  rel="noopener noreferrer nofollow sponsored"
                  className="secondary-button"
                  tracking={{
                    area: "start_hero_offer",
                    label: heroOffer.ctaLabel,
                    offerId: heroOffer.id,
                    offerName: heroOffer.name,
                    variant: "primary",
                    destination: heroOffer.ctaHref,
                  }}
                >
                  先に条件だけ確認する
                </TrackedLink>
              ) : null}
              <Link href="#priority-route" className="secondary-button">
                ほかの入口も見る
              </Link>
            </div>
          </div>

          <div className="grid gap-3">
            <div className="ink-panel rounded-[1.75rem] p-6 sm:p-7">
              <p className="ink-kicker">First Route</p>
              <p className="display-face mt-4 text-2xl leading-snug text-[var(--ink-inverse)]">
                {heroRoute?.title ?? "今の支出に近い項目から進める"}
              </p>
              <p className="ink-copy mt-4 text-sm leading-7">
                {heroRoute?.signal}
              </p>
              {heroOfferContext ? (
                <div className="mt-5 rounded-[1.1rem] border border-[rgba(255,246,234,0.14)] bg-[rgba(255,246,234,0.08)] px-4 py-4">
                  <p className="text-[0.72rem] font-black uppercase tracking-[0.14em] text-[rgba(255,246,234,0.68)]">
                    先に確認する理由
                  </p>
                  <p className="mt-2 text-sm leading-6 text-[var(--ink-inverse)]">
                    {heroOfferContext.decisionWindow}
                  </p>
                  <p className="mt-2 text-xs leading-6 text-[rgba(255,246,234,0.74)]">
                    {heroOfferContext.reassurance}
                  </p>
                </div>
              ) : null}
            </div>

            <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
              {heroHighlights.map((item) => (
                <div
                  key={item.label}
                  className="paper-panel rounded-[1.4rem] px-5 py-5"
                >
                  <p className="text-[0.72rem] font-black uppercase tracking-[0.14em] text-[var(--accent)]">
                    {item.label}
                  </p>
                  <p className="mt-2 text-sm font-bold leading-6 text-[var(--ink)]">
                    {item.value}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-[var(--ink-muted)]">
                    {item.note}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {heroRoute ? (
        <section className="space-y-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="section-kicker">Fast Lane</p>
              <h2 className="display-face mt-3 text-3xl font-semibold leading-tight text-[var(--ink)] sm:text-4xl">
                {heroRoute.title}の最短ルートだけ追う。
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-[var(--ink-muted)]">
              投稿から来た人は、全部読む必要はありません。今の悩みに近い流れだけ追って、温度感が合えばそのまま条件確認まで進めます。
            </p>
          </div>

          <div className="grid gap-4 lg:grid-cols-[minmax(0,1.15fr)_minmax(300px,0.85fr)]">
            <div className="paper-panel rounded-[1.85rem] px-6 py-6 sm:px-8">
              <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
                {heroJourney.map((post) => {
                  const isCurrent = post.slug === heroRoute.post.slug;

                  return (
                    <div
                      key={post.slug}
                      className={`rounded-[1.4rem] border px-4 py-4 ${
                        isCurrent
                          ? "border-[rgba(165,75,42,0.22)] bg-[rgba(255,244,235,0.92)]"
                          : "border-[var(--line)] bg-[rgba(255,250,242,0.72)]"
                      }`}
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-[var(--forest-soft)] px-2.5 py-1 text-[0.72rem] font-black tracking-[0.08em] text-[var(--forest)]">
                          {getArticleStepLabel(post.articleType)}
                        </span>
                        {isCurrent ? (
                          <span className="rounded-full bg-[rgba(165,75,42,0.12)] px-2.5 py-1 text-[0.72rem] font-black tracking-[0.08em] text-[var(--accent)]">
                            今ここ
                          </span>
                        ) : null}
                      </div>
                      <p className="mt-3 text-sm font-bold leading-6 text-[var(--ink)]">
                        {post.title}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="ink-panel rounded-[1.75rem] p-6 sm:p-7">
              <p className="ink-kicker">Conversion Hint</p>
              <p className="display-face mt-4 text-2xl leading-snug text-[var(--ink-inverse)]">
                読了前でも、
                <br />
                条件確認していい。
              </p>
              <p className="ink-copy mt-4 text-sm leading-7">
                {heroOfferContext?.bestFor ?? heroRoute.signal}
              </p>
              {heroOfferContext ? (
                <div className="mt-5 rounded-[1.1rem] border border-[rgba(255,246,234,0.14)] bg-[rgba(255,246,234,0.08)] px-4 py-4">
                  <p className="text-[0.72rem] font-black uppercase tracking-[0.14em] text-[rgba(255,246,234,0.68)]">
                    迷いを減らすポイント
                  </p>
                  <p className="mt-2 text-sm leading-6 text-[var(--ink-inverse)]">
                    {heroOfferContext.pushReason}
                  </p>
                  <p className="mt-2 text-xs leading-6 text-[rgba(255,246,234,0.74)]">
                    {heroOfferContext.reassurance}
                  </p>
                </div>
              ) : null}
              <div className="mt-6 flex flex-wrap gap-3">
                {heroArticleHref ? (
                  <TrackedLink
                    href={heroArticleHref}
                    className="action-button"
                    tracking={{
                      area: "start_route_article",
                      label: heroRoute.post.title,
                      postSlug: heroRoute.post.slug,
                      articleType: heroRoute.post.articleType,
                      categoryLabel: heroRoute.post.category,
                      variant: "secondary",
                      destination: heroArticleHref,
                    }}
                  >
                    入口記事を読む
                  </TrackedLink>
                ) : null}
                {heroOffer ? (
                  <TrackedLink
                    href={heroOffer.ctaHref}
                    target="_blank"
                    rel="noopener noreferrer nofollow sponsored"
                    className="secondary-button"
                    tracking={{
                      area: "start_route_offer",
                      label: heroOffer.ctaLabel,
                      offerId: heroOffer.id,
                      offerName: heroOffer.name,
                      postSlug: heroRoute.post.slug,
                      articleType: heroRoute.post.articleType,
                      categoryLabel: heroRoute.post.category,
                      variant: "secondary",
                      destination: heroOffer.ctaHref,
                    }}
                  >
                    条件だけ確認する
                  </TrackedLink>
                ) : null}
              </div>
            </div>
          </div>
        </section>
      ) : null}

      <section className="space-y-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="section-kicker">Quick Offers</p>
            <h2 className="display-face mt-3 text-3xl font-semibold leading-tight text-[var(--ink)] sm:text-4xl">
              読み切る前に、条件確認だけ先に終わらせる。
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-[var(--ink-muted)]">
            高単価案件を無理に押し込むのではなく、今の悩みと距離が近い候補だけを前に出しています。
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {orderedRoutes
            .filter((route) => route.primaryOffer)
            .slice(0, 3)
            .map((route, index) => {
              const offer = route.primaryOffer;

              if (!offer) {
                return null;
              }

              return (
                <div
                  key={route.id}
                  className={`paper-panel rounded-[1.75rem] px-6 py-6 sm:px-7 ${
                    index === 1 ? "lg:translate-y-6" : ""
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[var(--forest-soft)] px-2.5 py-1 text-[0.76rem] font-bold tracking-[0.04em] text-[var(--forest)]">
                      {route.kicker}
                    </span>
                    <span className="pr-badge">PR</span>
                  </div>
                  <h3 className="mt-4 text-xl font-black leading-tight text-[var(--ink)]">
                    {offer.name}
                  </h3>
                  <p className="mt-2 text-sm font-bold leading-6 text-[var(--ink)]">
                    {route.title}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-[var(--ink-muted)]">
                    {offer.keyBenefit}
                  </p>
                  <p className="mt-4 text-xs leading-6 text-[var(--ink-subtle)]">
                    {route.offerContext?.pushReason}
                  </p>
                  <TrackedLink
                    href={offer.ctaHref}
                    target="_blank"
                    rel="noopener noreferrer nofollow sponsored"
                    className="affiliate-cta-button affiliate-cta-button--accent mt-5 w-full"
                    tracking={{
                      area: "start_route_offer",
                      label: offer.ctaLabel,
                      offerId: offer.id,
                      offerName: offer.name,
                      variant: index === 0 ? "primary" : "secondary",
                      destination: offer.ctaHref,
                    }}
                  >
                    {offer.ctaLabel}
                    <span className="ml-2">&#x2192;</span>
                  </TrackedLink>
                </div>
              );
            })}
        </div>

        <p className="pr-disclosure">
          &#x203B; 上記リンクにはアフィリエイト広告（PR）が含まれます。比較や条件確認を先にしやすい候補だけを掲載しています。
        </p>
      </section>

      <section id="priority-route" className="space-y-5 scroll-mt-28">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="section-kicker">Priority Route</p>
            <h2 className="display-face mt-3 text-3xl font-semibold leading-tight text-[var(--ink)] sm:text-4xl">
              自分に近い入口だけ選ぶ。
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-[var(--ink-muted)]">
            入口記事で判断軸を作り、迷いが減ったら案件条件を確認する。この順にすると離脱しにくくなります。
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {orderedRoutes.map((route, index) => {
            const articleHref = `/posts/${route.post.slug}`;
            const offer = route.primaryOffer;

            return (
              <div
                key={route.id}
                className={`paper-panel rounded-[1.85rem] px-6 py-7 sm:px-8 ${
                  index % 2 === 1 ? "lg:translate-y-5" : ""
                }`}
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[var(--forest-soft)] px-2.5 py-1 text-[0.76rem] font-bold tracking-[0.04em] text-[var(--forest)]">
                    {route.kicker}
                  </span>
                  {route.id === focus ? (
                    <span className="rounded-full bg-[rgba(165,75,42,0.12)] px-2.5 py-1 text-[0.76rem] font-bold tracking-[0.04em] text-[var(--accent)]">
                      今の優先
                    </span>
                  ) : null}
                  {offer ? <span className="pr-badge">PR</span> : null}
                </div>

                <h3 className="mt-4 text-2xl font-black leading-tight text-[var(--ink)]">
                  {route.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[var(--ink-muted)]">
                  {route.summary}
                </p>

                <div className="mt-5 rounded-[1.25rem] border border-[var(--line)] bg-[rgba(255,250,242,0.72)] px-4 py-4">
                  <p className="text-[0.72rem] font-black uppercase tracking-[0.14em] text-[var(--accent)]">
                    向いている状態
                  </p>
                  <p className="mt-2 text-sm leading-6 text-[var(--ink)]">
                    {route.signal}
                  </p>
                </div>

                <ul className="mt-5 space-y-2">
                  {route.steps.map((step) => (
                    <li
                      key={step}
                      className="flex items-start gap-2 text-sm leading-6 text-[var(--ink-muted)]"
                    >
                      <span className="mt-0.5 text-xs font-black text-[var(--forest)]">
                        &#x2713;
                      </span>
                      {step}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-3">
                  <TrackedLink
                    href={articleHref}
                    className="action-button"
                    tracking={{
                      area: "start_route_article",
                      label: route.post.title,
                      postSlug: route.post.slug,
                      articleType: route.post.articleType,
                      categoryLabel: route.post.category,
                      variant: "primary",
                      destination: articleHref,
                    }}
                  >
                    入口記事を読む
                  </TrackedLink>

                  {offer ? (
                    <TrackedLink
                      href={offer.ctaHref}
                      target="_blank"
                      rel="noopener noreferrer nofollow sponsored"
                      className="secondary-button"
                      tracking={{
                        area: "start_route_offer",
                        label: offer.ctaLabel,
                        offerId: offer.id,
                        offerName: offer.name,
                        postSlug: route.post.slug,
                        articleType: route.post.articleType,
                        categoryLabel: route.post.category,
                        variant: "secondary",
                        destination: offer.ctaHref,
                      }}
                    >
                      条件だけ確認する
                    </TrackedLink>
                  ) : null}
                </div>

                {offer && route.offerContext ? (
                  <p className="mt-4 text-xs leading-6 text-[var(--ink-subtle)]">
                    {route.offerContext.decisionWindow}。{route.offerContext.reassurance}
                  </p>
                ) : null}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
