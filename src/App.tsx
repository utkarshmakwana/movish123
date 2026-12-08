import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Link } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { GetScrapValuePage } from './pages/GetScrapValuePage';
import { VehiclePage } from './pages/VehiclePage';
import { LocationsHubPage } from './pages/LocationsHubPage';
import { CityPage } from './pages/CityPage';
import { CityVehiclePage } from './pages/CityVehiclePage';
import { BuySparesPage } from './pages/BuySparesPage';
import { DocumentsAndEligibilityPage } from './pages/DocumentsAndEligibilityPage';
import { TrackStatusPage } from './pages/TrackStatusPage';
import { FleetAndDealersPage } from './pages/FleetAndDealersPage';
import { ScrapSellRepairPage } from './pages/ScrapSellRepairPage';
import {
  HowItWorksPage,
  CertificateOfDepositPage,
  RcDeregistrationPage,
  PickupServicePage,
  PolicyGuidePage,
} from './pages/InfoPages';
import {
  AboutAndAuthorisationPage,
  ReviewsPage,
  FaqPage,
  BlogIndexPage,
  BlogPostPage,
  ContactPage,
  PrivacyPolicyPage,
  TermsPage,
} from './pages/TrustAndContentPages';
import { VEHICLE_PAGES } from './data/vehicles';
import { Layout } from './components/Layout';
import { Lang } from './data/i18n';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function NotFoundPage() {
  return (
    <Layout lang="en">
      <div className="max-w-[640px] mx-auto px-4 py-20 text-center space-y-4">
        <p className="text-xs font-mono text-[#0D6E52] font-semibold">404 · PAGE NOT FOUND</p>
        <h1 className="text-3xl font-extrabold text-[#0F172A]">We could not find that page</h1>
        <p className="text-sm text-slate-600">
          Use our instant scrap calculator or return to the Movish Recycling LLP Gujarat homepage.
        </p>
        <div className="flex items-center justify-center gap-3 pt-2">
          <Link to="/" className="px-4 py-2.5 text-sm font-semibold text-white bg-[#0D6E52] rounded-lg">
            Go to Homepage
          </Link>
          <Link to="/get-scrap-value/" className="px-4 py-2.5 text-sm font-semibold text-slate-800 border border-slate-300 rounded-lg">
            Get Scrap Value
          </Link>
        </div>
      </div>
    </Layout>
  );
}

