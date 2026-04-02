import Link from "next/link";

type AffiliateComplianceNoteProps = {
  className?: string;
};

export default function AffiliateComplianceNote({
  className,
}: AffiliateComplianceNoteProps) {
  return (
    <p className={`pr-disclosure ${className ?? ""}`.trim()}>
      ※本ページにはアフィリエイト広告（PR）を含みます。広告配信・効果計測のため、外部事業者へ
      Cookie等の情報が送信される場合があります。詳細は
      <Link
        href="/privacy"
        className="ml-1 underline decoration-[rgba(165,75,42,0.35)] underline-offset-2"
      >
        プライバシーポリシー
      </Link>
      をご確認ください。
    </p>
  );
}
