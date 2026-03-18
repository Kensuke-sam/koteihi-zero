import type { Post } from "@/lib/posts";

export type AffiliateOffer = {
  id: string;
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
  isExternal: true;
  isAffiliate: true;
};

export type RankedAffiliateOffer = AffiliateOffer & {
  rank: number;
};

export type OfferSalesContext = {
  bestFor: string;
  decisionWindow: string;
  pushReason: string;
  reassurance: string;
};

export const affiliateOffers: AffiliateOffer[] = [
  {
    id: "gas-window",
    tag: "光熱費比較",
    name: "ガス屋の窓口でまとめて比較する",
    provider: "ガス屋の窓口",
    keyBenefit:
      "電気・ガスをまとめて見直したいときに使いやすく、比較から条件確認まで進めやすい。",
    annualValue: "20,000円",
    annualValueLabel: "成果報酬",
    annualValueNote: "光熱費のまとめ見直し向け",
    features: [
      "電気とガスをまとめて比較しやすい",
      "比較対象が多いときでも候補を絞りやすい",
      "光熱費の見直しを一度に進めたい人に向く",
    ],
    ctaLabel: "無料で条件を確認する",
    ctaHref: "https://px.a8.net/svt/ejp?a8mat=4AZ702+7TM1WY+3SDQ+5YJRM",
    isExternal: true,
    isAffiliate: true,
  },
  {
    id: "arcana-energy",
    tag: "電気見直し",
    name: "アルカナエナジーで電気代候補を持つ",
    provider: "アルカナエナジー",
    keyBenefit:
      "電気代を直接見直したいときに使いやすく、料金の比較を始めやすい。",
    annualValue: "5,000円",
    annualValueLabel: "成果報酬",
    annualValueNote: "電気代見直し向け",
    features: [
      "電気代だけ先に見直したい人に合う",
      "料金シミュレーションから始めやすい",
      "比較候補を増やしたいときにも使いやすい",
    ],
    ctaLabel: "アルカナエナジーを見る",
    ctaHref: "https://px.a8.net/svt/ejp?a8mat=4AZ702+7ZKDYQ+5HNU+5YZ75",
    isExternal: true,
    isAffiliate: true,
  },
  {
    id: "eo-hikari",
    tag: "自宅ネット",
    name: "eo光で自宅回線を固める",
    provider: "eo光",
    keyBenefit:
      "通信費を見直したいときの有力候補で、自宅回線を安定して使いたい人に向く。",
    annualValue: "14,500円",
    annualValueLabel: "成果報酬",
    annualValueNote: "自宅回線の有力候補",
    features: [
      "引っ越しや新生活で回線を決めたい人に合う",
      "速度も重視したい人に向く",
      "自宅回線を長く使う前提で比較しやすい",
    ],
    ctaLabel: "eo光の詳細を見る",
    ctaHref: "https://px.a8.net/svt/ejp?a8mat=4AZ702+7SF6PE+3IIQ+5ZMCH",
    isExternal: true,
    isAffiliate: true,
  },
  {
    id: "biglobe-wimax",
    tag: "工事なし通信費",
    name: "BIGLOBE WiMAX +5Gで工事なし回線を選ぶ",
    provider: "BIGLOBE WiMAX +5G",
    keyBenefit:
      "工事不要でネット環境を整えたい人向けで、すぐに候補を比較しやすい。",
    annualValue: "5,000円",
    annualValueLabel: "成果報酬",
    annualValueNote: "工事なし回線向け",
    features: [
      "引っ越し前後でも検討しやすい",
      "光回線が合わない人の選択肢になる",
      "工事なしで始めたい人に向く",
    ],
    ctaLabel: "WiMAXの詳細を見る",
    ctaHref: "https://px.a8.net/svt/ejp?a8mat=4AZ8K3+C08PYQ+B4+2BD44I",
    isExternal: true,
    isAffiliate: true,
  },
  {
    id: "bb-excite-mobile",
    tag: "格安SIM",
    name: "BB.exciteモバイルでスマホ代を下げる",
    provider: "BB.exciteモバイル",
    keyBenefit:
      "スマホ代を今すぐ下げたい人に向き、料金の安さを確認しやすい。",
    annualValue: "1,155円",
    annualValueLabel: "成果報酬",
    annualValueNote: "格安SIMの有力候補",
    features: [
      "月額を抑えたい人に向く",
      "格安SIMを初めて比較する人にも分かりやすい",
      "料金重視で選びたい人に合う",
    ],
    ctaLabel: "BB.exciteモバイルを見る",
    ctaHref: "https://px.a8.net/svt/ejp?a8mat=4AZ8K7+3MDY9E+7JY+2BCWEQ",
    isExternal: true,
    isAffiliate: true,
  },
  {
    id: "dti-sim",
    tag: "格安SIM",
    name: "DTI SIMで通信費を切り替える",
    provider: "DTI SIM",
    keyBenefit:
      "格安SIMを複数候補で比べたいときに使いやすく、比較の幅を持たせやすい。",
    annualValue: "900円",
    annualValueLabel: "成果報酬",
    annualValueNote: "格安SIMの比較候補",
    features: [
      "2社以上で比べたい人に向く",
      "プラン差を見比べやすい",
      "格安SIMの候補を増やしたいときに使いやすい",
    ],
    ctaLabel: "DTI SIMを見る",
    ctaHref: "https://px.a8.net/svt/ejp?a8mat=4AZ8K7+3KLNG2+1QFI+2Z68LU",
    isExternal: true,
    isAffiliate: true,
  },
  {
    id: "epos-card",
    tag: "クレカ",
    name: "エポスカードで固定費の支払い先を1枚に寄せる",
    provider: "エポスカード",
    keyBenefit:
      "年会費無料で始めやすく、固定費の支払い先をまとめたい人に向く。",
    annualValue: "2,600円",
    annualValueLabel: "成果報酬",
    annualValueNote: "年会費無料カードの有力候補",
    features: [
      "固定費の支払いカードを1枚目から選びやすい",
      "大学生や若手社会人でも持ちやすい",
      "年会費無料で始めやすい",
    ],
    ctaLabel: "エポスカードの詳細を見る",
    ctaHref: "https://px.a8.net/svt/ejp?a8mat=4AZ8K3+BMJR1U+38L8+BXQOH",
    isExternal: true,
    isAffiliate: true,
  },
  {
    id: "dmm-kabu",
    tag: "投資",
    name: "DMM株で固定費改善後の置き場を作る",
    provider: "DMM株",
    keyBenefit:
      "固定費改善後の余剰資金を投資に回したい人が、最初の候補として見やすい。",
    annualValue: "10,000円",
    annualValueLabel: "成果報酬",
    annualValueNote: "投資の有力候補",
    features: [
      "固定費改善の次に投資を始めたい人に向く",
      "最初の証券口座を決めたい人に合う",
      "情報を絞って判断したい人に使いやすい",
    ],
    ctaLabel: "DMM株の詳細を見る",
    ctaHref: "https://px.a8.net/svt/ejp?a8mat=4AZ8K3+AO0LYQ+1WP2+15SMO3",
    isExternal: true,
    isAffiliate: true,
  },
  {
    id: "dmm-fx",
    tag: "FX口座",
    name: "DMM FXで余剰資金の運用先を開く",
    provider: "DMM FX",
    keyBenefit:
      "余剰資金の運用先を検討したい人が、条件を確認しやすい。",
    annualValue: "40,000円",
    annualValueLabel: "成果報酬",
    annualValueNote: "FX口座の候補",
    features: [
      "余剰資金の運用先を検討したい人に向く",
      "取引条件まで確認してから判断したい人に合う",
      "まずは公式条件を見て比較しやすい",
    ],
    ctaLabel: "DMM FXの詳細を見る",
    ctaHref: "https://px.a8.net/svt/ejp?a8mat=4AZ702+7VECQA+1WP2+6F9M9",
    isExternal: true,
    isAffiliate: true,
  },
  {
    id: "docomo-denki",
    tag: "電気見直し",
    name: "ドコモでんきで電気代を切り替える",
    provider: "ドコモでんき",
    keyBenefit:
      "ドコモユーザーならポイント還元も含めて電気代を見直しやすい。",
    annualValue: "4,000円",
    annualValueLabel: "成果報酬",
    annualValueNote: "ドコモユーザー向け",
    features: [
      "ドコモユーザーに向く",
      "dポイント還元も確認しやすい",
      "スマホ料金と合わせて見直しやすい",
    ],
    ctaLabel: "ドコモでんきを見る",
    ctaHref: "https://px.a8.net/svt/ejp?a8mat=4AZ702+7RTR3M+50+83SRAP",
    isExternal: true,
    isAffiliate: true,
  },
  {
    id: "fon-hikari",
    tag: "光回線",
    name: "Fon光で自宅ネットを安くする",
    provider: "Fon光",
    keyBenefit:
      "月額料金の安さが強みで、自宅ネット代を下げたい人が比較しやすい。",
    annualValue: "6,380円",
    annualValueLabel: "成果報酬",
    annualValueNote: "光回線の比較候補",
    features: [
      "eo光以外の候補も見たい人に向く",
      "料金重視で比較しやすい",
      "自宅回線の候補を広げたいときに使いやすい",
    ],
    ctaLabel: "Fon光の詳細を見る",
    ctaHref: "https://px.a8.net/svt/ejp?a8mat=4AZ702+7T0MB6+548I+609HT",
    isExternal: true,
    isAffiliate: true,
  },
  {
    id: "elpio-denki",
    tag: "電気見直し",
    name: "エルピオでんきで電気代を見直す",
    provider: "エルピオでんき",
    keyBenefit:
      "料金の安さを重視して電気代を見直したい人が比較しやすい。",
    annualValue: "3,000円",
    annualValueLabel: "成果報酬",
    annualValueNote: "電気代見直しの比較候補",
    features: [
      "料金の安さを重視する人に向く",
      "一人暮らしからファミリーまで検討しやすい",
      "電気代の候補を増やしたいときに使いやすい",
    ],
    ctaLabel: "エルピオでんきを見る",
    ctaHref: "https://px.a8.net/svt/ejp?a8mat=4AZ702+8BH22A+4AXS+60OXD",
    isExternal: true,
    isAffiliate: true,
  },
];

