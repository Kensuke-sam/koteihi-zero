import type { Metadata } from "next";
import Link from "next/link";
import KeyPointPanel from "@/components/KeyPointPanel";
import { editorialPolicy, getPolicySnapshot } from "@/lib/editorial-policy";

const BASE_URL = "https://koteihi-zero.com";

export const metadata: Metadata = {
  title: "記事の運用方針",
  description:
    "固定費ゼロ研究所の記事運用方針。入口記事・比較記事・申込前記事の作り分け、更新頻度、優先テーマ、KPIを整理しています。",
  alternates: {
    canonical: `${BASE_URL}/policy`,
  },
  openGraph: {
    type: "article",
    url: `${BASE_URL}/policy`,
    title: "記事の運用方針",
    description:
      "固定費ゼロ研究所の記事運用方針。優先テーマ、記事タイプ、更新方針、KPIを公開。",
    locale: "ja_JP",
  },
  twitter: {
    card: "summary_large_image",
    title: "記事の運用方針",
    description:
      "固定費ゼロ研究所の記事運用方針。優先テーマ、記事タイプ、更新方針、KPIを公開。",
  },
};

export default function PolicyPage() {
  const snapshot = getPolicySnapshot();

  return (
    <div className="space-y-8 sm:space-y-10">
      <section className="grid gap-5 lg:grid-cols-[minmax(0,1.12fr)_minmax(300px,0.88fr)] lg:items-start">
        <div className="ink-panel reveal rounded-[2rem] px-6 py-8 sm:px-8 sm:py-10">
          <p className="ink-kicker">{editorialPolicy.hero.kicker}</p>
          <h1 className="display-face mt-5 text-3xl font-semibold leading-[1.2] text-[var(--ink-inverse)] sm:text-4xl lg:text-[2.8rem]">
            {editorialPolicy.hero.title.map((line, index) => (
              <span key={line}>
                {line}
                {index < editorialPolicy.hero.title.length - 1 ? <br /> : null}
              </span>
            ))}
          </h1>
          <p className="ink-copy mt-5 max-w-3xl text-sm leading-8 sm:text-base">
            {editorialPolicy.hero.body}
          </p>
        </div>

        <KeyPointPanel
          kicker="Policy Snapshot"
          items={snapshot}
          className="reveal reveal-delay"
        />
      </section>

      <section className="space-y-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="section-kicker">Priority Lanes</p>
            <h2 className="display-face mt-3 text-3xl font-semibold leading-tight text-[var(--ink)]">
              どのテーマから積むか
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-[var(--ink-muted)]">
            検索流入の拾いやすさ、案件との相性、内部リンクの組みやすさで優先順位を決める。
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {editorialPolicy.lanes.map((lane, index) => (
            <div
              key={lane.title}
              className={`paper-panel reveal rounded-[1.75rem] px-6 py-6 sm:px-7 ${
                index % 2 === 1 ? "lg:translate-y-6" : ""
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line-strong)] text-sm font-black text-[var(--accent)]">
                  0{lane.rank}
                </span>
                <h3 className="text-xl font-black text-[var(--ink)]">
                  {lane.title}
                </h3>
              </div>
              <p className="mt-4 text-sm leading-7 text-[var(--ink-muted)]">
                {lane.why}
              </p>
              <p className="mt-4 text-sm font-bold text-[var(--ink)]">
                目標構成: {lane.target}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-5">
        <div>
          <p className="section-kicker">Blueprints</p>
          <h2 className="display-face mt-3 text-3xl font-semibold leading-tight text-[var(--ink)]">
            どんな記事を作るか
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {editorialPolicy.blueprints.map((item, index) => (
            <div
              key={item.title}
              className={`paper-panel reveal rounded-[1.75rem] px-6 py-6 sm:px-7 ${
                index === 1 ? "md:translate-y-6" : ""
              }`}
            >
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--accent)]">
                {item.title}
              </p>
              <p className="mt-4 text-sm leading-7 text-[var(--ink-muted)]">
                {item.purpose}
              </p>
              <p className="mt-4 border-t border-[var(--line)] pt-4 text-sm font-bold leading-7 text-[var(--ink)]">
                CTA: {item.cta}
              </p>
              <p className="mt-2 text-xs leading-6 text-[var(--ink-subtle)]">
                {item.cadence}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-5 lg:grid-cols-2">
        <div className="paper-panel reveal rounded-[1.75rem] px-6 py-7 sm:px-7">
          <p className="section-kicker">Rules</p>
          <h2 className="display-face mt-3 text-2xl font-semibold leading-tight text-[var(--ink)]">
            運用ルール
          </h2>
          <div className="mt-6 space-y-5">
            {editorialPolicy.publishingRules.map((item, index) => (
              <div
                key={item.title}
                className={
                  index < editorialPolicy.publishingRules.length - 1
                    ? "border-b border-[var(--line)] pb-5"
                    : undefined
                }
              >
                <p className="text-sm font-bold text-[var(--ink)]">
                  {item.title}
                </p>
                <p className="mt-2 text-sm leading-7 text-[var(--ink-muted)]">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="paper-panel reveal reveal-delay rounded-[1.75rem] px-6 py-7 sm:px-7">
          <p className="section-kicker">Monthly Cycle</p>
          <h2 className="display-face mt-3 text-2xl font-semibold leading-tight text-[var(--ink)]">
            月次の回し方
          </h2>
          <div className="mt-6 space-y-5">
            {editorialPolicy.monthlyCadence.map((item, index) => (
              <div
                key={item.title}
                className={
                  index < editorialPolicy.monthlyCadence.length - 1
                    ? "border-b border-[var(--line)] pb-5"
                    : undefined
                }
              >
                <p className="text-sm font-bold text-[var(--ink)]">
                  {item.title}
                </p>
                <p className="mt-2 text-sm leading-7 text-[var(--ink-muted)]">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-5 lg:grid-cols-2">
        <div className="paper-panel reveal rounded-[1.75rem] px-6 py-7 sm:px-7">
          <p className="section-kicker">Guardrails</p>
          <h2 className="display-face mt-3 text-2xl font-semibold leading-tight text-[var(--ink)]">
            ブレないための禁止線
          </h2>
          <div className="mt-6 space-y-5">
            {editorialPolicy.guardrails.map((item, index) => (
              <div
                key={item.title}
                className={
                  index < editorialPolicy.guardrails.length - 1
                    ? "border-b border-[var(--line)] pb-5"
                    : undefined
                }
              >
                <p className="text-sm font-bold text-[var(--ink)]">
                  {item.title}
                </p>
                <p className="mt-2 text-sm leading-7 text-[var(--ink-muted)]">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="ink-panel reveal reveal-delay rounded-[1.75rem] px-6 py-7 sm:px-7">
          <p className="ink-kicker">KPI</p>
          <h2 className="display-face mt-3 text-2xl font-semibold leading-tight text-[var(--ink-inverse)]">
            続けるための最低ライン
          </h2>
          <div className="mt-6 space-y-5">
            {editorialPolicy.kpis.map((item, index) => (
              <div
                key={item.title}
                className={
                  index < editorialPolicy.kpis.length - 1
                    ? "border-b border-[rgba(255,246,234,0.16)] pb-5"
                    : undefined
                }
              >
                <p className="text-sm font-bold text-[var(--ink-inverse)]">
                  {item.title}
                </p>
                <p className="mt-2 text-sm leading-7 text-[rgba(255,246,234,0.86)]">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="paper-panel rounded-[1.75rem] px-6 py-7 text-center sm:px-8">
        <p className="section-kicker justify-center">Next Move</p>
        <h2 className="display-face mt-3 text-2xl font-semibold leading-tight text-[var(--ink)]">
          方針は、記事一覧とセットで回す。
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[var(--ink-muted)]">
          新規記事を書く前に、この方針に照らして入口・比較・申込前のどこが不足しているかを確認する。
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link href="/#archive" className="action-button">
            記事一覧を見る
          </Link>
          <Link href="/" className="secondary-button">
            トップに戻る
          </Link>
        </div>
      </div>
    </div>
  );
}
