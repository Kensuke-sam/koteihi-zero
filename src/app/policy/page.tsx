import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { BASE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "プライバシーポリシー",
  description:
    "固定費ゼロ研究所のプライバシーポリシーおよび広告掲載に関するポリシーです。",
  alternates: {
    canonical: `${BASE_URL}/privacy`,
  },
  openGraph: {
    type: "website",
    url: `${BASE_URL}/privacy`,
    title: "プライバシーポリシー",
    description:
      "固定費ゼロ研究所のプライバシーポリシーおよび広告掲載に関するポリシーです。",
    locale: "ja_JP",
  },
  twitter: {
    card: "summary_large_image",
    title: "プライバシーポリシー",
    description:
      "固定費ゼロ研究所のプライバシーポリシーおよび広告掲載に関するポリシーです。",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function PolicyPage() {
  redirect("/privacy");
}
