import type { Metadata } from "next";
import Link from "next/link";
import { BASE_URL, SITE_NAME } from "@/lib/constants";
import { serializeJsonLd } from "@/lib/json-ld";
import { editorialPolicy } from "@/lib/editorial-policy";

const PAGE_TITLE = "運営者情報";
const PAGE_DESCRIPTION = `${SITE_NAME}の運営者情報・編集方針・記事の作り方について。`;
const LAST_UPDATED = "2026年4月1日";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: `${BASE_URL}/about`,
  },
  openGraph: {
    url: `${BASE_URL}/about`,
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
  },
};

export default function AboutPage() {
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: BASE_URL,
    description: PAGE_DESCRIPTION,
    foundingDate: "2026",
    sameAs: [],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(orgJsonLd) }}
      />

      <div className="space-y-6 sm:space-y-8">
        <nav aria-label="パンくずリスト">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs font-bold text-[var(--ink-subtle)]">
            <li>
              <Link href="/" className="transition hover:text-[var(--accent)]">
                トップ
              </Link>
            </li>
            <li aria-hidden="true" className="opacity-40">
              /
            </li>
            <li className="text-[var(--ink-muted)]">運営者情報</li>
          </ol>
        </nav>

        <div className="ink-panel reveal rounded-[2rem] px-6 py-7 sm:px-8 sm:py-10">
          <p className="ink-kicker">About</p>
          <h1 className="display-face mt-6 text-3xl font-semibold leading-tight text-[var(--ink-inverse)] sm:text-4xl">
            運営者情報
          </h1>
          <p className="ink-copy mt-4 text-sm leading-8">
            {SITE_NAME}の運営方針・編集ポリシー・記事の作り方について。
          </p>
          <p className="mt-5 text-xs font-bold text-[rgba(255,246,234,0.45)]">
            最終更新日：{LAST_UPDATED}
          </p>
        </div>

        <section className="paper-panel reveal reveal-delay rounded-[2rem] px-6 py-8 sm:px-10 sm:py-10">
          <div className="mx-auto max-w-3xl">
            <div className="rich-copy">
              <h2>サイトについて</h2>
              <p>
                <strong>{SITE_NAME}</strong>
                は、固定費を見直して毎月の支出を減らすための実践情報をまとめたサイトです。
                通信費、電気・ガス、サブスクリプション、保険、クレジットカード、投資など、
                生活に関わる固定費を対象に、見直し方法と比較情報を提供しています。
              </p>
              <p>
                主な読者層は20代の大学生・若手社会人です。
                はじめて固定費を見直す方でも迷わないよう、入口記事から比較、申込前確認まで段階を分けて整理しています。
              </p>

              <h2>運営者</h2>
              <table>
                <tbody>
                  <tr>
                    <th>サイト名</th>
                    <td>{SITE_NAME}</td>
                  </tr>
                  <tr>
                    <th>URL</th>
                    <td>
                      <Link href="/" className="text-[var(--accent)] underline underline-offset-4">
                        {BASE_URL}
                      </Link>
                    </td>
                  </tr>
                  <tr>
                    <th>運営形態</th>
                    <td>個人運営</td>
                  </tr>
                  <tr>
                    <th>開設</th>
                    <td>2026年</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="paper-panel reveal reveal-delay rounded-[2rem] px-6 py-8 sm:px-10 sm:py-10">
          <div className="mx-auto max-w-3xl">
            <div className="rich-copy">
              <h2>編集方針</h2>
              <p>{editorialPolicy.hero.body}</p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {editorialPolicy.summary.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-[1.25rem] border border-[var(--line)] bg-[rgba(255,250,242,0.6)] px-5 py-4"
                  >
                    <p className="text-sm font-black text-[var(--accent)]">
                      {item.title}
                    </p>
                    <p className="mt-2 text-sm leading-7 text-[var(--ink-muted)]">
                      {item.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="paper-panel reveal reveal-delay rounded-[2rem] px-6 py-8 sm:px-10 sm:py-10">
          <div className="mx-auto max-w-3xl">
            <div className="rich-copy">
              <h2>記事の種類</h2>
              <p>
                当サイトの記事は、読者の理解度や行動段階に合わせて3つの種類に分かれています。
              </p>

              {editorialPolicy.blueprints.map((blueprint) => (
                <div key={blueprint.title} className="mt-4">
                  <h3>{blueprint.title}</h3>
                  <p>{blueprint.purpose}</p>
                  <p className="text-sm text-[var(--ink-muted)]">
                    {blueprint.cta}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="paper-panel reveal reveal-delay rounded-[2rem] px-6 py-8 sm:px-10 sm:py-10">
          <div className="mx-auto max-w-3xl">
            <div className="rich-copy">
              <h2>記事品質のガイドライン</h2>
              <p>
                読者に正確で役立つ情報を届けるために、以下のルールを設けています。
              </p>
              <ul>
                {editorialPolicy.guardrails.map((rule) => (
                  <li key={rule.title}>
                    <strong>{rule.title}</strong>
                    ：{rule.body}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="paper-panel reveal reveal-delay rounded-[2rem] px-6 py-8 sm:px-10 sm:py-10">
          <div className="mx-auto max-w-3xl">
            <div className="rich-copy">
              <h2>広告・アフィリエイトについて</h2>
              <div className="copy-callout">
                <p className="copy-eyebrow">景品表示法に基づく表示</p>
                <p>
                  本サイトの記事およびランキングには、
                  <strong>アフィリエイト広告・PR（プロモーション）</strong>
                  が含まれています。読者の方が記事内リンクから商品・サービスを申し込まれた場合、
                  当サイトが報酬を受け取ることがあります。
                </p>
              </div>
              <p>
                掲載内容は公正な情報提供を目的としており、
                報酬の有無によって掲載順位や評価を意図的に操作することはありません。
                詳細は
                <Link
                  href="/privacy"
                  className="text-[var(--accent)] underline underline-offset-4"
                >
                  プライバシーポリシー
                </Link>
                をご覧ください。
              </p>

              <hr />
              <p className="text-sm text-[var(--ink-subtle)]">
                最終更新日：{LAST_UPDATED}
              </p>
            </div>
          </div>
        </section>

        <div className="flex items-center justify-center py-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-bold text-[var(--accent)] transition hover:text-[var(--accent-deep)]"
          >
            <span>←</span>
            トップに戻る
          </Link>
        </div>
      </div>
    </>
  );
}
