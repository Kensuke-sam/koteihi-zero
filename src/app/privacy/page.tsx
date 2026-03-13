import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "プライバシーポリシー",
  description: "固定費ゼロ研究所のプライバシーポリシーです。",
};

export default function PrivacyPage() {
  return (
    <article className="paper-panel reveal rounded-[2rem] px-6 py-8 sm:px-10 sm:py-12 lg:px-14">
      <div className="mx-auto max-w-3xl">
        <p className="section-kicker">Site Policy</p>
        <h1 className="display-face mt-4 text-4xl font-semibold leading-tight text-[var(--ink)]">
          プライバシーポリシー
        </h1>

        <div className="rich-copy mt-10">
          <p>
            固定費ゼロ研究所（以下、「当サイト」）では、アクセス解析や広告配信のためにCookie等の技術を利用する場合があります。
          </p>

          <h2>個人情報の利用目的</h2>
          <p>
            当サイトでは、お問い合わせや記事への反応の集計などに伴い、名前やメールアドレス等の個人情報をご提供いただく場合があります。取得した情報は、必要な連絡と運営改善の目的に限って利用します。
          </p>

          <h2>広告について</h2>
          <p>
            当サイトでは、アフィリエイトプログラムを利用し、商品やサービスを紹介することがあります。リンク先の商品やサービスは、当サイトが販売しているものではなく、各販売店や提供元との直接取引となります。
          </p>

          <h2>アクセス解析について</h2>
          <p>
            当サイトでは、アクセス数や閲覧傾向を把握するため、解析ツールを利用する場合があります。これにより収集されるデータは匿名で扱われ、個人を特定するものではありません。
          </p>

          <h2>免責事項</h2>
          <p>
            当サイトのコンテンツは、可能な限り正確な情報を掲載するよう努めていますが、内容の完全性や最新性を保証するものではありません。掲載情報の利用によって生じた損害等について、当サイトでは責任を負いかねます。
          </p>

          <h2>プライバシーポリシーの変更</h2>
          <p>
            本ポリシーの内容は、法令の変更や運営方針の見直しに応じて予告なく変更することがあります。最新の内容は本ページでご確認ください。
          </p>
        </div>
      </div>
    </article>
  );
}
