export type CategoryDefinition = {
  slug: string;
  label: string;
  description: string;
};

export const categories: CategoryDefinition[] = [
  {
    slug: "all",
    label: "すべて",
    description: "固定費ゼロ研究所の全記事一覧です。",
  },
  {
    slug: "credit-card",
    label: "クレジットカード",
    description:
      "固定費の支払い先として使いやすいクレジットカードや、選び方・比較の実践記事をまとめています。",
  },
  {
    slug: "fixed-cost",
    label: "固定費削減",
    description:
      "スマホ代・サブスク・支払い方法など、毎月自動で出ていく固定費を見直すための記事一覧です。",
  },
  {
    slug: "sim",
    label: "格安SIM",
    description:
      "通信費を下げたい人向けに、格安SIMやスマホ料金の見直しに役立つ記事をまとめています。",
  },
  {
    slug: "utilities",
    label: "電力・ガス",
    description:
      "電気代・ガス代などの固定費を見直すための比較・整理用カテゴリです。",
  },
  {
    slug: "investment",
    label: "投資",
    description:
      "固定費改善で浮いたお金の使い道として、証券口座や投資の始め方を整理するカテゴリです。",
  },
  {
    slug: "subscription",
    label: "サブスク",
    description:
      "動画・音楽・ツールなどの月額課金を見直して、固定費を軽くするための記事をまとめています。",
  },
  {
    slug: "insurance",
    label: "保険",
    description:
      "保険料の見直しや、入りすぎを防ぐための判断材料をまとめるカテゴリです。",
  },
  {
    slug: "saving-tips",
    label: "節約術",
    description:
      "我慢より先に仕組みを整えるための、再現性のある節約術をまとめています。",
  },
];

const labelToSlugMap: Record<string, string> = {
  すべて: "all",
  クレジットカード: "credit-card",
  固定費削減: "fixed-cost",
  格安SIM: "sim",
  "電力・ガス": "utilities",
  サブスク: "subscription",
  投資: "investment",
  保険: "insurance",
  節約術: "saving-tips",
};

const slugToLabelMap: Record<string, string> = Object.fromEntries(
  categories.map((category) => [category.slug, category.label]),
);

export function getCategoryBySlug(slug: string): CategoryDefinition | undefined {
  return categories.find((category) => category.slug === slug);
}

export function getCategoryByLabel(
  label: string,
): CategoryDefinition | undefined {
  return categories.find((category) => category.label === label);
}

export function getCategorySlug(label: string): string {
  return labelToSlugMap[label] ?? "all";
}

export function getCategoryLabel(slug: string): string {
  return slugToLabelMap[slug] ?? "すべて";
}

export function isValidCategorySlug(slug: string): boolean {
  return categories.some((category) => category.slug === slug);
}

export function getCategoryPath(slug: string): string {
  return slug === "all" ? "/#archive" : `/categories/${slug}`;
}