function renderLangRoutes(lang: Lang, base: string) {
  const p = (path: string) => (base ? `${base}${path}` : path);
  return (
    <>
      <Route path={base ? `${base}` : '/'} element={<HomePage lang={lang} />} />
      {base && <Route path={`${base}/`} element={<HomePage lang={lang} />} />}

      <Route path={p('/get-scrap-value')} element={<GetScrapValuePage lang={lang} />} />
      <Route path={p('/get-scrap-value/')} element={<GetScrapValuePage lang={lang} />} />

      {/* 6 Vehicle Money Pages */}
      {VEHICLE_PAGES.map((v) => (
        <Route key={`${lang}-${v.slug}`} path={p(`/${v.slug}`)} element={<VehiclePage vehicle={v} lang={lang} />} />
      ))}
      {VEHICLE_PAGES.map((v) => (
        <Route key={`${lang}-${v.slug}-slash`} path={p(`/${v.slug}/`)} element={<VehiclePage vehicle={v} lang={lang} />} />
      ))}

      {/* Process, Spares, Documents & Tools */}
      <Route path={p('/how-it-works')} element={<HowItWorksPage lang={lang} />} />
      <Route path={p('/how-it-works/')} element={<HowItWorksPage lang={lang} />} />
      <Route path={p('/buy-spares')} element={<BuySparesPage lang={lang} />} />
      <Route path={p('/buy-spares/')} element={<BuySparesPage lang={lang} />} />
      <Route path={p('/certificate-of-deposit')} element={<CertificateOfDepositPage lang={lang} />} />
      <Route path={p('/certificate-of-deposit/')} element={<CertificateOfDepositPage lang={lang} />} />
      <Route path={p('/rc-deregistration')} element={<RcDeregistrationPage lang={lang} />} />
      <Route path={p('/rc-deregistration/')} element={<RcDeregistrationPage lang={lang} />} />
      <Route path={p('/documents-required')} element={<DocumentsAndEligibilityPage lang={lang} />} />
      <Route path={p('/documents-required/')} element={<DocumentsAndEligibilityPage lang={lang} />} />
      <Route path={p('/document-requirements')} element={<DocumentsAndEligibilityPage lang={lang} />} />
      <Route path={p('/document-requirements/')} element={<DocumentsAndEligibilityPage lang={lang} />} />
      <Route path={p('/pickup-service')} element={<PickupServicePage lang={lang} />} />
      <Route path={p('/pickup-service/')} element={<PickupServicePage lang={lang} />} />
      <Route path={p('/vehicle-scrapping-policy-gujarat')} element={<PolicyGuidePage lang={lang} />} />
      <Route path={p('/vehicle-scrapping-policy-gujarat/')} element={<PolicyGuidePage lang={lang} />} />
      <Route path={p('/scrap-sell-or-repair')} element={<ScrapSellRepairPage lang={lang} />} />
      <Route path={p('/scrap-sell-or-repair/')} element={<ScrapSellRepairPage lang={lang} />} />
      <Route path={p('/track-status')} element={<TrackStatusPage lang={lang} />} />
      <Route path={p('/track-status/')} element={<TrackStatusPage lang={lang} />} />

      {/* Fleet & Dealers */}
      <Route path={p('/fleet-and-dealers')} element={<FleetAndDealersPage lang={lang} />} />
      <Route path={p('/fleet-and-dealers/')} element={<FleetAndDealersPage lang={lang} />} />

      {/* Gujarat Locations Hub, 24 City Pages & City+Vehicle Pages */}
      <Route path={p('/locations')} element={<LocationsHubPage lang={lang} />} />
      <Route path={p('/locations/')} element={<LocationsHubPage lang={lang} />} />
      <Route path={p('/cities')} element={<LocationsHubPage lang={lang} />} />
      <Route path={p('/cities/')} element={<LocationsHubPage lang={lang} />} />
      <Route path={p('/vehicle-scrapping/:citySlug')} element={<CityPage lang={lang} />} />
      <Route path={p('/vehicle-scrapping/:citySlug/')} element={<CityPage lang={lang} />} />
      <Route path={p('/vehicle-scrapping/:citySlug/:vehicleSlug')} element={<CityVehiclePage lang={lang} />} />
      <Route path={p('/vehicle-scrapping/:citySlug/:vehicleSlug/')} element={<CityVehiclePage lang={lang} />} />

      {/* Trust, Reviews, FAQ, Blog, Contact & Legal */}
      <Route path={p('/about')} element={<AboutAndAuthorisationPage lang={lang} mode="about" />} />
      <Route path={p('/about/')} element={<AboutAndAuthorisationPage lang={lang} mode="about" />} />
      <Route path={p('/authorisation')} element={<AboutAndAuthorisationPage lang={lang} mode="authorisation" />} />
      <Route path={p('/authorisation/')} element={<AboutAndAuthorisationPage lang={lang} mode="authorisation" />} />
      <Route path={p('/reviews')} element={<ReviewsPage lang={lang} />} />
      <Route path={p('/reviews/')} element={<ReviewsPage lang={lang} />} />
      <Route path={p('/faq')} element={<FaqPage lang={lang} />} />
      <Route path={p('/faq/')} element={<FaqPage lang={lang} />} />
      <Route path={p('/blog')} element={<BlogIndexPage lang={lang} />} />
      <Route path={p('/blog/')} element={<BlogIndexPage lang={lang} />} />
      <Route path={p('/blog/:slug')} element={<BlogPostPage lang={lang} />} />
      <Route path={p('/blog/:slug/')} element={<BlogPostPage lang={lang} />} />
      <Route path={p('/contact')} element={<ContactPage lang={lang} />} />
      <Route path={p('/contact/')} element={<ContactPage lang={lang} />} />
      <Route path={p('/contact-support')} element={<ContactPage lang={lang} />} />
      <Route path={p('/contact-support/')} element={<ContactPage lang={lang} />} />
      <Route path={p('/privacy-policy')} element={<PrivacyPolicyPage lang={lang} />} />
      <Route path={p('/privacy-policy/')} element={<PrivacyPolicyPage lang={lang} />} />
      <Route path={p('/terms')} element={<TermsPage lang={lang} />} />
      <Route path={p('/terms/')} element={<TermsPage lang={lang} />} />
      <Route path={p('/terms-and-conditions')} element={<TermsPage lang={lang} />} />
      <Route path={p('/terms-and-conditions/')} element={<TermsPage lang={lang} />} />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        {renderLangRoutes('en', '')}
        {renderLangRoutes('gu', '/gu')}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}
