/**
 * Copy for the "switching condo managers" page. Shared by TransitionPage.tsx
 * and scripts/prerender.ts so the served HTML matches the hydrated page.
 *
 * Every figure here is already published elsewhere on the site: the 60-day
 * typical transition, onboarding included in the first month with no setup
 * fee, the usual 30–90 day notice found in management contracts, and the
 * $33–$36 per unit per month range (see src/data/pricing.ts and the condo
 * service FAQ). Milestones describe work Gestion Velora actually does during
 * a takeover; they are not a guaranteed calendar.
 */
import { formatContentDate, TRANSITION_DATE_MODIFIED } from "./pageDates";

export const TRANSITION_PATHS = {
  fr: "/changer-de-gestionnaire-copropriete",
  en: "/en/switching-condo-manager",
} as const;

export interface TransitionMilestone {
  id: string;
  title: string;
  when: string;
  items: string[];
  owner: string;
}

export interface TransitionContent {
  metaTitle: string;
  metaDescription: string;
  breadcrumb: string;
  eyebrow: string;
  h1: string;
  lead: string;
  facts: { label: string; value: string }[];
  signalsHeading: string;
  signalsIntro: string;
  signals: string[];
  planHeading: string;
  planIntro: string;
  milestones: TransitionMilestone[];
  boardHeading: string;
  boardIntro: string;
  boardItems: string[];
  faqHeading: string;
  faq: { q: string; a: string }[];
  ctaHeading: string;
  ctaBody: string;
  ctaPrimary: string;
  ctaEstimator: string;
  ctaPricing: string;
  updatedLabel: string;
  updatedDate: string;
  dateModified: string;
}

