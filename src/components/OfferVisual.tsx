import type { CSSProperties } from "react";

type OfferVisualProps = {
  offerId?: string;
  tag?: string;
  provider?: string;
  variant?: "wide" | "card" | "compact";
  dark?: boolean;
  className?: string;
};

type OfferTheme = {
  accent: string;
  accentSoft: string;
  secondary: string;
  secondarySoft: string;
  label: string;
};

const defaultTheme: OfferTheme = {
  accent: "#A54B2A",
  accentSoft: "rgba(165, 75, 42, 0.16)",
  secondary: "#27463A",
  secondarySoft: "rgba(39, 70, 58, 0.18)",
  label: "Quick Check",
};

const offerThemes: Record<string, OfferTheme> = {
  "gas-window": {
    accent: "#C46C1A",
    accentSoft: "rgba(196, 108, 26, 0.18)",
    secondary: "#7A9E3A",
    secondarySoft: "rgba(122, 158, 58, 0.18)",
    label: "Utility Compare",
  },
  "arcana-energy": {
    accent: "#D76E2E",
    accentSoft: "rgba(215, 110, 46, 0.18)",
    secondary: "#4B7C5A",
    secondarySoft: "rgba(75, 124, 90, 0.18)",
    label: "Electric Switch",
  },
  "eo-hikari": {
    accent: "#245A7C",
    accentSoft: "rgba(36, 90, 124, 0.18)",
    secondary: "#3A7ABF",
    secondarySoft: "rgba(58, 122, 191, 0.18)",
    label: "Home Network",
  },
  "biglobe-wimax": {
    accent: "#397AA4",
    accentSoft: "rgba(57, 122, 164, 0.18)",
    secondary: "#567C9B",
    secondarySoft: "rgba(86, 124, 155, 0.18)",
    label: "No-Install Net",
  },
  "bb-excite-mobile": {
    accent: "#3A7ABF",
    accentSoft: "rgba(58, 122, 191, 0.18)",
    secondary: "#27463A",
    secondarySoft: "rgba(39, 70, 58, 0.18)",
    label: "SIM Route",
  },
  "dti-sim": {
    accent: "#2F6FAE",
    accentSoft: "rgba(47, 111, 174, 0.18)",
    secondary: "#355765",
    secondarySoft: "rgba(53, 87, 101, 0.18)",
    label: "SIM Compare",
  },
  "epos-card": {
    accent: "#A54B2A",
    accentSoft: "rgba(165, 75, 42, 0.18)",
    secondary: "#6A3745",
    secondarySoft: "rgba(106, 55, 69, 0.18)",
    label: "Card Setup",
  },
  "dmm-kabu": {
    accent: "#9C6A1D",
    accentSoft: "rgba(156, 106, 29, 0.18)",
    secondary: "#405B2B",
    secondarySoft: "rgba(64, 91, 43, 0.18)",
    label: "Invest Route",
  },
  "dmm-fx": {
    accent: "#8A5B1E",
    accentSoft: "rgba(138, 91, 30, 0.18)",
    secondary: "#3F4F2A",
    secondarySoft: "rgba(63, 79, 42, 0.18)",
    label: "FX Entry",
  },
  "docomo-denki": {
    accent: "#C74A3A",
    accentSoft: "rgba(199, 74, 58, 0.18)",
    secondary: "#C38E1D",
    secondarySoft: "rgba(195, 142, 29, 0.18)",
    label: "Point Power",
  },
  "fon-hikari": {
    accent: "#366E97",
    accentSoft: "rgba(54, 110, 151, 0.18)",
    secondary: "#285675",
    secondarySoft: "rgba(40, 86, 117, 0.18)",
    label: "Low-Cost Fiber",
  },
  "elpio-denki": {
    accent: "#D58734",
    accentSoft: "rgba(213, 135, 52, 0.18)",
    secondary: "#7A9E3A",
    secondarySoft: "rgba(122, 158, 58, 0.18)",
    label: "Cost Cut",
  },
};

const variantClassMap = {
  wide: "aspect-[16/10] min-h-[12rem] rounded-[1.5rem] p-4 sm:min-h-[13rem]",
  card: "aspect-[16/10] min-h-[9rem] rounded-[1.35rem] p-4",
  compact: "aspect-[5/3] min-h-[7rem] rounded-[1.1rem] p-3",
} as const;

