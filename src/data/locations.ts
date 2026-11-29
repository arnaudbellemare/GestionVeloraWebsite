import { isRetiredLocationSlug } from "./locationRoutePolicy";

export interface City {
  slug: string;
  nameFr: string;
  nameEn: string;
  region: string;
  /**
   * Optional factual framing for this municipality (QUE law / regional context only).
   * No invented bylaws or statistics — editorial guardrail for Helpful Content.
   */
  localLeadFr?: string;
  localLeadEn?: string;
}

export interface LocationService {
  slug: string;
  serviceSlug: string; // maps to existing /services/:slug
  nameFr: string;
  nameEn: string;
  h1Fr: string;
  h1En: string;
  /** Shorter title template for <title> tags (≤ 53 chars so city name + suffix stays ≤ 70). */
  titleTmplFr: string;
  titleTmplEn: string;
  descFr: string;
  descEn: string;
  metaDescFr?: string;
  metaDescEn?: string;
  keywordFr: string;
  keywordEn: string;
}

export const CITIES: City[] = [
  // Greater Montreal — core service area only (shrink non-defensible expansion)
  {
    slug: "montreal",
    nameFr: "Montréal",
    nameEn: "Montreal",
    region: "Île de Montréal",
    localLeadFr:
      "Marché dense en copropriétés : obligations provinciales (assurances : Loi 141; carnet et étude du fonds : Lois 16 et 31), rôle des arrondissements pour certains règlements locaux, et coordination des fournisseurs sur un parc immobilier hétérogène.",
    localLeadEn:
      "Dense condo market: provincial duties (insurance: Law 141; maintenance log and reserve fund study: Laws 16 and 31), borough-level rules where applicable, and vendor coordination across heterogeneous building stock.",
  },
  {
    slug: "laval",
    nameFr: "Laval",
    nameEn: "Laval",
    region: "Laval",
    localLeadFr:
      "Ville à part entière avec dynamique de copropriétés et de locations distincte du centre-ville : budgets et cycles d’entretien doivent suivre la réalité locale et les obligations du Québec.",
    localLeadEn:
      "Standalone city with condo and rental dynamics distinct from downtown: budgets and maintenance cycles must match local building realities and Quebec obligations.",
  },
  {
    slug: "longueuil",
    nameFr: "Longueuil",
    nameEn: "Longueuil",
    region: "Montérégie",
    localLeadFr:
      "Rive-Sud centrale : forte présence résidentielle et copropriétés reliées au marché du Grand Montréal — pilotage des charges et des travaux avec continuité opérationnelle.",
    localLeadEn:
      "Core South Shore: strong residential stock tied to Greater Montreal — operating charges and major works need disciplined governance.",
  },
  {
    slug: "brossard",
    nameFr: "Brossard",
    nameEn: "Brossard",
    region: "Montérégie",
    localLeadFr:
      "Parc immobilier récent et dynamique : attention aux cycles d’entretien des parties communes et à la gestion des attentes des copropriétaires.",
    localLeadEn:
      "Dynamic, often newer stock: focus on common-element maintenance cycles and clear owner communication.",
  },
  { slug: "boucherville", nameFr: "Boucherville", nameEn: "Boucherville", region: "Montérégie" },
  { slug: "repentigny", nameFr: "Repentigny", nameEn: "Repentigny", region: "Lanaudière" },
  { slug: "terrebonne", nameFr: "Terrebonne", nameEn: "Terrebonne", region: "Lanaudière" },
  { slug: "saint-jean-sur-richelieu", nameFr: "Saint-Jean-sur-Richelieu", nameEn: "Saint-Jean-sur-Richelieu", region: "Montérégie" },
  { slug: "blainville", nameFr: "Blainville", nameEn: "Blainville", region: "Laurentides" },
  { slug: "mirabel", nameFr: "Mirabel", nameEn: "Mirabel", region: "Laurentides" },
  { slug: "mascouche", nameFr: "Mascouche", nameEn: "Mascouche", region: "Lanaudière" },
  { slug: "chateauguay", nameFr: "Châteauguay", nameEn: "Chateauguay", region: "Montérégie" },
  { slug: "saint-jerome", nameFr: "Saint-Jérôme", nameEn: "Saint-Jerome", region: "Laurentides" },
  { slug: "varennes", nameFr: "Varennes", nameEn: "Varennes", region: "Montérégie" },
  {
    slug: "saint-hyacinthe",
    nameFr: "Saint-Hyacinthe",
    nameEn: "Saint-Hyacinthe",
    region: "Montérégie",
    localLeadFr:
      "Centre régional actif en Montérégie : parc mixte résidentiel et copropriétés reliées au corridor Montréal–Québec — même cadre légal qu’ailleurs au Québec (copropriété, Loi 16), avec enjeux locaux d’entretien et de coordination fournisseurs.",
    localLeadEn:
      "Active regional hub in Montérégie: mixed residential stock and condos tied to the Montreal–Quebec corridor — same Quebec-wide legal framework (Condo Act, Bill 16), with local maintenance and vendor-coordination realities.",
  },
  // Montreal Island municipalities
  { slug: "westmount", nameFr: "Westmount", nameEn: "Westmount", region: "Île de Montréal" },
  { slug: "outremont", nameFr: "Outremont", nameEn: "Outremont", region: "Île de Montréal" },
  { slug: "mont-royal", nameFr: "Mont-Royal", nameEn: "Mont-Royal", region: "Île de Montréal" },
  { slug: "cote-saint-luc", nameFr: "Côte-Saint-Luc", nameEn: "Cote-Saint-Luc", region: "Île de Montréal" },
  { slug: "dollard-des-ormeaux", nameFr: "Dollard-des-Ormeaux", nameEn: "Dollard-des-Ormeaux", region: "Île de Montréal" },
  { slug: "kirkland", nameFr: "Kirkland", nameEn: "Kirkland", region: "Île de Montréal" },
  { slug: "pointe-claire", nameFr: "Pointe-Claire", nameEn: "Pointe-Claire", region: "Île de Montréal" },
  { slug: "saint-laurent", nameFr: "Saint-Laurent", nameEn: "Saint-Laurent", region: "Île de Montréal" },
  { slug: "verdun", nameFr: "Verdun", nameEn: "Verdun", region: "Île de Montréal" },
  { slug: "lachine", nameFr: "Lachine", nameEn: "Lachine", region: "Île de Montréal" },
  // Montreal boroughs (arrondissements)
  {
    slug: "plateau-mont-royal",
    nameFr: "Plateau-Mont-Royal",
    nameEn: "Plateau-Mont-Royal",
    region: "Montréal",
    localLeadFr:
      "Tissu mixte locatif / copropriété et forte densité : la conformité (Copropriété, Loi 16) et la gestion des nuisances (bruit, location courte durée) sont des sujets récurrents.",
    localLeadEn:
      "Mixed rental and condo fabric with high density: compliance (Condo Act, Bill 16) and nuisance issues (noise, short-term rentals) are recurring operational themes.",
  },
  { slug: "rosemont-la-petite-patrie", nameFr: "Rosemont–La Petite-Patrie", nameEn: "Rosemont-La Petite-Patrie", region: "Montréal" },
  { slug: "villeray-saint-michel-parc-extension", nameFr: "Villeray–Saint-Michel–Parc-Extension", nameEn: "Villeray-Saint-Michel-Parc-Extension", region: "Montréal" },
  { slug: "cote-des-neiges-notre-dame-de-grace", nameFr: "Côte-des-Neiges–Notre-Dame-de-Grâce", nameEn: "Cote-des-Neiges-Notre-Dame-de-Grace", region: "Montréal" },
  { slug: "mercier-hochelaga-maisonneuve", nameFr: "Mercier–Hochelaga-Maisonneuve", nameEn: "Mercier-Hochelaga-Maisonneuve", region: "Montréal" },
  { slug: "riviere-des-prairies-pointe-aux-trembles", nameFr: "Rivière-des-Prairies–Pointe-aux-Trembles", nameEn: "Riviere-des-Prairies-Pointe-aux-Trembles", region: "Montréal" },
  { slug: "ahuntsic-cartierville", nameFr: "Ahuntsic-Cartierville", nameEn: "Ahuntsic-Cartierville", region: "Montréal" },
  { slug: "saint-leonard", nameFr: "Saint-Léonard", nameEn: "Saint-Leonard", region: "Montréal" },
  { slug: "anjou", nameFr: "Anjou", nameEn: "Anjou", region: "Montréal" },
  { slug: "montreal-nord", nameFr: "Montréal-Nord", nameEn: "Montreal-Nord", region: "Montréal" },
  { slug: "pierrefonds-roxboro", nameFr: "Pierrefonds-Roxboro", nameEn: "Pierrefonds-Roxboro", region: "Montréal" },
  { slug: "lasalle", nameFr: "LaSalle", nameEn: "LaSalle", region: "Montréal" },
  { slug: "sud-ouest", nameFr: "Le Sud-Ouest", nameEn: "Le Sud-Ouest", region: "Montréal" },
  {
    slug: "ville-marie",
    nameFr: "Ville-Marie",
    nameEn: "Ville-Marie",
    region: "Montréal",
    localLeadFr:
      "Cœur urbain : copropriétés touristiques et résidentielles mélangées — la coordination des opérations (ménage, accès, règlements) est critique.",
    localLeadEn:
      "Urban core: blended residential and visitor-heavy condos — operations coordination (cleaning, access, bylaws) is critical.",
  },
  // South Shore & Laurentians corridor (Greater Montreal)
  { slug: "saint-lambert", nameFr: "Saint-Lambert", nameEn: "Saint-Lambert", region: "Montérégie" },
  { slug: "boisbriand", nameFr: "Boisbriand", nameEn: "Boisbriand", region: "Laurentides" },
  { slug: "deux-montagnes", nameFr: "Deux-Montagnes", nameEn: "Deux-Montagnes", region: "Laurentides" },
  { slug: "sainte-therese", nameFr: "Sainte-Thérèse", nameEn: "Sainte-Therese", region: "Laurentides" },
  { slug: "saint-eustache", nameFr: "Saint-Eustache", nameEn: "Saint-Eustache", region: "Laurentides" },
  { slug: "beaconsfield", nameFr: "Beaconsfield", nameEn: "Beaconsfield", region: "Île de Montréal" },
  { slug: "dorval", nameFr: "Dorval", nameEn: "Dorval", region: "Île de Montréal" },
  { slug: "montreal-ouest", nameFr: "Montréal-Ouest", nameEn: "Montreal West", region: "Île de Montréal" },
  { slug: "hampstead", nameFr: "Hampstead", nameEn: "Hampstead", region: "Île de Montréal" },
  { slug: "saint-bruno-de-montarville", nameFr: "Saint-Bruno-de-Montarville", nameEn: "Saint-Bruno-de-Montarville", region: "Montérégie" },
  { slug: "sainte-julie", nameFr: "Sainte-Julie", nameEn: "Sainte-Julie", region: "Montérégie" },
  { slug: "beloeil", nameFr: "Beloeil", nameEn: "Beloeil", region: "Montérégie" },
  { slug: "bois-des-filion", nameFr: "Bois-des-Filion", nameEn: "Bois-des-Filion", region: "Montérégie" },
  { slug: "candiac", nameFr: "Candiac", nameEn: "Candiac", region: "Montérégie" },
  { slug: "carignan", nameFr: "Carignan", nameEn: "Carignan", region: "Montérégie" },
  { slug: "chambly", nameFr: "Chambly", nameEn: "Chambly", region: "Montérégie" },
  { slug: "charlemagne", nameFr: "Charlemagne", nameEn: "Charlemagne", region: "Montérégie" },
  { slug: "delson", nameFr: "Delson", nameEn: "Delson", region: "Montérégie" },
  { slug: "la-prairie", nameFr: "La Prairie", nameEn: "La Prairie", region: "Montérégie" },
  {
    slug: "lassomption",
    nameFr: "L'Assomption",
    nameEn: "L'Assomption",
    region: "Montérégie",
  },
  { slug: "lorraine", nameFr: "Lorraine", nameEn: "Lorraine", region: "Montérégie" },
  { slug: "rosemere", nameFr: "Rosemère", nameEn: "Rosemere", region: "Montérégie" },
  { slug: "saint-constant", nameFr: "Saint-Constant", nameEn: "Saint-Constant", region: "Montérégie" },
];

