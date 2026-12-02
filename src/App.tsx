import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ScrollToHash } from "./components/ScrollToHash";
import { ScrollToTop } from "./components/ScrollToTop";
import { TransitionProvider } from "./context/TransitionContext";
import { LocaleProvider } from "./context/LocaleContext";
import { HomePage } from "./pages/HomePage";
import { Layout } from "./pages/Layout";

const TarifsPage = lazy(() => import("./pages/TarifsPage").then((m) => ({ default: m.TarifsPage })));
const TrustDocumentPage = lazy(() =>
  import("./pages/TrustDocumentPage").then((m) => ({ default: m.TrustDocumentPage })),
);
const PrivacyPage = lazy(() => import("./pages/PrivacyPage").then((m) => ({ default: m.PrivacyPage })));
const TermsPage = lazy(() => import("./pages/TermsPage").then((m) => ({ default: m.TermsPage })));
const ContactPage = lazy(() => import("./pages/ContactPage").then((m) => ({ default: m.ContactPage })));
const BlogPage = lazy(() => import("./pages/BlogPage").then((m) => ({ default: m.BlogPage })));
const BlogPostPage = lazy(() => import("./pages/BlogPostPage").then((m) => ({ default: m.BlogPostPage })));
const CompareIndexPage = lazy(() =>
  import("./pages/CompareIndexPage").then((m) => ({ default: m.CompareIndexPage })),
);
const ComparisonPage = lazy(() => import("./pages/ComparisonPage").then((m) => ({ default: m.ComparisonPage })));
const LocationPage = lazy(() => import("./pages/LocationPage").then((m) => ({ default: m.LocationPage })));
const LocationsIndexPage = lazy(() =>
  import("./pages/LocationsIndexPage").then((m) => ({ default: m.LocationsIndexPage })),
);
const ServicePage = lazy(() => import("./pages/ServicePage").then((m) => ({ default: m.ServicePage })));
const ServicesIndexPage = lazy(() =>
  import("./pages/ServicesIndexPage").then((m) => ({ default: m.ServicesIndexPage })),
);
const VideoPage = lazy(() => import("./pages/VideoPage").then((m) => ({ default: m.VideoPage })));
const PlexCalculatorPage = lazy(() => import("./pages/PlexCalculatorPage"));
const PlexReferencePage = lazy(() => import("./pages/PlexReferencePage"));
const PlexRadarPage = lazy(() => import("./pages/PlexRadarPage"));
const TransitionPage = lazy(() =>
  import("./pages/TransitionPage").then((m) => ({ default: m.TransitionPage })),
);

function RouteFallback() {
  return (
    <div
      className="flex-1 min-h-screen w-full bg-nd-canvas flex items-center justify-center"
      aria-busy="true"
      aria-label="Chargement"
    >
      <div className="h-9 w-9 rounded-full border-2 border-nd-border border-t-nd-primary animate-spin opacity-80" />
    </div>
  );
}