export const offerIdsByPostSlug: Record<string, string[]> = {
  "denki-gas-start-guide": ["gas-window", "arcana-energy"],
  "denki-gas-minaoshi-guide": ["gas-window", "arcana-energy"],
  "denki-gas-check-before-switch": ["gas-window", "arcana-energy"],
  "gas-window-fit-guide": ["gas-window", "arcana-energy"],
  "tsushinhi-minaoshi-start-guide": ["eo-hikari", "biglobe-wimax"],
  "kakuyasu-sim-dti-bbexcite-guide": ["bb-excite-mobile", "dti-sim"],
  "hitori-gurashi-net-hikaku": ["eo-hikari", "biglobe-wimax", "fon-hikari"],
  "eo-hikari-fit-guide": ["eo-hikari", "fon-hikari", "biglobe-wimax"],
  "tsushinhi-check-before-switch": ["biglobe-wimax", "eo-hikari", "fon-hikari"],
  "credit-card-start-guide": ["epos-card"],
  "daigakusei-credit-card-3sen": ["epos-card"],
  "epos-card-fit-guide": ["epos-card"],
  "credit-card-check-before-apply": ["epos-card"],
  "koteihi-go-invest-start-guide": ["dmm-fx", "dmm-kabu"],
  "dmm-fx-fit-guide": ["dmm-fx", "dmm-kabu"],
  "dmm-fx-check-before-apply": ["dmm-fx", "dmm-kabu"],
  "dmm-kabu-fit-guide": ["dmm-fx", "dmm-kabu"],
  "dmm-kabu-check-before-apply": ["dmm-fx", "dmm-kabu"],
  "kozafurikae-yamero-koteihi-cleca": ["epos-card", "eo-hikari"],
  "wifi-vs-tethering-jitaku-guide": ["biglobe-wimax", "eo-hikari"],
  "hoken-minaoshi-start-guide": ["epos-card"],
  "hoken-wakate-hitsuyou-fuyo": ["epos-card"],
  "hoken-soudan-check-before": ["epos-card"],
  "koteihi-minaoshi-zenmap": ["gas-window", "eo-hikari", "epos-card"],
  "koteihi-checklist-before-apply": ["gas-window", "eo-hikari", "epos-card"],
  "kakeibo-app-kouritu-guide": ["epos-card"],
};

