import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "固定費ゼロ研究所",
    template: "%s | 固定費ゼロ研究所",
  },
  description:
    "固定費を減らしてお金を増やす研究所。クレジットカード活用・固定費削減の実践情報をお届けします。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className="min-h-screen bg-gray-950 text-gray-200">
        <Header />
        <main className="mx-auto max-w-4xl px-4 py-10">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
