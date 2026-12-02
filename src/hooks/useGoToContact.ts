import { useCallback } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useLocale } from "../context/LocaleContext";
import { buildContactPath, CONTACT_FORM_HASH, type ContactIntent } from "../lib/contactIntent";

function scrollToContactTarget() {
  const form = document.getElementById(CONTACT_FORM_HASH);
  const section = document.getElementById("contact");
  (form ?? section)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

/**
 * Opens the dedicated, crawlable contact route and scrolls to its form.
 *
 * Pass an intent (topic, lead source, estimator figures) to pre-fill the form
 * and attribute the lead; `goToContact` accepts a per-click override so one
 * hook can serve several buttons in a section.
 */
export function useGoToContact(defaultIntent: ContactIntent = {}) {
  const navigate = useNavigate();
  const location = useLocation();
  const { locale } = useLocale();
  const contactPath = locale === "fr" ? "/contact" : "/en/contact";
  const contactHref = buildContactPath(locale, defaultIntent);

  const goToContact = useCallback(
    (e?: React.MouseEvent, intent: ContactIntent = defaultIntent) => {
      e?.preventDefault();
      const onContactPage = location.pathname === contactPath;
      void navigate(buildContactPath(locale, intent), { replace: onContactPage });
      if (onContactPage) {
        scrollToContactTarget();
      } else {
        window.setTimeout(scrollToContactTarget, 320);
      }
    },
    [contactPath, defaultIntent, locale, location.pathname, navigate]
  );

  return { contactHref, goToContact };
}