const FR: TransitionContent = {
  metaTitle: "Changer de gestionnaire de copropriété | Gestion Velora",
  metaDescription:
    "Plan de transition en 60 jours pour changer de gestionnaire de copropriété à Montréal : transfert des documents, rapprochement comptable, communication aux copropriétaires, responsabilités nommées. Sans frais de démarrage.",
  breadcrumb: "Changer de gestionnaire",
  eyebrow: "Transition de mandat",
  h1: "Changer de gestionnaire de copropriété sans interruption de service",
  lead:
    "Un conseil hésite rarement par manque d’options : il hésite parce qu’un changement de gestionnaire semble risqué. Voici comment Gestion Velora reprend un mandat existant, ce que nous faisons à chaque étape et ce que le conseil doit fournir.",
  facts: [
    { label: "Durée habituelle", value: "60 jours" },
    { label: "Frais de démarrage", value: "Aucun : intégration, transfert des dossiers et portail inclus le premier mois" },
    { label: "Préavis au gestionnaire actuel", value: "Selon votre contrat, généralement 30 à 90 jours" },
    { label: "Tarif", value: "Dès 25 $ par unité par mois pour 6 à 12 unités, 33 $ à 36 $ au-delà, avant taxes, logiciel inclus" },
  ],
  signalsHeading: "Quand un conseil envisage de changer",
  signalsIntro:
    "Les motifs qui nous sont le plus souvent décrits au premier appel. Un seul suffit rarement; plusieurs ensemble justifient de comparer.",
  signals: [
    "Les rapports financiers mensuels arrivent en retard ou ne sont pas lisibles par le conseil.",
    "Les demandes des copropriétaires restent sans réponse ou sans suivi écrit.",
    "Les frais réellement facturés ne correspondent pas au contrat ou s’empilent sans explication.",
    "Le carnet d’entretien et l’étude du fonds de prévoyance (Loi 16) n’ont pas de responsable ni d’échéancier.",
    "Le conseil ne sait pas où se trouvent la déclaration de copropriété, les contrats et les polices d’assurance.",
  ],
  planHeading: "Le plan de transition en quatre volets",
  planIntro:
    "Les quatre volets avancent en parallèle à partir de la signature du mandat. Chaque volet a un responsable nommé dans la proposition écrite et une liste de contrôle que le conseil peut suivre.",
  milestones: [
    {
      id: "documents",
      title: "1. Transfert des documents",
      when: "Avant la date d’effet et pendant le premier mois",
      items: [
        "Résolution du conseil et avis de fin de contrat au gestionnaire actuel, selon la clause de préavis de votre contrat.",
        "Inventaire du registre du syndicat (Code civil, art. 1070) : déclaration de copropriété et modifications, procès-verbaux et résolutions, états financiers et budgets, contrats et garanties, polices d’assurance, plans, carnet d’entretien et étude du fonds de prévoyance s’ils existent.",
        "Liste écrite des documents manquants, avec la personne qui les détient et la date de relance.",
        "Dépôt des documents reçus dans le portail du syndicat, consultable par le conseil.",
      ],
      owner: "Gestion Velora dresse l’inventaire et fait les relances; le conseil signe l’avis; le gestionnaire sortant remet les dossiers.",
    },
    {
      id: "accounting",
      title: "2. Rapprochement comptable",
      when: "Premier mois",
      items: [
        "Soldes d’ouverture du fonds d’administration et du fonds de prévoyance, rapprochés aux relevés bancaires.",
        "Charges communes à recevoir par unité, arrérages et ententes de paiement en cours.",
        "Factures de fournisseurs à payer, contrats récurrents et prélèvements à transférer.",
        "Signataires des comptes bancaires et instructions de paiement mises à jour, puis premier rapport financier mensuel au conseil à la fin du premier mois complet.",
      ],
      owner: "Gestion Velora prépare le rapprochement; le trésorier ou la trésorière du conseil le valide.",
    },
    {
      id: "owners",
      title: "3. Communication aux copropriétaires",
      when: "Avant la date d’effet, puis les premières semaines",
      items: [
        "Avis aux copropriétaires annonçant le changement, la date d’effet et les nouveaux canaux de contact.",
        "Invitations au portail des copropriétaires et instructions de paiement des charges communes.",
        "Rappel de la marche à suivre pour les demandes d’entretien et, selon le forfait, la ligne d’urgence 24/7.",
        "Un point de contact nommé pour les copropriétaires dès le premier jour.",
      ],
      owner: "Gestion Velora rédige les communications; le conseil approuve le texte avant envoi.",
    },
    {
      id: "roles",
      title: "4. Responsabilités nommées",
      when: "Pendant toute la transition",
      items: [
        "Un gestionnaire responsable chez Gestion Velora, nommé dans la proposition écrite.",
        "Un répondant au conseil, habituellement la présidence ou la trésorerie, pour les décisions et les signatures.",
        "Le contact du gestionnaire sortant pour la remise des dossiers.",
        "Les décisions du syndicat restent celles du conseil; le gestionnaire exécute le mandat convenu et rend compte.",
      ],
      owner: "Chaque rôle est écrit dans la proposition; personne ne cherche qui fait quoi.",
    },
  ],
  boardHeading: "Ce que le conseil fournit",
  boardIntro:
    "Plus ces éléments arrivent tôt, plus la transition est courte. Rien n’a besoin d’être parfait : les documents manquants sont simplement inscrits à la liste de relance.",
  boardItems: [
    "Le contrat de gestion actuel, pour la clause de préavis et la date de fin.",
    "La déclaration de copropriété et ses modifications.",
    "Les derniers états financiers, le budget en cours et les soldes des fonds.",
    "La liste des copropriétaires avec leurs unités et coordonnées.",
    "Les dossiers en cours : travaux, réclamations d’assurance, litiges, arrérages.",
    "Après la signature du mandat, les signataires et l’accès aux comptes bancaires du syndicat.",
  ],
  faqHeading: "Questions fréquentes sur le changement de gestionnaire",
  faq: [
    {
      q: "Y a-t-il des frais de démarrage pour changer de gestionnaire ?",
      a: "Non. L’intégration, le transfert de dossiers et la configuration du portail sont inclus dans le premier mois, sans frais supplémentaires. La plupart des mandats sont des ententes de 12 mois, renouvelables annuellement.",
    },
    {
      q: "Combien de temps prend un changement de gestionnaire de copropriété ?",
      a: "Une transition prend généralement 60 jours, le temps de transférer les dossiers du syndicat et de configurer le portail. Le délai dépend surtout du préavis prévu à votre contrat actuel et de la rapidité de la remise des documents.",
    },
    {
      q: "Peut-on changer de gestionnaire en cours d’année ?",
      a: "Oui. Un syndicat de copropriété peut résilier son contrat de gestion selon les clauses prévues, généralement avec un préavis de 30 à 90 jours. Gestion Velora reprend les dossiers, le registre et les contrats existants pour assurer la continuité du service.",
    },
    {
      q: "Que se passe-t-il si des documents manquent ?",
      a: "Nous les inscrivons sur une liste écrite avec la personne qui les détient et nous faisons les relances. Le registre du syndicat (Code civil, art. 1070) appartient au syndicat, pas au gestionnaire. Le conseil conserve ses responsabilités; nous l’aidons à les documenter.",
    },
    {
      q: "Les copropriétaires doivent-ils refaire quelque chose ?",
      a: "Ils reçoivent un avis de changement, une invitation au portail et les nouvelles instructions de paiement des charges communes. Leurs obligations ne changent pas; seul l’interlocuteur change.",
    },
  ],
  ctaHeading: "Demander un plan de transition pour votre immeuble",
  ctaBody:
    "Indiquez le nombre d’unités, la ville, votre rôle au conseil et la date de début souhaitée. Nous revenons vers vous pour une rencontre de 30 minutes avec le conseil, puis la proposition écrite nomme les responsables de chaque volet.",
  ctaPrimary: "Demander un plan de transition",
  ctaEstimator: "Estimer le tarif mensuel",
  ctaPricing: "Voir les tarifs et les inclusions",
  updatedLabel: "Mis à jour le",
  updatedDate: formatContentDate(TRANSITION_DATE_MODIFIED, "fr"),
  dateModified: TRANSITION_DATE_MODIFIED,
};