export const offerIdsByCategoryLabel: Record<string, string[]> = {
  クレジットカード: ["epos-card"],
  固定費削減: ["eo-hikari", "biglobe-wimax", "epos-card"],
  格安SIM: ["bb-excite-mobile", "dti-sim"],
  "電力・ガス": ["gas-window", "arcana-energy", "docomo-denki", "elpio-denki"],
  投資: ["dmm-fx", "dmm-kabu"],
  保険: ["epos-card"],
  節約術: ["gas-window", "eo-hikari", "epos-card"],
};

export const homeRankingIds = ["dmm-fx", "gas-window", "dmm-kabu"];
export const homeStickyOfferId = "dmm-fx";
export const homeSprintOfferIds = ["dmm-fx", "gas-window", "eo-hikari"];

function findOfferById(id: string): AffiliateOffer | undefined {
  return affiliateOffers.find((offer) => offer.id === id);
}

function getOffersFromIds(ids: string[], limit = ids.length): AffiliateOffer[] {
  const seen = new Set<string>();

  return ids
    .map((id) => findOfferById(id))
    .filter((offer): offer is AffiliateOffer => Boolean(offer))
    .filter((offer) => {
      if (seen.has(offer.id)) {
        return false;
      }

      seen.add(offer.id);
      return true;
    })
    .slice(0, limit);
}