export const LOCATION_SERVICES: LocationService[] = [
  {
    slug: "syndicat-copropriete",
    serviceSlug: "syndicat-copropriete",
    nameFr: "Syndicat de copropriété",
    nameEn: "Condo board management",
    h1Fr: "Gestion de copropriété à {city} pour syndicat",
    h1En: "Condo management in {city} for condo boards",
    titleTmplFr: "Gestion de copropriété à {city}",
    titleTmplEn: "Condo management in {city}",
    descFr:
      "Gestion Velora, firme de gestion de copropriété à {city}, assure une gestion complète et humaine de votre syndicat de copropriétaires : gestion administrative et financière, assemblée générale annuelle (AGA), budget annuel, charges communes, fonds de prévoyance, registre de copropriété, entretien des parties communes, suivi des obligations du Code civil du Québec et accompagnement d'urgence 24/7.",
    descEn:
      "Gestion Velora, a condo management firm serving {city}, provides complete and human-centered condo board administration: financial and administrative operations, annual general meeting (AGM), annual budget, common fees, reserve fund, condo register, common-area maintenance, Civil Code of Québec obligations, and 24/7 emergency support.",
    metaDescFr:
      "Gestion de copropriété à {city} : budget, AGA, fonds de prévoyance, registre et suivi des obligations du Code civil.",
    metaDescEn:
      "Condo management in {city}: budgets, AGMs, reserves, register, maintenance and Civil Code of Québec obligations.",
    keywordFr: "gestion de copropriété {city}",
    keywordEn: "condo management {city}",
  },
  {
    slug: "gestion-locative",
    serviceSlug: "location",
    nameFr: "Gestion locative",
    nameEn: "Rental management",
    h1Fr: "Gestion locative à {city}, location longue durée",
    h1En: "Rental property management in {city}",
    titleTmplFr: "Gestion locative à {city}",
    titleTmplEn: "Rental management in {city}",
    descFr:
      "Gestion Velora prend en charge la gestion locative complète de vos immeubles à {city} : sélection des locataires, rédaction des baux, suivi des loyers, entretien, coordination fournisseurs et rapports mensuels transparents.",
    descEn:
      "Gestion Velora delivers complete rental property management in {city}: tenant screening, lease administration, rent collection, maintenance coordination, vendor follow-up, and transparent monthly reporting.",
    metaDescFr:
      "Gestion locative à {city} : sélection des locataires, baux, loyers, entretien, fournisseurs et rapports mensuels clairs.",
    metaDescEn:
      "Rental management in {city}: tenant screening, leases, rent collection, maintenance, vendors, and clear monthly reports.",
    keywordFr: "gestion locative {city}",
    keywordEn: "rental management {city}",
  },
  {
    slug: "gestion-airbnb",
    serviceSlug: "airbnb",
    nameFr: "Gestion Airbnb",
    nameEn: "Airbnb management",
    h1Fr: "Gestion Airbnb à {city}, location courte durée",
    h1En: "Airbnb management in {city}",
    titleTmplFr: "Gestion Airbnb à {city}",
    titleTmplEn: "Airbnb management in {city}",
    descFr:
      "Gestion Velora gère vos locations courte durée à {city} avec une approche proactive : annonces, réservations, accueil des voyageurs, ménage, maintenance, optimisation des revenus et conformité réglementaire.",
    descEn:
      "Gestion Velora manages your short-term rentals in {city} with a proactive approach: listings, bookings, guest operations, cleaning, maintenance, revenue optimization, and regulatory compliance.",
    metaDescFr:
      "Gestion Airbnb à {city} : annonces, réservations, voyageurs, ménage, maintenance, revenus et conformité courte durée.",
    metaDescEn:
      "Airbnb management in {city}: listings, bookings, guests, cleaning, maintenance, revenue optimization, and compliance.",
    keywordFr: "gestion Airbnb {city}",
    keywordEn: "Airbnb management {city}",
  },
  {
    slug: "conformite-loi-16",
    serviceSlug: "syndicat-copropriete",
    nameFr: "Conformité Loi 16",
    nameEn: "Bill 16 compliance",
    h1Fr: "Conformité Loi 16 à {city} — carnet d'entretien et fonds de prévoyance",
    h1En: "Bill 16 compliance in {city} — maintenance log and reserve fund",
    titleTmplFr: "Conformité Loi 16 à {city}",
    titleTmplEn: "Bill 16 compliance in {city}",
    descFr:
      "Gestion Velora accompagne les syndicats de copropriété à {city} dans leur mise en conformité avec la Loi 16 : réalisation du carnet d'entretien, étude du fonds de prévoyance, registre de copropriété, attestation lors de vente d'unité et planification du premier carnet et de la première étude dans le délai transitoire de trois ans et un jour à compter du 14 août 2025 pour les syndicats existants.",
    descEn:
      "Gestion Velora helps condo boards in {city} achieve full Bill 16 compliance: building maintenance logbook, reserve fund study, condo register, unit sale attestation, and planning for existing syndicates to obtain their first log and study within the three-year-and-one-day transition period from August 14, 2025.",
    metaDescFr:
      "Conformité Loi 16 à {city} : carnet d'entretien, fonds de prévoyance, registre de copropriété et échéances réglementaires.",
    metaDescEn:
      "Bill 16 compliance in {city}: maintenance logbook, reserve fund study, condo register, attestations, and regulatory deadlines.",
    keywordFr: "conformité loi 16 {city}",
    keywordEn: "bill 16 compliance {city}",
  },
  {
    slug: "gestion-immobiliere-commerciale",
    serviceSlug: "syndicat-copropriete",
    nameFr: "Gestion immobilière commerciale",
    nameEn: "Commercial property management",
    h1Fr: "Gestion immobilière commerciale à {city}",
    h1En: "Commercial property management in {city}",
    titleTmplFr: "Gestion immobilière commerciale à {city}",
    titleTmplEn: "Commercial property management in {city}",
    descFr:
      "Gestion Velora accompagne les propriétaires d'immeubles commerciaux à {city} : gestion des baux commerciaux, entretien, relations locataires, contrôle des charges, et optimisation durable du rendement.",
    descEn:
      "Gestion Velora supports commercial property owners in {city}: lease management, maintenance, tenant relations, operating-cost control, and long-term yield optimization.",
    metaDescFr:
      "Gestion commerciale à {city} : baux, entretien, relations locataires, contrôle des charges et rendement durable.",
    metaDescEn:
      "Commercial property management in {city}: leases, maintenance, tenant relations, cost control, and long-term yield.",
    keywordFr: "gestion immobilière commerciale {city}",
    keywordEn: "commercial property management {city}",
  },
];

