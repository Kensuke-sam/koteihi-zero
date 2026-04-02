"use client";

import { useState } from "react";
import AffiliateComplianceNote from "@/components/AffiliateComplianceNote";
import TrackedLink from "@/components/TrackedLink";

type SavingsCategory = {
  id: string;
  label: string;
  currentAvg: number;
  afterAvg: number;
  unit: string;
  offerLabel: string;
  offerHref: string;
  offerId: string;
  offerName: string;
};

const savingsCategories: SavingsCategory[] = [
  {
    id: "phone",
    label: "スマホ代",
    currentAvg: 7000,
    afterAvg: 2000,
    unit: "円/月",
    offerLabel: "格安SIMを見る",
    offerHref: "https://px.a8.net/svt/ejp?a8mat=4AZ8K7+3MDY9E+7JY+2BCWEQ",
    offerId: "bb-excite-mobile",
    offerName: "BB.exciteモバイルでスマホ代を下げる",
  },
  {
    id: "internet",
    label: "自宅ネット代",
    currentAvg: 5500,
    afterAvg: 3500,
    unit: "円/月",
    offerLabel: "eo光の詳細を見る",
    offerHref: "https://px.a8.net/svt/ejp?a8mat=4AZ702+7SF6PE+3IIQ+5ZMCH",
    offerId: "eo-hikari",
    offerName: "eo光で自宅回線を固める",
  },
  {
    id: "electricity",
    label: "電気・ガス代",
    currentAvg: 12000,
    afterAvg: 9000,
    unit: "円/月",
    offerLabel: "まとめて比較する",
    offerHref: "https://px.a8.net/svt/ejp?a8mat=4AZ702+7TM1WY+3SDQ+5YJRM",
    offerId: "gas-window",
    offerName: "ガス屋の窓口でまとめて比較する",
  },
  {
    id: "subscription",
    label: "サブスク",
    currentAvg: 3000,
    afterAvg: 1000,
    unit: "円/月",
    offerLabel: "見直し記事を見る",
    offerHref: "/posts/subscription-reset-start-guide",
    offerId: "",
    offerName: "",
  },
  {
    id: "insurance",
    label: "保険",
    currentAvg: 8000,
    afterAvg: 2000,
    unit: "円/月",
    offerLabel: "固定費をまとめて見直す",
    offerHref: "https://px.a8.net/svt/ejp?a8mat=4AZ702+7TM1WY+3SDQ+5YJRM",
    offerId: "gas-window",
    offerName: "ガス屋の窓口でまとめて比較する",
  },
];

function formatYen(amount: number): string {
  return amount.toLocaleString("ja-JP");
}

