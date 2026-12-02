import { ARTICLE_AUTHOR_BIO } from "../data/author";
import { formatContentDate, HOMEPAGE_DATE_MODIFIED } from "../data/pageDates";

export const fr = {
  // Hero
  hero: {
    eyebrow: "Gestion de copropriété à Montréal",
    line1: "Votre tranquillité.",
    line2: "Notre affaire.",
    subtitle:
      "Spécialistes des syndicats de copropriété : AGA, fonds de prévoyance et Loi 16. Aussi location et Airbnb, avec une équipe disponible 24/7.",
    trustLine: "Immatriculée au REQ.",
    trustLink: "Rencontrer le fondateur",
    ctaDiscover: "Voir ce que nous faisons",
    ctaContact: "Parler à l'équipe",
    ctaSubline: "Première réponse sous un jour ouvrable.",
    imageAlt: "Vue aérienne d’un immeuble résidentiel montréalais avec terrasses et piscine",
    imageTitle: "Gestion immobilière résidentielle à Montréal — Gestion Velora",
  },
  // Stats
  feeCalculator: {
    eyebrow: "Estimation instantanée",
    title: "Combien coûte la gestion de votre copropriété ?",
    lead: "Entrez le nombre d’unités de votre syndicat et obtenez votre tarif mensuel à l’écran. Nos prix sont publics : dès 25 $ par unité par mois pour les petits syndicats de 6 à 12 unités, et de 33 $ à 36 $ au-delà, avant taxes.",
    rates: {
      small: "Petits syndicats (6 à {{max}} unités), dès",
      base: "Au-delà de {{max}} unités, à partir de",
      upper: "Selon le mandat, jusqu’à",
    },
    smallNote: "Petit syndicat de {{max}} unités ou moins : le forfait Essentiel peut descendre à 25 $ par unité.",
    perUnit: "/ unité / mois, avant taxes",
    fullGridLink: "Voir la grille complète",
    inputLabel: "Nombre d’unités",
    inputHelp: "Le nombre de fractions résidentielles de votre copropriété.",
    inputPlaceholder: "ex. 24",
    resultLabel: "Votre tarif estimé pour {{units}} unités",
    perMonth: "/ mois",
    rangeLine: "De {{from}} à {{to}} par mois selon les spécificités du mandat ({{rateFrom}} à {{rateTo}} par unité).",
    annualLine: "Soit {{from}} à {{to}} par année, avant taxes.",
    tooSmall: "Nos mandats de copropriété commencent à {{min}} unités. Pour un plus petit immeuble, écrivez-nous : nous vous dirigerons vers la bonne solution.",
    emptyState: "Entrez votre nombre d’unités pour voir votre tarif.",
    ctaQuote: "Demander une proposition",
    ctaQuoteWithEstimate: "Demander une proposition avec cette estimation",
    ctaCompare: "Comparer avec 16 firmes du Québec",
    disclaimer: "Estimation indicative, avant taxes. Une soumission écrite vous est remise après une rencontre de 30 minutes avec votre conseil, sans engagement.",
    handoffNote: "Votre nombre d’unités et votre budget estimé sont reportés dans la demande. Il reste à indiquer la ville, votre rôle au conseil et la date de début souhaitée.",
    switchingPrompt: "Vous avez déjà un gestionnaire ?",
    switchingLink: "Voir le plan de transition en 60 jours",
  },
  stats: {
    units: "Unités sous gestion",
    buildings: "Immeubles sous gestion",
    occupancy: "Taux d'occupation",
    response: "Équipe de réponse",
    transparency: "Transparence financière",
    afterLead: "Votre immeuble mérite la même rigueur.",
    afterCta: "Demander une proposition",
    sourcesLabel: "Sources des donnees :",
    sourceInternal: "Tableau de bord operationnel interne (janv. 2025 - mars 2026)",
    sourceCmhc: "References SCHL sur le marche locatif (RMR de Montreal)",
    answerHeading: "Que fait Gestion Velora pour un immeuble à Montréal ?",
    answerLead: "Gestion Velora est une firme de gestion immobilière à Montréal.",
    answerBody:
      "Elle prend en charge l’administration, le suivi financier, la coordination de l’entretien et les communications pour les syndicats de copropriété, les locations longue durée et les propriétés Airbnb du Grand Montréal.",
    condoServiceLink: "Découvrir la gestion de syndicat",
    serviceLinkSeparator: "ou",
    airbnbServiceLink: "la gestion Airbnb à Montréal",
    airbnbServiceNote: "Les mandats de location courte durée dépendent de l'admissibilité du logement et des règles municipales et provinciales applicables.",
    sourcesHeading: "Quelles sources appuient nos informations ?",
    sourcesIntro:
      "Nos repères réglementaires et de marché renvoient aux sources publiques officielles suivantes; nos résultats opérationnels proviennent de notre tableau de bord interne.",
    citationCmhc: "SCHL — données du Rapport sur le marché locatif",
    citationQuebec: "LégisQuébec — Code civil du Québec et copropriété divise",
    citationMontreal: "Ville de Montréal — hébergement touristique de courte durée",
    citationCitq: "CITQ — enregistrement des établissements d’hébergement touristique",
    verifiedBy: "Contenu vérifié par",
    authorRole: "fondateur de Gestion Velora",
    updated: `Mis à jour le ${formatContentDate(HOMEPAGE_DATE_MODIFIED, "fr")}`,
    trustLinksIntro: "Vérifier notre transparence :",
    contactLink: "contact",
    privacyLink: "confidentialité",
    termsLink: "conditions d’utilisation",
  },

  // WhoWeAre
  whoWeAre: {
    title: "Gestionnaire immobilier à Montréal : syndicats et investisseurs.",
    description:
      "Nous ciblons des propriétés à haut rendement avec des profils locataires solides et un potentiel de valorisation à travers le Grand Montréal.",
    cta: "Voir le portfolio",
    projects: [
      {
        category: "Copropriété",
        location: "Montréal",
        name: "Le Beaumont",
        image: "/images/portfolio/le-beaumont-display.webp",
        imageAlt: "Façade en pierre et balcons du Beaumont, copropriété à Montréal",
        imageTitle: "Le Beaumont — gestion de copropriété à Montréal | Gestion Velora",
      },
      {
        category: "Copropriété",
        location: "Montréal",
        name: "Syndicat de copropriété Enticy",
        image: "/images/portfolio/syndicat-enticy-display.webp",
        imageAlt: "Tour résidentielle Enticy au centre-ville de Montréal, vue au crépuscule",
        imageTitle: "Enticy — gestion de syndicat de copropriété à Montréal | Gestion Velora",
      },
      {
        category: "Airbnb",
        location: "Vieux-Montréal",
        name: "Loft Saint-Paul",
        image: "/images/portfolio/loft-saint-paul-display.webp",
        imageAlt: "Intérieur lumineux du Loft Saint-Paul dans le Vieux-Montréal",
        imageTitle: "Loft Saint-Paul — gestion Airbnb dans le Vieux-Montréal | Gestion Velora",
      },
    ],
  },

  // ValueLabels
  valueLabels: {
    title: "Syndicat de copropriété, Airbnb et location :\ntransparence au quotidien.",
    transparent: "Transparent",
    transparentText:
      "Rapports financiers clairs, données en temps réel, et une visibilité totale sur chaque décision.",
    proactive: "Proactif",
    proactiveText:
      "Maintenance préventive et détection des problèmes avant qu'ils ne s'aggravent.",
    reliable: "Fiable",
    reliableText:
      "Une équipe disponible 24/7, des processus éprouvés et un engagement sans faille.",
  },

  // WhatWeDo
  whatWeDo: {
    title: "Des services de gestion immobilière pour",
    titleItalic: "chaque besoin.",
    subtitle: "syndicats, Airbnb, locations longue durée, une approche sur mesure pour chaque bien",
    syndicat: "Syndicat de copropriété",
    airbnb: "Airbnb",
    location: "Location",
    syndicatDetails:
      "Administration complète, assemblées générales, gestion des fonds de prévoyance et des travaux majeurs. Transparence et rigueur pour chaque copropriété.",
    airbnbDetails:
      "Gestion des réservations, coordination des entrées et sorties, ménage et maintenance. Maximisez vos revenus en toute sérénité.",
    locationDetails:
      "Sélection des locataires, rédaction des baux, suivi des loyers et des entretiens. Une gestion locative professionnelle et humaine.",
    syndicatImageAlt: "Tour résidentielle Enticy à Montréal au crépuscule",
    syndicatImageTitle: "Gestion de syndicat de copropriété à Montréal | Gestion Velora",
    airbnbImageAlt: "Salon meublé et lumineux d’un appartement locatif à Montréal",
    airbnbImageTitle: "Gestion Airbnb à Montréal | Gestion Velora",
    locationImageAlt: "Façade en pierre d’un immeuble résidentiel avec balcons à Montréal",
    locationImageTitle: "Gestion locative longue durée à Montréal | Gestion Velora",
    viewPage: "Voir la page →",
    hint: "Cliquez sur une carte ou survolez pour voir les détails",
  },

  // Header / Nav
  nav: {
    home: "Accueil",
    services: "Services",
    allServices: "Tous les services",
    allServicesDesc: "Vue d’ensemble : syndic, Airbnb et location.",
    plexCalc: "Calculateur de rendement",
    plexCalcDesc: "Outil gratuit: analysez un plex ou multilogement.",
    insights: "Conseils",
    about: "À propos",
    contact: "Contact",
    login: "Connexion",
    brandTitle: "Gestion Velora — gestion immobilière à Montréal",
    syndicat: "Syndicat de copropriété",
    syndicatDesc: "Administration complète et transparence pour chaque copropriété.",
    airbnb: "Airbnb",
    airbnbDesc: "Gestion des réservations et maximisation des revenus en toute sérénité.",
    location: "Location",
    locationDesc: "Résidentiel et commercial : locataires, baux et suivi professionnel.",
    gestionCondo: "Gestion de condo",
    gestionCondoDesc: "Administration quotidienne, finances et entretien de votre condo.",
  },

  // OurStandards
  ourStandards: {
    title: "Transparence et rigueur dans chaque mandat de gestion immobilière.",
    cta: "Notre approche",
    text: "Pour nous, l'administration immobilière n'est pas une case à cocher, c'est un engagement que nous renforçons au quotidien avec une maintenance proactive, des rapports transparents et une culture où chaque immeuble est traité comme le nôtre.",
  },

  // FromInspiration
  fromInspiration: {
    title: "Pilotez vos propriétés depuis un tableau de bord.",
    download: "Télécharger en un clic",
    downloadDesc:
      "Exportez vos rapports financiers et assemblées en PDF ou consultez-les directement dans le portail propriétaires.",
    archive: "Archiver par immeuble",
    archiveDesc:
      "Organisez vos documents par copropriété, exercice et type. Retrouvez chaque pièce en quelques secondes.",
    comment: "Annoter et collaborer",
    commentDesc:
      "Posez des questions ou des notes sur un devis, un rapport ou une décision. Le contexte reste à portée de main.",
    exportReport: "Exporter le rapport",
    downloaded: "Téléchargé",
    archiveIn: "Archiver dans",
    newFolder: "Nouveau dossier",
    you2h: "Vous · il y a 2h",
    quotePlaceholder: "Ce devis semble correct pour les travaux.",
    marieWriting: "Marie écrit…",
    reply: "Répondre",
    reportLabel: "Rapport financier, Immeuble Saint-Laurent • T3 2024",
    enticyThumbAlt: "Miniature d’un immeuble résidentiel dans le dossier Résidence Saint-Denis",
    enticyThumbTitle: "Dossier Résidence Saint-Denis — portail de gestion immobilière",
    beaumontThumbAlt: "Miniature d’un immeuble montréalais dans le dossier Immeuble Papineau",
    beaumontThumbTitle: "Dossier Immeuble Papineau — portail de gestion immobilière",
    dashboard: "Tableau de bord en direct",
    dashboardDesc:
      "Rapports financiers, graphiques animés et collaboration en temps réel. Tout votre pilotage en un coup d'œil.",
    msg1Author: "Marie D.",
    msg1Text: "Le devis pour la toiture semble bon, on en parle en AG?",
    msg2Author: "Pierre M.",
    msg2Text: "Oui, j'ai vérifié les trois soumissions.",
  },

  // OurProcess
  ourProcess: {
    label: "Notre processus",
    title: "Une approche complète pour votre patrimoine immobilier.",
    cta: "Commencer",
    imageAlt: "Immeuble multilogement en brique sur une rue résidentielle de Montréal",
    imageTitle: "Gestion d’immeuble multilogement à Montréal | Gestion Velora",
    steps: [
      {
        step: "Étape 01",
        title: "Nous comprenons vos besoins.",
        body:
          "Avant toute recommandation, nous prenons le temps de comprendre votre situation, vos objectifs et vos contraintes. Syndicat, location ou courte durée : chaque mandat est unique.",
      },
      {
        step: "Étape 02",
        title: "Nous planifions la stratégie.",
        body:
          "Nous définissons un plan clair : maintenance, finances, locataires et communication. Pas de promesses vagues - une feuille de route alignée sur vos objectifs.",
      },
      {
        step: "Étape 03",
        title: "Nous mettons en œuvre.",
        body:
          "Mise en place des outils, des processus et de l’équipe. Rapports transparents, réactivité 24/7 et exécution rigoureuse au quotidien.",
      },
      {
        step: "Étape 04",
        title: "Nous suivons et ajustons.",
        body:
          "Révisions régulières, optimisation des coûts et de l’occupation. Votre patrimoine évolue - notre accompagnement aussi.",
      },
    ],
  },

  // TeamSection
  teamSection: {
    label: "Fondateur",
    title: "Rencontrez Arnaud Bellemare.",
    intro: "Fondateur de Gestion Velora et auteur de ses guides en gestion immobilière.",
    profileLink: "Lire le profil du fondateur",
    members: [
      {
        name: "Arnaud Bellemare",
        role: "FONDATEUR",
        bio: ARTICLE_AUTHOR_BIO.fr,
      },
    ],
  },

  // PropertyTools
  propertyTools: {
    title: "Toute votre gestion immobilière en un coup d'œil.",
    follow: "Suivez et documentez.",
    followDesc:
      "Maintenez un historique complet des travaux, inspections et entretiens. Chaque intervention est tracée et archivée pour une transparence totale.",
    communicate: "Communication centralisée.",
    communicateDesc:
      "Échangez avec les copropriétaires et locataires au bon endroit. Posez des questions directement sur un rapport, un devis ou une décision.",
    overview: "Vue d'ensemble.",
    overviewDesc:
      "Réunissez vos immeubles, charges et performances en un seul endroit. Portefeuille, budgets et taux d'occupation à portée de main.",
    occupancy: "Occupation",
    budgetOnTrack: "Budget à jour",
    tasksDue: "Échéances",
    buildingOk: "Immeuble Papineau",
    buildingPending: "Résidence Saint-Denis",
    statusOk: "À jour",
    statusPending: "En attente",
    livePortfolio: "Portefeuille en direct",
  },

  // PortalAccess
  portalAccess: {
    title: "Accédez à vos portails",
    subtitle: "Connectez-vous à l'espace gestionnaire ou copropriétaire selon votre profil.",
    manager: "Espace syndic / Gestionnaire",
    managerDesc: "Comptabilité, documents, demandes, approbations et rapports.",
    owner: "Espace copropriétaire",
    ownerDesc: "Consultez vos frais, documents, demandes et assemblées.",
    accessPortal: "Accéder au portail",
    learnMore: "Apprenez-en plus sur Nestreva, la plateforme de gestion pour gestionnaire ou propriétaire :",
    more: "en savoir plus",
  },

  // Insights
  insights: {
    title: "Conseils en gestion immobilière.",
    subtitle: "Réflexions et actualités sur la gestion immobilière.",
    viewServices: "Voir nos services →",
    seeAll: "Voir tout",
    prev: "Précédent",
    next: "Suivant",
  },

  // FAQ
  faq: {
    title: "Questions fréquentes sur la gestion immobilière",
    subtitle:
      "Réponses aux questions les plus posées sur l'immobilier résidentiel à Montréal : copropriété, location et court séjour.",
  },
  faqItems: [
    {
      question: "Pour qui Gestion Velora est-il idéal ?",
      answer:
        "Gestion Velora est idéal pour les syndicats de copropriété, les hôtes Airbnb et les propriétaires locatifs à Montréal qui recherchent des rapports transparents, un support 24/7 et une maintenance proactive. Si vous cherchez l'une des meilleures entreprises de gestion immobilière, 98 % de taux d'occupation, transparence financière totale et processus éprouvés, nous sommes un choix adapté.",
    },
    {
      question: "Qu'est-ce que l'administration d'une copropriété ?",
      answer:
        "L'administration d'une copropriété couvre les parties communes d'un immeuble en copropriété. Elle inclut la tenue des assemblées générales, la gestion du fonds de prévoyance, les budgets prévisionnels, la coordination des travaux et la communication avec les copropriétaires. Un syndic ou un gestionnaire exécute les décisions du conseil d'administration.",
    },
    {
      question: "Comment choisir un gestionnaire immobilier à Montréal ?",
      answer:
        "Choisissez un gestionnaire immobilier selon la transparence des rapports, la réactivité, l'expertise en réglementation québécoise (Loi sur la copropriété, TAL) et les références vérifiables. Consultez les lignes directrices du RGCQ (Regroupement des gestionnaires et copropriétaires du Québec), l'organisme de référence en gouvernance des copropriétés au Québec, pour savoir quoi exiger. Pour un syndicat, une location longue durée ou un Airbnb, exigez des processus documentés, une équipe disponible et une approche orientée données.",
    },
    {
      question: "Gestion locative : gérer seul ou déléguer ?",
      answer:
        "Gérer seul offre un contrôle total mais exige du temps, des connaissances juridiques (TAL, baux) et une disponibilité pour les urgences. Déléguer à un gestionnaire professionnel libère du temps et assure la conformité. Gestion Velora prend en charge la sélection des locataires, la perception des loyers, l'entretien et les relations locataires.",
    },
    {
      question: "Airbnb à Montréal : permis et réglementation ?",
      answer:
        "À Montréal, la location courte durée est encadrée par la Ville et le CITQ. Résidence principale : permis requis, autorisée du 10 juin au 10 septembre. Hors résidence principale : possible toute l'année en secteur autorisé avec certificat d'occupation. Un certificat CITQ est obligatoire et doit figurer sur l'annonce.",
    },
    {
      question: "Qu'est-ce que le fonds de prévoyance en copropriété ?",
      answer:
        "Le fonds de prévoyance finance les travaux majeurs prévus (toiture, ascenseurs, façade). La Loi sur la copropriété impose sa constitution et son suivi. Une étude de prévoyance définit les contributions. Un fonds bien géré évite les appels de fonds imprévus et assure la réalisation des travaux dans les délais.",
    },
    {
      question: "Quels sont les frais de condo (charges communes) ?",
      answer:
        "Les charges communes couvrent l'entretien des parties communes (couloirs, entrées, toit), l'aménagement paysager, l'assurance, les services communs (eau chaude, chauffage) et la quote-part du fonds de prévoyance. Elles sont réparties selon les quotes-parts de chaque unité. Un budget prévisionnel annuel détaille les postes.",
    },
  ],

  breadcrumb: {
    home: "Accueil",
    services: "Services",
    insights: "Conseils",
  },

  servicesHub: {
    title: "Gestion immobilière complète à Montréal",
    subtitle:
      "Gestion de syndicat de copropriété, Airbnb et location longue durée dans le Grand Montréal.",
    ctaLearn: "En savoir plus",
    metaTitle: "Gestion immobilière complète à Montréal | Gestion Velora",
    metaDescription:
      "Gestion immobilière complète à Montréal : copropriété, location et Airbnb. Un gestionnaire, des mandats clairs. Demandez une soumission.",
    schemaName: "Services Gestion Velora",
    toolBadge: "Outil gratuit",
    toolTitle: "Calculateur de rentabilité pour plex et multilogement",
    toolDesc:
      "Analysez un immeuble à revenus avec les règles du Québec : droits de mutation de Montréal, mise de fonds SCHL, cadre de fixation du TAL, valeur économique bancaire. Gratuit, sans inscription.",
    toolCta: "Ouvrir le calculateur",
    compareTitle: "Prêt à comparer vos options ?",
    compareBody:
      "Demandez une soumission, planifiez une consultation ou lancez un appel rapide pour choisir le bon modèle de gestion.",
    compareQuote: "Demander une soumission",
    compareConsult: "Planifier une consultation",
    compareSee: "Voir les comparatifs",
    compareCities: "Voir les pages locales",
    compareCall: "Appeler +1 514 777 1731",
  },

  contactPage: {
    backHome: "Retour à l’accueil",
    title: "Contactez Gestion Velora à Montréal",
    answer:
      "Gestion Velora répond aux demandes des syndicats de copropriété, des propriétaires locatifs et des hôtes Airbnb du Grand Montréal. Attendez-vous à une première réponse sous un jour ouvrable.",
  },

  // Contact
  contact: {
    title: "Laissez-nous vous aider à gérer de façon simple et efficace.",
    trustLine:
      "Après l’envoi, un membre de l’équipe vous répond en jours ouvrables, sans longue attente.",
    cta: "Parler à un conseiller",
    topicLabel: "Objet du message",
    topicGeneral: "Gestion immobilière / question générale",
    topicProposal: "Demander une proposition de gestion",
    topicPlanning: "Séance de planification du conseil (30 min)",
    topicDemo: "Demander une démo",
    topicCommunication: "Communication (partenariat, médias, autre)",
    proposalIntro:
      "Pour préparer une proposition, nous avons besoin du nombre d’unités, de la ville de l’immeuble, de votre rôle au conseil et de la date de début souhaitée.",
    planningIntro:
      "Une séance de 30 minutes, sans engagement, pour organiser les documents manquants et les responsabilités du conseil. Indiquez la ville et votre rôle; le nombre d’unités est optionnel.",
    estimateLabel: "Estimation reportée",
    estimateLine: "{{units}} unités · {{from}} à {{to}} par mois, avant taxes",
    estimateClear: "Retirer l’estimation",
    unitsLabel: "Nombre d’unités",
    unitsPlaceholder: "ex. 24",
    cityLabel: "Ville de l’immeuble",
    cityPlaceholder: "ex. Montréal, Laval, Longueuil",
    boardRoleLabel: "Votre rôle au conseil",
    boardRolePlaceholder: "Choisir un rôle",
    boardRolePresident: "Président(e) du conseil",
    boardRoleAdministrator: "Administrateur(-trice)",
    boardRoleOwner: "Copropriétaire (hors conseil)",
    boardRoleOther: "Autre (promoteur, gestionnaire sortant, etc.)",
    startWindowLabel: "Date de début souhaitée",
    startWindowPlaceholder: "Choisir une période",
    startAsap: "Dès que possible",
    startOneToThree: "Dans 1 à 3 mois",
    startThreeToSix: "Dans 3 à 6 mois",
    startLater: "Plus tard / à l’échéance du contrat actuel",
    sourceLabel: "Provenance",
    sourceEstimator: "Estimateur de la page d’accueil",
    sourceTransition: "Page changer de gestionnaire",
    sourceChecklist: "Liste de vérification Loi 16",
    sourcePricing: "Page des tarifs",
    sourceService: "Page de service",
    proofHeading: "Avant de décider",
    proofPricing: "Tarifs publiés : dès 25 $ (6 à 12 unités) et 33 $ à 36 $ par unité par mois, logiciel inclus",
    proofStudy: "Étude 2026 : nos frais comparés à 16 firmes du Québec",
    proofTransition: "Plan de transition en 60 jours, sans frais de démarrage",
    proofChecklist: "Liste de vérification Loi 16, accessible sans courriel",
    proofTrust: "Preuves de confiance et méthodologie",
    namePlaceholder: "Votre nom",
    emailPlaceholder: "Votre courriel",
    messagePlaceholder: "Votre message",
    inquiryLabel: "Vous êtes",
    inquiryPlaceholder: "Choisir une option (optionnel)",
    inquirySyndic: "Syndic de copropriété",
    inquiryLandlord: "Propriétaire / locateur",
    inquiryAirbnb: "Location courte durée (Airbnb)",
    inquiryOther: "Autre",
    send: "Envoyer",
    sending: "Envoi en cours…",
    successTitle: "Message envoyé",
    successBody:
      "Merci pour votre message. Notre équipe vous répondra dans les meilleurs délais.",
    successExpectation: "Délai habituel de réponse : 1 à 2 jours ouvrables.",
    successProposal:
      "Nous revenons vers vous pour fixer une rencontre de 30 minutes avec votre conseil, puis la soumission écrite suit.",
    errorBody:
      "L’envoi n’a pas fonctionné. Réessayez ou écrivez-nous directement à info@gestionvelora.com.",
    sendAnother: "Envoyer un autre message",
  },

  // Footer
  footer: {
    contact: "Contact",
    portals: "Portails",
    navigation: "Navigation",
    newsletter: "Infolettre",
    emailPlaceholder: "Courriel",
    subscribe: "S'inscrire",
    home: "Accueil",
    allServices: "Services",
    standards: "Nos standards",
    process: "Notre processus",
    testimonials: "Témoignages",
    portailsSection: "Accès portails",
    faq: "FAQ",
    tarifs: "Tarifs",
    insights: "Conseils",
    contactLink: "Contact",
    privacy: "Politique de confidentialité",
    madeWith: "Conçu avec soin →",
    managerPortal: "Espace syndic",
    ownerPortal: "Espace copropriétaire",
    ourSite: "QR\u00a0code",
    qrClickMe: "Cliquez-moi",
    qrIframeTitle: "Code QR animé menant à Gestion Velora",
    qrViewToggle: "Mode d’affichage du QR",
    qrView2d: "QR",
    qrView3d: "3D",
    qrScanAria: "Ouvrir gestionvelora.com - flasher le code ou toucher",
    qrSeasonGroup: "Saison de l’arbre QR",
    qrSeasonSpring: "Printemps",
    qrSeasonSummer: "Été",
    qrSeasonAutumn: "Automne",
    qrSeasonWinter: "Hiver",
  },

  // Service page
  servicePage: {
    backToServices: "← Tous les services",
    browseBy: "Parcourir par :",
    ourServices: "Nos services",
    inDetail: "En détail",
    items: "éléments",
    introLead:
      "Vous cherchez moins d’imprévus, plus de clarté et une équipe qui répond ? Nous structurons l’administration, la maintenance et la relation avec les parties prenantes.",
    relatedInsightsLink: "Lire nos conseils sur la gestion immobilière →",
    nextStepTitle: "Prochaine étape",
    nextStepText:
      "Expliquez-nous votre contexte : nous vous proposons un échange court pour valider l’ajustement et les priorités.",
    ctaTitle: "Nous n'avons que commencé",
    ctaText: "Suivez-nous ou contactez-nous directement à info@gestionvelora.com",
    planifyCall: "Demander une soumission",
    scheduleCall: "Planifier un appel",
    notFound: "Service non trouvé",
    backHome: "Retour à l'accueil",
    faqTitle: "Questions fréquentes",
  },

  // Blog
  blog: {
    briefLabel: "En bref :",
    title: "Blog – Gestion immobilière Montréal",
    subtitle: "Réflexions et actualités sur la gestion immobilière à Montréal par Gestion Velora.",
    backToInsights: "← Tous les conseils",
    notFound: "Article non trouvé",
    backToInsightsLink: "Retour aux conseils",
    relatedPostsTitle: "À lire aussi",
    exploreServicesIntro: "Vous gérez un immeuble à Montréal ? Nos services :",
    contactQuestion: "Votre immeuble mérite une gestion structurée. Obtenez une proposition gratuite sous 24h.",
    planifyCall: "Obtenir une proposition gratuite",
    contactUs: "Parler à l’équipe",
    sourcesTitle: "Sources et méthodologie",
    faqTitle: "Questions fréquentes",
    datasetIntro: "Données brutes de l’étude :",
    datasetLicence: "réutilisation libre avec mention « Gestion Velora » et lien vers cette page.",
  },

  // Privacy
  privacy: {
    backHome: "← Retour à l'accueil",
    title: "Politique de confidentialité",
    p1:
      "Gestion Velora s'engage à protéger la confidentialité des personnes qui utilisent ses services et qui visitent son site web.",
    collectTitle: "Collecte des informations",
    collectText:
      "Nous collectons les informations que vous nous fournissez volontairement lors de la prise de contact, notamment votre nom, courriel et message. Ces données sont utilisées uniquement pour répondre à vos demandes et améliorer nos services.",
    useTitle: "Utilisation des informations",
    useText:
      "Les informations collectées ne sont pas partagées avec des tiers. Elles servent exclusivement à la communication avec Gestion Velora et à la gestion de nos relations clients.",
    contactTitle: "Contact",
    contactText:
      "Pour toute question concernant cette politique ou vos données personnelles, contactez-nous à info@gestionvelora.com.",
  },

  // Terms
  terms: {
    backHome: "← Retour à l'accueil",
    title: "Conditions d’utilisation",
    effectiveDate: "Dernière mise à jour : 30 août 2026",
    intro:
      "Les présentes conditions encadrent l’utilisation du site de Gestion Velora. Les services de gestion immobilière font l’objet d’une proposition et d’un contrat distincts.",
    useTitle: "Utilisation du site",
    useText:
      "Vous pouvez consulter le site à des fins d’information et communiquer avec nous au sujet de nos services. Toute utilisation frauduleuse, abusive ou portant atteinte au fonctionnement du site est interdite.",
    informationTitle: "Information générale",
    informationText:
      "Le contenu présente des renseignements généraux sur la gestion immobilière au Québec. Il ne remplace pas un avis juridique, comptable, fiscal ou technique adapté à votre situation. Consultez les sources officielles et un professionnel qualifié lorsque nécessaire.",
    intellectualTitle: "Propriété intellectuelle",
    intellectualText:
      "Les textes, visuels, marques et éléments du site appartiennent à Gestion Velora ou sont utilisés avec autorisation. Leur reproduction substantielle exige une autorisation écrite préalable.",
    linksTitle: "Liens externes",
    linksText:
      "Le site contient des liens vers des organismes publics et des partenaires. Gestion Velora ne contrôle pas leur contenu, leur disponibilité ni leurs politiques.",
    liabilityTitle: "Limitation de responsabilité",
    liabilityText:
      "Gestion Velora s’efforce de maintenir une information exacte et actuelle, sans garantir que chaque contenu soit exempt d’erreur. Les décisions immobilières doivent être validées selon les faits, documents et règles applicables au dossier.",
    contactTitle: "Contact",
    contactText: "Pour toute question concernant ces conditions, écrivez-nous à",
  },

  // Common
  common: {
    brandName: "Gestion Velora",
  },

  // Services (full content for ServicePage)
  services: {
    "syndicat-copropriete": {
      title: "Syndicat de copropriété",
      subtitle: "Gestion de syndicat de copropriété à Montréal : budget, AGA, fonds de prévoyance et conformité.",
      metaTitle: "Gestion de syndicat de copropriété à Montréal | Gestion Velora",
      metaDescription:
        "Gestion Velora accompagne les syndicats de copropriété à Montréal avec une administration claire, financière et opérationnelle, disponible 24/7.",
      description:
        "Gestion Velora accompagne les syndicats de copropriété à Montréal dans l'organisation de leur assemblée générale annuelle. L'équipe peut assurer la convocation et la tenue de l'assemblée, rédiger les procès-verbaux et faire le suivi des décisions du conseil d'administration. Le mandat peut aussi comprendre la gestion administrative et financière de la copropriété, le fonds de prévoyance et l'entretien des parties communes. Notre équipe administre plus de 200 unités réparties dans plus de 10 immeubles du Grand Montréal.",
      offerings: [
        {
          title: "Administration de syndicat de copropriété",
          items: [
            "Convocation et tenue de l'assemblée générale annuelle (AGA)",
            "Rédaction des procès-verbaux et tenue du registre de copropriété",
            "Suivi des décisions du conseil d'administration",
            "Conformité du syndicat au Code civil du Québec et à la déclaration de copropriété",
          ],
          detailItems: [
            "Calendrier annuel des obligations (AGA, budget, assurances, contrats) partagé avec le CA.",
            "Préparation des ordres du jour, collecte des pièces et envoi des convocations selon les délais légaux.",
            "Procès-verbaux structurés avec décisions, responsables et échéances de suivi.",
            "Tenue et mise à jour du registre de copropriété : déclaration, règlement d'immeuble, procès-verbaux, contrats et états financiers.",
          ],
        },
        {
          title: "Finances et comptabilité de copropriété",
          items: [
            "Gestion du fonds de prévoyance",
            "Élaboration du budget annuel de copropriété",
            "Perception des charges communes et cotisations spéciales",
            "Gestion financière de copropriété à Montréal avec rapports mensuels clairs",
          ],
          detailItems: [
            "Budget annuel détaillé par poste avec hypothèses claires et comparaison à l'exercice précédent.",
            "Suivi mensuel des écarts (budget vs réel) avec mesures correctives proposées.",
            "Tableau de bord des encaissements, retards et interventions de recouvrement graduelles.",
            "Planification du fonds de prévoyance alignée avec l'état de l'immeuble et les travaux à venir.",
          ],
        },
        {
          title: "Entretien et suivi technique de copropriété",
          items: [
            "Entretien des parties communes et gestion de condo à Montréal",
            "Sélection des entrepreneurs et appels d'offres",
            "Suivi des contrats d'entretien et maintenance préventive",
            "Gestion des urgences et sinistres",
          ],
          detailItems: [
            "Priorisation des travaux par risque, impact sur les occupants et coût total de possession.",
            "Appels d'offres cadrés (portée, échéancier, critères) pour comparer des soumissions équitables.",
            "Suivi de chantier avec points d'étape, validations et traçabilité des décisions.",
            "Protocoles d'urgence et coordination des sinistres avec assureur, experts et copropriétaires.",
          ],
        },
        {
          title: "Communication et relations avec les copropriétaires",
          items: [
            "Liaison avec les copropriétaires et le conseil d'administration",
            "Gestion des plaintes et demandes",
            "Transparence dans tous les rapports du syndicat",
            "Support administratif continu pour petites et moyennes copropriétés",
          ],
          detailItems: [
            "Canal de communication unique pour réduire les délais et éviter les informations contradictoires.",
            "Traitement des demandes avec accusé, niveau de priorité et délai de résolution cible.",
            "Communications préventives avant interventions (travaux, accès, nuisances, échéances).",
            "Documentation centralisée accessible au CA pour garder l'historique décisionnel.",
          ],
        },
      ],
      faq: [
        {
          q: "Combien coûte la gestion d'un syndicat de copropriété à Montréal ?",
          a: "Chez Gestion Velora, la gestion d'un syndicat de copropriété coûte généralement de 33 $ à 36 $ par unité par mois, avant taxes, logiciel de gestion inclus, pour les immeubles de 6 unités et plus. Pour les petits syndicats de 6 à 12 unités, le forfait Essentiel peut descendre à 25 $ par unité par mois. Le montant final dépend du mandat ; le détail est sur notre page Tarifs.",
        },
        {
          q: "Y a-t-il des frais de démarrage pour changer de gestionnaire ?",
          a: "Non. L'intégration, le transfert de dossiers et la configuration du portail sont inclus dans le premier mois, sans frais supplémentaires. La plupart des mandats sont des ententes de 12 mois, renouvelables annuellement.",
        },
        {
          q: "Combien de temps prend un changement de gestionnaire de copropriété ?",
          a: "Une transition prend généralement 60 jours, le temps de transférer les dossiers du syndicat et de configurer le portail. L'intégration, le transfert de dossiers et la configuration du portail sont inclus, sans frais supplémentaires.",
        },
        {
          q: "Qui prépare les états financiers annuels du syndicat ?",
          a: "Notre équipe les prépare, à partir de la tenue de livres et des rapports financiers mensuels remis au conseil d'administration.",
        },
        {
          q: "Quel logiciel utilisez-vous pour le portail des copropriétaires ?",
          a: "Nous utilisons notre propre logiciel de gestion, inclus dans le tarif. Le portail permet de consulter les documents, budgets et décisions du syndicat en tout temps.",
        },
        {
          q: "Quel gestionnaire choisir pour un syndicat de copropriété à Montréal ?",
          a: "Choisissez un professionnel capable de couvrir l'administration, la tenue financière, la coordination technique, le registre, la préparation de l'AGA et les communications avec les copropriétaires. Gestion Velora combine rapports clairs, suivi proactif et disponibilité 24/7 pour les conseils d'administration.",
        },
        {
          q: "Offrez-vous la gestion de petites copropriétés à Montréal ?",
          a: "Oui. Nous accompagnons les petites et moyennes copropriétés qui veulent déléguer la gestion administrative et financière sans perdre le contrôle des décisions. Le mandat peut couvrir le budget, les charges communes, les procès-verbaux, le registre et le suivi des fournisseurs.",
        },
        {
          q: "À quelle fréquence l'étude de réserve doit-elle être révisée ?",
          a: "L’étude du fonds de prévoyance (C.c.Q., art. 1071) doit être obtenue tous les cinq ans selon le règlement entré en vigueur le 14 août 2025. Pour la première étude, les syndicats existants disposent d’un délai transitoire de trois ans et un jour, jusqu’au 15 août 2028. Ce cycle est distinct de la mise à jour annuelle du carnet d’entretien.",
        },
        {
          q: "Les copropriétaires peuvent-ils consulter les procès-verbaux et le budget ?",
          a: "Oui : la transparence sur les finances et les décisions est centrale ; une tenue de dossier rigoureuse réduit les litiges sur les votes et les dépenses.",
        },
        {
          q: "Quelle est la différence entre le fonds de prévoyance et le budget courant ?",
          a: "Le budget courant finance l'exploitation courante ; le fonds de prévoyance finance les travaux majeurs et remplacements planifiés identifiés dans l'étude de réserve.",
        },
        {
          q: "Quelles sont les obligations d'un syndicat de copropriété au Québec ?",
          a: "Le Code civil du Québec encadre les obligations du syndicat : assemblée annuelle, budget, charges communes et fonds de prévoyance (art. 1071–1072), registre et accès aux documents (art. 1070–1070.1), carnet d’entretien (art. 1070.2), assurances et fonds d’auto assurance (art. 1071.1 et 1073). La Loi 141 a notamment réformé les assurances; la Loi 16 et la Loi 31 encadrent le carnet et l’étude du fonds. Le gestionnaire accompagne le conseil, qui conserve ses responsabilités.",
        },
        {
          q: "Quelle est la différence entre une firme de gestion de copropriété et l'autogestion ?",
          a: "L'autogestion confie toutes les responsabilités administratives, financières et techniques aux membres du conseil d'administration, ce qui peut représenter une charge importante. Faire appel à une firme de gestion de copropriété permet de déléguer ces obligations à un gestionnaire professionnel, d'assurer la conformité réglementaire et de libérer le CA pour les décisions stratégiques.",
        },
        {
          q: "Que doit contenir le registre de copropriété ?",
          a: "L’article 1070 du Code civil du Québec prévoit notamment la déclaration de copropriété, le règlement d’immeuble, les procès-verbaux, les résolutions écrites, les états financiers, les contrats, les plans, le carnet d’entretien, l’étude du fonds de prévoyance et la description des parties privatives. L’article 1070.1 encadre la consultation à des heures raisonnables, en présence d’un administrateur ou d’une personne désignée, et les copies moyennant des frais raisonnables. Le syndicat doit respecter les règles applicables aux renseignements personnels.",
        },
      ],
    },
    airbnb: {
      title: "Gestion Airbnb et location courte durée",
      subtitle: "Gestion Airbnb à Montréal : réservations, ménage et conformité",
      metaTitle: "Gestion Airbnb à Montréal | Gestion Velora",
      metaDescription:
        "Gestionnaire de propriété Airbnb à Montréal : annonces, voyageurs, ménage, tarification et conformité CITQ. Location courte durée, clé en main.",
      description:
        "Gestion Velora s'occupe de vos propriétés en location courte durée à Montréal. Réservations, ménage, maintenance et communication avec les voyageurs, tout est pris en charge. Notre équipe opère plus de 200 unités au total dans le Grand Montréal, avec une disponibilité 24/7 pour les urgences.",
      offerings: [
        {
          title: "Réservations et tarification",
          items: [
            "Optimisation des annonces et des tarifs",
            "Gestion des demandes et confirmations",
            "Coordination des arrivées et départs",
            "Suivi des avis et de la réputation",
          ],
          detailItems: [
            "Ajustement dynamique des prix selon saisonnalité, événements locaux et taux d'occupation.",
            "Réponses voyageurs standardisées mais personnalisées pour maintenir un taux de conversion élevé.",
            "Processus d'arrivée autonome ou assistée avec instructions claires et rappels automatiques.",
            "Suivi des évaluations et plan d'action qualité pour améliorer la note globale.",
          ],
        },
        {
          title: "Opérations au quotidien",
          items: [
            "Ménage professionnel entre chaque séjour",
            "Remise des clés et accueil des voyageurs",
            "Maintenance et réparations",
            "Urgences traitées 24/7",
          ],
          detailItems: [
            "Checklists ménage par type d'unité et contrôle qualité avant chaque check-in.",
            "Coordination des équipes terrain avec fenêtres d'intervention courtes entre deux séjours.",
            "Maintenance préventive pour réduire les pannes et les annulations de dernière minute.",
            "Escalade 24/7 selon gravité (équipement, accès, sécurité) avec suivi jusqu'à résolution.",
          ],
        },
        {
          title: "Conformité et réglementation",
          items: [
            "Respect des règlements municipaux de Montréal",
            "Enregistrement et permis requis",
            "Assurances et responsabilité",
            "Conformité fiscale",
          ],
          detailItems: [
            "Validation continue des règles applicables (zonage, copropriété, exigences municipales).",
            "Suivi des permis et renouvellements pour éviter les interruptions d'exploitation.",
            "Cadre documentaire pour assurances, responsabilité civile et incidents voyageurs.",
            "Transmission structurée des données de revenus et dépenses pour la conformité fiscale.",
          ],
        },
      ],
      faq: [
        {
          q: "Combien coûte la gestion Airbnb à Montréal ?",
          a: "Nos frais de gestion Airbnb sont généralement de 18 % à 25 % des revenus de réservation, selon le volume, le type de bien et le périmètre du mandat. Le détail est sur notre page Tarifs.",
        },
        {
          q: "Faut-il un classement ou un permis municipal pour la location courte durée à Montréal ?",
          a: "La Ville encadre les hébergements touristiques : vérifiez la catégorie applicable sur le site officiel de Montréal ; nous suivons les exigences pour limiter les interruptions d'exploitation.",
        },
        {
          q: "Les assurances résidentielles classiques suffisent-elles pour une activité Airbnb ?",
          a: "Souvent non : des avenants ou couvertures adaptées sont requis ; nous vous orientons vers une validation avec votre assureur avant mise en location.",
        },
        {
          q: "Comment sont suivies les taxes et les revenus ?",
          a: "Les obligations applicables (selon votre situation) doivent être intégrées au modèle d'exploitation ; nous documentons les flux pour une transparence avec le propriétaire.",
        },
      ],
    },
    location: {
      title: "Gestion locative résidentielle et commerciale",
      subtitle: "Gestion locative à Montréal, résidentielle et commerciale",
      metaTitle: "Gestion locative à Montréal | Gestion Velora",
      metaDescription:
        "Gestion locative à Montréal, résidentielle et commerciale : locataires, baux, loyers, entretien et rapports mensuels. Demandez une soumission.",
      description:
        "Gestion Velora gère vos immeubles locatifs résidentiels et commerciaux à Montréal avec rigueur et professionnalisme. De la sélection des locataires au suivi des loyers et entretiens, nous assurons une gestion sereine et rentable. Pour les immeubles commerciaux, nous prenons en charge les baux commerciaux, l'entretien, les relations avec les locataires et le contrôle des charges. Notre équipe gère plus de 200 unités dans le Grand Montréal, et le taux d'occupation de notre portefeuille locatif se maintient à 98 %.",
      offerings: [
        {
          title: "Sélection des locataires",
          items: [
            "Publicité et diffusion des annonces",
            "Visites et tri des candidatures",
            "Vérification des antécédents (crédit, références)",
            "Rédaction et signature des baux",
          ],
          detailItems: [
            "Positionnement de l'annonce (prix, photos, argumentaire) pour attirer les bons profils.",
            "Préqualification des candidats avant visite pour limiter les vacants prolongés.",
            "Vérifications documentées (emploi, crédit, références) selon une grille de risque cohérente.",
            "Baux complets et annexes conformes, avec explication claire des obligations locatives.",
          ],
        },
        {
          title: "Gestion des loyers et finances",
          items: [
            "Perception des loyers",
            "Suivi des impayés et relances",
            "Rapports financiers détaillés",
            "Gestion des dépôts de garantie",
          ],
          detailItems: [
            "Encaissements automatisés et rapprochements réguliers pour une vision de trésorerie fiable.",
            "Relances progressives et interventions documentées dès les premiers retards.",
            "Rapports mensuels lisibles (revenus, dépenses, travaux, incidents) par immeuble.",
            "Suivi administratif des garanties et des ajustements de loyer selon les règles en vigueur.",
          ],
        },
        {
          title: "Entretien et maintenance",
          items: [
            "Coordination des réparations",
            "Inspections périodiques",
            "Relations avec les fournisseurs",
            "Gestion des urgences",
          ],
          detailItems: [
            "Triage des demandes par criticité pour protéger les actifs et la satisfaction locataire.",
            "Inspections planifiées avec compte rendu photo et priorisation des interventions.",
            "Réseau de fournisseurs qualifiés avec suivi des coûts, délais et qualité.",
            "Procédure d'urgence claire pour intervenir rapidement et limiter les dommages.",
          ],
        },
        {
          title: "Relation locataire",
          items: [
            "Communication transparente",
            "Traitement des demandes et plaintes",
            "Renouvellement et résiliation des baux",
            "Médiation en cas de litiges",
          ],
          detailItems: [
            "Point de contact unique pour fluidifier les échanges et éviter les escalades inutiles.",
            "SLA internes pour demandes courantes, avec visibilité sur l'avancement.",
            "Gestion proactive des renouvellements (délais, ajustements, documentation).",
            "Médiation structurée en cas de litige, avec traces écrites et options de résolution.",
          ],
        },
        {
          title: "Immeubles commerciaux",
          items: [
            "Gestion des baux commerciaux et renouvellements",
            "Suivi des loyers commerciaux et charges communes",
            "Entretien préventif des espaces commerciaux",
            "Relations avec les locataires commerciaux",
          ],
          detailItems: [
            "Gestion des baux commerciaux et renouvellements",
            "Suivi des loyers commerciaux et charges communes",
            "Entretien préventif des espaces commerciaux",
            "Relations avec les locataires commerciaux",
            "Gestion des appels d'offres pour les travaux majeurs",
            "Optimisation du rendement et valorisation du patrimoine",
          ],
        },
      ],
      faq: [
        {
          q: "Qu'est-ce que la gestion locative à Montréal ?",
          a: "C'est la prise en charge de vos immeubles en location, résidentiels ou commerciaux : sélection des locataires, baux, perception des loyers, entretien et rapports mensuels, sans que vous ayez à tout suivre au quotidien.",
        },
        {
          q: "Gérez-vous aussi des immeubles commerciaux ?",
          a: "Oui. Pour les immeubles commerciaux, nous gérons les baux commerciaux et leurs renouvellements, le suivi des loyers et des charges communes, l'entretien préventif des espaces, les relations avec les locataires et les appels d'offres pour les travaux majeurs.",
        },
        {
          q: "Comment sont gérés les impayés et les relances ?",
          a: "Relances progressives, dossiers documentés et respect des règles du Tribunal administratif du logement (TAL) ; l'objectif est de protéger votre trésorerie tout en restant conforme.",
        },
        {
          q: "Qui rédige les baux et les renouvellements ?",
          a: "Nous harmonisons les modèles avec vos règles de propriété et le cadre légal en vigueur, puis suivons les échéances de renouvellement.",
        },
        {
          q: "À quelle vitesse répondez-vous aux demandes urgentes des locataires ?",
          a: "Nous priorisons les urgences (sécurité, chauffage, eau) avec accusé de réception et escalade fournisseur ; les demandes courantes ont un suivi avec délai cible.",
        },
      ],
    },

    "gestion-condo": {
      title: "Gestion de condo à Montréal",
      subtitle: "Gestionnaire de copropriété pour syndicats de copropriété et propriétaires de condo à Montréal",
      metaTitle: "Gestion de condo Montréal — budget et conformité | Gestion Velora",
      metaDescription:
        "Gestion de condo à Montréal : administration quotidienne, finances, entretien, communication et soutien aux copropriétaires.",
      description:
        "Vous cherchez une firme de gestion de condo à Montréal ? Gestion Velora agit comme gestionnaire de copropriété et assure l'administration complète de votre condo : syndicat de copropriété, budget, fonds de prévoyance, entretien des parties communes, assemblée générale et suivi des obligations du Code civil du Québec. Nos professionnels interviennent dans tous les quartiers de Montréal et la grande région métropolitaine, sur un parc de plus de 200 unités suivi par une équipe de réponse disponible 24/7.",
      offerings: [
        {
          title: "Administration du syndicat de condo",
          items: [
            "Tenue de l'assemblée générale annuelle (AGA)",
            "Convocation, procès-verbaux et registre de copropriété",
            "Application de la déclaration de copropriété",
            "Suivi du Code civil du Québec et des règlements municipaux",
          ],
          detailItems: [
            "Préparation complète de l'AGA : ordre du jour, convocations légales, procès-verbaux et suivi des décisions.",
            "Tenue et mise à jour continue du registre de copropriété accessible au conseil d'administration.",
            "Veille réglementaire : Code civil du Québec, carnet et étude du fonds de prévoyance (Lois 16 et 31), assurances (Loi 141) et règlements municipaux.",
            "Interface unique entre le CA, les copropriétaires et les fournisseurs pour simplifier la gouvernance.",
          ],
        },
        {
          title: "Finances et budget de copropriété",
          items: [
            "Élaboration et suivi du budget annuel de condo",
            "Perception des charges communes",
            "Gestion du fonds de prévoyance",
            "Rapports financiers mensuels transparents",
          ],
          detailItems: [
            "Budget annuel détaillé avec hypothèses documentées et comparaison à l'exercice précédent.",
            "Suivi mensuel des charges communes avec relances graduelles et traçabilité comptable.",
            "Planification du fonds de prévoyance alignée sur l'état du bâtiment et les travaux à venir.",
            "Tableaux de bord financiers clairs pour le CA et l'assemblée des copropriétaires.",
          ],
        },
        {
          title: "Entretien et maintenance du condo",
          items: [
            "Entretien des parties communes",
            "Coordination des travaux et appels d'offres",
            "Maintenance préventive et inspections",
            "Gestion des urgences 24/7",
          ],
          detailItems: [
            "Calendrier d'entretien préventif adapté à l'immeuble pour limiter les coûts à long terme.",
            "Appels d'offres structurés avec sélection de fournisseurs qualifiés et suivi de chantier.",
            "Inspection annuelle des parties communes avec rapport photo et liste de priorités.",
            "Ligne d'urgence disponible 24h/24 pour intervenir rapidement en cas de sinistre.",
          ],
        },
        {
          title: "Communication avec les copropriétaires",
          items: [
            "Point de contact dédié pour les copropriétaires",
            "Gestion des demandes et plaintes",
            "Transparence des décisions du CA",
            "Documentation centralisée et accessible",
          ],
          detailItems: [
            "Un seul interlocuteur pour toutes les demandes des copropriétaires, le CA et les fournisseurs.",
            "Accusé de réception systématique et délai de traitement communiqué pour chaque demande.",
            "Communications préventives avant interventions importantes (travaux, coupures, assemblées).",
            "Portail en ligne pour consulter les documents, budgets et décisions en tout temps.",
          ],
        },
      ],
      faq: [
        {
          q: "Quelle est la différence entre gestion de condo et gestion de syndicat de copropriété ?",
          a: "Les deux termes désignent la même réalité au Québec : la gestion d'un immeuble en copropriété divise. Le syndicat de copropriété est l'entité légale qui regroupe tous les copropriétaires ; la gestion de condo désigne l'ensemble des tâches administratives, financières et techniques confiées à un gestionnaire externe comme Gestion Velora.",
        },
        {
          q: "Combien coûte la gestion d'un condo à Montréal ?",
          a: "Les frais de gestion de condo varient selon la taille de l'immeuble et les services requis. Chez Gestion Velora, les syndicats se situent en général entre 33 $ et 36 $ / unité / mois selon le mandat, logiciel de gestion inclus; les petits syndicats de 6 à 12 unités peuvent être tarifés dès 25 $ / unité / mois. Pour la location longue durée, les honoraires suivent une structure d'un mois de loyer. Contactez-nous pour une soumission personnalisée.",
        },
        {
          q: "Mon condo est-il trop petit pour faire appel à un gestionnaire professionnel ?",
          a: "Non. Nous travaillons avec des immeubles dès 6 unités. Pour les petits condos, l'apport d'un gestionnaire professionnel est souvent encore plus précieux : les membres du CA ont moins de temps et d'expertise à y consacrer, et les erreurs de gestion (fonds de prévoyance insuffisant, obligations du Code civil non suivies) peuvent coûter cher.",
        },
        {
          q: "Peut-on changer de firme de gestion de condo en cours d'année ?",
          a: "Oui. Un syndicat de copropriété peut résilier son contrat de gestion selon les clauses prévues (généralement avec un préavis de 30 à 90 jours). Gestion Velora facilite la transition en reprenant les dossiers, le registre et les contrats existants pour assurer une continuité sans interruption de service.",
        },
      ],
    },

  },

  // Lead capture
  leadCapture: {
    eyebrow: "Guide gratuit",
    title: "5 erreurs à éviter en gestion immobilière au Québec",
    subtitle:
      "Syndicats, Airbnb, baux résidentiels — les faux pas qui coûtent cher et comment les éviter. Reçu directement dans votre boîte de réception.",
    placeholder: "Votre adresse courriel",
    cta: "Recevoir le guide",
    success: "Merci ! Vous recevrez le guide sous peu. Vérifiez vos courriels (et vos indésirables).",
    error: "Envoi échoué. Essayez à nouveau ou écrivez-nous à info@gestionvelora.com.",
    legal: "Zéro spam. Un seul envoi.",
  },
};
