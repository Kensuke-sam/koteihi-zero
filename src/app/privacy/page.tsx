import type { Metadata } from "next";
import Link from "next/link";

const BASE_URL = "https://koteihi-zero.com";
const PAGE_TITLE = "プライバシーポリシー";
const PAGE_DESCRIPTION =
  "固定費ゼロ研究所のプライバシーポリシーおよび広告掲載に関するポリシーです。";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: `${BASE_URL}/privacy`,
  },
  openGraph: {
    url: `${BASE_URL}/privacy`,
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
  },
};

const LAST_UPDATED = "2026年3月6日";

export default function PrivacyPage() {
  return (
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
          <li className="text-[var(--ink-muted)]">プライバシーポリシー</li>
        </ol>
      </nav>

      <div className="ink-panel reveal rounded-[2rem] px-6 py-7 sm:px-8 sm:py-10">
        <p className="ink-kicker">Site Policy</p>
        <h1 className="display-face mt-6 text-3xl font-semibold leading-tight text-[var(--ink-inverse)] sm:text-4xl">
          プライバシーポリシー
        </h1>
        <p className="ink-copy mt-4 text-sm leading-8">
          固定費ゼロ研究所における個人情報の取り扱い、広告掲載、アクセス解析に関するポリシーです。
        </p>
        <p className="mt-5 text-xs font-bold text-[rgba(255,246,234,0.45)]">
          最終更新日：{LAST_UPDATED}
        </p>
      </div>

      <section className="paper-panel reveal reveal-delay rounded-[2rem] px-6 py-8 sm:px-10 sm:py-10">
        <div className="mx-auto max-w-3xl">
          <div className="flex items-center gap-3">
            <span className="pr-badge">PR</span>
            <p className="text-sm font-black uppercase tracking-[0.14em] text-[var(--accent)]">
              広告・アフィリエイトに関する開示
            </p>
          </div>

          <div className="rich-copy mt-6">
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
              ただし、掲載内容は公正な情報提供を目的としており、
              報酬の有無によって掲載順位や評価を意図的に操作することはありません。
              また、広告主から記事の内容・結論・推薦に関する指示を受けることはありません。
            </p>

            <h2>広告・アフィリエイトの利用状況</h2>
            <p>当サイトでは以下のプログラムを利用しています。</p>

            <ul>
              <li>
                各社アフィリエイトサービスを通じたクレジットカード・金融商品の紹介
              </li>
              <li>格安SIM・スマートフォンプランの比較・紹介</li>
              <li>電力・ガスプランの比較・紹介</li>
              <li>その他、固定費削減に関連するサービスの紹介</li>
            </ul>

            <p>
              アフィリエイト広告を含む記事・ランキングには 「<strong>PR</strong>
              」表記を付けています。
            </p>
          </div>
        </div>
      </section>

      <article className="paper-panel reveal reveal-delay rounded-[2rem] px-6 py-8 sm:px-10 sm:py-12 lg:px-14">
        <div className="mx-auto max-w-3xl">
          <div className="rich-copy">
            <h2>個人情報の利用目的</h2>
            <p>
              固定費ゼロ研究所（以下「当サイト」）では、お問い合わせや各種サービスのご利用に際し、
              お名前・メールアドレスなどの個人情報をご提供いただく場合があります。
              取得した情報は、以下の目的に限って利用します。
            </p>
            <ul>
              <li>お問い合わせへの返答・対応</li>
              <li>サービス改善のための統計的分析</li>
              <li>法令に基づく開示が必要な場合への対応</li>
            </ul>

            <h2>個人情報の第三者提供について</h2>
            <p>
              取得した個人情報は、法令に基づく場合を除き、
              本人の同意なく第三者へ開示・提供することはありません。
            </p>

            <h2>Cookieの利用について</h2>
            <p>
              当サイトでは、利便性向上、アクセス解析、広告配信のためにCookieを利用する場合があります。
              Cookieにより収集される情報は匿名的に扱われ、個人を特定するものではありません。
              ブラウザ設定によりCookieの無効化も可能ですが、
              一部機能が正しく動作しない場合があります。
            </p>

            <h2>アクセス解析について</h2>
            <p>
              当サイトでは、閲覧状況や利用傾向を把握し、記事やサービス改善に役立てるために
              アクセス解析ツールを利用する場合があります。
              解析によって得られる情報は統計的に処理され、個人を特定する目的では利用しません。
            </p>

            <h2>広告配信について</h2>
            <p>
              当サイトでは、第三者配信の広告サービスを利用する場合があります。
              これらの広告配信事業者は、ユーザーの興味に応じた広告を表示するため、
              Cookie等を利用することがあります。
            </p>

            <h2>免責事項</h2>
            <p>
              当サイトのコンテンツは、可能な限り正確な情報を掲載するよう努めていますが、
              内容の完全性・正確性・最新性を保証するものではありません。
              掲載している商品・サービスの条件、料金、特典等は変更される可能性があります。
              必ず各公式サイトにて最新情報をご確認ください。
            </p>
            <p>
              当サイトの情報を利用したことによって生じた損害・不利益について、
              当サイトは一切の責任を負いかねます。
            </p>

            <h2>外部リンクについて</h2>
            <p>
              当サイトからリンクしている外部サイトの内容やサービスについては、
              各運営者の責任により管理されています。
              外部サイトの掲載内容・提供サービスに関して、当サイトは責任を負いません。
            </p>

            <h2>著作権について</h2>
            <p>
              当サイトに掲載されている文章・画像・その他コンテンツの著作権は、
              当サイトまたは各権利者に帰属します。
              無断転載・複製・改変・再配布を禁止します。
            </p>

            <h2>プライバシーポリシーの変更</h2>
            <p>
              本ポリシーは、法令改正や運営方針の変更に応じて、
              予告なく内容を改訂する場合があります。
              最新の内容は本ページに掲載した時点で有効となります。
            </p>

            <hr />

            <p className="text-sm text-[var(--ink-subtle)]">
              最終更新日：{LAST_UPDATED}
            </p>
          </div>
        </div>
      </article>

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
  );
}