// All valid location slugs (service-city), generated from LOCATION_SERVICES x CITIES
export const LOCATION_SLUGS: string[] = LOCATION_SERVICES.flatMap((svc) =>
  CITIES.map((city) => `${svc.slug}-${city.slug}`)
);

export interface ResolvedLocation {
  city: City;
  service: LocationService;
  pageSlugFr: string;
  h1Fr: string;
  h1En: string;
  descFr: string;
  descEn: string;
  metaTitleFr: string;
  metaTitleEn: string;
  metaDescFr: string;
  metaDescEn: string;
}

function fill(template: string, city: City): string {
  return template.replace(/{city}/g, city.nameFr).replace(/{cityEn}/g, city.nameEn);
}

const TITLE_SUFFIX = " | Gestion Velora";
const TITLE_MAX = 70;

function buildMetaTitle(headline: string): string {
  const withSuffix = `${headline}${TITLE_SUFFIX}`;
  if (withSuffix.length <= TITLE_MAX) return withSuffix;
  return headline;
}

export function resolveLocation(slug: string): ResolvedLocation | null {
  if (isRetiredLocationSlug(slug)) return null;
  for (const svc of LOCATION_SERVICES) {
    for (const city of CITIES) {
      const pageSlug = `${svc.slug}-${city.slug}`;
      if (pageSlug === slug) {
        return {
          city,
          service: svc,
          pageSlugFr: pageSlug,
          h1Fr: fill(svc.h1Fr, city),
          h1En: fill(svc.h1En, city),
          descFr: fill(svc.descFr, city),
          descEn:
            pageSlug === "gestion-locative-westmount"
              ? "Gestion Velora provides rental property management in Westmount and the Montréal area, including tenant screening, lease administration, rent collection, maintenance coordination and monthly financial reporting. Owners can request a quote and discuss which responsibilities to include in their management agreement."
              : fill(svc.descEn, city),
          metaTitleFr: buildMetaTitle(fill(svc.titleTmplFr, city)),
          metaTitleEn: buildMetaTitle(fill(svc.titleTmplEn, city)),
          metaDescFr: fill(svc.metaDescFr ?? svc.descFr, city),
          metaDescEn: fill(svc.metaDescEn ?? svc.descEn, city),
        };
      }
    }
  }
  return null;
}