export function getHomeRankingOffers(): RankedAffiliateOffer[] {
  return getOffersFromIds(homeRankingIds).map((offer, index) => ({
    ...offer,
    rank: index + 1,
  }));
}

export function getHomeStickyOffer(): AffiliateOffer | undefined {
  return findOfferById(homeStickyOfferId);
}

export function getHomeSprintOffers(limit = 3): AffiliateOffer[] {
  return getOffersFromIds(homeSprintOfferIds, limit);
}

export function getFeaturedOffersForCategory(
  categoryLabel: string,
  limit = 3,
): AffiliateOffer[] {
  return getOffersFromIds(offerIdsByCategoryLabel[categoryLabel] ?? [], limit);
}

export function getFeaturedOffersForPost(
  post: Pick<Post, "slug" | "category" | "moneyTopic">,
  limit = 2,
): AffiliateOffer[] {
  const ids = [
    ...(offerIdsByPostSlug[post.slug] ?? []),
    ...(offerIdsByCategoryLabel[post.category] ?? []),
  ];

  return getOffersFromIds(ids, limit);
}

export function getPrimaryOfferForPost(
  post: Pick<Post, "slug" | "category" | "moneyTopic">,
): AffiliateOffer | undefined {
  return getFeaturedOffersForPost(post, 1)[0];
}

export function getOfferAnnualValueAmount(annualValue: string): number {
  const numeric = annualValue.replace(/[^\d]/g, "");
  return Number.parseInt(numeric, 10) || 0;
}

