import { useId, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { InternalLink } from "./InternalLink";
import { ScrollReveal } from "./ScrollReveal";
import { useGoToContact } from "../hooks/useGoToContact";
import { useLocale } from "../context/LocaleContext";
import {
  CONDO_BASE_RATE,
  CONDO_MIN_UNITS,
  CONDO_UPPER_RATE,
  SMALL_SYNDICATE_MAX_UNITS,
  SMALL_SYNDICATE_RATE,
  condoLowRate,
  getCondoPackageSummary,
} from "../data/condoPricing";
import { TRANSITION_PATHS } from "../data/transition";
import { trackEstimateHandoff } from "../lib/analytics";
import type { ContactIntent } from "../lib/contactIntent";

/** Published condo-management rates, per unit per month, before taxes (see /tarifs and src/data/condoPricing.ts). */
const BASE_RATE = CONDO_BASE_RATE;
const UPPER_RATE = CONDO_UPPER_RATE;
const MIN_UNITS = CONDO_MIN_UNITS;
const MAX_UNITS = 999;

const FEE_STUDY_PATH = "/blog/etude-frais-gestion-immobiliere-quebec-2026";

const rateCards = [
  { rate: SMALL_SYNDICATE_RATE, key: "small" },
  { rate: BASE_RATE, key: "base" },
  { rate: UPPER_RATE, key: "upper" },
] as const;

export function FeeCalculatorSection() {
  const { t } = useTranslation();
  const { locale } = useLocale();
  const inputId = useId();
  const [rawUnits, setRawUnits] = useState("");

  const money = useMemo(
    () =>
      new Intl.NumberFormat(locale === "fr" ? "fr-CA" : "en-CA", {
        style: "currency",
        currency: "CAD",
        maximumFractionDigits: 0,
      }),
    [locale],
  );
  const packages = useMemo(() => getCondoPackageSummary(locale), [locale]);

  const units = Number.parseInt(rawUnits, 10);
  const hasInput = rawUnits.trim() !== "" && Number.isFinite(units);
  const tooSmall = hasInput && units < MIN_UNITS;
  const valid = hasInput && units >= MIN_UNITS && units <= MAX_UNITS;

  const lowRate = valid ? condoLowRate(units) : BASE_RATE;
  const monthlyFrom = valid ? units * lowRate : 0;
  const monthlyTo = valid ? units * UPPER_RATE : 0;

  // A completed estimate travels with the visitor: the form opens on the
  // proposal topic with the unit count and budget already filled in.
  const intent: ContactIntent = valid
    ? { topic: "proposal", source: "estimator", units, budgetLow: monthlyFrom, budgetHigh: monthlyTo }
    : { topic: "proposal", source: "estimator" };
  const { contactHref, goToContact } = useGoToContact(intent);

  const handleProposalClick = (e: React.MouseEvent) => {
    if (valid) {
      trackEstimateHandoff({ units, estimated_budget_low: monthlyFrom, estimated_budget_high: monthlyTo });
    }
    goToContact(e);
  };

  return (
    <section
      id="calculateur"
      aria-labelledby="fee-calculator-title"
      className="py-24 lg:py-32 px-6 lg:px-16 bg-nd-canvas scroll-mt-24"
    >
      <div className="max-w-[90rem] mx-auto">
        <div className="grid gap-12 lg:gap-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] items-start">
          {/* Copy, rate cards and what the price covers */}
          <div>
            <ScrollReveal>
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-nd-secondary mb-4">
                {t("feeCalculator.eyebrow")}
              </p>
              <h2
                id="fee-calculator-title"
                className="font-sans font-medium text-3xl sm:text-4xl text-nd-display leading-[1.1] tracking-[-0.02em] mb-5"
              >
                {t("feeCalculator.title")}
              </h2>
              <p className="font-sans text-base lg:text-lg text-nd-secondary leading-relaxed max-w-[56ch]">
                {t("feeCalculator.lead")}
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.05}>
              <div className="mt-8 border-y border-nd-border">
                <dl className="divide-y divide-nd-border">
                  {rateCards.map((card) => (
                    <div key={card.key} className="flex items-center justify-between gap-6 py-4">
                      <dt className="font-sans text-sm leading-snug text-nd-secondary">
                        {t(`feeCalculator.rates.${card.key}`, { max: SMALL_SYNDICATE_MAX_UNITS })}
                      </dt>
                      <dd className="shrink-0 font-stat-numeral text-2xl font-semibold leading-none tracking-[-0.02em] text-nd-display sm:text-3xl">
                        {money.format(card.rate)}
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="pb-4 pt-3 font-sans text-xs leading-relaxed text-nd-secondary">
                  {t("feeCalculator.perUnit")}
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div id="fee-calculator-packages" aria-labelledby="fee-calculator-packages-title" className="mt-8">
                <h3
                  id="fee-calculator-packages-title"
                  className="font-mono text-[10px] uppercase tracking-[0.1em] text-nd-secondary mb-3"
                >
                  {packages.heading}
                </h3>
                <dl className="grid gap-4 sm:grid-cols-3">
                  {packages.groups.map((group) => (
                    <div
                      key={group.id}
                      className={`rounded-xl border p-4 ${
                        group.id === "included"
                          ? "border-nd-primary/30 bg-nd-primary/[0.04]"
                          : "border-nd-border bg-white/40 dark:bg-white/[0.03]"
                      }`}
                    >
                      <dt className="font-sans text-sm font-semibold text-nd-display leading-snug">{group.heading}</dt>
                      {group.items.map((item) => (
                        <dd key={item} className="mt-2 flex items-start gap-2 font-sans text-[13px] leading-snug text-nd-primary">
                          <span aria-hidden className="mt-[6px] h-1.5 w-1.5 shrink-0 rounded-full bg-nd-primary" />
                          <span>{item}</span>
                        </dd>
                      ))}
                    </div>
                  ))}
                </dl>
                <p className="font-sans text-xs text-nd-secondary mt-4 leading-relaxed">
                  {packages.note}{" "}
                  <InternalLink to="/tarifs" className="underline underline-offset-2 text-nd-primary hover:text-nd-display">
                    {t("feeCalculator.fullGridLink")}
                  </InternalLink>
                  .
                </p>
              </div>
            </ScrollReveal>
          </div>

          {/* Calculator */}
          <ScrollReveal delay={0.1}>
            <div className="rounded-2xl border border-nd-border bg-white dark:bg-white/5 p-6 sm:p-8 lg:p-10 shadow-sm">
              <label htmlFor={inputId} className="block font-mono text-[11px] uppercase tracking-[0.12em] text-nd-secondary mb-2">
                {t("feeCalculator.inputLabel")}
              </label>
              <p className="font-sans text-sm text-nd-secondary mb-4">{t("feeCalculator.inputHelp")}</p>
              <input
                id={inputId}
                type="number"
                inputMode="numeric"
                min={MIN_UNITS}
                max={MAX_UNITS}
                step={1}
                value={rawUnits}
                onChange={(e) => setRawUnits(e.target.value)}
                placeholder={t("feeCalculator.inputPlaceholder")}
                aria-describedby={`${inputId}-result`}
                className="w-full rounded-xl border border-black/15 dark:border-white/15 bg-white dark:bg-white/5 px-5 py-4 font-stat-numeral text-2xl sm:text-3xl text-nd-display placeholder:text-black/30 dark:placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-nd-primary/40"
              />

              <div
                id={`${inputId}-result`}
                aria-live="polite"
                className="mt-7 pt-7 border-t border-nd-border min-h-[7.5rem]"
              >
                {valid ? (
                  <>
                    <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-nd-secondary mb-2">
                      {t("feeCalculator.resultLabel", { units })}
                    </p>
                    <p className="font-stat-numeral font-semibold text-4xl sm:text-5xl text-nd-display leading-none tracking-[-0.02em]">
                      {money.format(monthlyFrom)}
                      <span className="font-sans font-normal text-base text-nd-secondary tracking-normal">
                        {" "}
                        {t("feeCalculator.perMonth")}
                      </span>
                    </p>
                    <p className="font-sans text-sm text-nd-secondary mt-3 leading-relaxed">
                      {units <= SMALL_SYNDICATE_MAX_UNITS && `${t("feeCalculator.smallNote", { max: SMALL_SYNDICATE_MAX_UNITS })} `}
                      {t("feeCalculator.rangeLine", {
                        from: money.format(monthlyFrom),
                        to: money.format(monthlyTo),
                        rateFrom: money.format(lowRate),
                        rateTo: money.format(UPPER_RATE),
                      })}
                    </p>
                    <p className="font-sans text-sm text-nd-secondary mt-1">
                      {t("feeCalculator.annualLine", {
                        from: money.format(monthlyFrom * 12),
                        to: money.format(monthlyTo * 12),
                      })}
                    </p>
                  </>
                ) : tooSmall ? (
                  <p className="font-sans text-sm text-nd-primary leading-relaxed">
                    {t("feeCalculator.tooSmall", { min: MIN_UNITS })}
                  </p>
                ) : (
                  <p className="font-sans text-sm text-nd-secondary leading-relaxed">{t("feeCalculator.emptyState")}</p>
                )}
              </div>

              <div className="mt-7 flex flex-wrap items-start gap-3">
                <a
                  href={contactHref}
                  onClick={handleProposalClick}
                  data-toolname="request-condo-proposal"
                  data-tooldescription="Open the proposal request with this estimate filled in"
                  className="inline-flex min-h-11 items-center justify-center rounded-full bg-neutral-950 px-4 py-2.5 text-center font-sans text-sm font-semibold leading-snug text-white transition-colors hover:bg-black dark:bg-white dark:text-black dark:hover:bg-white/90"
                >
                  {valid ? t("feeCalculator.ctaQuoteWithEstimate") : t("feeCalculator.ctaQuote")}
                </a>
                <InternalLink
                  to={FEE_STUDY_PATH}
                  className="inline-flex min-h-11 items-center justify-center rounded-full border border-black/15 px-4 py-2.5 text-center font-sans text-sm font-medium leading-snug text-nd-primary transition-colors hover:border-black/40 dark:border-white/20 dark:hover:border-white/50"
                >
                  {t("feeCalculator.ctaCompare")}
                </InternalLink>
              </div>
              <p className="font-sans text-xs text-nd-secondary mt-4">
                {valid ? t("feeCalculator.handoffNote") : t("feeCalculator.disclaimer")}
              </p>
              <p className="font-sans text-sm text-nd-secondary mt-5 pt-5 border-t border-nd-border">
                {t("feeCalculator.switchingPrompt")}{" "}
                <InternalLink
                  to={TRANSITION_PATHS.fr}
                  className="underline underline-offset-2 text-nd-primary hover:text-nd-display"
                >
                  {t("feeCalculator.switchingLink")}
                </InternalLink>
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
