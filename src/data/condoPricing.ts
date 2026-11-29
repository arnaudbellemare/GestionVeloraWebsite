import { CONDO_PRICING_DATE_MODIFIED, formatContentDate } from "./pageDates";

/**
 * Verified against the live /tarifs and /services/syndicat-copropriete pages
 * (FR/EN), 2026-11-29. Rates: CAD 33–36/unit/month before tax, minimum 6 units.
 * Size totals are arithmetic examples, never a new size-based price schedule.
 * Package prices and third-party fee gaps remain explicit instead of invented.
 */
export interface CondoPricingTable {
  id: string;
  caption: string;
  columns: [string, string, string];
  rows: [string, string, string][];
}

export function getCondoPricingTables(locale: "fr" | "en") {
  const isEn = locale === "en";
  const money = new Intl.NumberFormat(isEn ? "en-CA" : "fr-CA", {
    style: "currency", currency: "CAD", maximumFractionDigits: 0,
  });
  const range = (low: number, high: number) => `${money.format(low)} ${isEn ? "to" : "à"} ${money.format(high)}`;
  const sizeTable: CondoPricingTable = {
    id: "condo-size-pricing",
    caption: isEn ? "Monthly budget examples by building size" : "Exemples de budget mensuel selon la taille",
    columns: isEn
      ? ["Units", "Per unit / month (CAD)", "Monthly example, before taxes (CAD)"]
      : ["Unités", "Par unité / mois (CAD)", "Exemple mensuel, avant taxes (CAD)"],
    rows: [6, 12, 20, 50, 100].map((units) => [String(units), range(33, 36), range(units * 33, units * 36)]),
  };
  const scopeTable: CondoPricingTable = {
    id: "condo-included-extra",
    caption: isEn ? "Included services and separate costs" : "Services inclus et coûts séparés",
    columns: isEn
      ? ["Item", "Published inclusion", "Separate cost or limit to confirm"]
      : ["Poste", "Inclusion publiée", "Coût séparé ou limite à confirmer"],
    rows: isEn ? [
      ["Onboarding, file transfer and portal setup", "Included in the first month.", "No additional setup fee."],
      ["Management software", "Included in the published $33–$36 range.", "The written quote confirms the service scope."],
      ["AGM, monthly financial reports, maintenance request tracking and email support", "Essential, Standard and Premium.", "Contractor work itself is paid separately."],
      ["Reserve fund management, major work coordination, integrations, owner portal and emergency line", "Listed under Standard; also included in Premium.", "Confirm scope and limits; no additional coordination fee schedule is published."],
      ["Dedicated manager and custom reporting", "Listed under Premium, with custom pricing.", "Premium: amount not published."],
      ["Contractor invoices for maintenance and repairs", "Coordination according to the selected plan.", "Paid by the building or board, without markup. Amount depends on the work."],
      ["Reserve studies and legal advice", "Listed as Premium services.", "Coverage of external professional fees is not specified; confirm in the quote."],
    ] : [
      ["Intégration, transfert de dossiers et configuration du portail", "Inclus dans le premier mois.", "Sans frais de démarrage supplémentaires."],
      ["Logiciel de gestion", "Inclus dans la fourchette publiée de 33 $ à 36 $.", "La soumission précise le périmètre du mandat."],
      ["AGA, rapports financiers mensuels, suivi des demandes de maintenance et support courriel", "Essentiel, Standard et Premium.", "Les travaux des entrepreneurs sont payés séparément."],
      ["Fonds de prévoyance, coordination des travaux majeurs, intégrations, portail et ligne urgence", "Publiés dans Standard; aussi inclus dans Premium.", "Périmètre et limites à confirmer; aucun barème de frais additionnels de coordination publié."],
      ["Gestionnaire dédié et rapports personnalisés", "Publiés dans Premium, sur mesure.", "Premium : montant non publié."],
      ["Factures des entrepreneurs pour maintenance et réparations", "Coordination selon le forfait retenu.", "Payées par l’immeuble ou le syndicat, sans majoration. Montant selon les travaux."],
      ["Études du fonds de prévoyance et avis juridiques", "Mentionnés dans les services Premium.", "La prise en charge des honoraires de professionnels externes est à confirmer dans la soumission."],
    ],
  };
  return {
    heading: isEn ? "Understand your condo management budget" : "Comprendre votre budget de gestion de copropriété",
    intro: isEn
      ? "The published range is $33–$36 per unit per month, before taxes, for buildings of 6 units or more. Management software is included. The final quote depends on the mandate."
      : "La fourchette publiée est de 33 $ à 36 $ par unité par mois, avant taxes, pour les immeubles de 6 unités et plus. Le logiciel de gestion est inclus. Le devis final dépend du mandat.",
    exampleNote: isEn
      ? "These are calculated examples using the published range, not size-based rate bands or a binding quote. Premium mandates have custom pricing."
      : "Ce sont des exemples calculés avec la fourchette publiée, et non des tarifs par tranche ni une soumission ferme. Les mandats Premium sont sur mesure.",
    sizeTable,
    scopeTable,
    notesHeading: isEn ? "What your written quote must confirm" : "À préciser dans votre soumission",
    notes: isEn ? [
      "Essential and Standard publish the same range of $33–$36. No separate price difference is published on these pages; confirm the exact plan and rate.",
      "Premium: amount not published. No separate rate is published for buildings below the 6-unit minimum.",
      "Any additional coordination charges and coverage of external professional fees: no amounts are published on these pages.",
    ] : [
      "Essentiel et Standard affichent la même fourchette de 33 $ à 36 $. Aucun écart de prix distinct n’est publié sur ces pages; faites préciser le forfait et le tarif exact.",
      "Premium : montant non publié. Aucun tarif distinct n’est publié pour les immeubles sous le minimum de 6 unités.",
      "Les frais additionnels éventuels de coordination et la prise en charge des honoraires de professionnels externes : aucun montant publié sur ces pages.",
    ],
    dateModified: CONDO_PRICING_DATE_MODIFIED,
    updatedLabel: isEn ? "Updated" : "Mis à jour le",
    updatedDate: formatContentDate(CONDO_PRICING_DATE_MODIFIED, locale),
    sourcesLabel: isEn ? "Published sources:" : "Sources publiées :",
    sources: [
      { href: isEn ? "/en/tarifs" : "/tarifs", label: isEn ? "Pricing and plan inclusions" : "Tarifs et inclusions des forfaits" },
      { href: isEn ? "/en/services/syndicat-copropriete" : "/services/syndicat-copropriete", label: isEn ? "Condo service FAQ" : "FAQ du service de copropriété" },
    ],
  };
}
