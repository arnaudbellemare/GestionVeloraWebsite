/** Page revision dates are editorial facts, never build timestamps or file mtimes. */
// 2026-12-01: homepage estimator and FAQ now publish the $25 small-syndicate rate (FR/EN).
export const HOMEPAGE_DATE_MODIFIED = "2026-12-01";
// 3baa14b (2026-08-30): the published terms' explicit revision date.
export const TERMS_EFFECTIVE_DATE = "2026-08-30";
// 2026-12-01: small syndicates (6 to 12 units) can be quoted from $25/unit/month; tables and FAQ updated.
export const CONDO_PRICING_DATE_MODIFIED = "2026-12-01";
// 2026-12-01: published the condo manager transition plan page (FR/EN).
export const TRANSITION_DATE_MODIFIED = "2026-12-01";

type DatedPage = { slug: string; dateModified: string };

/** Unknown pages deliberately have no date. Article records own their dates. */
export function buildPageModifiedDates(
  posts: readonly DatedPage[],
  comparisons: readonly DatedPage[],
): Map<string, string> {
  const dates = new Map([
    ["/", HOMEPAGE_DATE_MODIFIED],
    ["/en/", HOMEPAGE_DATE_MODIFIED],
    ["/terms", TERMS_EFFECTIVE_DATE],
    ["/en/terms", TERMS_EFFECTIVE_DATE],
    ["/tarifs", CONDO_PRICING_DATE_MODIFIED],
    ["/en/tarifs", CONDO_PRICING_DATE_MODIFIED],
    ["/services/syndicat-copropriete", CONDO_PRICING_DATE_MODIFIED],
    ["/en/services/syndicat-copropriete", CONDO_PRICING_DATE_MODIFIED],
    ["/services/gestion-condo", CONDO_PRICING_DATE_MODIFIED],
    ["/en/services/gestion-condo", CONDO_PRICING_DATE_MODIFIED],
    ["/changer-de-gestionnaire-copropriete", TRANSITION_DATE_MODIFIED],
    ["/en/switching-condo-manager", TRANSITION_DATE_MODIFIED],
  ]);
  for (const [prefix, pages] of [["blog", posts], ["compare", comparisons]] as const) {
    for (const page of pages) {
      dates.set(`/${prefix}/${page.slug}`, page.dateModified);
      dates.set(`/en/${prefix}/${page.slug}`, page.dateModified);
    }
  }
  return dates;
}

export function formatContentDate(date: string, locale: "fr" | "en"): string {
  return new Intl.DateTimeFormat(locale === "fr" ? "fr-CA" : "en-CA", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T12:00:00Z`));
}
