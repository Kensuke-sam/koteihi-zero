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

const affiliateOffers: AffiliateOffer[] = [
  {
    id: "gas-window",
    tag: "高単価光熱費",
    name: "ガス屋の窓口でまとめて比較する",
    provider: "ガス屋の窓口",
    keyBenefit:
      "電力・ガスの見直しで最も単価が強く、比較後からそのまま送客しやすい主力案件。",
    annualValue: "20,000円",
    annualValueLabel: "成果報酬",
    annualValueNote: "電力・ガスレーンの主導線",
    features: [
      "比較記事と申込前記事の両方から押し込みやすい",
      "少ない成約でも売上を作りやすい",
      "光熱費の温度感が高い読者と相性がいい",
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
      "ガス屋の窓口の次点として置きやすく、電気代を直接見直したい読者に提案しやすい。",
    annualValue: "5,000円",
    annualValueLabel: "成果報酬",
    annualValueNote: "電力比較の次点案件",
    features: [
      "電気代だけ見直したい人への受け皿になる",
      "光熱費導線を1本に寄せすぎずに済む",
      "比較記事の補助案件として置きやすい",
    ],
    ctaLabel: "アルカナエナジーを見る",
    ctaHref: "https://px.a8.net/svt/ejp?a8mat=4AZ702+7ZKDYQ+5HNU+5YZ75",
    isExternal: true,
    isAffiliate: true,
  },
  {
    id: "eo-hikari",
    tag: "高単価通信費",
    name: "eo光で自宅回線を固める",
    provider: "eo光",
    keyBenefit:
      "通信費ジャンルの中で単価が高く、一人暮らしのネット比較後に本命として押し込みやすい。",
    annualValue: "14,500円",
    annualValueLabel: "成果報酬",
    annualValueNote: "光回線レーンの主導線",
    features: [
      "引っ越しや新生活の読者と相性がいい",
      "WiMAX比較後の本命として置きやすい",
      "通信費レーンで売上を作りやすい",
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
      "工事不要ニーズにそのまま提案しやすく、通信費導線の取りこぼしを減らせる。",
    annualValue: "5,000円",
    annualValueLabel: "成果報酬",
    annualValueNote: "工事なし回線の主力案件",
    features: [
      "引っ越し前の比較検討と相性がいい",
      "光回線に向かない読者の受け皿になる",
      "通信費の申込前記事から押し込みやすい",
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
      "スマホ代を今すぐ下げたい検索意図に素直に刺さり、比較記事から直接送客しやすい。",
    annualValue: "1,155円",
    annualValueLabel: "成果報酬",
    annualValueNote: "SIM比較の主導線候補",
    features: [
      "格安SIM比較からそのまま流しやすい",
      "通信費の入口記事ともつなぎやすい",
      "低単価でもCV数を作りやすい",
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
      "格安SIMの比較軸を増やす補助案件として使いやすく、SIM記事群の出口を複線化できる。",
    annualValue: "900円",
    annualValueLabel: "成果報酬",
    annualValueNote: "SIM比較の補助案件",
    features: [
      "BB.exciteモバイルとの比較軸を作りやすい",
      "スマホ代の入口記事から送客しやすい",
      "SIM系の導線を閉じやすい",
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
      "年会費無料で訴求しやすく、大学生や若手社会人向けの固定費カード導線に載せやすい。",
    annualValue: "2,600円",
    annualValueLabel: "成果報酬",
    annualValueNote: "クレカ導線の主力案件",
    features: [
      "固定費用の1枚目として説明しやすい",
      "大学生向け記事と相性がいい",
      "支払い導線記事の出口として使いやすい",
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
      "固定費改善の次の一手として提案しやすく、後段収益として十分な単価がある。",
    annualValue: "10,000円",
    annualValueLabel: "成果報酬",
    annualValueNote: "投資レーンの主力案件",
    features: [
      "投資カテゴリの3記事導線にそのまま載せやすい",
      "固定費改善の延長として自然に訴求できる",
      "後段収益として売上を積みやすい",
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
      "1件40,000円の最高単価案件。固定費改善後の資金運用に興味がある読者を逃さない。",
    annualValue: "40,000円",
    annualValueLabel: "成果報酬",
    annualValueNote: "全案件中で最高単価",
    features: [
      "1件の成約で月間目標の大部分をカバーできる",
      "投資入口記事からの延長で自然に訴求できる",
      "口座開設だけでなく取引条件ありだが単価が圧倒的",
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
      "ドコモユーザーならポイント還元が強く、既存キャリアと組み合わせて訴求しやすい。",
    annualValue: "4,000円",
    annualValueLabel: "成果報酬",
    annualValueNote: "電力比較の補助案件",
    features: [
      "ドコモユーザーへの直接的な訴求が可能",
      "電力比較記事の選択肢を増やせる",
      "dポイント還元で若い層にも刺さりやすい",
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
      "月額料金の安さが強みで、通信費を全体的に下げたい読者に提案しやすい。",
    annualValue: "6,380円",
    annualValueLabel: "成果報酬",
    annualValueNote: "光回線の高単価補助案件",
    features: [
      "eo光のエリア外読者の受け皿になる",
      "通信費比較記事の選択肢を広げられる",
      "光回線レーンの導線を複線化できる",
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
      "基本料金・従量料金ともに安く、単身世帯からファミリーまで幅広く訴求できる。",
    annualValue: "3,000円",
    annualValueLabel: "成果報酬",
    annualValueNote: "電力比較の補助案件",
    features: [
      "料金の安さをストレートに訴求できる",
      "電力比較記事の選択肢として使いやすい",
      "一人暮らし向け記事と相性がいい",
    ],
    ctaLabel: "エルピオでんきを見る",
    ctaHref: "https://px.a8.net/svt/ejp?a8mat=4AZ702+8BH22A+4AXS+60OXD",
    isExternal: true,
    isAffiliate: true,
  },
];

const offerIdsByPostSlug: Record<string, string[]> = {
  "denki-gas-start-guide": ["gas-window", "arcana-energy"],
  "denki-gas-minaoshi-guide": ["gas-window", "arcana-energy"],
  "denki-gas-check-before-switch": ["gas-window", "arcana-energy"],
  "tsushinhi-minaoshi-start-guide": ["eo-hikari", "biglobe-wimax"],
  "kakuyasu-sim-dti-bbexcite-guide": ["bb-excite-mobile", "dti-sim"],
  "hitori-gurashi-net-hikaku": ["eo-hikari", "biglobe-wimax", "fon-hikari"],
  "tsushinhi-check-before-switch": ["biglobe-wimax", "eo-hikari", "fon-hikari"],
  "credit-card-start-guide": ["epos-card"],
  "daigakusei-credit-card-3sen": ["epos-card"],
  "credit-card-check-before-apply": ["epos-card"],
  "koteihi-go-invest-start-guide": ["dmm-fx", "dmm-kabu"],
  "dmm-kabu-fit-guide": ["dmm-fx", "dmm-kabu"],
  "dmm-kabu-check-before-apply": ["dmm-fx", "dmm-kabu"],
  "kozafurikae-yamero-koteihi-cleca": ["epos-card", "eo-hikari"],
};

const offerIdsByCategoryLabel: Record<string, string[]> = {
  クレジットカード: ["epos-card"],
  固定費削減: ["eo-hikari", "biglobe-wimax", "epos-card"],
  格安SIM: ["bb-excite-mobile", "dti-sim"],
  "電力・ガス": ["gas-window", "arcana-energy", "docomo-denki", "elpio-denki"],
  投資: ["dmm-fx", "dmm-kabu"],
};

const homeRankingIds = ["dmm-fx", "gas-window", "eo-hikari"];
const homeStickyOfferId = "gas-window";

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