const EN: TransitionContent = {
  metaTitle: "Switching Condo Managers in Montreal | Gestion Velora",
  metaDescription:
    "A 60-day transition plan for switching condo managers in Montreal: document handover, accounting reconciliation, owner communications and named responsibilities. No setup fee.",
  breadcrumb: "Switching managers",
  eyebrow: "Mandate transition",
  h1: "Switch condo managers without a gap in service",
  lead:
    "Boards rarely hesitate for lack of options. They hesitate because changing managers feels risky. Here is how Gestion Velora takes over an existing mandate, what we do at each step and what the board needs to provide.",
  facts: [
    { label: "Typical duration", value: "60 days" },
    { label: "Setup fee", value: "None: onboarding, file transfer and portal setup are included in the first month" },
    { label: "Notice to the current manager", value: "Per your contract, typically 30 to 90 days" },
    { label: "Rate", value: "From $25 per unit per month for 6 to 12 units, $33 to $36 above that, before taxes, software included" },
  ],
  signalsHeading: "When a board considers switching",
  signalsIntro:
    "The reasons we hear most often on a first call. One alone is rarely decisive; several together justify a comparison.",
  signals: [
    "Monthly financial reports arrive late or the board cannot read them.",
    "Co-owner requests go unanswered or have no written follow-up.",
    "Fees actually billed do not match the contract, or pile up without explanation.",
    "The maintenance log and reserve fund study (Law 16) have no owner and no timeline.",
    "The board does not know where the declaration of co-ownership, contracts and insurance policies are.",
  ],
  planHeading: "The transition plan in four workstreams",
  planIntro:
    "The four workstreams run in parallel from the day the mandate is signed. Each has a named owner in the written proposal and a checklist the board can follow.",
  milestones: [
    {
      id: "documents",
      title: "1. Document handover",
      when: "Before the effective date and during the first month",
      items: [
        "Board resolution and termination notice to the current manager, following the notice clause in your contract.",
        "Inventory of the syndicate's register (Civil Code, art. 1070): declaration of co-ownership and amendments, minutes and resolutions, financial statements and budgets, contracts and warranties, insurance policies, plans, maintenance log and reserve fund study where they exist.",
        "Written list of missing documents, who holds each one and the follow-up date.",
        "Documents received are filed in the syndicate's portal, visible to the board.",
      ],
      owner: "Gestion Velora builds the inventory and follows up; the board signs the notice; the outgoing manager hands over the files.",
    },
    {
      id: "accounting",
      title: "2. Accounting reconciliation",
      when: "First month",
      items: [
        "Opening balances of the operating fund and the reserve fund, reconciled to bank statements.",
        "Common expenses receivable per unit, arrears and payment arrangements in progress.",
        "Supplier invoices payable, recurring contracts and pre-authorized payments to transfer.",
        "Updated bank signatories and payment instructions, then the first monthly financial report to the board at the end of the first full month.",
      ],
      owner: "Gestion Velora prepares the reconciliation; the board treasurer validates it.",
    },
    {
      id: "owners",
      title: "3. Owner communications",
      when: "Before the effective date, then the first weeks",
      items: [
        "Notice to co-owners announcing the change, the effective date and the new contact channels.",
        "Owner portal invitations and payment instructions for common expenses.",
        "How to submit maintenance requests and, depending on the package, reach the 24/7 emergency line.",
        "A named point of contact for co-owners from day one.",
      ],
      owner: "Gestion Velora drafts the communications; the board approves the wording before it goes out.",
    },
    {
      id: "roles",
      title: "4. Named responsibilities",
      when: "Throughout the transition",
      items: [
        "A responsible manager at Gestion Velora, named in the written proposal.",
        "A board contact, usually the president or treasurer, for decisions and signatures.",
        "The outgoing manager's contact for the handover.",
        "Syndicate decisions remain the board's; the manager carries out the agreed mandate and reports back.",
      ],
      owner: "Every role is written into the proposal, so nobody has to ask who does what.",
    },
  ],
  boardHeading: "What the board provides",
  boardIntro:
    "The earlier these arrive, the shorter the transition. Nothing needs to be perfect: missing items simply go on the follow-up list.",
  boardItems: [
    "The current management contract, for the notice clause and end date.",
    "The declaration of co-ownership and its amendments.",
    "The latest financial statements, the current budget and fund balances.",
    "The list of co-owners with their units and contact details.",
    "Open files: work in progress, insurance claims, disputes, arrears.",
    "After the mandate is signed, signatories and access to the syndicate's bank accounts.",
  ],
  faqHeading: "Frequently asked questions about switching managers",
  faq: [
    {
      q: "Are there setup fees when switching condo managers?",
      a: "No. Onboarding, file transfer, and portal setup are included in the first month at no additional cost. Most mandates are 12-month agreements, renewable annually.",
    },
    {
      q: "How long does it take to switch condo managers?",
      a: "A transition typically takes 60 days, the time needed to transfer the syndicate's files and set up the portal. The timeline depends mostly on the notice period in your current contract and how quickly documents are handed over.",
    },
    {
      q: "Can we switch condo management companies mid-year?",
      a: "Yes. A condo board can terminate its management contract under the agreed terms, typically 30 to 90 days notice. Gestion Velora takes over existing files, the register and contracts to ensure continuity of service.",
    },
    {
      q: "What happens if documents are missing?",
      a: "We put them on a written list with the person who holds each one and follow up. The syndicate's register (Civil Code, art. 1070) belongs to the syndicate, not the manager. The board keeps its responsibilities; we help document them.",
    },
    {
      q: "Do co-owners have to do anything?",
      a: "They receive a notice of the change, a portal invitation and new payment instructions for common expenses. Their obligations do not change; only the contact does.",
    },
  ],
  ctaHeading: "Request a transition plan for your building",
  ctaBody:
    "Tell us the unit count, the city, your board role and the intended start date. We come back to you for a 30-minute meeting with the board, then the written proposal names who owns each workstream.",
  ctaPrimary: "Request a transition plan",
  ctaEstimator: "Estimate the monthly rate",
  ctaPricing: "See pricing and inclusions",
  updatedLabel: "Updated",
  updatedDate: formatContentDate(TRANSITION_DATE_MODIFIED, "en"),
  dateModified: TRANSITION_DATE_MODIFIED,
};

export function getTransitionContent(locale: "fr" | "en"): TransitionContent {
  return locale === "en" ? EN : FR;
}
