import { useTranslation } from "react-i18next";
import { ScrollReveal } from "./ScrollReveal";
import { useGoToContact } from "../hooks/useGoToContact";

/**
 * The practical next step after the Loi 16 checklist: a short board planning
 * session, requested through the contact form with the checklist as source.
 * The checklist itself stays free and ungated.
 */
export function BoardPlanningCta() {
  const { i18n } = useTranslation();
  const isEn = i18n.language.startsWith("en");
  const { contactHref, goToContact } = useGoToContact({ topic: "planning", source: "checklist" });

  return (
    <ScrollReveal>
      <aside
        id="board-planning-session"
        aria-labelledby="board-planning-heading"
        className="my-12 rounded-2xl border border-nd-primary/25 bg-nd-primary/[0.04] px-6 py-8 lg:px-8 lg:py-10"
      >
        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-nd-secondary mb-3">
          {isEn ? "Next step, optional" : "Prochaine étape, optionnelle"}
        </p>
        <h2 id="board-planning-heading" className="font-sans font-medium text-xl lg:text-2xl text-nd-display mb-3 leading-snug tracking-[-0.02em]">
          {isEn ? "A 30-minute board planning session" : "Une séance de planification du conseil de 30 minutes"}
        </h2>
        <p className="font-sans text-sm text-black/70 dark:text-white/70 leading-relaxed mb-6 max-w-[60ch]">
          {isEn
            ? "Bring the steps you could not tick. We go through the missing documents, who holds them and who on the board owns each follow-up. No obligation, and the checklist stays open without an email address."
            : "Apportez les étapes que vous n’avez pas pu cocher. Nous passons en revue les documents manquants, qui les détient et qui, au conseil, prend chaque suivi. Sans engagement, et la liste reste accessible sans courriel."}
        </p>
        <a
          href={contactHref}
          onClick={goToContact}
          className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-neutral-950 text-white font-sans font-semibold text-sm hover:bg-black dark:bg-white dark:text-neutral-950 min-h-[44px]"
        >
          {isEn ? "Request a planning session" : "Demander une séance de planification"}
        </a>
      </aside>
    </ScrollReveal>
  );
}