export function getOfferSalesContext(
  offer: Pick<AffiliateOffer, "id" | "tag" | "provider">,
): OfferSalesContext {
  switch (offer.id) {
    case "gas-window":
      return {
        bestFor: "電気代とガス代をまとめて見直したい人",
        decisionWindow: "検針票があれば最短3分で条件確認",
        pushReason: "まとめて比較すると、どこを切り替えるか決めやすい",
        reassurance: "無料比較から始められるので、まず試しやすい",
      };
    case "arcana-energy":
      return {
        bestFor: "電気代だけ先に下げたい人",
        decisionWindow: "料金シミュレーションは短時間で完了",
        pushReason: "電気代だけ先に見直したいときに判断しやすい",
        reassurance: "電気だけに絞って確認できる",
      };
    case "eo-hikari":
      return {
        bestFor: "自宅回線を長く使う予定で、速度も重視したい人",
        decisionWindow: "提供エリアと条件確認だけなら数分",
        pushReason: "提供エリアと料金を見れば、候補を決めやすい",
        reassurance: "速度と料金のバランスを見やすい",
      };
    case "biglobe-wimax":
      return {
        bestFor: "工事なしでネットを決めたい人",
        decisionWindow: "端末系の条件確認は最短5分前後",
        pushReason: "工事不要の選択肢から先に見ると迷いを減らしやすい",
        reassurance: "申込前の確認項目が比較的シンプル",
      };
    case "bb-excite-mobile":
      return {
        bestFor: "スマホ代を今月から下げたい人",
        decisionWindow: "料金確認だけならすぐ終わる",
        pushReason: "月額をまず下げたい人が候補を決めやすい",
        reassurance: "料金重視で判断しやすい",
      };
    case "dti-sim":
      return {
        bestFor: "格安SIMの候補を2社以上で比べたい人",
        decisionWindow: "プラン確認は数分で完了",
        pushReason: "複数プランを見比べたいときに比較の幅を持たせやすい",
        reassurance: "1社に絞れないときの候補として使いやすい",
      };
    case "epos-card":
      return {
        bestFor: "年会費無料の1枚目カードを決めたい人",
        decisionWindow: "申込自体は短時間で完了しやすい",
        pushReason: "年会費無料の条件から先に絞ると判断しやすい",
        reassurance: "無料で持ちやすく、最初の1枚に向く",
      };
    case "dmm-kabu":
      return {
        bestFor: "固定費改善後の資金を投資に回したい人",
        decisionWindow: "口座開設の入口確認は短時間で済む",
        pushReason: "固定費改善のあとに投資を始めたい人が候補を決めやすい",
        reassurance: "最初の証券口座として条件を整理しやすい",
      };
    case "dmm-fx":
      return {
        bestFor: "余剰資金の置き場を作りたい人",
        decisionWindow: "口座開設の申込開始までは短時間で進めやすい",
        pushReason: "余剰資金の運用先を検討するときに条件を見比べやすい",
        reassurance: "まずは公式条件を確認して判断できる",
      };
    case "docomo-denki":
      return {
        bestFor: "ドコモ経済圏で電気代もまとめたい人",
        decisionWindow: "条件確認は短時間で完了",
        pushReason: "スマホと電気をまとめて考えると判断しやすい",
        reassurance: "dポイント還元も含めて確認できる",
      };
    case "fon-hikari":
      return {
        bestFor: "eo光以外の光回線候補も持っておきたい人",
        decisionWindow: "料金確認はすぐ終わる",
        pushReason: "料金重視で光回線を比べたいときに候補を増やせる",
        reassurance: "eo光以外も見たい人の比較材料になる",
      };
    case "elpio-denki":
      return {
        bestFor: "料金の安さを最優先で見たい人",
        decisionWindow: "切替条件の確認は数分",
        pushReason: "安さ重視で電気代を見直したい人が候補を絞りやすい",
        reassurance: "料金軸で比較しやすい",
      };
    default:
      return {
        bestFor: `${offer.provider}が気になっている人`,
        decisionWindow: "条件確認は数分で終えやすい",
        pushReason: `${offer.tag}の比較で止まる前に、候補を1つ開いて判断を前に進められる`,
        reassurance: "まず条件確認だけでも次の判断材料になる",
      };
  }
}