export default function OfferVisual({
  offerId,
  tag,
  provider,
  variant = "card",
  dark = false,
  className,
}: OfferVisualProps) {
  const theme = offerId ? offerThemes[offerId] ?? defaultTheme : defaultTheme;
  const style = {
    "--offer-accent": theme.accent,
    "--offer-accent-soft": theme.accentSoft,
    "--offer-secondary": theme.secondary,
    "--offer-secondary-soft": theme.secondarySoft,
    "--offer-line": dark ? "rgba(255, 246, 234, 0.12)" : "rgba(20, 32, 21, 0.08)",
    "--offer-paper": dark ? "rgba(255, 246, 234, 0.08)" : "rgba(255, 255, 255, 0.96)",
    "--offer-paper-soft": dark
      ? "rgba(255, 246, 234, 0.13)"
      : "rgba(255, 250, 242, 0.88)",
    "--offer-chip": dark ? "rgba(255, 246, 234, 0.12)" : "rgba(255, 250, 242, 0.9)",
    "--offer-chip-text": dark ? "rgba(255, 246, 234, 0.9)" : "rgba(20, 32, 21, 0.86)",
  } as CSSProperties;

  return (
    <div
      aria-hidden="true"
      className={[
        "relative overflow-hidden border border-[var(--offer-line)]",
        dark
          ? "bg-[linear-gradient(155deg,rgba(255,246,234,0.06),rgba(255,246,234,0.02)),linear-gradient(180deg,rgba(20,32,21,0.12),rgba(20,32,21,0.03))]"
          : "bg-[linear-gradient(145deg,rgba(255,255,255,0.82),rgba(247,238,225,0.92))]",
        "shadow-[0_22px_54px_-40px_rgba(46,33,18,0.38)]",
        variantClassMap[variant],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      style={style}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,var(--offer-accent-soft),transparent_40%),radial-gradient(circle_at_bottom_right,var(--offer-secondary-soft),transparent_38%)]" />
      <div className="absolute left-4 top-4 rounded-full border border-[var(--offer-line)] bg-[var(--offer-chip)] px-3 py-1 text-[0.64rem] font-black tracking-[0.16em] text-[var(--offer-chip-text)] uppercase">
        {theme.label}
      </div>
      <div className="absolute right-4 top-4 rounded-full border border-[var(--offer-line)] bg-[var(--offer-chip)] px-3 py-1 text-[0.64rem] font-black tracking-[0.14em] text-[var(--offer-chip-text)]">
        {tag ?? "PR"}
      </div>

      <svg
        viewBox="0 0 640 420"
        className="absolute inset-0 h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect x="56" y="78" width="230" height="254" rx="30" fill="var(--offer-paper)" stroke="var(--offer-line)" />
        <rect x="90" y="114" width="116" height="18" rx="9" fill="var(--offer-accent-soft)" />
        <rect x="90" y="148" width="162" height="14" rx="7" fill="var(--offer-line)" />
        <rect x="90" y="176" width="138" height="14" rx="7" fill="var(--offer-line)" />
        <rect x="90" y="220" width="160" height="78" rx="20" fill="var(--offer-paper-soft)" />
        <rect x="116" y="244" width="24" height="30" rx="8" fill="var(--offer-secondary)" />
        <rect x="152" y="228" width="24" height="46" rx="8" fill="var(--offer-accent)" />
        <rect x="188" y="214" width="24" height="60" rx="8" fill="var(--offer-secondary)" />

        <rect x="326" y="90" width="250" height="110" rx="28" fill="var(--offer-paper-soft)" stroke="var(--offer-line)" />
        <path d="M360 166H548" stroke="var(--offer-line)" strokeWidth="10" strokeLinecap="round" />
        <path d="M360 138C394 138 416 112 451 112C487 112 499 152 535 152" stroke="var(--offer-accent)" strokeWidth="12" strokeLinecap="round" />
        <circle cx="360" cy="138" r="10" fill="var(--offer-accent)" />
        <circle cx="451" cy="112" r="10" fill="var(--offer-secondary)" />
        <circle cx="535" cy="152" r="10" fill="var(--offer-accent)" />

        <rect x="320" y="228" width="262" height="104" rx="28" fill="var(--offer-paper)" stroke="var(--offer-line)" />
        <rect x="352" y="262" width="66" height="42" rx="16" fill="var(--offer-accent-soft)" />
        <rect x="434" y="262" width="116" height="16" rx="8" fill="var(--offer-line)" />
        <rect x="434" y="288" width="92" height="12" rx="6" fill="var(--offer-line)" />
      </svg>

      <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
        <div className="min-w-0 rounded-[1rem] border border-[var(--offer-line)] bg-[var(--offer-chip)] px-3 py-2">
          <p className="truncate text-[0.62rem] font-black uppercase tracking-[0.14em] text-[var(--offer-chip-text)]">
            {provider ?? "Offer"}
          </p>
          <p className="mt-1 text-[0.78rem] font-bold text-[var(--offer-chip-text)]">
            Decision Path
          </p>
        </div>
      </div>
    </div>
  );
}
