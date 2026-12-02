import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { InternalLink } from "../components/InternalLink";
import { ScrollReveal } from "../components/ScrollReveal";
import { useLocale } from "../context/LocaleContext";
import { getTransitionContent } from "../data/transition";
import { useGoToContact } from "../hooks/useGoToContact";

/** Document metadata is handled by PageMeta and SchemaOrg, which read the same content module. */
export function TransitionPage() {
  const { t } = useTranslation();
  const { locale } = useLocale();
  const content = getTransitionContent(locale);
  const { contactHref, goToContact } = useGoToContact({ topic: "proposal", source: "transition" });

  const primaryButton =
    "inline-flex min-h-11 items-center justify-center rounded-full bg-neutral-950 px-6 py-2.5 text-center font-sans text-sm font-semibold leading-snug text-white transition-colors hover:bg-black dark:bg-white dark:text-black dark:hover:bg-white/90";
  const secondaryButton =
    "inline-flex min-h-11 items-center justify-center rounded-full border border-black/15 px-5 py-2.5 text-center font-sans text-sm font-medium leading-snug text-nd-primary transition-colors hover:border-black/40 dark:border-white/20 dark:hover:border-white/50";

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35 }}
      className="pt-24 lg:pt-32 pb-24 px-6 lg:px-16"
    >
      <div className="max-w-[90rem] mx-auto">
        <Breadcrumbs items={[{ label: t("breadcrumb.home"), to: "/" }, { label: content.breadcrumb }]} />

        <header className="mb-14 mt-8 grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-nd-secondary mb-4">{content.eyebrow}</p>
            <h1 className="font-playfair font-semibold text-[clamp(2.25rem,5vw,3.5rem)] leading-[1.08] tracking-[-0.02em] text-nd-display mb-5">
              {content.h1}
            </h1>
            <p className="font-sans text-base lg:text-lg text-nd-secondary max-w-[62ch] leading-relaxed">{content.lead}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={contactHref} onClick={goToContact} className={primaryButton}>
                {content.ctaPrimary}
              </a>
              <InternalLink to="/#calculateur" className={secondaryButton}>
                {content.ctaEstimator}
              </InternalLink>
            </div>
          </div>
          <dl className="grid gap-px overflow-hidden rounded-2xl border border-nd-border bg-nd-border sm:grid-cols-2">
            {content.facts.map((fact) => (
              <div key={fact.label} className="bg-nd-canvas p-5">
                <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-nd-secondary">{fact.label}</dt>
                <dd className="mt-2 font-sans text-sm font-medium leading-snug text-nd-display">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </header>

        <section id="transition-signals" aria-labelledby="transition-signals-title" className="mb-20 max-w-3xl">
          <ScrollReveal>
            <h2 id="transition-signals-title" className="font-sans font-semibold text-2xl lg:text-3xl text-nd-display tracking-[-0.015em]">
              {content.signalsHeading}
            </h2>
            <p className="font-sans text-nd-secondary mt-2">{content.signalsIntro}</p>
            <ul className="mt-6 space-y-3">
              {content.signals.map((signal) => (
                <li key={signal} className="flex items-start gap-3 font-sans text-base text-nd-primary leading-relaxed">
                  <span aria-hidden className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full bg-nd-primary" />
                  <span>{signal}</span>
                </li>
              ))}
            </ul>
          </ScrollReveal>
        </section>

        <section id="transition-plan" aria-labelledby="transition-plan-title" className="mb-20">
          <ScrollReveal className="mb-10 max-w-3xl">
            <h2 id="transition-plan-title" className="font-sans font-semibold text-2xl lg:text-3xl text-nd-display tracking-[-0.015em]">
              {content.planHeading}
            </h2>
            <p className="font-sans text-nd-secondary mt-2">{content.planIntro}</p>
          </ScrollReveal>
          <ol className="grid gap-6 lg:grid-cols-2">
            {content.milestones.map((milestone, i) => (
              <ScrollReveal key={milestone.id} delay={i * 0.06}>
                <li id={`transition-${milestone.id}`} className="h-full rounded-2xl border border-nd-border bg-nd-canvas p-7 lg:p-8 flex flex-col">
                  <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-nd-secondary">{milestone.when}</p>
                  <h3 className="mt-2 font-sans font-semibold text-xl text-nd-display">{milestone.title}</h3>
                  <ul className="mt-5 space-y-3 flex-1">
                    {milestone.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 font-sans text-sm text-nd-primary leading-relaxed">
                        <span aria-hidden className="mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full bg-nd-primary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-6 border-t border-nd-border pt-4 font-sans text-sm text-nd-secondary leading-relaxed">
                    {milestone.owner}
                  </p>
                </li>
              </ScrollReveal>
            ))}
          </ol>
        </section>

        <section id="transition-board" aria-labelledby="transition-board-title" className="mb-20 max-w-3xl">
          <ScrollReveal>
            <h2 id="transition-board-title" className="font-sans font-semibold text-2xl lg:text-3xl text-nd-display tracking-[-0.015em]">
              {content.boardHeading}
            </h2>
            <p className="font-sans text-nd-secondary mt-2">{content.boardIntro}</p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {content.boardItems.map((item) => (
                <li key={item} className="rounded-xl border border-nd-border bg-nd-surface p-4 font-sans text-sm text-nd-primary leading-relaxed">
                  {item}
                </li>
              ))}
            </ul>
          </ScrollReveal>
        </section>

        <section id="transition-faq" aria-labelledby="transition-faq-title" className="mb-20">
          <ScrollReveal className="mb-8">
            <h2 id="transition-faq-title" className="font-sans font-semibold text-2xl text-nd-display">
              {content.faqHeading}
            </h2>
          </ScrollReveal>
          <div className="max-w-2xl space-y-6">
            {content.faq.map((item, i) => (
              <ScrollReveal key={item.q} delay={i * 0.05}>
                <div className="border-b border-nd-border pb-6">
                  <h3 id={`transition-faq-item-${i + 1}`} className="font-sans font-medium text-nd-display mb-2">
                    {item.q}
                  </h3>
                  <p className="font-sans text-nd-secondary text-sm leading-relaxed">{item.a}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>

        <section id="transition-cta" aria-labelledby="transition-cta-title">
          <ScrollReveal>
            <div className="rounded-2xl border border-nd-primary/30 bg-nd-primary/[0.04] p-8 lg:p-10 max-w-3xl">
              <h2 id="transition-cta-title" className="font-sans font-semibold text-2xl text-nd-display mb-3">
                {content.ctaHeading}
              </h2>
              <p className="font-sans text-nd-secondary leading-relaxed mb-6">{content.ctaBody}</p>
              <div className="flex flex-wrap gap-3">
                <a href={contactHref} onClick={goToContact} className={primaryButton}>
                  {content.ctaPrimary}
                </a>
                <InternalLink to="/tarifs" className={secondaryButton}>
                  {content.ctaPricing}
                </InternalLink>
              </div>
              <p className="mt-6 font-sans text-xs text-nd-secondary">
                {content.updatedLabel} <time dateTime={content.dateModified}>{content.updatedDate}</time>.
              </p>
            </div>
          </ScrollReveal>
        </section>
      </div>
    </motion.div>
  );
}
