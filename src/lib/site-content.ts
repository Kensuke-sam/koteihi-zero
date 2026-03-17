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
  isExternal?: boolean;
  isAffiliate?: boolean;
};

export const homePageContent = {
  hero: {
    kicker: "Household Cost Rebuild",
    title: ["固定費は、", "我慢ではなく", "設計で減らす。"],
    body: "スマホ代、サブスク、クレジットカード、支払い方法、そして固定費改善後の投資まで。生活レベルを落とさずに毎月のキャッシュを残し、次の置き場まで整える見直しを、派手な煽りではなく実務寄りに整理しています。",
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
  categoryHubs: {
    kicker: "Topic Hubs",
    title: "テーマごとの入口を用意する。",
    body: "カテゴリ単位の受け皿を作って、検索流入を記事単体で終わらせず、比較記事や申込前記事まで送る。",
  },
  policy: {
    kicker: "Operating Model",
    title: "記事は、入口・比較・申込前で積む。",
    body: "通信費や光熱費の悩みを拾う入口記事を先に作り、比較記事で候補を絞り、申込前記事で行動を後押しする。単発投稿ではなく、記事群として積む方針です。",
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
      note: "固定費改善から投資導線までの実践ログ",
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

export const rankingContent: {
  kicker: string;
  title: string;
  body: string;
  items: RankingItem[];
} = {
  kicker: "Priority Order",
  title: "今月の優先導線 TOP 3",
  body: "検索流入だけで終わらせず、比較と申込前までつなげやすい導線を優先順に整理しました。",
  items: [
    {
      rank: 1,
      tag: "高単価光熱費",
      name: "電気・ガスの申込前チェックまで進める",
      provider: "ガス屋の窓口 / 電気比較の高単価導線",
      keyBenefit: "比較後に離脱しやすい光熱費導線を、最後の行動まで押し切る",
      annualValue: "高単価",
      annualValueLabel: "申込前で回収",
      annualValueNote: "電気・ガスは比較の次に申込前チェックを置くと強い",
      features: [
        "光熱費の比較後に止まりやすい不安をつぶせる",
        "ガス屋の窓口や電気案件へ自然につながる",
        "高単価テーマを記事群として回しやすい",
      ],
      ctaLabel: "申込前記事を見る",
      ctaHref: "/posts/denki-gas-check-before-switch",
    },
    {
      rank: 2,
      tag: "通信費",
      name: "一人暮らしネット回線を比較して決める",
      provider: "BIGLOBE WiMAX +5G / Fon光 / eo光",
      keyBenefit: "通信費の比較で止まりやすい人を、具体的な候補まで送れる",
      annualValue: "比較導線",
      annualValueLabel: "通信費を回収",
      annualValueNote: "高単価の光回線・WiMAX導線を内部記事で受ける",
      features: [
        "工事あり/なしの判断で読者を止めにくい",
        "WiMAX・光回線の比較記事として使いやすい",
        "通信費テーマ内で入口から申込前までつなげやすい",
      ],
      ctaLabel: "比較記事を見る",
      ctaHref: "/posts/hitori-gurashi-net-hikaku",
    },
    {
      rank: 3,
      tag: "投資導線",
      name: "固定費改善の次にDMM株を検討する",
      provider: "DMM株 / 証券口座の入口導線",
      keyBenefit: "固定費改善後のお金の置き場として、投資導線を追加できる",
      annualValue: "後段回収",
      annualValueLabel: "投資レーン",
      annualValueNote: "固定費改善の次の一手としてDMM株へ送る",
      features: [
        "余剰資金が見えた読者を次のテーマへ送れる",
        "投資カテゴリの入口・比較・申込前をまとめて回せる",
        "証券案件を独立レーンとして育てられる",
      ],
      ctaLabel: "投資導線を見る",
      ctaHref: "/posts/koteihi-go-invest-start-guide",
    },
  ],
};

export function getRelevantRankingRanks(post: Post): number[] {
  switch (post.moneyTopic) {
    case "通信費":
      return [2, 1];
    case "電力・ガス":
      return [1, 2];
    case "投資":
      return [3, 1];
    default:
      return [1, 2];
  }
}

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
      title: "記事タイプ",
      body: post.articleType,
    },
    {
      title: "読了時間の目安",
      body: `約 ${minutes} 分`,
    },
    {
      title: "テーマ",
      body: `${post.category} / ${post.moneyTopic}`,
    },
    {
      title: "更新目安",
      body: `${post.refreshCycleDays}日ごと`,
    },
  ];
}
