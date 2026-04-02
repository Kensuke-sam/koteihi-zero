import type { Post } from "@/lib/posts";

export type OfferStatus = "active" | "paused" | "ended";
export type OfferSegment =
  | "balanced"
  | "communication_first"
  | "utility_first"
  | "card_first"
  | "investment_first";

type AffiliateOfferCore = {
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

export type AffiliateOffer = AffiliateOfferCore & {
  epc: number;
  approvalRate: number;
  cookieWindowDays: number;
  lastCheckedAt: string;
  status: OfferStatus;
};

export type RankedAffiliateOffer = AffiliateOffer & {
  rank: number;
  score: number;
};

export type OfferSalesContext = {
  bestFor: string;
  decisionWindow: string;
  pushReason: string;
  reassurance: string;
};

const affiliateOfferCatalog: AffiliateOfferCore[] = [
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

/* PLACEHOLDER offers (11件) は A8提携申請後に追加予定 */

const DEFAULT_OFFER_PERFORMANCE = {
  epc: 70,
  approvalRate: 0.65,
  cookieWindowDays: 30,
  lastCheckedAt: "2026-04-02",
  status: "active" as const,
};

const offerPerformanceById: Partial<
  Record<
    string,
    Pick<
      AffiliateOffer,
      "epc" | "approvalRate" | "cookieWindowDays" | "lastCheckedAt" | "status"
    >
  >
> = {
  "gas-window": {
    epc: 107.99,
    approvalRate: 0.1666,
    cookieWindowDays: 45,
    lastCheckedAt: "2026-04-02",
    status: "active",
  },
  "arcana-energy": {
    epc: 70,
    approvalRate: 0.8888,
    cookieWindowDays: 30,
    lastCheckedAt: "2026-04-02",
    status: "active",
  },
  "eo-hikari": {
    epc: 4.68,
    approvalRate: 0.3125,
    cookieWindowDays: 60,
    lastCheckedAt: "2026-04-02",
    status: "active",
  },
  "biglobe-wimax": {
    epc: 289.22,
    approvalRate: 0.5244,
    cookieWindowDays: 45,
    lastCheckedAt: "2026-04-02",
    status: "active",
  },
  "bb-excite-mobile": {
    epc: 11.92,
    approvalRate: 0.5461,
    cookieWindowDays: 30,
    lastCheckedAt: "2026-04-02",
    status: "active",
  },
  "dti-sim": {
    epc: 70,
    approvalRate: 0.65,
    cookieWindowDays: 30,
    lastCheckedAt: "2026-04-02",
    status: "paused",
  },
  "epos-card": {
    epc: 36.41,
    approvalRate: 0.6848,
    cookieWindowDays: 45,
    lastCheckedAt: "2026-04-02",
    status: "active",
  },
  "dmm-kabu": {
    epc: 6.99,
    approvalRate: 0.1428,
    cookieWindowDays: 90,
    lastCheckedAt: "2026-04-02",
    status: "active",
  },
  "dmm-fx": {
    epc: 316.13,
    approvalRate: 0.6333,
    cookieWindowDays: 90,
    lastCheckedAt: "2026-04-02",
    status: "active",
  },
  "docomo-denki": {
    epc: 29.96,
    approvalRate: 0.621,
    cookieWindowDays: 30,
    lastCheckedAt: "2026-04-02",
    status: "active",
  },
  "fon-hikari": {
    epc: 0.59,
    approvalRate: 1,
    cookieWindowDays: 45,
    lastCheckedAt: "2026-04-02",
    status: "active",
  },
  "elpio-denki": {
    epc: 0.41,
    approvalRate: 1,
    cookieWindowDays: 30,
    lastCheckedAt: "2026-04-02",
    status: "active",
  },
};

export const affiliateOffers: AffiliateOffer[] = affiliateOfferCatalog.map(
  (offer) => ({
    ...offer,
    ...(offerPerformanceById[offer.id] ?? DEFAULT_OFFER_PERFORMANCE),
  }),
);

export const offerSegments: Array<{
  id: OfferSegment;
  label: string;
  helper: string;
}> = [
  {
    id: "balanced",
    label: "バランス重視",
    helper: "全体最適で、まず条件確認がしやすい案件を出します。",
  },
  {
    id: "communication_first",
    label: "通信費を先に下げる",
    helper: "スマホ代・ネット代を最短で下げる導線です。",
  },
  {
    id: "utility_first",
    label: "光熱費を先に下げる",
    helper: "電気・ガスの切替で固定費を一気に圧縮します。",
  },
  {
    id: "card_first",
    label: "支払いを1枚に集約",
    helper: "クレカ集約で明細管理と還元を同時に進めます。",
  },
  {
    id: "investment_first",
    label: "浮いたお金の置き場を作る",
    helper: "固定費改善後の資金を投資へ回す前提で選びます。",
  },
];

const segmentOfferIds: Record<OfferSegment, string[]> = {
  balanced: ["dmm-fx", "arcana-energy", "epos-card"],
  communication_first: ["biglobe-wimax", "bb-excite-mobile", "fon-hikari"],
  utility_first: ["arcana-energy", "docomo-denki", "elpio-denki"],
  card_first: ["epos-card", "arcana-energy", "docomo-denki"],
  investment_first: ["dmm-fx", "epos-card", "arcana-energy"],
};

export const offerIdsByPostSlug: Record<string, string[]> = {
  "denki-gas-start-guide": ["arcana-energy", "docomo-denki"],
  "denki-gas-minaoshi-guide": ["arcana-energy", "docomo-denki"],
  "denki-gas-check-before-switch": ["arcana-energy", "docomo-denki"],
  "gas-window-fit-guide": ["arcana-energy", "docomo-denki"],
  "tsushinhi-minaoshi-start-guide": ["biglobe-wimax", "fon-hikari"],
  "kakuyasu-sim-dti-bbexcite-guide": ["bb-excite-mobile", "biglobe-wimax"],
  "hitori-gurashi-net-hikaku": ["biglobe-wimax", "fon-hikari", "bb-excite-mobile"],
  "eo-hikari-fit-guide": ["fon-hikari", "biglobe-wimax", "bb-excite-mobile"],
  "tsushinhi-check-before-switch": ["biglobe-wimax", "fon-hikari", "bb-excite-mobile"],
  "credit-card-start-guide": ["epos-card"],
  "daigakusei-credit-card-3sen": ["epos-card"],
  "epos-card-fit-guide": ["epos-card"],
  "credit-card-check-before-apply": ["epos-card"],
  "koteihi-go-invest-start-guide": ["dmm-fx"],
  "dmm-kabu-fit-guide": ["dmm-fx"],
  "dmm-kabu-check-before-apply": ["dmm-fx"],
  "kozafurikae-yamero-koteihi-cleca": ["epos-card", "docomo-denki"],
  "wifi-vs-tethering-jitaku-guide": ["biglobe-wimax", "fon-hikari"],
  "hoken-minaoshi-start-guide": ["arcana-energy", "epos-card"],
  "hoken-wakate-hitsuyou-fuyo": ["arcana-energy", "epos-card"],
  "hoken-soudan-check-before": ["arcana-energy", "epos-card"],
  "koteihi-minaoshi-zenmap": ["dmm-fx", "arcana-energy", "epos-card"],
  "koteihi-checklist-before-apply": ["dmm-fx", "arcana-energy", "epos-card"],
  "kakeibo-app-kouritu-guide": ["epos-card", "arcana-energy"],
  "subscription-reset-start-guide": ["epos-card", "arcana-energy"],
  "subscription-keep-or-cut-guide": ["epos-card", "arcana-energy"],
  "subscription-cancel-check-before": ["epos-card", "arcana-energy"],
  "docomo-hikari-gmo-fit-guide": ["biglobe-wimax", "fon-hikari"],
  "gmo-hikari-access-fit-guide": ["fon-hikari", "biglobe-wimax"],
  "dmm-fx-fit-guide": ["dmm-fx"],
  "hifumi-nisa-fit-guide": ["dmm-fx"],
  "biglobe-wimax-fit-guide": ["biglobe-wimax", "fon-hikari"],
  "docomo-denki-fit-guide": ["docomo-denki", "arcana-energy"],
  "arcana-energy-fit-guide": ["arcana-energy", "docomo-denki"],
  "skyperfect-fit-guide": ["epos-card", "arcana-energy"],
  "shakaijin-1nenme-koteihi-minaoshi": ["arcana-energy", "biglobe-wimax", "epos-card"],
  "hitorigurashi-wifi-yasuku": ["biglobe-wimax", "fon-hikari"],
  "denkidai-takai-hitorigurashi": ["arcana-energy", "docomo-denki"],
  "nidai20-chokin-dekinai-koteihi": ["dmm-fx", "arcana-energy", "epos-card"],
  "kakuyasu-sim-norikae-tejun": ["bb-excite-mobile", "biglobe-wimax"],
  "subsuku-oosugi-minaoshi": ["epos-card", "arcana-energy"],
};

export const offerIdsByCategoryLabel: Record<string, string[]> = {
  クレジットカード: ["epos-card"],
  固定費削減: ["arcana-energy", "biglobe-wimax", "docomo-denki"],
  格安SIM: ["bb-excite-mobile", "biglobe-wimax"],
  "電力・ガス": ["arcana-energy", "docomo-denki", "elpio-denki"],
  投資: ["dmm-fx"],
  保険: ["arcana-energy", "epos-card"],
  サブスク: ["epos-card", "arcana-energy"],
  節約術: ["arcana-energy", "epos-card", "docomo-denki"],
};

const OFFER_SCORE_WEIGHTS = {
  epc: 0.6,
  approvalRate: 0.25,
  payout: 0.15,
} as const;
const PRIMARY_APPROVAL_THRESHOLD = 0.55;
const SECONDARY_APPROVAL_THRESHOLD = 0.45;
const INVESTMENT_OFFER_IDS = new Set<string>(["dmm-fx", "dmm-kabu"]);
const INVESTMENT_CATEGORY_LABEL = "投資";
const INVESTMENT_TOPIC_LABEL = "投資";

type OfferSelectionOptions = {
  includeInactive?: boolean;
  allowInvestmentOffers?: boolean;
  approvalFallbackThresholds?: [number, number];
};

function findOfferById(id: string): AffiliateOffer | undefined {
  return affiliateOffers.find((offer) => offer.id === id);
}

function getActiveOffers(offers: AffiliateOffer[] = affiliateOffers) {
  return offers.filter((offer) => offer.status === "active");
}

function isInvestmentOffer(offer: Pick<AffiliateOffer, "id">) {
  return INVESTMENT_OFFER_IDS.has(offer.id);
}

function isInvestmentPostContext(post: Pick<Post, "category" | "moneyTopic">) {
  return (
    post.category === INVESTMENT_CATEGORY_LABEL ||
    post.moneyTopic === INVESTMENT_TOPIC_LABEL
  );
}

function withApprovalFallback(
  offers: AffiliateOffer[],
  limit: number,
  thresholds: [number, number] = [
    PRIMARY_APPROVAL_THRESHOLD,
    SECONDARY_APPROVAL_THRESHOLD,
  ],
) {
  const [primaryThreshold, secondaryThreshold] = thresholds;
  const primaryCandidates = offers.filter(
    (offer) => offer.approvalRate >= primaryThreshold,
  );

  if (primaryCandidates.length >= limit) {
    return primaryCandidates.slice(0, limit);
  }

  const secondaryCandidates = offers.filter(
    (offer) => offer.approvalRate >= secondaryThreshold,
  );

  if (secondaryCandidates.length >= limit) {
    return secondaryCandidates.slice(0, limit);
  }

  return offers.slice(0, limit);
}

function selectApprovalTierPool(
  offers: AffiliateOffer[],
  limit: number,
  thresholds: [number, number] = [
    PRIMARY_APPROVAL_THRESHOLD,
    SECONDARY_APPROVAL_THRESHOLD,
  ],
) {
  const [primaryThreshold, secondaryThreshold] = thresholds;
  const primaryCandidates = offers.filter(
    (offer) => offer.approvalRate >= primaryThreshold,
  );

  if (primaryCandidates.length >= limit) {
    return primaryCandidates;
  }

  const secondaryCandidates = offers.filter(
    (offer) => offer.approvalRate >= secondaryThreshold,
  );

  if (secondaryCandidates.length >= limit) {
    return secondaryCandidates;
  }

  return offers;
}

function getScoreCeilings(offers: AffiliateOffer[]) {
  return offers.reduce(
    (acc, offer) => ({
      maxEpc: Math.max(acc.maxEpc, offer.epc),
      maxPayout: Math.max(acc.maxPayout, getOfferAnnualValueAmount(offer.annualValue)),
    }),
    { maxEpc: 1, maxPayout: 1 },
  );
}

function getOffersFromIds(
  ids: string[],
  limit = ids.length,
  options?: OfferSelectionOptions,
): AffiliateOffer[] {
  const seen = new Set<string>();
  const includeInactive = options?.includeInactive ?? false;
  const allowInvestmentOffers = options?.allowInvestmentOffers ?? true;
  const thresholds = options?.approvalFallbackThresholds ?? [
    PRIMARY_APPROVAL_THRESHOLD,
    SECONDARY_APPROVAL_THRESHOLD,
  ];

  const candidates = ids
    .map((id) => findOfferById(id))
    .filter((offer): offer is AffiliateOffer => Boolean(offer))
    .filter((offer) => includeInactive || offer.status === "active")
    .filter((offer) => allowInvestmentOffers || !isInvestmentOffer(offer))
    .filter((offer) => {
      if (seen.has(offer.id)) {
        return false;
      }

      seen.add(offer.id);
      return true;
    });

  if (includeInactive) {
    return candidates.slice(0, limit);
  }

  return withApprovalFallback(candidates, limit, thresholds);
}

export function getOfferRevenueScore(
  offer: Pick<AffiliateOffer, "annualValue" | "epc" | "approvalRate">,
  scoreCeilings = getScoreCeilings(getActiveOffers()),
) {
  const epcScore = Math.min(1, offer.epc / scoreCeilings.maxEpc);
  const payoutScore = Math.min(
    1,
    getOfferAnnualValueAmount(offer.annualValue) / scoreCeilings.maxPayout,
  );
  const approvalScore = Math.min(1, Math.max(0, offer.approvalRate));
  const total =
    epcScore * OFFER_SCORE_WEIGHTS.epc +
    approvalScore * OFFER_SCORE_WEIGHTS.approvalRate +
    payoutScore * OFFER_SCORE_WEIGHTS.payout;

  return Number((total * 100).toFixed(2));
}

function getRevenueSortedOffers(
  limit = affiliateOffers.length,
  options?: Pick<OfferSelectionOptions, "allowInvestmentOffers">,
) {
  const allowInvestmentOffers = options?.allowInvestmentOffers ?? true;
  const activeOffers = getActiveOffers().filter(
    (offer) => allowInvestmentOffers || !isInvestmentOffer(offer),
  );
  const rankedPool = selectApprovalTierPool(activeOffers, limit);
  const scoreCeilings = getScoreCeilings(rankedPool);

  return rankedPool
    .map((offer) => ({
      offer,
      score: getOfferRevenueScore(offer, scoreCeilings),
    }))
    .sort((a, b) => {
      if (a.score !== b.score) {
        return b.score - a.score;
      }

      return b.offer.epc - a.offer.epc;
    })
    .slice(0, limit);
}

export function isOfferSegment(value: string): value is OfferSegment {
  return offerSegments.some((segment) => segment.id === value);
}

export function getHomeRankingOffers(): RankedAffiliateOffer[] {
  return getRevenueSortedOffers(3, { allowInvestmentOffers: false }).map(
    ({ offer, score }, index) => ({
      ...offer,
      rank: index + 1,
      score,
    }),
  );
}

export function getHomeStickyOffer(): AffiliateOffer | undefined {
  return getRevenueSortedOffers(1, { allowInvestmentOffers: false })[0]?.offer;
}

export function getHomeSprintOffers(limit = 3): AffiliateOffer[] {
  return getRevenueSortedOffers(limit, { allowInvestmentOffers: false }).map(
    (entry) => entry.offer,
  );
}

export function getFeaturedOffersForCategory(
  categoryLabel: string,
  limit = 3,
): AffiliateOffer[] {
  const allowInvestmentOffers = categoryLabel === INVESTMENT_CATEGORY_LABEL;

  return getOffersFromIds(
    [...(offerIdsByCategoryLabel[categoryLabel] ?? []), ...segmentOfferIds.balanced],
    limit,
    {
      allowInvestmentOffers,
    },
  );
}

export function getFeaturedOffersForPost(
  post: Pick<Post, "slug" | "category" | "moneyTopic">,
  segment: OfferSegment = "balanced",
  limit = 2,
): AffiliateOffer[] {
  const allowInvestmentOffers = isInvestmentPostContext(post);
  const ids = [
    ...(segmentOfferIds[segment] ?? []),
    ...(offerIdsByPostSlug[post.slug] ?? []),
    ...(offerIdsByCategoryLabel[post.category] ?? []),
    ...segmentOfferIds.balanced,
  ];

  return getOffersFromIds(ids, limit, { allowInvestmentOffers });
}

export function getDiagnosisOffersForHome(limit = 2) {
  return offerSegments.reduce<Record<OfferSegment, AffiliateOffer[]>>(
    (acc, segment) => {
      acc[segment.id] = getOffersFromIds(
        [...segmentOfferIds[segment.id], ...segmentOfferIds.balanced],
        limit,
        {
          allowInvestmentOffers: false,
        },
      );
      return acc;
    },
    {
      balanced: [],
      communication_first: [],
      utility_first: [],
      card_first: [],
      investment_first: [],
    },
  );
}

export function getDiagnosisOffersForPost(
  post: Pick<Post, "slug" | "category" | "moneyTopic">,
  limit = 2,
) {
  return offerSegments.reduce<Record<OfferSegment, AffiliateOffer[]>>(
    (acc, segment) => {
      acc[segment.id] = getFeaturedOffersForPost(post, segment.id, limit);
      return acc;
    },
    {
      balanced: [],
      communication_first: [],
      utility_first: [],
      card_first: [],
      investment_first: [],
    },
  );
}

export function getPrimaryOfferForPost(
  post: Pick<Post, "slug" | "category" | "moneyTopic">,
  segment: OfferSegment = "balanced",
): AffiliateOffer | undefined {
  return getFeaturedOffersForPost(post, segment, 1)[0];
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
