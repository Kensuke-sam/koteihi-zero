import type { Post } from "@/lib/posts";
import type { FAQItem } from "@/lib/faq";
import { getHomeRankingOffers, type RankedAffiliateOffer } from "@/lib/offers";

export type ContentPair = {
  title: string;
  body: string;
};

export type RankingItem = RankedAffiliateOffer;

export type SearchIntentRoute = {
  label: string;
  headline: string;
  description: string;
  href: string;
  ctaLabel: string;
  stat: string;
  statLabel: string;
};

export type MarketSignal = {
  title: string;
  stat: string;
  description: string;
  implication: string;
  href: string;
  ctaLabel: string;
  sourceLabel: string;
  sourceHref: string;
};

export const homePageContent = {
  hero: {
    kicker: "Household Cost Rebuild",
    title: ["固定費は、", "我慢ではなく", "設計で減らす。"],
    body: "スマホ代、サブスク、電気ガス、保険、クレジットカード、支払い方法、そして固定費改善後の投資まで。生活レベルを落とさずに毎月のキャッシュを残し、次の置き場まで整える見直しを、派手な煽りではなく実務寄りに整理しています。",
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
  offerBanner: {
    kicker: "Quick Picks",
    title: "今月の注目候補を先に確認する。",
    body: "回遊前に、条件を確認しやすく温度感も合いやすい候補だけを絞って置いています。迷うならここから見た方が早いです。",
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
  kicker: "Quick Ranking",
  title: "固定費改善のあとに使いやすい候補 TOP 3",
  body: "固定費を減らして浮いたお金の次の使い道まで含めて、条件確認しやすい候補を並べています。",
  items: getHomeRankingOffers(),
};

export const searchIntentRoutes: SearchIntentRoute[] = [
  {
    label: "固定費全体",
    headline: "固定費をまとめて見直したい",
    description:
      "何から手を付けるか迷う人向け。スマホ、ネット、電気ガス、サブスクを順番に整理する入口です。",
    href: "/posts/koteihi-minaoshi-zenmap",
    ctaLabel: "全体の順番を見る",
    stat: "入口需要",
    statLabel: "まずは全体像を知りたい検索向け",
  },
  {
    label: "スマホ代",
    headline: "スマホ代を今すぐ下げたい",
    description:
      "まず比較されやすい定番3社は、楽天モバイル・Y!mobile・UQ mobile。データ量、通話、割引条件で向き先を切り分ける入口です。",
    href: "/posts/kakuyasu-sim-rakuten-uq-ymobile-guide",
    ctaLabel: "定番3社を比較する",
    stat: "27.1%",
    statLabel: "通信乗り換え検討層が存在する",
  },
  {
    label: "一人暮らし",
    headline: "一人暮らしのネット代を比べたい",
    description:
      "光回線かホームルーターかで迷う人向け。工事ありなし、住む期間、月額で選び分ける比較導線です。",
    href: "/posts/hitori-gurashi-net-hikaku",
    ctaLabel: "ネット比較を見る",
    stat: "乗り換え競争",
    statLabel: "固定回線は新規より比較・切替需要が中心",
  },
  {
    label: "電気・ガス",
    headline: "電気代・ガス代が高くて見直したい",
    description:
      "一人暮らしの光熱費は、電気とプロパンガスを別ルートで見た方が進みやすいです。生活導線型と比較窓口型の違いから整理します。",
    href: "/posts/propane-gas-takai-hitori-guide",
    ctaLabel: "光熱費の入口を見る",
    stat: "高騰実感",
    statLabel: "光熱費は価格不満が切替理由になりやすい",
  },
  {
    label: "大学生",
    headline: "大学生向けクレカを失敗せず選びたい",
    description:
      "新生活・初めてのカード需要を拾う切り口。固定費の支払い先を1枚に寄せる記事に自然接続できます。",
    href: "/posts/daigakusei-credit-card-3sen",
    ctaLabel: "大学生向けカードを見る",
    stat: "属性特化",
    statLabel: "用途別・属性別の比較記事が強い",
  },
  {
    label: "サブスク",
    headline: "サブスクを減らしたい",
    description:
      "固定費見直しの入口として相性が良い悩み語。解約判断と継続判断の両方を拾えます。",
    href: "/posts/subscription-reset-start-guide",
    ctaLabel: "サブスク整理を見る",
    stat: "生活防衛",
    statLabel: "小さな解約ニーズを広く拾える",
  },
];

export const marketSignals: MarketSignal[] = [
  {
    title: "スマホ料金の高さが、乗り換え需要を作っている",
    stat: "27.1%",
    description:
      "2025年7月公表のMMD研究所調査では、通信サービスの乗り換えを検討している人が27.1%。理由の最多は「料金が高いから」でした。",
    implication:
      "通信費カテゴリは、ブランド訴求より先に「いくら下がるか」「どこで失敗するか」を見せる構成が強いです。",
    href: "/posts/kakuyasu-sim-rakuten-uq-ymobile-guide",
    ctaLabel: "定番3社の比較へ",
    sourceLabel: "MMD研究所調査 / Web担当者Forum 2025-07-23",
    sourceHref: "https://webtan.impress.co.jp/n/2025/07/23/48863",
  },
  {
    title: "電気は、すでに切り替え経験者が多い市場に入っている",
    stat: "41.8%",
    description:
      "2025年6月公表の調査では、電力会社を乗り換えたことがある人は41.8%、今後の乗り換え検討は20.7%。きっかけは「料金が高いから」が最多です。",
    implication:
      "電気・ガスは啓蒙だけでなく、比較前提の読者に向けたチェック記事や条件整理を前に出す必要があります。",
    href: "/posts/propane-gas-takai-hitori-guide",
    ctaLabel: "光熱費の見直し入口へ",
    sourceLabel: "MMD研究所調査 / 新電力ネット 2025-06-19",
    sourceHref: "https://pps-net.org/press/141831",
  },
  {
    title: "自宅ネットは、新規獲得より乗り換え比較が主戦場",
    stat: "53.1万件予測",
    description:
      "MM総研の2025年度上期調査では、FTTH市場は普及率が高まり、新規需要より乗り換え顧客の獲得競争が激化していると整理されています。",
    implication:
      "固定回線は「おすすめ」だけでなく、「一人暮らし」「工事なし」「何年住むか」といった条件別導線が必要です。",
    href: "/posts/hitori-gurashi-net-hikaku",
    ctaLabel: "ネット比較へ",
    sourceLabel: "MM総研調査 / INTERNET Watch 2025-12-15",
    sourceHref: "https://internet.watch.impress.co.jp/docs/news/2070962.html",
  },
  {
    title: "固定費の支払いは、クレカ集約ニーズと相性がいい",
    stat: "85%",
    description:
      "JCBの2025年度版調査では、クレジットカードは保有率81%、利用率85%でキャッシュレスの中でも最上位。非対面支払いでは公共料金の利用割合も高水準でした。",
    implication:
      "カード記事は還元率だけでなく、公共料金や通信費をまとめる管理導線まで見せると検索意図に合いやすいです。",
    href: "/posts/kozafurikae-yamero-koteihi-cleca",
    ctaLabel: "支払い導線の記事へ",
    sourceLabel: "JCB キャッシュレス総合調査 2025年度版",
    sourceHref: "https://www.global.jcb/ja/press/news_file/file/260205.pdf",
  },
];

export const homeFaqItems: FAQItem[] = [
  {
    question: "固定費の見直しは何から始めるべき？",
    answer:
      "最初はスマホ代かサブスクです。切り替えや解約の難易度が低く、月額差が出やすいので、最初の成功体験を作りやすい領域です。そのあとに自宅ネット、電気・ガス、保険へ広げると止まりにくくなります。",
  },
  {
    question: "一人暮らしならどの固定費が一番効きやすい？",
    answer:
      "スマホ代、自宅ネット代、電気代の順で効きやすいです。家賃は動かしにくい一方、この3つは契約変更だけで改善しやすく、生活レベルを落とさずに毎月差が残ります。",
  },
  {
    question: "格安SIMや電気会社の比較は、いつ読むのがいい？",
    answer:
      "今の請求額や通信量、契約更新時期が分かった後です。先に前提を把握しておくと、比較記事を読んだときに候補をすぐ絞れます。情報収集だけ先にして、申し込みは条件が揃ってからで十分です。",
  },
  {
    question: "固定費をクレカ払いにまとめる意味はある？",
    answer:
      "あります。ポイント還元だけでなく、スマホ代、光熱費、サブスクの明細を1か所で見やすくなります。固定費は毎月繰り返し発生するので、支払い先をまとめるだけでも家計管理の精度が上がります。",
  },
];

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
