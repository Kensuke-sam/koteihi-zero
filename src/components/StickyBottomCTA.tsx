"use client";

import { useEffect, useState } from "react";
import TrackedLink from "@/components/TrackedLink";

type StickyBottomCTAProps = {
  ctaLabel: string;
  ctaHref: string;
  providerName: string;
  supportingCopy?: string;
  emphasis?: string;
  offerId?: string;
  offerName?: string;
  isAffiliate: boolean;
  postSlug: string;
  articleType: string;
  categoryLabel: string;
};

export default function StickyBottomCTA({
  ctaLabel,
  ctaHref,
  providerName,
  supportingCopy,
  emphasis,
  offerId,
  offerName,
  isAffiliate,
  postSlug,
  articleType,
  categoryLabel,
}: StickyBottomCTAProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let ticking = false;

    function handleScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setVisible(window.scrollY > 600);
        ticking = false;
      });
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const linkProps = isAffiliate
    ? {
        target: "_blank",
        rel: "noopener noreferrer nofollow sponsored",
      }
    : {};

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-40 border-t border-[var(--line-strong)] bg-[rgba(255,250,242,0.97)] shadow-[0_-8px_28px_-12px_rgba(24,35,25,0.18)] backdrop-blur-xl transition-all duration-300 ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-full opacity-0"
      }`}
      aria-hidden={!visible}
      inert={!visible}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <div className="hidden min-w-0 sm:block">
          <p className="truncate text-sm font-bold text-[var(--ink)]">
            {providerName}
          </p>
          <p className="text-xs text-[var(--ink-subtle)]">
            {supportingCopy ??
              `${isAffiliate ? "PR " : ""}${articleType === "申込前記事" ? "今すぐ確認" : "詳細を見る"}`}
          </p>
          {emphasis ? (
            <p className="mt-1 text-[0.72rem] text-[var(--ink-subtle)]">
              {emphasis}
            </p>
          ) : null}
        </div>
        <TrackedLink
          href={ctaHref}
          className="affiliate-cta-button affiliate-cta-button--accent w-full shrink-0 sm:w-auto"
          target={linkProps.target}
          rel={linkProps.rel}
          tracking={{
            area: "post_sticky_offer",
            label: ctaLabel,
            offerId,
            offerName,
            postSlug,
            articleType,
            categoryLabel,
            variant: "sticky",
            destination: ctaHref,
          }}
        >
          {ctaLabel}
          <span className="ml-2">&#x2192;</span>
        </TrackedLink>
      </div>
    </div>
  );
}
