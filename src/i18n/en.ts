import { ARTICLE_AUTHOR_BIO } from "../data/author";
import { formatContentDate, HOMEPAGE_DATE_MODIFIED } from "../data/pageDates";

export const en = {
  // Hero
  hero: {
    eyebrow: "Condo management in Montreal",
    line1: "Your property,",
    line2: "in all tranquility.",
    subtitle:
      "Condo syndicate specialists: AGMs, reserve funds, and Bill 16. Rental and Airbnb management too, with a team available 24/7.",
    trustLine: "REQ-registered firm.",
    trustLink: "Meet the founder",
    ctaDiscover: "See how we work",
    ctaContact: "Talk to the team",
    ctaSubline: "Get a first response within one business day.",
    imageAlt: "Aerial view of a Montreal residential building with terraces and a pool",
    imageTitle: "Residential property management in Montreal — Gestion Velora",
  },
  // Stats - conversion language: 98% occupancy, 24/7, transparent
  feeCalculator: {
    eyebrow: "Instant estimate",
    title: "How much does managing your condo cost?",
    lead: "Enter your syndicate’s unit count and see your monthly rate on screen. Our prices are public: from $25 per unit per month for small syndicates of 6 to 12 units, and $33 to $36 above that, before taxes.",
    rates: {
      small: "Small syndicates (6 to {{max}} units), from",
      base: "Above {{max}} units, starting at",
      upper: "Depending on the mandate, up to",
    },
    smallNote: "Small syndicate of {{max}} units or fewer: the Essential plan can go down to $25 per unit.",
    perUnit: "/ unit / month, before taxes",
    fullGridLink: "See the full pricing grid",
    inputLabel: "Number of units",
    inputHelp: "The number of residential fractions in your condominium.",
    inputPlaceholder: "e.g. 24",
    resultLabel: "Your estimated rate for {{units}} units",
    perMonth: "/ month",
    rangeLine: "From {{from}} to {{to}} per month depending on the mandate ({{rateFrom}} to {{rateTo}} per unit).",
    annualLine: "That is {{from}} to {{to}} per year, before taxes.",
    tooSmall: "Our condo mandates start at {{min}} units. For a smaller building, write to us and we will point you to the right solution.",
    emptyState: "Enter your unit count to see your rate.",
    ctaQuote: "Request a proposal",
    ctaQuoteWithEstimate: "Request a proposal with this estimate",
    ctaCompare: "Compare with 16 Quebec firms",
    disclaimer: "Indicative estimate, before taxes. A written quote follows a 30-minute meeting with your board, with no obligation.",
    handoffNote: "Your unit count and estimated budget are carried into the request. You add the city, your board role and the intended start date.",
    switchingPrompt: "Already have a manager?",
    switchingLink: "See the 60-day transition plan",
  },
  stats: {
    units: "Units under management",
    buildings: "Buildings under management",
    occupancy: "Occupancy rate",
    response: "24/7 response team",
    transparency: "Financial transparency",
    afterLead: "Your building deserves the same rigor.",
    afterCta: "Request a proposal",
    sourcesLabel: "Data sources:",
    sourceInternal: "Internal operating dashboard (Jan 2025 - Mar 2026)",
    sourceCmhc: "CMHC rental market baselines (Montreal CMA)",
    answerHeading: "What does Gestion Velora do for a Montreal property?",
    answerLead: "Gestion Velora is a property management firm in Montreal.",
    answerBody:
      "It handles administration, financial follow-up, maintenance coordination, and communications for condo boards, long-term rentals, and Airbnb properties across Greater Montreal.",
    condoServiceLink: "Explore condo board management",
    serviceLinkSeparator: "or",
    airbnbServiceLink: "Airbnb management in Montreal",
    airbnbServiceNote: "Short-term rental mandates depend on the property's eligibility and applicable municipal and provincial rules.",
    sourcesHeading: "Which sources support our information?",
    sourcesIntro:
      "Our regulatory and market benchmarks point to the following official public sources; operational results come from our internal dashboard.",
    citationCmhc: "CMHC — Rental Market Report data",
    citationQuebec: "LégisQuébec — Civil Code of Québec and divided co-ownership",
    citationMontreal: "City of Montreal — short-term tourist accommodation",
    citationCitq: "CITQ — tourist accommodation registration",
    verifiedBy: "Content reviewed by",
    authorRole: "founder of Gestion Velora",
    updated: `Updated ${formatContentDate(HOMEPAGE_DATE_MODIFIED, "en")}`,
    trustLinksIntro: "Review our trust information:",
    contactLink: "contact",
    privacyLink: "privacy",
    termsLink: "terms of use",
  },

  // WhoWeAre - SEO: property management Montreal, condo management, Airbnb management Montreal
  whoWeAre: {
    title: "Montreal Property Manager: Condo Boards and Investors.",
    description:
      "We target high-yielding properties with strong tenant profiles and value-add potential across Greater Montreal.",
    cta: "View full portfolio",
    projects: [
      {
        category: "Condo",
        location: "Montreal",
        name: "Le Beaumont",
        image: "/images/portfolio/le-beaumont-display.webp",
        imageAlt: "Stone façade and balconies of Le Beaumont, a Montreal condo property",
        imageTitle: "Le Beaumont — condo property management in Montreal | Gestion Velora",
      },
      {
        category: "Condo",
        location: "Montreal",
        name: "Syndicat de copropriété Enticy",
        image: "/images/portfolio/syndicat-enticy-display.webp",
        imageAlt: "Enticy residential tower in downtown Montreal at dusk",
        imageTitle: "Enticy — condo board management in Montreal | Gestion Velora",
      },
      {
        category: "Airbnb",
        location: "Old Montreal",
        name: "Loft Saint-Paul",
        image: "/images/portfolio/loft-saint-paul-display.webp",
        imageAlt: "Bright interior of Loft Saint-Paul in Old Montreal",
        imageTitle: "Loft Saint-Paul — Airbnb management in Old Montreal | Gestion Velora",
      },
    ],
  },

  // ValueLabels
  valueLabels: {
    title: "Condo management, Airbnb, rentals.\nTransparency every day.",
    transparent: "Transparent",
    transparentText:
      "Clear financial reports, real-time data, and full visibility on every decision.",
    proactive: "Proactive",
    proactiveText:
      "Preventive maintenance and early detection of issues before they escalate.",
    reliable: "Reliable",
    reliableText:
      "24/7 available team, proven processes, and unwavering commitment.",
  },

  // WhatWeDo - keywords: property management Montreal, condo management, Airbnb management
  whatWeDo: {
    title: "Property management services for",
    titleItalic: "every need.",
    subtitle: "condo boards, Airbnb, long-term rentals, a custom approach for every property",
    syndicat: "Condo management",
    airbnb: "Airbnb",
    location: "Rental management",
    syndicatDetails:
      "Full administration, annual meetings, reserve funds and major works. Transparency and rigour for every condo board.",
    airbnbDetails:
      "Reservations, check-in/out coordination, cleaning and maintenance. Maximize revenue with peace of mind.",
    locationDetails:
      "Tenant screening, lease drafting, rent and maintenance follow-up. Professional, human rental management.",
    syndicatImageAlt: "Enticy residential tower in Montreal at dusk",
    syndicatImageTitle: "Condo board management in Montreal | Gestion Velora",
    airbnbImageAlt: "Bright furnished living room in a Montreal rental apartment",
    airbnbImageTitle: "Airbnb management in Montreal | Gestion Velora",
    locationImageAlt: "Stone façade of a Montreal residential building with balconies",
    locationImageTitle: "Long-term rental management in Montreal | Gestion Velora",
    viewPage: "View page →",
    hint: "Click a card or hover to see details",
  },

  // Header / Nav
  nav: {
    home: "Home",
    services: "Services",
    allServices: "All services",
    allServicesDesc: "Overview: condo, Airbnb, and rentals.",
    plexCalc: "Investment calculator",
    plexCalcDesc: "Free tool: underwrite a plex or multifamily building.",
    insights: "Insights",
    about: "About",
    contact: "Contact",
    login: "Log in",
    brandTitle: "Gestion Velora — property management in Montreal",
    syndicat: "Condo management",
    syndicatDesc: "Full administration and transparency for every condo board.",
    airbnb: "Airbnb",
    airbnbDesc: "Reservations and revenue maximization with peace of mind.",
    location: "Rental management",
    locationDesc: "Residential and commercial: tenants, leases and professional follow-up.",
    gestionCondo: "Condo management",
    gestionCondoDesc: "Day-to-day administration, finances and maintenance for your condo.",
  },

  // OurStandards
  ourStandards: {
    title: "Transparency and rigour in every mandate.",
    cta: "Our approach",
    text: "For us, property administration isn't a checkbox, it's a commitment we uphold every day with proactive maintenance, transparent reports, and a culture where every building is treated like our own.",
  },

  // FromInspiration
  fromInspiration: {
    title: "Manage your property from a single dashboard.",
    download: "One-click download",
    downloadDesc:
      "Export financial reports and meeting minutes to PDF or view them directly in the owner portal.",
    archive: "Archive by building",
    archiveDesc:
      "Organize documents by condo, fiscal year and type. Find any piece in seconds.",
    comment: "Annotate and collaborate",
    commentDesc:
      "Ask questions or add notes on a quote, report or decision. Context stays at hand.",
    exportReport: "Export report",
    downloaded: "Downloaded",
    archiveIn: "Archive to",
    newFolder: "New folder",
    you2h: "You · 2h ago",
    quotePlaceholder: "This quote looks good for the work.",
    marieWriting: "Marie is typing…",
    reply: "Reply",
    reportLabel: "Financial report, Saint-Laurent Building • Q3 2024",
    enticyThumbAlt: "Residential building thumbnail in the Résidence Saint-Denis file",
    enticyThumbTitle: "Résidence Saint-Denis file — property management portal",
    beaumontThumbAlt: "Montreal building thumbnail in the Immeuble Papineau file",
    beaumontThumbTitle: "Immeuble Papineau file — property management portal",
    dashboard: "Live dashboard",
    dashboardDesc:
      "Financial reports, animated charts, and real-time collaboration. Your full oversight at a glance.",
    msg1Author: "Marie D.",
    msg1Text: "The roof quote looks good, shall we discuss at the AGM?",
    msg2Author: "Pierre M.",
    msg2Text: "Yes, I checked the three submissions.",
  },

  ourProcess: {
    label: "Our process",
    title: "An end-to-end approach to your property portfolio.",
    cta: "Get started",
    imageAlt: "Brick multi-unit residential building on a Montreal street",
    imageTitle: "Multi-unit property management in Montreal | Gestion Velora",
    steps: [
      {
        step: "Step 01",
        title: "We understand your needs.",
        body:
          "Before any recommendation, we take time to understand your situation, goals, and constraints. Condo board, long-term rental, or short-term - every mandate is unique.",
      },
      {
        step: "Step 02",
        title: "We plan the strategy.",
        body:
          "We define a clear plan: maintenance, finances, tenants, and communication. No vague promises - a roadmap aligned with your objectives.",
      },
      {
        step: "Step 03",
        title: "We execute.",
        body:
          "We roll out tools, processes, and team. Transparent reporting, 24/7 responsiveness, and rigorous day-to-day execution.",
      },
      {
        step: "Step 04",
        title: "We monitor and adjust.",
        body:
          "Regular reviews, cost and occupancy optimization. Your portfolio evolves - so does our support.",
      },
    ],
  },

  teamSection: {
    label: "Founder",
    title: "Meet Arnaud Bellemare.",
    intro: "Founder of Gestion Velora and author of its property management guides.",
    profileLink: "Read the founder’s profile",
    members: [
      {
        name: "Arnaud Bellemare",
        role: "FOUNDER",
        bio: ARTICLE_AUTHOR_BIO.en,
      },
    ],
  },

  // PropertyTools
  propertyTools: {
    title: "Your portfolio at a glance.",
    follow: "Track and document.",
    followDesc:
      "Maintain a full history of work, inspections and maintenance. Every intervention is traced and archived for total transparency.",
    communicate: "Centralized communication.",
    communicateDesc:
      "Exchange with owners and tenants in the right place. Ask questions directly on a report, quote or decision.",
    overview: "Overview.",
    overviewDesc:
      "Bring together buildings, expenses and performance in one place. Portfolio, budgets and occupancy at your fingertips.",
    occupancy: "Occupancy",
    budgetOnTrack: "Budget on track",
    tasksDue: "Upcoming",
    buildingOk: "Papineau Building",
    buildingPending: "Saint-Denis Residence",
    statusOk: "Up to date",
    statusPending: "Pending",
    livePortfolio: "Live portfolio",
  },

  // PortalAccess
  portalAccess: {
    title: "Access your portals",
    subtitle: "Log in to the manager or owner portal according to your profile.",
    manager: "Manager portal",
    managerDesc: "Accounting, documents, requests, approvals and reports.",
    owner: "Owner portal",
    ownerDesc: "View fees, documents, requests and meetings.",
    accessPortal: "Access portal",
    learnMore: "Learn more about Nestreva, the management platform for managers and owners:",
    more: "learn more",
  },

  // Insights
  insights: {
    title: "Property management insights.",
    subtitle: "Thoughts and news on property management.",
    viewServices: "Explore our services →",
    seeAll: "See all",
    prev: "Previous",
    next: "Next",
  },

  // FAQ
  faq: {
    title: "Property management FAQs",
    subtitle:
      "Straight answers on Montreal residential real estate: condo boards, long-term rentals, and short-term stays.",
  },
  faqItems: [
    {
      question: "Who is Gestion Velora ideal for?",
      answer:
        "Gestion Velora supports condo boards, Airbnb hosts, and landlords in Montreal with transparent reporting, 24/7 support, and proactive maintenance. If you need disciplined execution and clear financial visibility, we are a strong fit.",
    },
    {
      question: "What is condo management?",
      answer:
        "Condo management is the administration of common areas in a condominium building. It includes annual meetings, reserve fund management, budgets, coordination of major works, and communication with owners. A syndic or manager executes board decisions and ensures compliance with Quebec law.",
    },
    {
      question: "How to choose a property manager in Montreal?",
      answer:
        "Choose a property manager based on report transparency, responsiveness, expertise in Quebec regulation (condo law, TAL), and verifiable references. Use the guidelines of the RGCQ (Regroupement des gestionnaires et copropriétaires du Québec), Quebec's reference body for condominium governance standards, to know what to demand. For condo boards, long-term rentals, or Airbnb, demand documented processes, an available team, and a data-driven approach.",
    },
    {
      question: "Rental management: self-manage or delegate?",
      answer:
        "Self-managing offers full control but requires time, legal knowledge (TAL, leases), and availability for emergencies. Delegating to a professional manager frees time and ensures compliance. Gestion Velora handles tenant screening, rent collection, maintenance, and tenant relations.",
    },
    {
      question: "Airbnb in Montreal: permits and regulation?",
      answer:
        "In Montreal, short-term rental is regulated by the City and CITQ. Primary residence: permit required, allowed June 10–September 10. Non-primary: possible year-round in authorized zones with occupancy certificate. A CITQ certificate is mandatory and must appear on your listing.",
    },
    {
      question: "What is the condo reserve fund?",
      answer:
        "The reserve fund finances planned major work (roof, elevators, façade). Quebec condo law requires its constitution and tracking. A reserve study defines contributions. A well-managed fund avoids surprise special assessments and ensures work is completed on schedule.",
    },
    {
      question: "What are condo fees (common charges)?",
      answer:
        "Condo fees cover common area maintenance (hallways, lobbies, roof), landscaping, insurance, shared services (hot water, heating), and your share of the reserve fund. They are allocated by unit shares. An annual budget details each line item.",
    },
  ],

  breadcrumb: {
    home: "Home",
    services: "Services",
    insights: "Insights",
  },

  servicesHub: {
    title: "Property management services in Montreal",
    subtitle:
      "Condo corporation management, Airbnb operations, and long-term rental management in Greater Montreal.",
    ctaLearn: "Learn more",
    metaTitle: "Condo Corporation, Airbnb & Rental Services | Gestion Velora",
    metaDescription:
      "Montreal services for condo corporation management, condo administration, Airbnb management, and residential leasing.",
    schemaName: "Gestion Velora services",
    toolBadge: "Free tool",
    toolTitle: "Plex & multifamily investment calculator",
    toolDesc:
      "Underwrite an income property with Quebec's rules: Montreal welcome tax, CMHC down payment caps, the TAL rent-fixing framework, and the bank's economic value. Free, no sign-up.",
    toolCta: "Open the calculator",
    compareTitle: "Ready to compare options?",
    compareBody:
      "Request a quote, book a consultation, or start with a quick call to map the right management model for your property.",
    compareQuote: "Request a Quote",
    compareConsult: "Book a Consultation",
    compareSee: "See comparisons",
    compareCities: "Browse city pages",
    compareCall: "Call +1 514 777 1731",
  },

  contactPage: {
    backHome: "Back to home",
    title: "Contact Gestion Velora in Montreal",
    answer:
      "Gestion Velora responds to inquiries from condo boards, residential landlords, and Airbnb hosts across Greater Montreal. Expect an initial response within one business day.",
  },

  // Contact
  contact: {
    title: "Let us help you manage simply and efficiently.",
    trustLine:
      "After you submit, a team member replies on business days, without a long wait.",
    cta: "Talk to an advisor",
    topicLabel: "What is this about?",
    topicGeneral: "Property management / general question",
    topicProposal: "Request a management proposal",
    topicPlanning: "Board planning session (30 min)",
    topicDemo: "Request a demo",
    topicCommunication: "Communication (partnership, media, other)",
    proposalIntro:
      "To prepare a proposal we need the unit count, the building's city, your board role and the intended start date.",
    planningIntro:
      "A 30-minute session, no obligation, to organize missing documents and board responsibilities. Give the city and your role; the unit count is optional.",
    estimateLabel: "Estimate carried over",
    estimateLine: "{{units}} units · {{from}} to {{to}} per month, before taxes",
    estimateClear: "Remove the estimate",
    unitsLabel: "Number of units",
    unitsPlaceholder: "e.g. 24",
    cityLabel: "Building city",
    cityPlaceholder: "e.g. Montreal, Laval, Longueuil",
    boardRoleLabel: "Your board role",
    boardRolePlaceholder: "Choose a role",
    boardRolePresident: "Board president",
    boardRoleAdministrator: "Board member (administrator)",
    boardRoleOwner: "Co-owner (not on the board)",
    boardRoleOther: "Other (developer, outgoing manager, etc.)",
    startWindowLabel: "Intended start date",
    startWindowPlaceholder: "Choose a period",
    startAsap: "As soon as possible",
    startOneToThree: "In 1 to 3 months",
    startThreeToSix: "In 3 to 6 months",
    startLater: "Later / when the current contract ends",
    sourceLabel: "Came from",
    sourceEstimator: "Homepage estimator",
    sourceTransition: "Switching managers page",
    sourceChecklist: "Law 16 checklist",
    sourcePricing: "Pricing page",
    sourceService: "Service page",
    proofHeading: "Before you decide",
    proofPricing: "Published pricing: from $25 (6 to 12 units) and $33 to $36 per unit per month, software included",
    proofStudy: "2026 study: our fees compared with 16 Quebec firms",
    proofTransition: "60-day transition plan, no setup fee",
    proofChecklist: "Law 16 checklist, open without an email address",
    proofTrust: "Trust proof points and methodology",
    namePlaceholder: "Your name",
    emailPlaceholder: "Your email",
    messagePlaceholder: "Your message",
    inquiryLabel: "I am",
    inquiryPlaceholder: "Select an option (optional)",
    inquirySyndic: "Condo board / syndicate",
    inquiryLandlord: "Landlord / property owner",
    inquiryAirbnb: "Short-term rental (Airbnb)",
    inquiryOther: "Other",
    send: "Send",
    sending: "Sending…",
    successTitle: "Message sent",
    successBody:
      "Thank you for reaching out. Our team will get back to you shortly.",
    successExpectation: "Typical reply time: 1–2 business days.",
    successProposal:
      "We will get back to you to schedule a 30-minute meeting with your board; the written quote follows.",
    errorBody:
      "Something went wrong. Please try again or email us at info@gestionvelora.com.",
    sendAnother: "Send another message",
  },

  // Footer
  footer: {
    contact: "Contact",
    portals: "Portals",
    navigation: "Navigation",
    newsletter: "Newsletter",
    emailPlaceholder: "Email",
    subscribe: "Subscribe",
    home: "Home",
    allServices: "Services",
    standards: "Our standards",
    process: "Our process",
    testimonials: "Testimonials",
    portailsSection: "Portal access",
    faq: "FAQ",
    tarifs: "Pricing",
    insights: "Insights",
    contactLink: "Contact",
    privacy: "Privacy policy",
    madeWith: "Crafted with care →",
    managerPortal: "Manager portal",
    ownerPortal: "Owner portal",
    ourSite: "QR\u00a0code",
    qrClickMe: "Click me",
    qrIframeTitle: "Animated QR code linking to Gestion Velora",
    qrViewToggle: "QR view mode",
    qrView2d: "QR",
    qrView3d: "3D",
    qrScanAria: "Open gestionvelora.com - scan QR or tap",
    qrSeasonGroup: "QR tree season",
    qrSeasonSpring: "Spring",
    qrSeasonSummer: "Summer",
    qrSeasonAutumn: "Autumn",
    qrSeasonWinter: "Winter",
  },

  // Service page
  servicePage: {
    backToServices: "← All services",
    browseBy: "Browse by:",
    ourServices: "Our services",
    inDetail: "In detail",
    items: "items",
    introLead:
      "Fewer surprises, clearer operations, and a team that answers. We structure administration, maintenance, and stakeholder communication.",
    relatedInsightsLink: "Read our property management insights →",
    nextStepTitle: "Next step",
    nextStepText:
      "Tell us your context - we’ll suggest a short call to align on fit and priorities.",
    ctaTitle: "We're just getting started",
    ctaText: "Follow us or contact us directly at info@gestionvelora.com",
    planifyCall: "Request a proposal",
    scheduleCall: "Schedule a call",
    notFound: "Service not found",
    backHome: "Back to home",
    faqTitle: "Frequently asked questions",
  },

  // Blog
  blog: {
    briefLabel: "In brief:",
    title: "Insights",
    subtitle: "Thoughts and news on Montreal property management by Gestion Velora.",
    backToInsights: "← All insights",
    notFound: "Article not found",
    backToInsightsLink: "Back to insights",
    relatedPostsTitle: "Related reading",
    exploreServicesIntro: "Managing a building in Montreal? Our services:",
    contactQuestion: "Your building deserves structured management. Get a free proposal within 24h.",
    planifyCall: "Get a free proposal",
    contactUs: "Talk to the team",
    sourcesTitle: "Sources and methodology",
    faqTitle: "Frequently asked questions",
    datasetIntro: "Raw study data:",
    datasetLicence: "free to reuse with attribution to Gestion Velora and a link to this page.",
  },

  // Privacy
  privacy: {
    backHome: "← Back to home",
    title: "Privacy policy",
    p1:
      "Gestion Velora is committed to protecting the privacy of individuals who use its services and visit its website.",
    collectTitle: "Information collection",
    collectText:
      "We collect information you voluntarily provide when contacting us, including your name, email and message. This data is used only to respond to your requests and improve our services.",
    useTitle: "Use of information",
    useText:
      "Collected information is not shared with third parties. It is used solely for communication with Gestion Velora and client relationship management.",
    contactTitle: "Contact",
    contactText:
      "For any questions regarding this policy or your personal data, contact us at info@gestionvelora.com.",
  },

  // Terms
  terms: {
    backHome: "← Back to home",
    title: "Terms of use",
    effectiveDate: "Last updated: August 30, 2026",
    intro:
      "These terms govern use of the Gestion Velora website. Property management services are covered by a separate proposal and written agreement.",
    useTitle: "Website use",
    useText:
      "You may browse the site for information and contact us about our services. Fraudulent, abusive, or disruptive use of the website is prohibited.",
    informationTitle: "General information",
    informationText:
      "The website provides general information about property management in Quebec. It is not a substitute for legal, accounting, tax, or technical advice tailored to your situation. Consult official sources and a qualified professional when required.",
    intellectualTitle: "Intellectual property",
    intellectualText:
      "The website’s text, visuals, marks, and other elements belong to Gestion Velora or are used with permission. Substantial reproduction requires prior written authorization.",
    linksTitle: "External links",
    linksText:
      "The website links to public bodies and partners. Gestion Velora does not control their content, availability, or policies.",
    liabilityTitle: "Limitation of liability",
    liabilityText:
      "Gestion Velora works to keep information accurate and current but cannot guarantee that every item is error-free. Property decisions must be validated against the facts, documents, and rules applicable to the specific matter.",
    contactTitle: "Contact",
    contactText: "For questions about these terms, email us at",
  },

  // Common
  common: {
    brandName: "Gestion Velora",
  },

  // Services (full content for ServicePage)
  services: {
    "syndicat-copropriete": {
      title: "Condo board management",
      subtitle: "Condo management in Montreal for condo boards",
      metaTitle: "Condo Management Montreal | Gestion Velora",
      metaDescription:
        "Condo management in Montreal: AGM, budget, reserve fund and Loi 16. Typical published fee $33–$36 per unit/month. Request a quote.",
      description:
        "Gestion Velora is a Montreal condo corporation management firm specializing in full condo board administration. We handle the administrative, financial, and technical management of your condo corporation: annual budget, common fees, reserve fund, annual general meeting (AGM), condo register, common area maintenance, and follow-up on Civil Code of Québec obligations. Our dedicated condo manager ensures full transparency for the board and every unit owner. Our team administers over 200 units across more than 10 buildings in Greater Montreal.",
      offerings: [
        {
          title: "Condo corporation administration",
          items: [
            "Convening and conducting the annual general meeting (AGM)",
            "Meeting minutes and condo register maintenance",
            "Board decision management",
            "Condo corporation administration aligned with the Civil Code of Québec and the declaration",
          ],
          detailItems: [
            "Shared annual compliance calendar (AGM, budget, insurance, vendor contracts) with the board.",
            "Agenda preparation, document collection, and notice distribution within legal timelines.",
            "Structured minutes with decisions, owners, and clear follow-up deadlines.",
            "Condo register upkeep: declaration, building by-laws, AGM minutes, contracts, and financial statements.",
          ],
        },
        {
          title: "Financial and accounting management",
          items: [
            "Reserve fund management",
            "Annual condo budget preparation",
            "Common fee and special assessment collection",
            "Montreal condo financial management with clear monthly reports",
          ],
          detailItems: [
            "Line-by-line annual budget with assumptions and year-over-year comparisons.",
            "Monthly variance tracking (budget vs actual) with corrective action recommendations.",
            "Collection dashboard for receivables, arrears, and staged recovery actions.",
            "Reserve fund planning aligned with building condition and upcoming capital work.",
          ],
        },
        {
          title: "Technical management and common area maintenance",
          items: [
            "Common area maintenance and condo management in Montreal",
            "Contractor selection and bid management",
            "Maintenance contract follow-up and preventive maintenance",
            "Emergency and claim management",
          ],
          detailItems: [
            "Project prioritization by risk, resident impact, and total lifecycle cost.",
            "Structured bid process (scope, timeline, criteria) for fair vendor comparison.",
            "Execution follow-up with checkpoints, approvals, and documented decisions.",
            "Emergency and claims coordination with insurers, experts, and residents.",
          ],
        },
        {
          title: "Communication and owner relations",
          items: [
            "Liaison with unit owners and the board",
            "Complaint and request handling",
            "Transparency in all condo corporation reports",
            "Ongoing administrative support for small and mid-sized condo corporations",
          ],
          detailItems: [
            "Single communication channel to reduce delays and conflicting information.",
            "Request handling with acknowledgement, priority level, and target resolution windows.",
            "Proactive notices ahead of interventions (work, access, disruptions, deadlines).",
            "Centralized documentation accessible to the board for decision continuity.",
          ],
        },
      ],
      faq: [
        {
          q: "How much does condo management cost in Montreal?",
          a: "At Gestion Velora, condo management typically costs $33 to $36 per unit per month, before taxes, management software included, for buildings of 6 units or more. For small syndicates of 6 to 12 units, the Essential plan can go down to $25 per unit per month. The final amount depends on the mandate; details are on our pricing page.",
        },
        {
          q: "Are there setup fees when switching condo managers?",
          a: "No. Onboarding, file transfer, and portal setup are included in the first month at no additional cost. Most mandates are 12-month agreements, renewable annually.",
        },
        {
          q: "How long does it take to switch condo managers?",
          a: "A transition typically takes 60 days, the time needed to transfer the syndicate's files and set up the portal. Onboarding, file transfer, and portal setup are included at no additional cost.",
        },
        {
          q: "Who prepares the syndicate's annual financial statements?",
          a: "Our team prepares them, based on the bookkeeping and the monthly financial reports provided to the board.",
        },
        {
          q: "What software runs the owner portal?",
          a: "We use our own management software, included in the fee. The portal gives access to the syndicate's documents, budgets, and decisions at any time.",
        },
        {
          q: "How do you choose a condo corporation manager in Montreal?",
          a: "Look for a Montreal condo corporation manager who can handle administration, financial management, technical coordination, register maintenance, AGM preparation, and owner communication. Gestion Velora combines clear reporting, proactive follow-up, and 24/7 support for condo boards.",
        },
        {
          q: "Do you manage small condo corporations in Montreal?",
          a: "Yes. We support small and mid-sized condo corporations that want to delegate administrative and financial management while keeping board control over decisions. A mandate can include budgets, common fees, minutes, register maintenance, and vendor follow-up.",
        },
        {
          q: "How often should the reserve study be updated?",
          a: "The reserve fund study (Civil Code, art. 1071) must be obtained every five years under the regulation effective August 14, 2025. Existing syndicates have a transition period of three years and one day, until August 15, 2028, for their first study. This cycle is separate from annual maintenance-log updates.",
        },
        {
          q: "Can owners access meeting minutes and budgets?",
          a: "Yes: financial and decision transparency matters; rigorous records reduce disputes about votes and spending.",
        },
        {
          q: "What is the difference between the reserve fund and the annual operating budget?",
          a: "The operating budget funds day-to-day operations; the reserve fund funds major work and planned replacements identified in the reserve study.",
        },
        {
          q: "What are the legal obligations of a condo board in Quebec?",
          a: "The Civil Code of Québec governs syndicate duties: annual meetings, budgets, common fees and the reserve fund (arts. 1071–1072), the register and document access (arts. 1070–1070.1), the maintenance log (art. 1070.2), insurance and the self-insurance fund (arts. 1071.1 and 1073). Law 141 reformed insurance; Laws 16 and 31 underpin the log and reserve fund study requirements. A manager assists the board, which retains its responsibilities.",
        },
        {
          q: "What is the difference between a condo management firm and self-management?",
          a: "Self-management places all administrative, financial, and technical responsibilities on board members, which can be a significant burden. Hiring a professional condo management firm delegates these duties to a dedicated manager, ensures regulatory compliance, and frees the board to focus on strategic decisions.",
        },
        {
          q: "What must the condo register contain?",
          a: "Article 1070 of the Civil Code of Québec lists the declaration, building by-laws, minutes, written resolutions, financial statements, contracts, plans, maintenance log, reserve fund study and description of private portions, among other documents. Article 1070.1 governs consultation at reasonable hours in the presence of a director or designated person, and copies subject to reasonable fees. Applicable personal-information rules must also be respected.",
        },
      ],
    },
    airbnb: {
      title: "Airbnb and short-term rental management",
      subtitle: "Airbnb management in Montreal: listings, guests and compliance",
      metaTitle: "Airbnb Management Montreal | Gestion Velora",
      metaDescription:
        "Airbnb and vacation rental management in Montreal: listings, guests, turnovers, pricing and CITQ compliance. Short-term rental, end to end.",
      description:
        "Gestion Velora handles full management of your short-term rental properties in Montreal. Reservations, cleaning, maintenance, and guest communication, all managed for you. Our team operates more than 200 units in total across Greater Montreal, with 24/7 availability for emergencies.",
      offerings: [
        {
          title: "Reservation management",
          items: [
            "Listing and pricing optimization",
            "Request and confirmation handling",
            "Check-in and check-out coordination",
            "Review and reputation tracking",
          ],
          detailItems: [
            "Dynamic pricing updates based on seasonality, local events, and occupancy trends.",
            "Templated but personalized guest messaging to improve conversion and trust.",
            "Guided check-in flows with clear instructions and automated reminders.",
            "Review monitoring with quality action plans to improve overall rating.",
          ],
        },
        {
          title: "Day-to-day operations",
          items: [
            "Professional cleaning between stays",
            "Key handoff and guest welcome",
            "Maintenance and repairs",
            "24/7 emergency management",
          ],
          detailItems: [
            "Unit-specific cleaning checklists and quality control before each arrival.",
            "Tight field-team coordination during same-day turnovers.",
            "Preventive maintenance routines to reduce failures and last-minute cancellations.",
            "24/7 incident escalation by severity (access, equipment, safety) until closure.",
          ],
        },
        {
          title: "Compliance and regulation",
          items: [
            "Compliance with Montreal bylaws",
            "Registration and required permits",
            "Insurance and liability",
            "Tax compliance",
          ],
          detailItems: [
            "Ongoing verification of applicable rules (zoning, condo rules, municipal requirements).",
            "Permit and renewal tracking to avoid interruption of operations.",
            "Document framework for insurance, liability, and guest incident records.",
            "Structured revenue/expense reporting package to support tax compliance.",
          ],
        },
      ],
      faq: [
        {
          q: "How much does Airbnb management cost in Montreal?",
          a: "Our Airbnb management fee is typically 18% to 25% of booking revenue, depending on volume, property type, and service scope. Details are on our pricing page.",
        },
        {
          q: "Do I need a municipal permit or classification for short-term rentals in Montreal?",
          a: "The City regulates tourist lodging: confirm the applicable category on Montreal’s official site; we track requirements to reduce operational interruptions.",
        },
        {
          q: "Is a standard homeowner policy enough for Airbnb?",
          a: "Often not; endorsements or tailored coverage are required, and we help you validate coverage with your insurer before listing.",
        },
        {
          q: "How are taxes and rental income tracked?",
          a: "Applicable obligations (depending on your situation) should be built into the operating model; we document flows for owner transparency.",
        },
      ],
    },
    location: {
      title: "Residential and commercial rental management",
      subtitle: "Rental management in Montreal, residential and commercial",
      metaTitle: "Rental Management Montreal | Gestion Velora",
      metaDescription:
        "Rental management in Montreal, residential and commercial: tenants, leases, rent collection, maintenance and monthly reports. Request a quote.",
      description:
        "Gestion Velora manages your residential and commercial rental properties in Montreal with rigour and professionalism. From tenant screening to rent and maintenance follow-up, we deliver calm, profitable management. For commercial buildings, we handle commercial leases, maintenance, tenant relations, and operating-cost control. Our team manages more than 200 units in Greater Montreal, and occupancy in our rental portfolio holds at 98%.",
      offerings: [
        {
          title: "Tenant screening",
          items: [
            "Advertising and listing distribution",
            "Tours and applicant screening",
            "Credit and reference checks",
            "Lease drafting and signing",
          ],
          detailItems: [
            "Listing positioning (price, photos, messaging) to attract better-fit applicants.",
            "Pre-screening before visits to reduce vacancy time and no-shows.",
            "Documented checks (employment, credit, references) using a consistent risk grid.",
            "Compliant lease package with clear explanation of tenant obligations.",
          ],
        },
        {
          title: "Rent and financial management",
          items: [
            "Rent collection",
            "Non-payment follow-up",
            "Detailed financial reports",
            "Security deposit management",
          ],
          detailItems: [
            "Automated collection workflows and regular reconciliation for reliable cash visibility.",
            "Early-stage arrears process with documented notices and escalation.",
            "Monthly owner reporting (income, expenses, work orders, incidents) by property.",
            "Administrative tracking for deposits and rent adjustments under current rules.",
          ],
        },
        {
          title: "Maintenance",
          items: [
            "Repair coordination",
            "Periodic inspections",
            "Vendor relations",
            "Emergency handling",
          ],
          detailItems: [
            "Issue triage by urgency to protect assets and tenant satisfaction.",
            "Planned inspections with photo reports and prioritized corrective actions.",
            "Qualified vendor network with tracking on cost, lead time, and quality.",
            "Clear emergency response protocol to limit damage and downtime.",
          ],
        },
        {
          title: "Tenant relations",
          items: [
            "Transparent communication",
            "Request and complaint handling",
            "Lease renewal and termination",
            "Mediation in disputes",
          ],
          detailItems: [
            "Single point of contact to keep communication calm and consistent.",
            "Internal SLAs for routine requests with visible progress updates.",
            "Proactive renewal management (deadlines, terms, and required documentation).",
            "Structured mediation when conflicts arise, with written traceability.",
          ],
        },
        {
          title: "Commercial buildings",
          items: [
            "Commercial lease management and renewals",
            "Commercial rent and common charge tracking",
            "Preventive maintenance of commercial spaces",
            "Commercial tenant relations",
          ],
          detailItems: [
            "Commercial lease management and renewals",
            "Commercial rent and common charge tracking",
            "Preventive maintenance of commercial spaces",
            "Commercial tenant relations",
            "Tendering for major works",
            "Yield optimization and asset value growth",
          ],
        },
      ],
      faq: [
        {
          q: "What is rental management in Montreal?",
          a: "It means we take charge of your rental buildings, residential or commercial: tenant screening, leases, rent collection, maintenance, and monthly reports, so you don't have to follow every detail day to day.",
        },
        {
          q: "Do you also manage commercial buildings?",
          a: "Yes. For commercial buildings, we manage commercial leases and renewals, rent and common charge tracking, preventive maintenance of the spaces, tenant relations, and tendering for major works.",
        },
        {
          q: "How are arrears and collections handled?",
          a: "Progressive follow-up, documented files, and compliance with Residential Tenancy Tribunal (TAL) timelines, protecting cash flow while staying within the rules.",
        },
        {
          q: "Who drafts leases and renewals?",
          a: "We align templates with your property rules and current law, then track renewal deadlines.",
        },
        {
          q: "How fast do you respond to urgent tenant requests?",
          a: "We prioritize emergencies (safety, heat, water) with acknowledgement and vendor escalation; routine requests get tracked timelines.",
        },
      ],
    },

    "gestion-condo": {
      title: "Condo management in Montreal",
      subtitle: "Condo property manager for condo syndicates and unit owners in Montreal",
      metaTitle: "Condo Management Montreal — budget & compliance | Gestion Velora",
      metaDescription:
        "Condo management in Montreal: daily administration, finances, maintenance, communication, and support for unit owners.",
      description:
        "Looking for a condo management company in Montreal? Gestion Velora handles full condo administration: board governance, annual budget, reserve fund, common area maintenance, annual general meeting (AGM), and follow-up on Civil Code of Québec obligations. Our condo managers serve all Montreal neighbourhoods and the greater metropolitan area, covering more than 200 units backed by a 24/7 response team.",
      offerings: [
        {
          title: "Condo board administration",
          items: [
            "Annual general meeting (AGM) preparation and facilitation",
            "Meeting minutes and condo register",
            "Declaration of co-ownership compliance",
            "Civil Code of Québec and municipal regulation follow-up",
          ],
          detailItems: [
            "Full AGM preparation: agenda, legal notices, minutes, and decision tracking.",
            "Ongoing maintenance of the condo register, accessible to the board at all times.",
            "Regulatory monitoring: the Civil Code of Québec, maintenance logs and reserve fund studies (Laws 16 and 31), insurance (Law 141), and municipal rules.",
            "Single point of contact between the board, unit owners, and suppliers.",
          ],
        },
        {
          title: "Condo finances and budget",
          items: [
            "Annual budget preparation and monitoring",
            "Common fee collection",
            "Reserve fund management",
            "Monthly transparent financial reports",
          ],
          detailItems: [
            "Detailed annual budget with documented assumptions and comparison to prior year.",
            "Monthly common fee tracking with progressive follow-up and accounting traceability.",
            "Reserve fund planning aligned with the building's condition and upcoming capital work.",
            "Clear financial dashboards for the board and unit owner assemblies.",
          ],
        },
        {
          title: "Condo maintenance and repairs",
          items: [
            "Common area maintenance",
            "Contractor coordination and tendering",
            "Preventive maintenance and inspections",
            "24/7 emergency response",
          ],
          detailItems: [
            "Preventive maintenance schedule tailored to the building to reduce long-term costs.",
            "Structured tendering with qualified vendor selection and job-site follow-up.",
            "Annual common area inspection with photo report and prioritized action list.",
            "24-hour emergency line to respond quickly to incidents and claims.",
          ],
        },
        {
          title: "Unit owner communication",
          items: [
            "Dedicated contact for unit owners",
            "Request and complaint management",
            "Board decision transparency",
            "Centralized, accessible documentation",
          ],
          detailItems: [
            "One point of contact for all unit owner, board, and vendor requests.",
            "Systematic acknowledgement and communicated resolution timelines for every request.",
            "Proactive communications before major interventions (work, outages, assemblies).",
            "Online portal to consult documents, budgets, and decisions at any time.",
          ],
        },
      ],
      faq: [
        {
          q: "What is the difference between condo management and condo board management?",
          a: "In Quebec, both terms refer to managing a divided co-ownership property. The condo corporation (syndicat) is the legal entity grouping all unit owners; condo management refers to the administrative, financial, and technical tasks delegated to a professional manager like Gestion Velora.",
        },
        {
          q: "How much does condo management cost in Montreal?",
          a: "Condo management fees vary by building size and required services. At Gestion Velora, condo board packages typically run $33–$36/unit/month depending on the mandate, management software included; small syndicates of 6 to 12 units can be quoted from $25/unit/month. Long-term rental fees are structured as one month's rent. Contact us for a personalized quote.",
        },
        {
          q: "Is my condo too small to hire a professional manager?",
          a: "No. We work with buildings from 6 units. For small condos, professional management is often even more valuable: board members have limited time and expertise, and management errors (insufficient reserve fund, unmet Civil Code obligations) can be costly.",
        },
        {
          q: "Can we switch condo management companies mid-year?",
          a: "Yes. A condo board can terminate its management contract under the agreed terms (typically 30–90 days notice). Gestion Velora facilitates the transition by taking over existing files, the register, and contracts to ensure continuity of service.",
        },
      ],
    },

  },

  // Lead capture
  leadCapture: {
    eyebrow: "Free guide",
    title: "5 Property Management Mistakes to Avoid in Quebec",
    subtitle:
      "Condo boards, Airbnb hosts, landlords — the costly errors and how to avoid them. Sent straight to your inbox.",
    placeholder: "Your email address",
    cta: "Get the guide",
    success: "Thank you! You'll receive the guide shortly. Check your inbox (and spam folder).",
    error: "Submission failed. Try again or email us at info@gestionvelora.com.",
    legal: "Zero spam. One-time send.",
  },
};
