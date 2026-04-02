"use client";

import { useEffect, useState } from "react";
import TrackedLink from "@/components/TrackedLink";
import {
  getHomeStickyOffer,
  getOfferSalesContext,
} from "@/lib/offers";

export default function HomeStickyOfferCTA() {
  const [visible, setVisible] = useState(false);
  const offer = getHomeStickyOffer();
  const context = offer ? getOfferSalesContext(offer) : undefined;

  useEffect(() => {
    let ticking = false;

    function handleScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setVisible(window.scrollY > 900);
        ticking = false;
      });
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!offer) {
    return null;
  }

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
          <div className="flex items-center gap-2">
            <p className="truncate text-sm font-bold text-[var(--ink)]">
              {offer.provider}
            </p>
            <span className="pr-badge">PR</span>
          </div>
          <p className="text-xs text-[var(--ink-subtle)]">
            {context?.bestFor}
          </p>
          <p className="mt-1 text-[0.72rem] text-[var(--ink-subtle)]">
            {context?.decisionWindow}
          </p>
        </div>

        <TrackedLink
          href={offer.ctaHref}
          target="_blank"
          rel="noopener noreferrer nofollow sponsored"
          className="affiliate-cta-button affiliate-cta-button--accent w-full shrink-0 sm:w-auto"
          tracking={{
            area: "home_sticky_offer",
            slotId: "home_sticky_primary",
            label: offer.ctaLabel,
            offerId: offer.id,
            offerName: offer.name,
            variant: "sticky",
            funnelStep: "recover",
            segment: "balanced",
            destination: offer.ctaHref,
          }}
        >
          {offer.ctaLabel}
          <span className="ml-2">&#x2192;</span>
        </TrackedLink>
      </div>
    </div>
  );
}
