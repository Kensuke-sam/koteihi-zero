export const ATTRIBUTION_STORAGE_KEY = "koteihi_zero_attribution_v1";

export type StartFocus =
  | "utilities"
  | "internet"
  | "phone"
  | "card"
  | "investment";

export type CampaignAttribution = {
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmContent?: string;
  utmTerm?: string;
  referrerHost?: string;
  landingPath?: string;
  firstSeenAt?: string;
};

function sanitizeValue(value: string | null | undefined): string | undefined {
  const normalized = value?.trim();

  if (!normalized) {
    return undefined;
  }

  return normalized.slice(0, 180);
}

function getReferrerHost(referrer?: string): string | undefined {
  if (!referrer) {
    return undefined;
  }

  try {
    return new URL(referrer).host;
  } catch {
    return undefined;
  }
}

export function buildCampaignAttribution({
  searchParams,
  path,
  referrer,
}: {
  searchParams: URLSearchParams;
  path: string;
  referrer?: string;
}): CampaignAttribution {
  return {
    utmSource: sanitizeValue(searchParams.get("utm_source")),
    utmMedium: sanitizeValue(searchParams.get("utm_medium")),
    utmCampaign: sanitizeValue(searchParams.get("utm_campaign")),
    utmContent: sanitizeValue(searchParams.get("utm_content")),
    utmTerm: sanitizeValue(searchParams.get("utm_term")),
    referrerHost: sanitizeValue(getReferrerHost(referrer)),
    landingPath: sanitizeValue(path),
    firstSeenAt: new Date().toISOString(),
  };
}

export function hasAttribution(snapshot: CampaignAttribution): boolean {
  return Boolean(
    snapshot.utmSource ||
      snapshot.utmCampaign ||
      snapshot.utmContent ||
      snapshot.utmMedium ||
      snapshot.referrerHost,
  );
}

export function deriveStartFocus({
  focus,
  utmCampaign,
  utmContent,
}: {
  focus?: string;
  utmCampaign?: string;
  utmContent?: string;
}): StartFocus {
  const hint = [focus, utmCampaign, utmContent]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

  if (
    /denki|gas|utility|utilities|electric|kouetsu|kohnetsu|lifeline/.test(hint)
  ) {
    return "utilities";
  }

  if (/internet|wifi|wimax|hikari|net|router|tsushin/.test(hint)) {
    return "internet";
  }

  if (/phone|sim|mobile|smartphone|sumaho|kakuyasu/.test(hint)) {
    return "phone";
  }

  if (/card|credit|cleca|payment|epos/.test(hint)) {
    return "card";
  }

  if (/invest|kabu|fx|shoken|asset/.test(hint)) {
    return "investment";
  }

  return "utilities";
}
