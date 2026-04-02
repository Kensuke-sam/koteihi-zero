"use client";

import { useState } from "react";
import AffiliateComplianceNote from "@/components/AffiliateComplianceNote";
import TrackedLink from "@/components/TrackedLink";
import {
  offerSegments,
  type AffiliateOffer,
  type OfferSegment,
} from "@/lib/offers";
import type { TrackingArea } from "@/lib/track-click";

type CostTypeDiagnosisProps = {
  kicker?: string;
  title: string;
  body: string;
  offersBySegment: Record<OfferSegment, AffiliateOffer[]>;
  trackingArea: Extract<TrackingArea, "home_diagnosis_offer" | "post_diagnosis_offer">;
  slotPrefix: string;
  id?: string;
  postSlug?: string;
  articleType?: string;
  categoryLabel?: string;
  className?: string;
};

export default function CostTypeDiagnosis({
  kicker = "30秒診断",
  title,
  body,
  offersBySegment,
  trackingArea,
  slotPrefix,
  id,
  postSlug,
  articleType,
  categoryLabel,
  className,
}: CostTypeDiagnosisProps) {
  const [activeSegment, setActiveSegment] = useState<OfferSegment>("balanced");
  const offers = offersBySegment[activeSegment] ?? [];
  const activeSegmentMeta = offerSegments.find(
    (segment) => segment.id === activeSegment,
  );

  return (
    <section
      id={id}
      className={`paper-panel reveal rounded-[1.75rem] px-6 py-7 sm:px-8 ${className ?? ""}`.trim()}
    >
      <p className="section-kicker">{kicker}</p>
      <h2 className="display-face mt-3 text-2xl font-semibold leading-tight text-[var(--ink)] sm:text-3xl">
        {title}
      </h2>
      <p className="mt-3 max-w-3xl text-sm leading-7 text-[var(--ink-muted)]">
        {body}
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {offerSegments.map((segment) => {
          const isActive = segment.id === activeSegment;

          return (
            <button
              key={segment.id}
              type="button"
              onClick={() => setActiveSegment(segment.id)}
              className={`rounded-full border px-4 py-2 text-sm font-bold transition ${
                isActive
                  ? "border-[rgba(39,70,58,0.35)] bg-[rgba(39,70,58,0.1)] text-[var(--forest)]"
                  : "border-[var(--line)] bg-[rgba(255,250,242,0.85)] text-[var(--ink-soft)]"
              }`}
            >
              {segment.label}
            </button>
          );
        })}
      </div>

      {activeSegmentMeta ? (
        <p className="mt-3 text-xs leading-6 text-[var(--ink-subtle)]">
          {activeSegmentMeta.helper}
        </p>
      ) : null}

      <div className="mt-5 grid gap-3 md:grid-cols-2">
        {offers.map((offer, index) => (
          <div
            key={`${activeSegment}-${offer.id}`}
            className="rounded-[1.25rem] border border-[var(--line)] bg-[rgba(255,250,242,0.78)] px-5 py-5"
          >
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-[var(--forest-soft)] px-2.5 py-1 text-[0.75rem] font-bold text-[var(--forest)]">
                {offer.tag}
              </span>
              <span className="pr-badge">PR</span>
            </div>
            <p className="mt-3 text-sm font-bold text-[var(--ink)]">{offer.name}</p>
            <p className="mt-2 text-xs leading-6 text-[var(--ink-muted)]">
              {offer.keyBenefit}
            </p>
            <TrackedLink
              href={offer.ctaHref}
              target="_blank"
              rel="noopener noreferrer nofollow sponsored"
              className="affiliate-cta-button affiliate-cta-button--accent mt-4 w-full text-sm"
              tracking={{
                area: trackingArea,
                slotId: `${slotPrefix}_${activeSegment}_${index + 1}`,
                label: offer.ctaLabel,
                offerId: offer.id,
                offerName: offer.name,
                postSlug,
                articleType,
                categoryLabel,
                variant: index === 0 ? "primary" : "secondary",
                funnelStep: "consider",
                segment: activeSegment,
                destination: offer.ctaHref,
              }}
            >
              {offer.ctaLabel}
              <span className="ml-2">&#x2192;</span>
            </TrackedLink>
          </div>
        ))}
      </div>

      <AffiliateComplianceNote className="mt-4" />
    </section>
  );
}
