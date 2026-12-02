import { useEffect, useMemo, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import type { TFunction } from "i18next";
import { motion, AnimatePresence } from "framer-motion";
import { ScrollReveal } from "./ScrollReveal";
import { ContactCustomSelect } from "./ContactCustomSelect";
import { InternalLink } from "./InternalLink";
import { CONTACT_FORM_USE_API, WEB3FORMS_ACCESS_KEY } from "../config";
import { trackGenerateLead } from "../lib/analytics";
import { parseContactIntent, type ContactIntent, type ContactTopic, type LeadSource } from "../lib/contactIntent";
import { TRANSITION_PATHS } from "../data/transition";
import { useLocale } from "../context/LocaleContext";

const NOTIFICATION_EMAIL = "info@gestionvelora.com";

type Inquiry = "" | "syndic" | "landlord" | "airbnb" | "other";
type Topic = ContactTopic;
type BoardRole = "" | "president" | "administrator" | "owner" | "other";
type StartWindow = "" | "asap" | "1-3" | "3-6" | "later";

type Estimate = { units: number; low: number; high: number };

type FormData = {
  topic: Topic;
  name: string;
  email: string;
  message: string;
  inquiry: Inquiry;
  units: string;
  city: string;
  boardRole: BoardRole;
  startWindow: StartWindow;
};

const WEB3FORMS_URL = "https://api.web3forms.com/submit";
const FEE_STUDY_PATH = "/blog/etude-frais-gestion-immobiliere-quebec-2026";
const CHECKLIST_PATH = "/blog/checklist-loi-16-syndicat-copropriete";

const contactFieldBorder =
  "border border-nd-border-visible focus:border-nd-primary focus:outline-none transition-colors";
const contactInputClass = `w-full min-h-12 h-12 box-border rounded-md bg-nd-canvas px-4 py-0 text-base leading-[3rem] font-nd-grotesk text-nd-primary placeholder:text-nd-secondary/80 ${contactFieldBorder}`;
const contactTextareaClass = `min-h-[8.5rem] w-full resize-none rounded-md bg-nd-canvas px-4 py-3 text-base leading-relaxed font-nd-grotesk text-nd-primary placeholder:text-nd-secondary/80 ${contactFieldBorder}`;
const labelClass = "block font-nd-mono text-[10px] uppercase tracking-[0.12em] text-nd-secondary";

const EMPTY_FORM: FormData = {
  topic: "general",
  name: "",
  email: "",
  message: "",
  inquiry: "",
  units: "",
  city: "",
  boardRole: "",
  startWindow: "",
};

/** Topics that ask the qualifying questions (units, city, board role, start date). */
function isBoardTopic(topic: Topic): boolean {
  return topic === "proposal" || topic === "planning";
}

function formFromIntent(intent: ContactIntent): FormData {
  const topic = intent.topic ?? "general";
  return {
    ...EMPTY_FORM,
    topic,
    // Proposal and planning requests come from condo pages; the board profile is the default.
    inquiry: isBoardTopic(topic) ? "syndic" : "",
    units: intent.units ? String(intent.units) : "",
  };
}

function estimateFromIntent(intent: ContactIntent): Estimate | null {
  return intent.units && intent.budgetLow && intent.budgetHigh
    ? { units: intent.units, low: intent.budgetLow, high: intent.budgetHigh }
    : null;
}

function inquiryLabel(t: TFunction, inquiry: Inquiry): string {
  switch (inquiry) {
    case "syndic":
      return t("contact.inquirySyndic");
    case "landlord":
      return t("contact.inquiryLandlord");
    case "airbnb":
      return t("contact.inquiryAirbnb");
    case "other":
      return t("contact.inquiryOther");
    default:
      return "";
  }
}

function topicLine(t: TFunction, topic: Topic): string {
  switch (topic) {
    case "general":
      return t("contact.topicGeneral");
    case "proposal":
      return t("contact.topicProposal");
    case "planning":
      return t("contact.topicPlanning");
    case "demo":
      return t("contact.topicDemo");
    case "communication":
      return t("contact.topicCommunication");
  }
}

function boardRoleLabel(t: TFunction, role: BoardRole): string {
  switch (role) {
    case "president":
      return t("contact.boardRolePresident");
    case "administrator":
      return t("contact.boardRoleAdministrator");
    case "owner":
      return t("contact.boardRoleOwner");
    case "other":
      return t("contact.boardRoleOther");
    default:
      return "";
  }
}

function startWindowLabel(t: TFunction, window: StartWindow): string {
  switch (window) {
    case "asap":
      return t("contact.startAsap");
    case "1-3":
      return t("contact.startOneToThree");
    case "3-6":
      return t("contact.startThreeToSix");
    case "later":
      return t("contact.startLater");
    default:
      return "";
  }
}

function sourceLabel(t: TFunction, source: LeadSource | undefined): string {
  switch (source) {
    case "estimator":
      return t("contact.sourceEstimator");
    case "transition":
      return t("contact.sourceTransition");
    case "checklist":
      return t("contact.sourceChecklist");
    case "pricing":
      return t("contact.sourcePricing");
    case "service":
      return t("contact.sourceService");
    default:
      return "";
  }
}

function emailSubject(topic: Topic, lang: string): string {
  const isEn = lang.startsWith("en");
  const site = isEn ? "Gestion Velora - Website contact" : "Gestion Velora - Contact site web";
  switch (topic) {
    case "proposal":
      return `${isEn ? "[Proposal]" : "[Proposition]"} ${site}`;
    case "planning":
      return `${isEn ? "[Board planning]" : "[Planification CA]"} ${site}`;
    case "demo":
      return `${isEn ? "[Demo]" : "[Démo]"} ${site}`;
    case "communication":
      return `[Communication] ${site}`;
    default:
      return site;
  }
}

export function ContactSection() {
  const { t, i18n } = useTranslation();
  const { locale } = useLocale();
  const { search } = useLocation();

  // The estimator, the transition page and the checklist hand their context
  // over in the query string; the form opens already filled in.
  const intent = useMemo(() => parseContactIntent(search), [search]);
  const [formData, setFormData] = useState<FormData>(() => formFromIntent(intent));
  const [estimate, setEstimate] = useState<Estimate | null>(() => estimateFromIntent(intent));
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [submittedTopic, setSubmittedTopic] = useState<Topic>("general");
  const appliedSearch = useRef(search);

  useEffect(() => {
    if (appliedSearch.current === search) return;
    appliedSearch.current = search;
    setFormData((previous) => ({
      ...formFromIntent(intent),
      name: previous.name,
      email: previous.email,
      message: previous.message,
      city: previous.city,
    }));
    setEstimate(estimateFromIntent(intent));
    setStatus("idle");
  }, [intent, search]);

  const money = useMemo(
    () =>
      new Intl.NumberFormat(locale === "fr" ? "fr-CA" : "en-CA", {
        style: "currency",
        currency: "CAD",
        maximumFractionDigits: 0,
      }),
    [locale],
  );

  const boardTopic = isBoardTopic(formData.topic);
  const proposal = formData.topic === "proposal";
  const estimateLine = estimate
    ? t("contact.estimateLine", { units: estimate.units, from: money.format(estimate.low), to: money.format(estimate.high) })
    : "";

  const setField = <K extends keyof FormData>(key: K, value: FormData[K]) => {
    setFormData((previous) => {
      const next = { ...previous, [key]: value };
      if (key === "topic" && isBoardTopic(value as Topic) && previous.inquiry === "") next.inquiry = "syndic";
      return next;
    });
    // An edited unit count no longer matches the carried-over budget.
    if (key === "units" && estimate && String(estimate.units) !== value) setEstimate(null);
  };

  const buildMessageBody = (): string => {
    const lines = [`${t("contact.topicLabel")}: ${topicLine(t, formData.topic)}`];
    const il = inquiryLabel(t, formData.inquiry);
    if (il) lines.push(`${t("contact.inquiryLabel")}: ${il}`);
    if (boardTopic) {
      if (formData.units.trim()) lines.push(`${t("contact.unitsLabel")}: ${formData.units.trim()}`);
      if (estimate) lines.push(`${t("contact.estimateLabel")}: ${estimateLine}`);
      if (formData.city.trim()) lines.push(`${t("contact.cityLabel")}: ${formData.city.trim()}`);
      const role = boardRoleLabel(t, formData.boardRole);
      if (role) lines.push(`${t("contact.boardRoleLabel")}: ${role}`);
      const start = startWindowLabel(t, formData.startWindow);
      if (start) lines.push(`${t("contact.startWindowLabel")}: ${start}`);
    }
    const source = sourceLabel(t, intent.source);
    if (source) lines.push(`${t("contact.sourceLabel")}: ${source}`);
    return `${lines.join("\n")}\n\n${formData.message}`;
  };

  const leadDetails = () => ({
    topic: formData.topic,
    inquiry: formData.inquiry,
    lead_source: intent.source,
    units: boardTopic && formData.units.trim() ? Number.parseInt(formData.units, 10) : undefined,
    estimated_budget_low: boardTopic ? estimate?.low : undefined,
    estimated_budget_high: boardTopic ? estimate?.high : undefined,
    city: boardTopic ? formData.city.trim() : undefined,
    board_role: boardTopic ? formData.boardRole : undefined,
    start_window: boardTopic ? formData.startWindow : undefined,
  });

  const submitMailto = () => {
    trackGenerateLead({ ...leadDetails(), submit_method: "mailto" });
    const subject = emailSubject(formData.topic, i18n.language);
    const mailto = `mailto:${NOTIFICATION_EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(buildMessageBody() + `\n\n-\n${formData.name}\n${formData.email}`)}`;
    window.location.href = mailto;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "submitting") return;

    if (!CONTACT_FORM_USE_API) {
      submitMailto();
      return;
    }

    setStatus("submitting");
    const messageBody = buildMessageBody();
    const subject = emailSubject(formData.topic, i18n.language);

    try {
      const res = await fetch(WEB3FORMS_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject,
          name: formData.name,
          email: formData.email,
          message: messageBody,
          from_name: formData.name,
          botcheck: "",
        }),
      });
      const data = (await res.json()) as { success?: boolean; message?: string };

      if (data.success) {
        trackGenerateLead({ ...leadDetails(), submit_method: "api" });
        setSubmittedTopic(formData.topic);
        setStatus("success");
        setFormData(EMPTY_FORM);
        setEstimate(null);
      } else {
        setStatus("error");
        if (import.meta.env.DEV && data.message) {
          console.warn("[Web3Forms]", data.message);
        }
      }
    } catch {
      setStatus("error");
    }
  };

  const resetToForm = () => setStatus("idle");

  const proofLinks = [
    { to: "/tarifs", label: t("contact.proofPricing") },
    { to: FEE_STUDY_PATH, label: t("contact.proofStudy") },
    { to: TRANSITION_PATHS.fr, label: t("contact.proofTransition") },
    { to: CHECKLIST_PATH, label: t("contact.proofChecklist") },
    { to: "/trust-proof", label: t("contact.proofTrust") },
  ];

  return (
    <section
      id="contact"
      className="relative pt-16 pb-24 lg:pt-20 lg:pb-32 px-6 lg:px-16 bg-nd-canvas overflow-x-hidden scroll-mt-24 border-t border-nd-border"
    >
      <div className="max-w-[90rem] mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-10 lg:gap-16">
          <ScrollReveal>
            <div className="max-w-lg">
              <p className="font-nd-mono text-[10px] uppercase tracking-[0.14em] text-nd-secondary mb-5">
                {t("contact.cta")}
              </p>
              <h2 id="contact-titre" className="font-nd-grotesk font-medium text-4xl lg:text-5xl text-nd-display leading-[1.06] tracking-[-0.02em] mb-5">
                {t("contact.title")}
              </h2>
              <p className="max-w-[64ch] font-nd-grotesk text-sm lg:text-base text-nd-secondary leading-relaxed">
                {t("contact.trustLine")}
              </p>

              {/* Verifiable material sits next to the decision: published prices, the fee study, the plan, the checklist. */}
              <aside id="contact-proof" aria-labelledby="contact-proof-title" className="mt-10 border-t border-nd-border pt-6">
                <h3 id="contact-proof-title" className="font-nd-mono text-[10px] uppercase tracking-[0.14em] text-nd-secondary mb-4">
                  {t("contact.proofHeading")}
                </h3>
                <ul className="space-y-3">
                  {proofLinks.map((link) => (
                    <li key={link.to} className="flex items-start gap-3">
                      <span aria-hidden className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-nd-primary" />
                      <InternalLink
                        to={link.to}
                        className="font-nd-grotesk text-sm text-nd-primary underline underline-offset-4 decoration-nd-border-visible hover:decoration-nd-primary leading-relaxed"
                      >
                        {link.label}
                      </InternalLink>
                    </li>
                  ))}
                </ul>
              </aside>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div className="w-full max-w-xl lg:ml-auto scroll-mt-24" id="contact-form">
              <AnimatePresence mode="wait">
                {status === "success" ? (
                  <motion.div
                    key="success"
                    role="status"
                    aria-live="polite"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25 }}
                    className="rounded-lg border border-nd-border-visible bg-nd-surface p-6 lg:p-7"
                  >
                    <p className="font-nd-grotesk font-medium text-xl text-nd-primary mb-2">
                      {t("contact.successTitle")}
                    </p>
                    <p className="font-nd-grotesk text-nd-secondary mb-2">
                      {isBoardTopic(submittedTopic) ? t("contact.successProposal") : t("contact.successBody")}
                    </p>
                    <p className="font-nd-grotesk text-sm text-nd-secondary mb-6">
                      {t("contact.successExpectation")}
                    </p>
                    <button
                      type="button"
                      onClick={resetToForm}
                      className="font-nd-mono text-[10px] uppercase tracking-[0.12em] text-nd-primary hover:text-nd-secondary transition-colors"
                    >
                      {t("contact.sendAnother")}
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    data-toolname="contact-form-submit"
                    data-tooldescription="Submit a property management contact request"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    {status === "error" && (
                      <p
                        role="alert"
                        className="mb-4 font-nd-mono text-[10px] uppercase tracking-[0.12em] text-[#D71921]"
                      >
                        {t("contact.errorBody")}
                      </p>
                    )}
                    <div className="space-y-5">
                      <div className="space-y-2">
                        <label id="contact-topic-label" htmlFor="contact-topic" className={labelClass}>
                          {t("contact.topicLabel")}
                        </label>
                        <ContactCustomSelect
                          id="contact-topic"
                          labelId="contact-topic-label"
                          value={formData.topic}
                          onChange={(v) => setField("topic", v as Topic)}
                          options={[
                            { value: "general", label: t("contact.topicGeneral") },
                            { value: "proposal", label: t("contact.topicProposal") },
                            { value: "planning", label: t("contact.topicPlanning") },
                            { value: "demo", label: t("contact.topicDemo") },
                            { value: "communication", label: t("contact.topicCommunication") },
                          ]}
                        />
                      </div>

                      {boardTopic && (
                        <fieldset id="contact-board-fields" className="space-y-5 rounded-lg border border-nd-border-visible bg-nd-surface p-4 sm:p-5">
                          <legend className="sr-only">{topicLine(t, formData.topic)}</legend>
                          <p className="font-nd-grotesk text-sm text-nd-secondary leading-relaxed">
                            {proposal ? t("contact.proposalIntro") : t("contact.planningIntro")}
                          </p>
                          {estimate && (
                            <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-nd-primary/30 bg-nd-primary/[0.05] px-4 py-3">
                              <div>
                                <p className="font-nd-mono text-[10px] uppercase tracking-[0.12em] text-nd-secondary">
                                  {t("contact.estimateLabel")}
                                </p>
                                <p className="font-nd-grotesk text-sm text-nd-primary mt-1">{estimateLine}</p>
                              </div>
                              <button
                                type="button"
                                onClick={() => setEstimate(null)}
                                className="font-nd-mono text-[10px] uppercase tracking-[0.12em] text-nd-secondary hover:text-nd-primary transition-colors"
                              >
                                {t("contact.estimateClear")}
                              </button>
                            </div>
                          )}
                          <div className="grid gap-5 sm:grid-cols-2">
                            <div className="space-y-2">
                              <label htmlFor="contact-units" className={labelClass}>
                                {t("contact.unitsLabel")}
                              </label>
                              <input
                                id="contact-units"
                                type="number"
                                inputMode="numeric"
                                min={1}
                                max={99999}
                                step={1}
                                placeholder={t("contact.unitsPlaceholder")}
                                value={formData.units}
                                onChange={(e) => setField("units", e.target.value)}
                                required={proposal}
                                className={contactInputClass}
                              />
                            </div>
                            <div className="space-y-2">
                              <label htmlFor="contact-city" className={labelClass}>
                                {t("contact.cityLabel")}
                              </label>
                              <input
                                id="contact-city"
                                type="text"
                                placeholder={t("contact.cityPlaceholder")}
                                value={formData.city}
                                onChange={(e) => setField("city", e.target.value)}
                                required
                                autoComplete="address-level2"
                                className={contactInputClass}
                              />
                            </div>
                          </div>
                          <div className="space-y-2">
                            <label id="contact-board-role-label" htmlFor="contact-board-role" className={labelClass}>
                              {t("contact.boardRoleLabel")}
                            </label>
                            <ContactCustomSelect
                              id="contact-board-role"
                              labelId="contact-board-role-label"
                              value={formData.boardRole}
                              onChange={(v) => setField("boardRole", v as BoardRole)}
                              placeholder={t("contact.boardRolePlaceholder")}
                              options={[
                                { value: "", label: t("contact.boardRolePlaceholder") },
                                { value: "president", label: t("contact.boardRolePresident") },
                                { value: "administrator", label: t("contact.boardRoleAdministrator") },
                                { value: "owner", label: t("contact.boardRoleOwner") },
                                { value: "other", label: t("contact.boardRoleOther") },
                              ]}
                            />
                          </div>
                          <div className="space-y-2">
                            <label id="contact-start-label" htmlFor="contact-start" className={labelClass}>
                              {t("contact.startWindowLabel")}
                            </label>
                            <ContactCustomSelect
                              id="contact-start"
                              labelId="contact-start-label"
                              value={formData.startWindow}
                              onChange={(v) => setField("startWindow", v as StartWindow)}
                              placeholder={t("contact.startWindowPlaceholder")}
                              options={[
                                { value: "", label: t("contact.startWindowPlaceholder") },
                                { value: "asap", label: t("contact.startAsap") },
                                { value: "1-3", label: t("contact.startOneToThree") },
                                { value: "3-6", label: t("contact.startThreeToSix") },
                                { value: "later", label: t("contact.startLater") },
                              ]}
                            />
                          </div>
                        </fieldset>
                      )}

                      <div className="space-y-2">
                        <label id="contact-inquiry-label" htmlFor="contact-inquiry" className={labelClass}>
                          {t("contact.inquiryLabel")}
                        </label>
                        <ContactCustomSelect
                          id="contact-inquiry"
                          labelId="contact-inquiry-label"
                          value={formData.inquiry}
                          onChange={(v) => setField("inquiry", v as Inquiry)}
                          placeholder={t("contact.inquiryPlaceholder")}
                          options={[
                            { value: "", label: t("contact.inquiryPlaceholder") },
                            { value: "syndic", label: t("contact.inquirySyndic") },
                            { value: "landlord", label: t("contact.inquiryLandlord") },
                            { value: "airbnb", label: t("contact.inquiryAirbnb") },
                            { value: "other", label: t("contact.inquiryOther") },
                          ]}
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="contact-name" className={labelClass}>
                          {t("contact.namePlaceholder")}
                        </label>
                        <motion.input
                          id="contact-name"
                          type="text"
                          aria-label={t("contact.namePlaceholder")}
                          placeholder={t("contact.namePlaceholder")}
                          value={formData.name}
                          onChange={(e) => setField("name", e.target.value)}
                          required
                          autoComplete="name"
                          className={contactInputClass}
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="contact-email" className={labelClass}>
                          {t("contact.emailPlaceholder")}
                        </label>
                        <motion.input
                          id="contact-email"
                          type="email"
                          aria-label={t("contact.emailPlaceholder")}
                          placeholder={t("contact.emailPlaceholder")}
                          value={formData.email}
                          onChange={(e) => setField("email", e.target.value)}
                          required
                          autoComplete="email"
                          className={contactInputClass}
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="contact-message" className={labelClass}>
                          {t("contact.messagePlaceholder")}
                        </label>
                        <motion.textarea
                          id="contact-message"
                          aria-label={t("contact.messagePlaceholder")}
                          placeholder={t("contact.messagePlaceholder")}
                          value={formData.message}
                          onChange={(e) => setField("message", e.target.value)}
                          rows={5}
                          // The qualifying fields already carry the request; the free text is optional there.
                          required={!boardTopic}
                          className={contactTextareaClass}
                        />
                      </div>
                    </div>
                    <motion.button
                      type="submit"
                      data-toolname="send-contact-message"
                      data-tooldescription="Send a message to Gestion Velora"
                      disabled={status === "submitting"}
                      className="mt-7 inline-flex self-start items-center justify-center min-h-[44px] px-5 py-2.5 rounded-md bg-nd-primary text-nd-canvas font-nd-mono text-[11px] tracking-[0.12em] uppercase border border-nd-primary transition-opacity hover:opacity-90 disabled:pointer-events-none disabled:opacity-55"
                    >
                      {status === "submitting" ? t("contact.sending") : t("contact.send")}
                    </motion.button>
                    {!CONTACT_FORM_USE_API && import.meta.env.DEV && (
                      <p className="mt-4 font-nd-grotesk text-xs text-black/45 dark:text-white/40">
                        Dev: set <code className="font-nd-mono">VITE_WEB3FORMS_ACCESS_KEY</code> in{" "}
                        <code className="font-nd-mono">.env.local</code> for API submit; otherwise mailto opens to{" "}
                        {NOTIFICATION_EMAIL}.
                      </p>
                    )}
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
