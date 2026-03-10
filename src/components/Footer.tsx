import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-gray-800 py-8 text-center text-sm text-gray-500">
      <p>
        <Link href="/privacy" className="underline transition hover:text-gray-300">
          プライバシーポリシー
        </Link>
      </p>
      <p className="mt-2">© 2026 固定費ゼロ研究所</p>
    </footer>
  );
}
