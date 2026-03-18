import type { CSSProperties } from "react";

type EditorialVisualProps = {
  category?: string;
  articleType?: "入口記事" | "比較記事" | "申込前記事";
  variant?: "hero" | "feature" | "card";
  dark?: boolean;
  className?: string;
};

type VisualTheme = {
  label: string;
  accent: string;
  accentSoft: string;
  secondary: string;
  secondarySoft: string;
  tags: string[];
};

const defaultTheme: VisualTheme = {
  label: "固定費設計",
  accent: "#A54B2A",
  accentSoft: "rgba(165, 75, 42, 0.16)",
  secondary: "#27463A",
  secondarySoft: "rgba(39, 70, 58, 0.18)",
  tags: ["支払い導線", "見える化", "継続改善"],
};

const categoryThemes: Record<string, VisualTheme> = {
  クレジットカード: {
    label: "カード選定",
    accent: "#A54B2A",
    accentSoft: "rgba(165, 75, 42, 0.16)",
    secondary: "#4C6B5D",
    secondarySoft: "rgba(76, 107, 93, 0.18)",
    tags: ["還元導線", "支払い統合", "候補比較"],
  },
  固定費削減: {
    label: "固定費見直し",
    accent: "#A54B2A",
    accentSoft: "rgba(165, 75, 42, 0.16)",
    secondary: "#27463A",
    secondarySoft: "rgba(39, 70, 58, 0.18)",
    tags: ["支払い先整理", "月額を把握", "先に仕組み化"],
  },
  格安SIM: {
    label: "通信費最適化",
    accent: "#3A7ABF",
    accentSoft: "rgba(58, 122, 191, 0.16)",
    secondary: "#245A7C",
    secondarySoft: "rgba(36, 90, 124, 0.18)",
    tags: ["通信料金", "料金比較", "乗り換え導線"],
  },
  "電力・ガス": {
    label: "光熱費切替",
    accent: "#C46C1A",
    accentSoft: "rgba(196, 108, 26, 0.16)",
    secondary: "#7A9E3A",
    secondarySoft: "rgba(122, 158, 58, 0.18)",
    tags: ["契約比較", "固定費圧縮", "使用量把握"],
  },
  投資: {
    label: "改善後の置き場",
    accent: "#9C6A1D",
    accentSoft: "rgba(156, 106, 29, 0.16)",
    secondary: "#405B2B",
    secondarySoft: "rgba(64, 91, 43, 0.18)",
    tags: ["余剰資金", "証券口座", "積立動線"],
  },
  サブスク: {
    label: "月額課金整理",
    accent: "#8A4F78",
    accentSoft: "rgba(138, 79, 120, 0.16)",
    secondary: "#3C5A56",
    secondarySoft: "rgba(60, 90, 86, 0.18)",
    tags: ["不要契約", "継続判断", "即時整理"],
  },
  保険: {
    label: "保険の棚卸し",
    accent: "#6E5CA6",
    accentSoft: "rgba(110, 92, 166, 0.16)",
    secondary: "#335C56",
    secondarySoft: "rgba(51, 92, 86, 0.18)",
    tags: ["保障整理", "重複確認", "固定費軽量化"],
  },
  節約術: {
    label: "仕組みの節約",
    accent: "#B48124",
    accentSoft: "rgba(180, 129, 36, 0.16)",
    secondary: "#496145",
    secondarySoft: "rgba(73, 97, 69, 0.18)",
    tags: ["継続しやすさ", "生活防衛", "設定変更"],
  },
};

const articleTypeLabelMap = {
  入口記事: "入口",
  比較記事: "比較",
  申込前記事: "申込前",
} as const;

const variantClassMap = {
  hero: "aspect-[4/3] min-h-[19rem] rounded-[1.75rem] p-5 sm:min-h-[21rem] sm:p-6",
  feature:
    "aspect-[5/4] min-h-[17rem] rounded-[1.75rem] p-5 sm:min-h-[18rem] sm:p-6",
  card: "aspect-[16/10] min-h-[10.5rem] rounded-[1.4rem] p-4",
} as const;

