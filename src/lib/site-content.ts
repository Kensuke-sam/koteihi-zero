import type { Post } from "@/lib/posts";

export type ContentPair = {
  title: string;
  body: string;
};

export type RankingItem = {
  rank: number;
  tag: string;
  name: string;
  provider: string;
  keyBenefit: string;
  annualValue: string;
  annualValueLabel: string;
  annualValueNote: string;
  features: string[];
  ctaLabel: string;
  ctaHref: string;
  isAffiliate?: boolean;
};

export const homePageContent = {
  hero: {
    kicker: "Household Cost Rebuild",
    title: ["固定費は、", "我慢ではなく", "設計で減らす。"],
    body: "スマホ代、サブスク、クレジットカード、支払い方法。生活レベルを落とさずに毎月のキャッシュを残すための見直しを、派手な煽りではなく実務寄りに整理しています。",
  },
  focus: {
    kicker: "Focus This Month",
    title: ["毎月勝手に消える支出ほど、", "先に仕組みを直す。"],
    points: [
      "口座振替のまま放置している固定費を洗い出す",
      "還元率より先に、明細がまとまる支払い導線をつくる",
      "一度変えたら放っておいても効く改善だけを残す",
    ],
  },
  principles: [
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
  ] satisfies ContentPair[],
  improvementPoints: [
    {
      title: "支払い方法を放置しない",
      body: "家賃以外の固定費は、口座振替のままにしているだけで取りこぼしが増えます。",
    },
    {
      title: "ポイントは副産物として取る",
      body: "還元率だけを追わず、明細が見える状態を作ったあとに伸ばす方が強いです。",
    },
    {
      title: "続く改善だけ残す",
      body: "一度の設定変更で効き続けるものを優先して、節約の疲弊を避けます。",
    },
  ] satisfies ContentPair[],
  archive: {
    kicker: "Archive",
    title: "新着の実践ログ",
    body: "固定費を削るより前に、どこに何を払っているかを把握できる状態に戻す。そのための記事だけを残しています。",
  },
  related: {
    kicker: "Related Notes",
    title: "関連記事",
    body: "支払い方法を変えるときは、一つずつ切り替えるより関連する固定費をまとめて見直した方が速いです。",
  },
};

export function formatDate(date: string) {
  return date.replaceAll("-", ".");
}

export function getOverview(posts: Post[]) {
  const categories = Array.from(new Set(posts.map((post) => post.category)));

  return [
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
}

export const rankingContent = {
  kicker: "Recommended",
  title: "今すぐ見直せる固定費 TOP 3",
  body: "見直すだけで毎月お金が残る仕組みができます。まず変えやすいものから。",
  items: [
    {
      rank: 1,
      tag: "クレジットカード",
      name: "楽天カード",
      provider: "楽天カード株式会社",
      keyBenefit: "年会費永年無料 ＋ 1%還元",
      annualValue: "¥12,000+",
      annualValueLabel: "年間還元の目安",
      annualValueNote: "年間100万円利用時の試算",
      features: [
        "年会費ずっと無料",
        "楽天市場で最大3%還元",
        "新規入会ポイントあり",
      ],
      ctaLabel: "公式サイトで申し込む",
      ctaHref: "#",
      isAffiliate: true,
    },
    {
      rank: 2,
      tag: "格安SIM",
      name: "楽天モバイル",
      provider: "楽天モバイル株式会社",
      keyBenefit: "最強プラン 3GB ¥1,078/月",
      annualValue: "¥60,000+",
      annualValueLabel: "年間節約の目安",
      annualValueNote: "大手キャリアとの年間差額試算",
      features: [
        "3GBまで月1,078円",
        "国内通話かけ放題",
        "楽天ポイントが貯まる",
      ],
      ctaLabel: "公式サイトで申し込む",
      ctaHref: "#",
      isAffiliate: true,
    },
    {
      rank: 3,
      tag: "電力・ガス",
      name: "電力会社を乗り換える",
      provider: "新電力プラン比較",
      keyBenefit: "同じ使用量で年間2万円以上削減",
      annualValue: "¥20,000+",
      annualValueLabel: "年間節約の目安",
      annualValueNote: "一人暮らし世帯の年間節約試算",
      features: [
        "切り替え手続きは最短15分",
        "解約金なしのプランあり",
        "セット割でさらにお得",
      ],
      ctaLabel: "プランを比較する",
      ctaHref: "#",
      isAffiliate: true,
    },
  ] satisfies RankingItem[],
};

/** 日本語読了時間の目安（500文字/分） */
export function getReadingTime(content: string): number {
  const text = content.replace(/<[^>]*>/g, "");
  return Math.max(1, Math.ceil(text.length / 500));
}

export function getQuickReadItems(post: Post): ContentPair[] {
  const minutes = getReadingTime(post.content);
  return [
    {
      title: "この記事の軸",
      body: "支出額より先に、支払いの仕組みを整理して固定費の取りこぼしを減らす。",
    },
    {
      title: "読了時間の目安",
      body: `約 ${minutes} 分`,
    },
    {
      title: "テーマ",
      body: post.category,
    },
    {
      title: "公開日",
      body: formatDate(post.date),
    },
  ];
}
