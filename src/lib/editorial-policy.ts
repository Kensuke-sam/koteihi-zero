export type PolicyPair = {
  title: string;
  body: string;
};

export type ContentLane = {
  rank: number;
  title: string;
  why: string;
  target: string;
};

export type ArticleBlueprint = {
  title: string;
  purpose: string;
  cta: string;
  cadence: string;
};

export const editorialPolicy = {
  hero: {
    kicker: "Editorial Policy",
    title: ["記事は増やすより、", "導線として積む。"],
    body: "固定費ゼロ研究所は、検索流入を集める記事、比較で迷いを減らす記事、申込直前で判断しやすくする記事を分けて運用する。単発で書かず、必ず次の記事につながる形で整理する。",
  },
  summary: [
    {
      title: "最優先テーマ",
      body: "通信費と電気・ガスを先に積み、その次にクレジットカードと投資記事で回収する。",
    },
    {
      title: "記事の基本形",
      body: "入口記事 → 比較記事 → 申込前記事の3段で内部リンクを固定する。",
    },
    {
      title: "更新方針",
      body: "新規記事だけでなく、上位記事を30〜45日単位で更新して鮮度を保つ。",
    },
    {
      title: "判断基準",
      body: "検索意図に合うか、案件に自然につながるか、次の記事へ送れるかの3点で見る。",
    },
  ] satisfies PolicyPair[],
  lanes: [
    {
      rank: 1,
      title: "通信費",
      why: "悩みが顕在化しやすく、若年層の検索流入と相性がいい。SIM、WiMAX、光回線で記事群を作りやすい。",
      target: "入口2本 / 比較2本 / 指名1本",
    },
    {
      rank: 2,
      title: "電力・ガス",
      why: "検索需要は通信費より弱めでも、切り替えインパクトが大きく、比較記事から判断しやすい。",
      target: "入口1本 / 比較2本 / 窓口1本",
    },
    {
      rank: 3,
      title: "クレジットカード",
      why: "固定費の支払い導線と相性がよく、通信費・光熱費記事の次に送る先として機能する。",
      target: "入口1本 / 比較2本 / 指名1本",
    },
    {
      rank: 4,
      title: "投資・証券",
      why: "単価は強いが信頼が必要。固定費改善で浮いたお金の使い道として後段に置く方が自然。",
      target: "解説1本 / 比較1本 / 申込前1本",
    },
    {
      rank: 5,
      title: "保険",
      why: "20代は不要な保険を削るだけで月数千円浮く。公的保障との整理で他テーマへの送客にも使える。",
      target: "入口1本 / 比較1本 / 申込前1本",
    },
    {
      rank: 6,
      title: "節約術",
      why: "横断的な入口記事で検索流入を集め、各テーマの入口記事へ送客する。集客導線としての役割が強い。",
      target: "入口1本 / 比較1本",
    },
  ] satisfies ContentLane[],
  blueprints: [
    {
      title: "入口記事",
      purpose: "悩みを言語化して検索流入を取り、見直しの必要性を理解させる。",
      cta: "比較記事へ送る。ここでは案件を無理に決めない。",
      cadence: "毎週1本以上",
    },
    {
      title: "比較記事",
      purpose: "候補を2〜3個に絞り、向いている人を明確に分ける。",
      cta: "最有力案件か、より指名に近い記事へ送る。",
      cadence: "隔週1本",
    },
    {
      title: "申込前記事",
      purpose: "迷いを最後に潰して、申込・切替の行動に直結させる。",
      cta: "案件リンクを主導線にしつつ、補助記事も残す。",
      cadence: "月2本目安",
    },
  ] satisfies ArticleBlueprint[],
  publishingRules: [
    {
      title: "1テーマ3本で固める",
      body: "単発投稿は増やさない。同じテーマで入口・比較・申込前の最低3本を1セットとして公開する。",
    },
    {
      title: "CTAは次の一歩だけに絞る",
      body: "記事末尾で選択肢を増やしすぎない。比較前なら比較記事へ、比較後なら案件へと導線を1本にする。",
    },
    {
      title: "案件は承認済み広告だけを使う",
      body: "READMEにある承認済み広告を優先し、セルフバック案件は外部記事に入れない。",
    },
    {
      title: "更新対象を決めてから新規を書く",
      body: "既存上位記事の劣化を防ぐため、毎月最初の1本は更新作業に充てる。",
    },
  ] satisfies PolicyPair[],
  monthlyCadence: [
    {
      title: "第1週",
      body: "既存記事のCTR、内部リンク、CTA、案件優先順を点検して更新する。",
    },
    {
      title: "第2週",
      body: "入口記事を1本追加して、新規流入キーワードを拾う。",
    },
    {
      title: "第3週",
      body: "比較記事を1本追加して、入口記事からの送客先を増やす。",
    },
    {
      title: "第4週",
      body: "申込前記事か指名記事を1本追加して、成約導線を閉じる。",
    },
  ] satisfies PolicyPair[],
  guardrails: [
    {
      title: "主観で断言しすぎない",
      body: "レビュー型に見せかけた断定は避け、向いている人・向いていない人を分けて書く。",
    },
    {
      title: "スペック羅列で終わらせない",
      body: "料金表だけではなく、どんな生活だと得になるかを必ず入れる。",
    },
    {
      title: "金融領域は煽らない",
      body: "証券・FXは固定費改善の延長で扱い、短期利益を煽る表現を使わない。",
    },
    {
      title: "記事同士を孤立させない",
      body: "公開時点で前後の記事リンクを入れ、次に読むページを必ず持たせる。",
    },
  ] satisfies PolicyPair[],
  kpis: [
    {
      title: "月4本公開",
      body: "入口2、比較1、申込前1を基準にする。",
    },
    {
      title: "主要記事は45日以内に更新",
      body: "放置記事を作らず、上位導線の鮮度を保つ。",
    },
    {
      title: "全記事に次導線を設置",
      body: "関連記事か案件へのリンクを末尾に固定する。",
    },
  ] satisfies PolicyPair[],
};

export function getPolicySnapshot(): PolicyPair[] {
  return editorialPolicy.summary;
}
