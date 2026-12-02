import { CONDO_PRICING_DATE_MODIFIED, formatContentDate } from "./pageDates";

/**
 * Verified against the live /tarifs and /services/syndicat-copropriete pages
 * (FR/EN), 2026-11-29. Rates: CAD 33–36/unit/month before tax, minimum 6 units.
 * 2026-12-01, owner instruction: small syndicates of 6 to 12 units can be
 * quoted from CAD 25/unit/month (Essential plan). SMALL_SYNDICATE_MAX_UNITS and
 * SMALL_SYNDICATE_RATE carry that floor into every table and the estimator.
 * Size totals are arithmetic examples, never a new size-based price schedule.
 * Package prices and third-party fee gaps remain explicit instead of invented.
 */
/** Published rates, per unit per month, before taxes. */
export const CONDO_BASE_RATE = 33;
export const CONDO_UPPER_RATE = 36;
export const CONDO_MIN_UNITS = 6;
/** Small syndicates (6 to 12 units) can be quoted from this floor on the Essential plan. */
export const SMALL_SYNDICATE_RATE = 25;
export const SMALL_SYNDICATE_MAX_UNITS = 12;

/** Lowest published per-unit rate for a building of this size. */
export function condoLowRate(units: number): number {
  return units <= SMALL_SYNDICATE_MAX_UNITS ? SMALL_SYNDICATE_RATE : CONDO_BASE_RATE;
}

export interface CondoPricingTable {
  id: string;
  caption: string;
  columns: [string, string, string];
  rows: [string, string, string][];
}

export interface CondoPackageGroup {
  id: "included" | "varies" | "separate";
  heading: string;
  items: string[];
}

/**
 * Compact reading of the scope table for the estimator: what every quoted
 * mandate includes, what changes with the package, and what is billed apart.
 * Same published facts as `getCondoPricingTables`, nothing added.
 */
