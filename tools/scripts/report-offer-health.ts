import { affiliateOffers, getOfferRevenueScore } from "@/lib/offers";

const LOW_APPROVAL_THRESHOLD = 0.55;

function formatPercent(value: number) {
  return `${(value * 100).toFixed(1)}%`;
}

function formatYen(value: number) {
  return `${Math.round(value).toLocaleString("ja-JP")}円`;
}

const activeOffers = affiliateOffers.filter((offer) => offer.status === "active");
const pausedOrEndedOffers = affiliateOffers.filter(
  (offer) => offer.status !== "active",
);
const lowApprovalOffers = activeOffers.filter(
  (offer) => offer.approvalRate < LOW_APPROVAL_THRESHOLD,
);
const scoredOffers = [...activeOffers]
  .map((offer) => ({
    ...offer,
    score: getOfferRevenueScore(offer),
  }))
  .sort((a, b) => b.score - a.score);

console.log("=== Offer Health Weekly Report ===");
console.log(`active: ${activeOffers.length}`);
console.log(`paused_or_ended: ${pausedOrEndedOffers.length}`);
console.log(`low_approval(<${formatPercent(LOW_APPROVAL_THRESHOLD)}): ${lowApprovalOffers.length}`);
console.log("");

if (pausedOrEndedOffers.length > 0) {
  console.log("[解除・停止案件]");
  pausedOrEndedOffers.forEach((offer) => {
    console.log(`- ${offer.id} (${offer.status}) / 最終確認: ${offer.lastCheckedAt}`);
  });
  console.log("");
}

if (lowApprovalOffers.length > 0) {
  console.log("[低確定率案件]");
  lowApprovalOffers.forEach((offer) => {
    console.log(
      `- ${offer.id}: 確定率 ${formatPercent(offer.approvalRate)} / EPC ${formatYen(offer.epc)}`,
    );
  });
  console.log("");
}

console.log("[推奨差し替え候補 TOP 10]");
scoredOffers.slice(0, 10).forEach((offer, index) => {
  console.log(
    `${index + 1}. ${offer.id} | score=${offer.score.toFixed(2)} | EPC=${formatYen(offer.epc)} | 確定率=${formatPercent(offer.approvalRate)} | 報酬=${offer.annualValue}`,
  );
});