export default function SavingsSimulator() {
  const [selected, setSelected] = useState<Set<string>>(
    new Set(savingsCategories.map((cat) => cat.id)),
  );

  function toggleCategory(id: string) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  const monthlySavings = savingsCategories
    .filter((cat) => selected.has(cat.id))
    .reduce((sum, cat) => sum + (cat.currentAvg - cat.afterAvg), 0);

  const yearlySavings = monthlySavings * 12;
  const fiveYearSavings = yearlySavings * 5;

  return (
    <section className="paper-panel reveal rounded-[2rem] px-6 py-8 sm:px-10 sm:py-10">
      <p className="section-kicker">Savings Simulator</p>
      <h2 className="display-face mt-3 text-2xl font-semibold leading-tight text-[var(--ink)] sm:text-3xl">
        固定費を見直すといくら浮く？
      </h2>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--ink-muted)]">
        見直す項目をタップして、あなたの節約額をシミュレーション。一度の手続きで毎月効き続けます。
      </p>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {savingsCategories.map((cat) => {
          const isSelected = selected.has(cat.id);
          const saving = cat.currentAvg - cat.afterAvg;

          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => toggleCategory(cat.id)}
              className={`rounded-[1.4rem] border px-5 py-5 text-left transition ${
                isSelected
                  ? "border-[rgba(39,70,58,0.28)] bg-[rgba(39,70,58,0.08)]"
                  : "border-[var(--line)] bg-[rgba(255,250,242,0.5)] opacity-60"
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-bold text-[var(--ink)]">
                  {cat.label}
                </span>
                <span
                  className={`h-5 w-5 rounded-full border-2 transition ${
                    isSelected
                      ? "border-[var(--forest)] bg-[var(--forest)]"
                      : "border-[var(--line-strong)]"
                  }`}
                >
                  {isSelected ? (
                    <svg
                      viewBox="0 0 20 20"
                      fill="white"
                      className="h-full w-full"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  ) : null}
                </span>
              </div>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="text-xs text-[var(--ink-subtle)] line-through">
                  {formatYen(cat.currentAvg)}{cat.unit}
                </span>
                <span className="text-xs text-[var(--ink-subtle)]">→</span>
                <span className="text-sm font-bold text-[var(--forest)]">
                  {formatYen(cat.afterAvg)}{cat.unit}
                </span>
              </div>
              <p className="mt-1 text-xs text-[var(--ink-muted)]">
                月 {formatYen(saving)}円の削減
              </p>
            </button>
          );
        })}
      </div>

      <div className="mt-8 rounded-[1.5rem] border border-[rgba(165,75,42,0.18)] bg-gradient-to-r from-[rgba(165,75,42,0.06)] to-[rgba(39,70,58,0.06)] px-6 py-6">
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent)]">
              月間の節約額
            </p>
            <p className="mt-2 text-3xl font-black tracking-tight text-[var(--ink)]">
              {formatYen(monthlySavings)}
              <span className="ml-1 text-base font-bold text-[var(--ink-muted)]">
                円
              </span>
            </p>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--forest)]">
              年間の節約額
            </p>
            <p className="mt-2 text-3xl font-black tracking-tight text-[var(--ink)]">
              {formatYen(yearlySavings)}
              <span className="ml-1 text-base font-bold text-[var(--ink-muted)]">
                円
              </span>
            </p>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--ink-subtle)]">
              5年間の累計
            </p>
            <p className="mt-2 text-3xl font-black tracking-tight text-[var(--accent)]">
              {formatYen(fiveYearSavings)}
              <span className="ml-1 text-base font-bold text-[var(--ink-muted)]">
                円
              </span>
            </p>
          </div>
        </div>

        {yearlySavings > 0 ? (
          <p className="mt-4 text-sm leading-7 text-[var(--ink-muted)]">
            年間{formatYen(yearlySavings)}円を投資に回すと、年利5%で5年後には約{formatYen(Math.round(yearlySavings * ((Math.pow(1.05, 5) - 1) / 0.05)))}円に。固定費の見直しは一度やれば毎月効き続けます。
          </p>
        ) : null}
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {savingsCategories
          .filter((cat) => selected.has(cat.id) && cat.offerId)
          .map((cat) => {
            const isExternal = cat.offerHref.startsWith("http");

            return (
              <TrackedLink
                key={cat.id}
                href={cat.offerHref}
                className="affiliate-cta-button affiliate-cta-button--accent"
                target={isExternal ? "_blank" : undefined}
                rel={
                  isExternal
                    ? "noopener noreferrer nofollow sponsored"
                    : undefined
                }
                tracking={{
                  area: "offer_banner",
                  slotId: `savings_simulator_${cat.id}`,
                  label: cat.offerLabel,
                  offerId: cat.offerId,
                  offerName: cat.offerName,
                  variant: "primary",
                  funnelStep: "consider",
                  segment: "balanced",
                  destination: cat.offerHref,
                }}
              >
                {cat.label}：{cat.offerLabel}
                <span className="ml-2">&#x2192;</span>
              </TrackedLink>
            );
          })}
      </div>

      <p className="pr-disclosure mt-4">
        ※金額は一般的な目安であり、実際の節約額は契約内容により異なります。
      </p>
      <AffiliateComplianceNote className="mt-2" />
    </section>
  );
}
