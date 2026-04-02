const SITE_TIMEZONE_OFFSET = "+09:00";

export function parseSiteDate(date: string): Date {
  return new Date(`${date}T00:00:00.000${SITE_TIMEZONE_OFFSET}`);
}