export default function EditorialVisual({
  category,
  articleType,
  variant = "card",
  dark = false,
  className,
}: EditorialVisualProps) {
  const theme = category ? categoryThemes[category] ?? defaultTheme : defaultTheme;
  const articleTypeLabel = articleType ? articleTypeLabelMap[articleType] : "導線";
  const tags = variant === "card" ? theme.tags.slice(0, 2) : theme.tags;
  const labelChipClassName =
    variant === "card"
      ? "px-2.5 py-1 text-[0.6rem] tracking-[0.12em]"
      : "px-3 py-1 text-[0.68rem] tracking-[0.14em]";
  const articleChipClassName =
    variant === "card"
      ? "px-2.5 py-1 text-[0.6rem] tracking-[0.12em]"
      : "px-3 py-1 text-[0.66rem] tracking-[0.18em]";
  const tagChipClassName =
    variant === "card"
      ? "px-2.5 py-1 text-[0.62rem]"
      : "px-3 py-1 text-[0.68rem]";

  const style = {
    "--visual-accent": theme.accent,
    "--visual-accent-soft": theme.accentSoft,
    "--visual-secondary": theme.secondary,
    "--visual-secondary-soft": theme.secondarySoft,
    "--visual-paper": dark ? "rgba(255, 246, 234, 0.08)" : "rgba(255, 252, 247, 0.92)",
    "--visual-paper-strong": dark
      ? "rgba(255, 246, 234, 0.14)"
      : "rgba(255, 255, 255, 0.98)",
    "--visual-line": dark ? "rgba(255, 246, 234, 0.12)" : "rgba(20, 32, 21, 0.08)",
    "--visual-grid": dark ? "rgba(255, 246, 234, 0.08)" : "rgba(20, 32, 21, 0.04)",
    "--visual-chip-bg": dark ? "rgba(255, 246, 234, 0.12)" : "rgba(255, 250, 242, 0.88)",
    "--visual-chip-text": dark ? "rgba(255, 246, 234, 0.9)" : "rgba(20, 32, 21, 0.88)",
  } as CSSProperties;

  return (
    <div
      aria-hidden="true"
      className={[
        "relative overflow-hidden border border-[var(--visual-line)] shadow-[0_22px_54px_-36px_rgba(46,33,18,0.38)]",
        dark
          ? "bg-[linear-gradient(155deg,rgba(255,246,234,0.06),rgba(255,246,234,0.02)),linear-gradient(180deg,rgba(20,32,21,0.14),rgba(20,32,21,0.02))]"
          : "bg-[linear-gradient(145deg,rgba(255,255,255,0.72),rgba(247,238,225,0.88))]",
        variantClassMap[variant],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      style={style}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,var(--visual-accent-soft),transparent_42%),radial-gradient(circle_at_bottom_right,var(--visual-secondary-soft),transparent_36%)]" />
      <div className="absolute inset-0 opacity-60 [background-image:linear-gradient(var(--visual-grid)_1px,transparent_1px),linear-gradient(90deg,var(--visual-grid)_1px,transparent_1px)] [background-size:32px_32px]" />

      <div className="absolute left-4 top-4 flex items-center gap-2">
        <span
          className={`max-w-[calc(100%-7.5rem)] whitespace-nowrap rounded-full border border-[var(--visual-line)] bg-[var(--visual-chip-bg)] font-black text-[var(--visual-chip-text)] ${labelChipClassName}`}
        >
          {theme.label}
        </span>
      </div>

      <div className="absolute right-4 top-4">
        <span
          className={`whitespace-nowrap rounded-full border border-[var(--visual-line)] bg-[var(--visual-chip-bg)] font-black text-[var(--visual-chip-text)] ${articleChipClassName}`}
        >
          {articleTypeLabel}
        </span>
      </div>

      <svg
        viewBox="0 0 640 420"
        className="absolute inset-0 h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="500" cy="94" r="94" fill="var(--visual-accent-soft)" />
        <circle cx="116" cy="328" r="112" fill="var(--visual-secondary-soft)" />

        <rect
          x="48"
          y="72"
          width="244"
          height="274"
          rx="34"
          fill="var(--visual-paper-strong)"
          stroke="var(--visual-line)"
        />
        <rect x="82" y="108" width="110" height="22" rx="11" fill="var(--visual-accent-soft)" />
        <rect x="82" y="150" width="172" height="16" rx="8" fill="var(--visual-line)" />
        <rect x="82" y="184" width="142" height="16" rx="8" fill="var(--visual-line)" />
        <rect x="82" y="226" width="178" height="76" rx="20" fill="var(--visual-paper)" />
        <rect x="106" y="246" width="38" height="36" rx="12" fill="var(--visual-accent)" />
        <rect x="160" y="248" width="78" height="12" rx="6" fill="var(--visual-line)" />
        <rect x="160" y="270" width="58" height="12" rx="6" fill="var(--visual-line)" />

        <rect
          x="334"
          y="80"
          width="258"
          height="116"
          rx="30"
          fill="var(--visual-paper)"
          stroke="var(--visual-line)"
        />
        <path
          d="M376 150C409 138 430 111 466 111C500 111 511 150 541 150C560 150 572 140 590 126"
          stroke="var(--visual-accent)"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <circle cx="378" cy="150" r="10" fill="var(--visual-accent)" />
        <circle cx="466" cy="111" r="10" fill="var(--visual-secondary)" />
        <circle cx="541" cy="150" r="10" fill="var(--visual-accent)" />
        <rect x="372" y="100" width="90" height="16" rx="8" fill="var(--visual-line)" />
        <rect x="372" y="170" width="134" height="12" rx="6" fill="var(--visual-line)" />

        <rect
          x="326"
          y="226"
          width="226"
          height="120"
          rx="30"
          fill="var(--visual-paper-strong)"
          stroke="var(--visual-line)"
        />
        <rect x="360" y="268" width="36" height="48" rx="12" fill="var(--visual-secondary)" />
        <rect x="414" y="244" width="36" height="72" rx="12" fill="var(--visual-accent)" />
        <rect x="468" y="258" width="36" height="58" rx="12" fill="var(--visual-secondary)" />
        <rect x="360" y="242" width="132" height="12" rx="6" fill="var(--visual-line)" />
        <rect x="360" y="326" width="166" height="10" rx="5" fill="var(--visual-line)" />

        <rect
          x="254"
          y="52"
          width="112"
          height="44"
          rx="22"
          fill="var(--visual-paper-strong)"
          stroke="var(--visual-line)"
        />
        <rect
          x="230"
          y="318"
          width="126"
          height="44"
          rx="22"
          fill="var(--visual-paper-strong)"
          stroke="var(--visual-line)"
        />
      </svg>

      <div className="absolute inset-x-4 bottom-4 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className={`whitespace-nowrap rounded-full border border-[var(--visual-line)] bg-[var(--visual-chip-bg)] font-bold text-[var(--visual-chip-text)] ${tagChipClassName}`}
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}