export function getCondoPackageSummary(locale: "fr" | "en"): {
  heading: string;
  note: string;
  groups: CondoPackageGroup[];
} {
  const isEn = locale === "en";
  return {
    heading: isEn ? "What the quoted price covers" : "Ce que couvre le tarif",
    note: isEn
      ? "Essential and Standard publish the same $33–$36 range; small syndicates of 6 to 12 units can be quoted from $25 on Essential; Premium is custom. The written quote confirms the package and its limits."
      : "Essentiel et Standard affichent la même fourchette de 33 $ à 36 $; les petits syndicats de 6 à 12 unités peuvent être tarifés dès 25 $ au forfait Essentiel; Premium est sur mesure. La soumission écrite confirme le forfait et ses limites.",
    groups: isEn
      ? [
          {
            id: "included",
            heading: "Included in every mandate",
            items: [
              "Management software",
              "Onboarding, file transfer and portal setup in the first month, no setup fee",
              "Annual general meeting and monthly financial reports",
              "Maintenance request tracking and email support",
            ],
          },
          {
            id: "varies",
            heading: "Varies by package",
            items: [
              "Reserve fund management and major work coordination (Standard, Premium)",
              "Owner portal and 24/7 emergency line (Standard, Premium)",
              "Dedicated manager and custom reporting (Premium, custom pricing)",
            ],
          },
          {
            id: "separate",
            heading: "Paid separately by the syndicate",
            items: [
              "Contractor invoices for maintenance and repairs, without markup",
              "External professionals such as reserve fund studies and legal advice; coverage confirmed in the quote",
            ],
          },
        ]
      : [
          {
            id: "included",
            heading: "Inclus dans chaque mandat",
            items: [
              "Logiciel de gestion",
              "Intégration, transfert des dossiers et configuration du portail le premier mois, sans frais de démarrage",
              "Assemblée générale annuelle et rapports financiers mensuels",
              "Suivi des demandes de maintenance et support courriel",
            ],
          },
          {
            id: "varies",
            heading: "Selon le forfait",
            items: [
              "Fonds de prévoyance et coordination des travaux majeurs (Standard, Premium)",
              "Portail des copropriétaires et ligne d’urgence 24/7 (Standard, Premium)",
              "Gestionnaire dédié et rapports personnalisés (Premium, sur mesure)",
            ],
          },
          {
            id: "separate",
            heading: "Payé séparément par le syndicat",
            items: [
              "Factures des entrepreneurs pour l’entretien et les réparations, sans majoration",
              "Professionnels externes, comme l’étude du fonds de prévoyance et les avis juridiques; prise en charge à confirmer dans la soumission",
            ],
          },
        ],
  };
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
    rows: [6, 12, 20, 50, 100].map((units) => [
      String(units),
      range(condoLowRate(units), CONDO_UPPER_RATE),
      range(units * condoLowRate(units), units * CONDO_UPPER_RATE),
    ]),
  };
  const scopeTable: CondoPricingTable = {
    id: "condo-included-extra",
    caption: isEn ? "Included services and separate costs" : "Services inclus et coûts séparés",
    columns: isEn
      ? ["Item", "Published inclusion", "Separate cost or limit to confirm"]
      : ["Poste", "Inclusion publiée", "Coût séparé ou limite à confirmer"],
    rows: isEn ? [
      ["Onboarding, file transfer and portal setup", "Included in the first month.", "No additional setup fee."],
      ["Management software", "Included in the published rate ($25 to $36 depending on size and mandate).", "The written quote confirms the service scope."],
      ["AGM, monthly financial reports, maintenance request tracking and email support", "Essential, Standard and Premium.", "Contractor work itself is paid separately."],
      ["Reserve fund management, major work coordination, integrations, owner portal and emergency line", "Listed under Standard; also included in Premium.", "Confirm scope and limits; no additional coordination fee schedule is published."],
      ["Dedicated manager and custom reporting", "Listed under Premium, with custom pricing.", "Premium: amount not published."],
      ["Contractor invoices for maintenance and repairs", "Coordination according to the selected plan.", "Paid by the building or board, without markup. Amount depends on the work."],
      ["Reserve studies and legal advice", "Listed as Premium services.", "Coverage of external professional fees is not specified; confirm in the quote."],
    ] : [
      ["Intégration, transfert de dossiers et configuration du portail", "Inclus dans le premier mois.", "Sans frais de démarrage supplémentaires."],
      ["Logiciel de gestion", "Inclus dans le tarif publié (25 $ à 36 $ selon la taille et le mandat).", "La soumission précise le périmètre du mandat."],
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
      ? "The published range is $33–$36 per unit per month, before taxes, for buildings of 6 units or more. Small syndicates of 6 to 12 units can be quoted from $25 per unit per month on the Essential plan. Management software is included. The final quote depends on the mandate."
      : "La fourchette publiée est de 33 $ à 36 $ par unité par mois, avant taxes, pour les immeubles de 6 unités et plus. Les petits syndicats de 6 à 12 unités peuvent être tarifés dès 25 $ par unité par mois au forfait Essentiel. Le logiciel de gestion est inclus. Le devis final dépend du mandat.",
    exampleNote: isEn
      ? "These are calculated examples using the published range, not size-based rate bands or a binding quote. Premium mandates have custom pricing."
      : "Ce sont des exemples calculés avec la fourchette publiée, et non des tarifs par tranche ni une soumission ferme. Les mandats Premium sont sur mesure.",
    sizeTable,
    scopeTable,
    notesHeading: isEn ? "What your written quote must confirm" : "À préciser dans votre soumission",
    notes: isEn ? [
      "Essential and Standard publish the same range of $33–$36; for small syndicates of 6 to 12 units, Essential can go down to $25 per unit per month depending on the mandate. Confirm the exact plan and rate.",
      "Premium: amount not published. No separate rate is published for buildings below the 6-unit minimum.",
      "Any additional coordination charges and coverage of external professional fees: no amounts are published on these pages.",
    ] : [
      "Essentiel et Standard affichent la même fourchette de 33 $ à 36 $; pour les petits syndicats de 6 à 12 unités, Essentiel peut descendre à 25 $ par unité par mois selon le mandat. Faites préciser le forfait et le tarif exact.",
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
