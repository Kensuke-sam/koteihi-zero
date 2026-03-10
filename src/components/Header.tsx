import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b border-gray-800 bg-gray-950/90 backdrop-blur">
      <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-xl font-black tracking-tight text-white">
          固定費ゼロ研究所
        </Link>
        <p className="hidden text-xs text-gray-500 sm:block">
          固定費を減らしてお金を増やす研究所
        </p>
      </div>
    </header>
  );
}
