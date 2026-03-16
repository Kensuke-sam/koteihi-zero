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

export const rankingContent: {
  kicker: string;
  title: string;
  body: string;
  items: RankingItem[];
} = {
  kicker: "Priority Order",
  title: "最初に手をつける固定費 TOP 3",
  body: "申し込みより先に、どこから直すと効率がいいかを順位で整理しました。",
  items: [
    {
      rank: 1,
      tag: "支払い導線",
      name: "固定費をクレカ1枚にまとめる",
      provider: "明細を一本化する基本設計",
      keyBenefit: "管理しづらい固定費を、まず見える状態に戻す",
      annualValue: "1本化",
      annualValueLabel: "最初の一手",
      annualValueNote: "ポイント還元より先に、支払い導線を整える",
      features: [
        "口座振替のまま放置している固定費を洗い出せる",
        "家計簿アプリと連携しやすくなる",
        "一度変えると効果が毎月続く",
      ],
      ctaLabel: "見直し方を見る",
      ctaHref: "/posts/kozafurikae-yamero-koteihi-cleca",
    },
    {
      rank: 2,
      tag: "カード選び",
      name: "大学生向けクレカを3枚に絞る",
      provider: "年会費無料で運用しやすい候補だけ",
      keyBenefit: "スペックだけで選んで失敗するリスクを減らす",
      annualValue: "3枚比較",
      annualValueLabel: "候補を絞る",
      annualValueNote: "迷ったまま作りすぎないための比較軸",
      features: [
        "大学生が持ちやすい年会費無料カードだけに限定",
        "向いている人を分けて判断できる",
        "固定費支払いと相性のいい使い方がわかる",
      ],
      ctaLabel: "比較記事を見る",
      ctaHref: "/posts/daigakusei-credit-card-3sen",
    },
    {
      rank: 3,
      tag: "実践ログ",
      name: "記事一覧から自分の固定費を洗い出す",
      provider: "カテゴリごとに順番に読む",
      keyBenefit: "通信費・カード・固定費削減をまとめて追える",
      annualValue: "一覧導線",
      annualValueLabel: "次に読む場所",
      annualValueNote: "気になるテーマから1本ずつ着手する",
      features: [
        "公開中の記事をまとめて確認できる",
        "今の自分に近いテーマから読み始めやすい",
        "新着記事が増えても入口が変わらない",
      ],
      ctaLabel: "記事一覧を見る",
      ctaHref: "/#archive",
    },
  ],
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
