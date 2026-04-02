import type { Metadata } from "next";
import { Noto_Sans_JP, Zen_Old_Mincho } from "next/font/google";
import Script from "next/script";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { BASE_URL, SITE_NAME } from "@/lib/constants";
import "./globals.css";

const sans = Noto_Sans_JP({
  weight: ["400", "500", "700"],
  variable: "--font-sans",
  display: "swap",
  preload: false,
  fallback: ["Hiragino Sans", "Yu Gothic", "BIZ UDPGothic", "sans-serif"],
  adjustFontFallback: false,
});

const serif = Zen_Old_Mincho({
  weight: ["500", "700"],
  variable: "--font-serif",
  display: "swap",
  preload: false,
  fallback: [
    "Hiragino Mincho ProN",
    "Yu Mincho",
    "BIZ UDPMincho",
    "serif",
  ],
  adjustFontFallback: false,
});

const SITE_DESCRIPTION =
  "固定費を減らしてお金を増やす研究所。通信費、電気ガス、サブスク、保険、クレジットカード、投資の見直し情報を実務寄りに整理しています。";
const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.replace(
  /[^a-zA-Z0-9-]/g,
  "",
);

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: SITE_NAME,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  openGraph: {
    type: "website",
    locale: "ja_JP",
    url: BASE_URL,
    siteName: SITE_NAME,
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: BASE_URL,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <head>
        {GA_MEASUREMENT_ID ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                window.gtag = gtag;
                gtag('js', new Date());
                gtag('config', '${GA_MEASUREMENT_ID}');
              `}
            </Script>
          </>
        ) : null}
      </head>
      <body
        className={`${sans.variable} ${serif.variable} min-h-screen bg-[var(--canvas)] text-[var(--ink)] antialiased`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-[var(--ink)] focus:px-4 focus:py-2 focus:text-[var(--canvas)]"
        >
          メインコンテンツへスキップ
        </a>
        <div className="relative min-h-screen overflow-x-hidden">
          <Header />
          <main id="main-content" className="relative mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-10 lg:px-10">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