// Bullet-point service features per service type (shared across cities)
export const LOCATION_FEATURES: Record<string, { fr: string[]; en: string[] }> = {
  "syndicat-copropriete": {
    fr: [
      "Administration et convocation des assemblées générales",
      "Suivi du fonds de prévoyance (C.c.Q., art. 1071) et coordination de l’étude aux 5 ans après la première étude",
      "Suivi des travaux majeurs et appels d'offres",
      "Rapports financiers trimestriels",
      "Communication avec les copropriétaires 24/7",
      "Suivi des obligations du Code civil du Québec (CCQ-1991)",
    ],
    en: [
      "Administration and convening of general assemblies",
      "Reserve fund follow-up (Civil Code, art. 1071) and study coordination every 5 years after the first study",
      "Major work follow-up and tendering",
      "Quarterly financial reports",
      "24/7 owner communication",
      "Civil Code of Québec obligations (CCQ-1991)",
    ],
  },
  "gestion-locative": {
    fr: [
      "Sélection rigoureuse des locataires (enquête de crédit, références)",
      "Rédaction et gestion des baux (Règlement sur les formulaires)",
      "Collecte et suivi des loyers",
      "Coordination de l'entretien et des réparations",
      "Gestion des fin de baux et renouvellements",
      "Rapports financiers mensuels pour chaque immeuble",
    ],
    en: [
      "Rigorous tenant screening (credit check, references)",
      "Lease drafting and management",
      "Rent collection and tracking",
      "Maintenance and repair coordination",
      "Lease-end and renewal management",
      "Monthly financial reports per building",
    ],
  },
  "gestion-airbnb": {
    fr: [
      "Création et optimisation des annonces (Airbnb, VRBO, Booking)",
      "Gestion des réservations et communication avec les voyageurs",
      "Accueil, remise des clés et check-out",
      "Coordination du ménage et de la maintenance",
      "Tarification dynamique selon la saison",
      "Conformité aux règlements municipaux sur la location courte durée",
    ],
    en: [
      "Listing creation and optimization (Airbnb, VRBO, Booking)",
      "Reservation management and guest communication",
      "Guest check-in, key handover, and check-out",
      "Cleaning and maintenance coordination",
      "Dynamic pricing by season",
      "Compliance with municipal short-term rental regulations",
    ],
  },
  "conformite-loi-16": {
    fr: [
      "Réalisation et tenue du carnet d'entretien de l'immeuble (Loi 16)",
      "Coordination de l'étude du fonds de prévoyance",
      "Mise en place et gestion du registre de copropriété",
      "Attestation de conformité lors des transactions immobilières",
      "Calendrier tenant compte du délai transitoire de trois ans et un jour depuis le 14 août 2025 pour les syndicats existants",
      "Accompagnement en cas d'inspection ou de litige de conformité",
    ],
    en: [
      "Building maintenance logbook creation and ongoing management (Bill 16)",
      "Reserve fund study coordination",
      "Condo register setup and administration",
      "Compliance attestation for property transactions",
      "Calendar reflecting the three-year-and-one-day transition from August 14, 2025 for existing syndicates",
      "Support for compliance inspections and disputes",
    ],
  },
  "gestion-immobiliere-commerciale": {
    fr: [
      "Gestion des baux commerciaux et renouvellements",
      "Suivi des loyers commerciaux et charges communes",
      "Entretien préventif des espaces commerciaux",
      "Relations avec les locataires commerciaux",
      "Gestion des appels d'offres pour les travaux majeurs",
      "Optimisation du rendement et valorisation du patrimoine",
    ],
    en: [
      "Commercial lease management and renewals",
      "Commercial rent and common charge tracking",
      "Preventive maintenance of commercial spaces",
      "Commercial tenant relations",
      "Tendering for major works",
      "Yield optimization and asset value growth",
    ],
  },
};
