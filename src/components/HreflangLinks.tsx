import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { getPathWithoutLocale, addLocaleToPath } from "../i18n";
import { translateRoute } from "../data/localized-routes";

const SITE_URL = "https://www.gestionvelora.com";

export function HreflangLinks() {
  const { pathname } = useLocation();

  useEffect(() => {
    // A few routes carry a different slug per locale (plex tools, the
    // transition page); each alternate must point at that locale's own slug.
    const pathWithoutLocale = getPathWithoutLocale(pathname);
    const frPath = translateRoute(pathWithoutLocale, "fr");
    const frUrl = SITE_URL + (frPath === "/" ? "/" : frPath);
    const enPath = addLocaleToPath(translateRoute(pathWithoutLocale, "en"), "en");
    const enUrl = SITE_URL + (enPath === "/en" ? "/en/" : enPath);

    const removeExisting = () => {
      document.querySelectorAll('link[rel="alternate"][hreflang]').forEach((el) => el.remove());
    };

    removeExisting();

    const fr = document.createElement("link");
    fr.rel = "alternate";
    fr.hreflang = "fr-CA";
    fr.href = frUrl;
    document.head.appendChild(fr);

    const en = document.createElement("link");
    en.rel = "alternate";
    en.hreflang = "en-CA";
    en.href = enUrl;
    document.head.appendChild(en);

    const xDefault = document.createElement("link");
    xDefault.rel = "alternate";
    xDefault.hreflang = "x-default";
    xDefault.href = frUrl;
    document.head.appendChild(xDefault);

    return removeExisting;
  }, [pathname]);

  return null;
}
