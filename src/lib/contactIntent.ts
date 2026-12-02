/**
 * Hand-off between a page and the contact form.
 *
 * The estimator, the transition page, the pricing page and the Loi 16
 * checklist all send visitors to the same form. Each one encodes what it
 * already knows (topic, where the visitor came from, unit count, estimated
 * budget) in the query string so the form can pre-fill and the lead can be
 * attributed by source. Keep this module dependency-free: it is read by the
 * prerender script as well as the React app.
 */
export const CONTACT_TOPICS = ["general", "proposal", "planning", "demo", "communication"] as const;
export type ContactTopic = (typeof CONTACT_TOPICS)[number];

export const LEAD_SOURCES = ["estimator", "transition", "checklist", "pricing", "service"] as const;
export type LeadSource = (typeof LEAD_SOURCES)[number];

export interface ContactIntent {
  topic?: ContactTopic;
  source?: LeadSource;
  /** Residential units in the building, as entered in the estimator. */
  units?: number;
  /** Estimated monthly budget range, before taxes, from the published rates. */
  budgetLow?: number;
  budgetHigh?: number;
}

export const CONTACT_FORM_HASH = "contact-form";

function isTopic(value: string | null): value is ContactTopic {
  return value !== null && (CONTACT_TOPICS as readonly string[]).includes(value);
}

function isSource(value: string | null): value is LeadSource {
  return value !== null && (LEAD_SOURCES as readonly string[]).includes(value);
}

function positiveInt(value: string | null | undefined): number | undefined {
  if (!value) return undefined;
  const n = Number.parseInt(value, 10);
  return Number.isInteger(n) && n > 0 && n < 100000 ? n : undefined;
}

/** `/contact?topic=proposal&source=estimator&units=24&budget=792-864#contact-form`, with the /en prefix when needed. */
export function buildContactPath(locale: "fr" | "en", intent: ContactIntent = {}): string {
  const params = new URLSearchParams();
  if (intent.topic && intent.topic !== "general") params.set("topic", intent.topic);
  if (intent.source) params.set("source", intent.source);
  if (intent.units) params.set("units", String(intent.units));
  if (intent.budgetLow && intent.budgetHigh) params.set("budget", `${intent.budgetLow}-${intent.budgetHigh}`);
  const query = params.toString();
  return `${locale === "en" ? "/en" : ""}/contact${query ? `?${query}` : ""}#${CONTACT_FORM_HASH}`;
}

/** Reads a hand-off back from `location.search`. Unknown or malformed values are dropped, never trusted. */
export function parseContactIntent(search: string): ContactIntent {
  const params = new URLSearchParams(search);
  const intent: ContactIntent = {};
  const topic = params.get("topic");
  if (isTopic(topic)) intent.topic = topic;
  const source = params.get("source");
  if (isSource(source)) intent.source = source;
  const units = positiveInt(params.get("units"));
  if (units) intent.units = units;
  const [low, high] = (params.get("budget") ?? "").split("-");
  const budgetLow = positiveInt(low);
  const budgetHigh = positiveInt(high);
  if (budgetLow && budgetHigh && budgetHigh >= budgetLow) {
    intent.budgetLow = budgetLow;
    intent.budgetHigh = budgetHigh;
  }
  return intent;
}