function NotFound() {
  return (
    <div className="min-h-screen bg-nd-canvas text-nd-primary flex flex-col items-center justify-center gap-6 p-8 text-center">
      <p className="text-7xl font-bold text-nd-accent leading-none">404</p>
      <h1 className="text-xl font-semibold">Page introuvable</h1>
      <p className="text-nd-secondary max-w-sm leading-relaxed">
        Cette adresse n&apos;existe pas sur le site de Gestion Velora.
      </p>
      <nav className="flex gap-6 flex-wrap justify-center text-nd-accent underline-offset-4">
        <a href="/" className="hover:underline">Accueil</a>
        <a href="/locations" className="hover:underline">Villes desservies</a>
        <a href="/en/locations" className="hover:underline">Cities we serve</a>
      </nav>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
        <LocaleProvider>
          <TransitionProvider>
            <ScrollToTop />
            <ScrollToHash />
            <Routes>
              <Route path="/" element={<Layout />}>
                <Route index element={<HomePage />} />
                <Route
                  path="services"
                  element={
                    <Suspense fallback={<RouteFallback />}>
                      <ServicesIndexPage />
                    </Suspense>
                  }
                />
                <Route
                  path="services/:slug"
                  element={
                    <Suspense fallback={<RouteFallback />}>
                      <ServicePage />
                    </Suspense>
                  }
                />
                <Route
                  path="compare"
                  element={
                    <Suspense fallback={<RouteFallback />}>
                      <CompareIndexPage />
                    </Suspense>
                  }
                />
                <Route
                  path="compare/:comparisonSlug"
                  element={
                    <Suspense fallback={<RouteFallback />}>
                      <ComparisonPage />
                    </Suspense>
                  }
                />
                <Route
                  path="locations"
                  element={
                    <Suspense fallback={<RouteFallback />}>
                      <LocationsIndexPage />
                    </Suspense>
                  }
                />
                <Route
                  path="location/:locationSlug"
                  element={
                    <Suspense fallback={<RouteFallback />}>
                      <LocationPage />
                    </Suspense>
                  }
                />
                <Route
                  path="blog"
                  element={
                    <Suspense fallback={<RouteFallback />}>
                      <BlogPage />
                    </Suspense>
                  }
                />
                <Route
                  path="blog/:slug"
                  element={
                    <Suspense fallback={<RouteFallback />}>
                      <BlogPostPage />
                    </Suspense>
                  }
                />
                <Route
                  path="calculateur-rendement-plex-montreal"
                  element={
                    <Suspense fallback={<RouteFallback />}>
                      <PlexCalculatorPage />
                    </Suspense>
                  }
                />
                <Route
                  path="guide-achat-plex-montreal"
                  element={
                    <Suspense fallback={<RouteFallback />}>
                      <PlexReferencePage />
                    </Suspense>
                  }
                />
                <Route path="immeubles-a-revenus-a-vendre-montreal" element={<Suspense fallback={<RouteFallback />}><PlexRadarPage /></Suspense>} />
                <Route
                  path="changer-de-gestionnaire-copropriete"
                  element={
                    <Suspense fallback={<RouteFallback />}>
                      <TransitionPage />
                    </Suspense>
                  }
                />
                <Route path="faq" element={<Navigate to="/#faq" replace />} />
                <Route
                  path="tarifs"
                  element={
                    <Suspense fallback={<RouteFallback />}>
                      <TarifsPage />
                    </Suspense>
                  }
                />
                <Route
                  path="privacy"
                  element={
                    <Suspense fallback={<RouteFallback />}>
                      <PrivacyPage />
                    </Suspense>
                  }
                />
                <Route
                  path="terms"
                  element={
                    <Suspense fallback={<RouteFallback />}>
                      <TermsPage />
                    </Suspense>
                  }
                />
                <Route
                  path="contact"
                  element={
                    <Suspense fallback={<RouteFallback />}>
                      <ContactPage />
                    </Suspense>
                  }
                />
                <Route
                  path="about"
                  element={
                    <Suspense fallback={<RouteFallback />}>
                      <TrustDocumentPage />
                    </Suspense>
                  }
                />
                <Route
                  path="editorial-policy"
                  element={
                    <Suspense fallback={<RouteFallback />}>
                      <TrustDocumentPage />
                    </Suspense>
                  }
                />
                <Route
                  path="sources"
                  element={
                    <Suspense fallback={<RouteFallback />}>
                      <TrustDocumentPage />
                    </Suspense>
                  }
                />
                <Route
                  path="methodology"
                  element={
                    <Suspense fallback={<RouteFallback />}>
                      <TrustDocumentPage />
                    </Suspense>
                  }
                />
                <Route
                  path="trust-proof"
                  element={
                    <Suspense fallback={<RouteFallback />}>
                      <TrustDocumentPage />
                    </Suspense>
                  }
                />
                <Route
                  path="video/hero-bg-mobile"
                  element={
                    <Suspense fallback={<RouteFallback />}>
                      <VideoPage />
                    </Suspense>
                  }
                />
              </Route>
              <Route path="/en" element={<Layout />}>
                <Route index element={<HomePage />} />
                <Route
                  path="services"
                  element={
                    <Suspense fallback={<RouteFallback />}>
                      <ServicesIndexPage />
                    </Suspense>
                  }
                />
                <Route
                  path="services/:slug"
                  element={
                    <Suspense fallback={<RouteFallback />}>
                      <ServicePage />
                    </Suspense>
                  }
                />
                <Route
                  path="compare"
                  element={
                    <Suspense fallback={<RouteFallback />}>
                      <CompareIndexPage />
                    </Suspense>
                  }
                />
                <Route
                  path="compare/:comparisonSlug"
                  element={
                    <Suspense fallback={<RouteFallback />}>
                      <ComparisonPage />
                    </Suspense>
                  }
                />
                <Route
                  path="locations"
                  element={
                    <Suspense fallback={<RouteFallback />}>
                      <LocationsIndexPage />
                    </Suspense>
                  }
                />
                <Route
                  path="location/:locationSlug"
                  element={
                    <Suspense fallback={<RouteFallback />}>
                      <LocationPage />
                    </Suspense>
                  }
                />
                <Route
                  path="blog"
                  element={
                    <Suspense fallback={<RouteFallback />}>
                      <BlogPage />
                    </Suspense>
                  }
                />
                <Route
                  path="blog/:slug"
                  element={
                    <Suspense fallback={<RouteFallback />}>
                      <BlogPostPage />
                    </Suspense>
                  }
                />
                <Route
                  path="montreal-plex-investment-calculator"
                  element={
                    <Suspense fallback={<RouteFallback />}>
                      <PlexCalculatorPage />
                    </Suspense>
                  }
                />
                <Route
                  path="montreal-plex-buyer-guide"
                  element={
                    <Suspense fallback={<RouteFallback />}>
                      <PlexReferencePage />
                    </Suspense>
                  }
                />
                <Route path="montreal-income-properties-for-sale" element={<Suspense fallback={<RouteFallback />}><PlexRadarPage /></Suspense>} />
                <Route
                  path="switching-condo-manager"
                  element={
                    <Suspense fallback={<RouteFallback />}>
                      <TransitionPage />
                    </Suspense>
                  }
                />
                <Route path="faq" element={<Navigate to="/en/#faq" replace />} />
                <Route
                  path="tarifs"
                  element={
                    <Suspense fallback={<RouteFallback />}>
                      <TarifsPage />
                    </Suspense>
                  }
                />
                <Route
                  path="privacy"
                  element={
                    <Suspense fallback={<RouteFallback />}>
                      <PrivacyPage />
                    </Suspense>
                  }
                />
                <Route
                  path="terms"
                  element={
                    <Suspense fallback={<RouteFallback />}>
                      <TermsPage />
                    </Suspense>
                  }
                />
                <Route
                  path="contact"
                  element={
                    <Suspense fallback={<RouteFallback />}>
                      <ContactPage />
                    </Suspense>
                  }
                />
                <Route
                  path="about"
                  element={
                    <Suspense fallback={<RouteFallback />}>
                      <TrustDocumentPage />
                    </Suspense>
                  }
                />
                <Route
                  path="editorial-policy"
                  element={
                    <Suspense fallback={<RouteFallback />}>
                      <TrustDocumentPage />
                    </Suspense>
                  }
                />
                <Route
                  path="sources"
                  element={
                    <Suspense fallback={<RouteFallback />}>
                      <TrustDocumentPage />
                    </Suspense>
                  }
                />
                <Route
                  path="methodology"
                  element={
                    <Suspense fallback={<RouteFallback />}>
                      <TrustDocumentPage />
                    </Suspense>
                  }
                />
                <Route
                  path="trust-proof"
                  element={
                    <Suspense fallback={<RouteFallback />}>
                      <TrustDocumentPage />
                    </Suspense>
                  }
                />
                <Route
                  path="video/hero-bg-mobile"
                  element={
                    <Suspense fallback={<RouteFallback />}>
                      <VideoPage />
                    </Suspense>
                  }
                />
              </Route>
              <Route path="*" element={<NotFound />} />
            </Routes>
          </TransitionProvider>
        </LocaleProvider>
      </BrowserRouter>
  );
}

export default App;
