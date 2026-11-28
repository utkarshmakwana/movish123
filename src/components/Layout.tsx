import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MessageCircle, Calculator, Languages } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { UI_COPY, Lang } from '../data/i18n';
import { trackEvent, buildGeneralWhatsAppUrl } from '../utils/analytics';

interface LayoutProps {
  children: React.ReactNode;
  lang: Lang;
  minimalHeader?: boolean;
}

export function Layout({ children, lang, minimalHeader = false }: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const t = UI_COPY[lang];
  const prefix = lang === 'gu' ? '/gu' : '';

  const normalizedPath = pathname.endsWith('/') ? pathname : `${pathname}/`;
  const enEquivalent = normalizedPath.startsWith('/gu/')
    ? normalizedPath.replace(/^\/gu/, '') || '/'
    : normalizedPath;
  const guEquivalent = enEquivalent === '/' ? '/gu/' : `/gu${enEquivalent}`;
  const switchLangPath = lang === 'en' ? guEquivalent : enEquivalent;

  const whatsappUrl = buildGeneralWhatsAppUrl(
    lang === 'gu'
      ? 'નમસ્તે Movish Recycling LLP, મારે મારા વાહનના સ્ક્રેપ મૂલ્ય વિશે માહિતી જોઈએ છે.'
      : 'Hello Movish Recycling LLP, I would like an instant vehicle scrap quote in Gujarat.'
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F3EE] text-[#151614]">
      {/* TOP BAR CONTRACT: 3 crisp zones, architectural border, sharp industrial corners */}
      <header className="bg-white border-b border-[#DAD8CF] no-print">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line engineered wordmark */}
          <Link
            to={`${prefix}/`}
            className="text-lg font-extrabold tracking-[-0.03em] text-[#151614] whitespace-nowrap shrink-0 font-display"
          >
            {SITE_CONFIG.shortName}
          </Link>

          {/* Zone 2: 5 concise single-line text links */}
          {!minimalHeader && (
            <nav
              aria-label="Primary navigation"
              className="hidden lg:flex items-center gap-7 text-[14px] font-medium text-[#52524B]"
            >
              <Link
                to={`${prefix}/scrap-car/`}
                className="hover:text-[#151614] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                {t.nav.vehicles}
              </Link>
              <Link
                to={`${prefix}/locations/`}
                className="hover:text-[#151614] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                {t.nav.cities}
              </Link>
              <Link
                to={`${prefix}/scrappage-benefits/`}
                className="hover:text-[#151614] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                {t.nav.benefits}
              </Link>
              <Link
                to={`${prefix}/documents-required/`}
                className="hover:text-[#151614] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                {t.nav.documents}
              </Link>
              <Link
                to={`${prefix}/track-status/`}
                className="hover:text-[#151614] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                {t.nav.track}
              </Link>
            </nav>
          )}

          {/* Zone 3: 1 primary CTA */}
          <div className="flex items-center gap-3 shrink-0">
            {!minimalHeader ? (
              <Link
                to={`${prefix}/get-scrap-value/`}
                className="hidden sm:inline-flex items-center px-4 py-2 text-sm font-semibold text-white bg-[#145A38] rounded-[2px] hover:bg-[#0E442A] transition-colors whitespace-nowrap shrink-0"
              >
                {t.nav.cta}
              </Link>
            ) : (
              <a
                href={`tel:${SITE_CONFIG.phoneRaw}`}
                onClick={() => trackEvent({ event: 'call_click', language: lang, label: 'minimal_header' })}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-[#145A38] rounded-[2px] hover:bg-[#0E442A] transition-colors whitespace-nowrap shrink-0"
              >
                <Phone className="w-4 h-4" />
                {SITE_CONFIG.phoneDisplay}
              </a>
            )}

            {!minimalHeader && (
              <button
                type="button"
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                onClick={() => setMobileMenuOpen((v) => !v)}
                className="lg:hidden p-2 text-[#151614] border border-[#DAD8CF] rounded-[2px] hover:bg-[#F4F3EE]"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            )}
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && !minimalHeader && (
          <div className="lg:hidden border-t border-[#DAD8CF] bg-white px-4 py-4 space-y-3">
            <div className="grid grid-cols-2 gap-2 text-sm font-medium text-[#151614]">
              <Link to={`${prefix}/scrap-car/`} onClick={() => setMobileMenuOpen(false)} className="py-2">
                {t.nav.vehicles}
              </Link>
              <Link to={`${prefix}/locations/`} onClick={() => setMobileMenuOpen(false)} className="py-2">
                {t.nav.cities}
              </Link>
              <Link to={`${prefix}/scrappage-benefits/`} onClick={() => setMobileMenuOpen(false)} className="py-2">
                {t.nav.benefits}
              </Link>
              <Link to={`${prefix}/documents-required/`} onClick={() => setMobileMenuOpen(false)} className="py-2">
                {t.nav.documents}
              </Link>
              <Link to={`${prefix}/how-it-works/`} onClick={() => setMobileMenuOpen(false)} className="py-2">
                How It Works
              </Link>
              <Link to={`${prefix}/fleet-and-dealers/`} onClick={() => setMobileMenuOpen(false)} className="py-2">
                Fleet & Dealers
              </Link>
              <Link to={`${prefix}/track-status/`} onClick={() => setMobileMenuOpen(false)} className="py-2">
                {t.nav.track}
              </Link>
              <Link to={`${prefix}/authorisation/`} onClick={() => setMobileMenuOpen(false)} className="py-2">
                Authorisation
              </Link>
              <Link to={`${prefix}/blog/`} onClick={() => setMobileMenuOpen(false)} className="py-2">
                Guides & Blog
              </Link>
              <Link to={`${prefix}/contact/`} onClick={() => setMobileMenuOpen(false)} className="py-2">
                Contact
              </Link>
            </div>
            <div className="pt-3 border-t border-[#DAD8CF] flex items-center justify-between gap-3">
              <Link
                to={switchLangPath}
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#145A38]"
              >
                <Languages className="w-4 h-4" />
                {t.langSwitch}
              </Link>
              <Link
                to={`${prefix}/get-scrap-value/`}
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2 text-sm font-semibold text-white bg-[#145A38] rounded-[2px]"
              >
                {t.nav.cta}
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Quiet sub-bar: secondary hub links + phone + Gujarati language switch */}
      {!minimalHeader && (
        <div className="bg-[#ECEAE2] border-b border-[#DAD8CF] no-print">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-3 text-xs text-[#52524B]">
            <div className="flex items-center gap-4 overflow-x-auto whitespace-nowrap">
              <Link to={`${prefix}/how-it-works/`} className="hover:text-[#151614]">
                How It Works
              </Link>
              <span aria-hidden="true" className="text-[#B8B5AA]">/</span>
              <Link to={`${prefix}/certificate-of-deposit/`} className="hover:text-[#151614]">
                Certificate of Deposit
              </Link>
              <span aria-hidden="true" className="text-[#B8B5AA]">/</span>
              <Link to={`${prefix}/fleet-and-dealers/`} className="hover:text-[#151614]">
                Fleet & Dealers
              </Link>
              <span aria-hidden="true" className="text-[#B8B5AA]">/</span>
              <Link to={`${prefix}/scrap-sell-or-repair/`} className="hover:text-[#151614]">
                Scrap vs Sell Guide
              </Link>
              <span aria-hidden="true" className="text-[#B8B5AA]">/</span>
              <Link to={`${prefix}/authorisation/`} className="hover:text-[#151614]">
                RVSF Proof
              </Link>
              <span aria-hidden="true" className="text-[#B8B5AA]">/</span>
              <Link to={`${prefix}/blog/`} className="hover:text-[#151614]">
                Blog
              </Link>
            </div>
            <div className="flex items-center gap-5 shrink-0">
              <a
                href={`tel:${SITE_CONFIG.phoneRaw}`}
                onClick={() => trackEvent({ event: 'call_click', language: lang, label: 'utility_bar' })}
                className="font-mono font-medium text-[#151614] hover:text-[#145A38] hidden sm:inline"
              >
                {SITE_CONFIG.phoneDisplay}
              </a>
              <Link
                to={switchLangPath}
                className="inline-flex items-center gap-1.5 font-semibold text-[#145A38] hover:underline whitespace-nowrap"
              >
                <Languages className="w-3.5 h-3.5" />
                {t.langSwitch}
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 pb-16 lg:pb-0">{children}</main>

      {/* Industrial Charcoal Footer */}
      <footer className="bg-[#151614] text-[#C8C6BE] border-t border-[#2A2B27] no-print">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-3">
            <p className="text-lg font-extrabold text-white font-display tracking-tight">{SITE_CONFIG.brandName}</p>
            <p className="text-xs text-[#9C9A90] leading-relaxed">{SITE_CONFIG.address.full}</p>
            <p className="text-xs font-mono text-[#E4E2DA]">
              RVSF Reg: {SITE_CONFIG.authorisation.rvsfRegNo}
            </p>
            <p className="text-xs text-[#9C9A90]">{SITE_CONFIG.hours[lang]}</p>
            <div className="pt-2 flex flex-col gap-1.5 text-sm">
              <a
                href={`tel:${SITE_CONFIG.phoneRaw}`}
                onClick={() => trackEvent({ event: 'call_click', language: lang, label: 'footer' })}
                className="text-white font-mono hover:text-[#5DC28C]"
              >
                {SITE_CONFIG.phoneDisplay}
              </a>
              <a href={`mailto:${SITE_CONFIG.email}`} className="text-[#9C9A90] hover:text-white text-xs">
                {SITE_CONFIG.email}
              </a>
            </div>
          </div>

          <div>
            <p className="text-sm font-bold text-white mb-3 font-display">{t.footer.quickLinks}</p>
            <ul className="space-y-2 text-xs">
              <li><Link to={`${prefix}/scrap-car/`} className="hover:text-white">Car & SUV Scrapping</Link></li>
              <li><Link to={`${prefix}/scrap-bike-scooter/`} className="hover:text-white">Two-Wheeler & Scooter Scrapping</Link></li>
              <li><Link to={`${prefix}/scrap-auto-rickshaw/`} className="hover:text-white">Auto Rickshaw Scrapping</Link></li>
              <li><Link to={`${prefix}/scrap-truck/`} className="hover:text-white">Truck & LCV Scrapping</Link></li>
              <li><Link to={`${prefix}/scrap-bus/`} className="hover:text-white">Bus & School Bus Scrapping</Link></li>
              <li><Link to={`${prefix}/scrap-electric-vehicle/`} className="hover:text-white">Electric Vehicle (EV) Scrapping</Link></li>
              <li><Link to={`${prefix}/fleet-and-dealers/`} className="hover:text-white">Fleet & Car Dealer Partner</Link></li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-bold text-white mb-3 font-display">{t.footer.guides}</p>
            <ul className="space-y-2 text-xs">
              <li><Link to={`${prefix}/how-it-works/`} className="hover:text-white">How Scrapping Works</Link></li>
              <li><Link to={`${prefix}/scrappage-benefits/`} className="hover:text-white">Gujarat Scrappage Benefits</Link></li>
              <li><Link to={`${prefix}/certificate-of-deposit/`} className="hover:text-white">Certificate of Deposit (CoD)</Link></li>
              <li><Link to={`${prefix}/rc-deregistration/`} className="hover:text-white">RTO RC Deregistration</Link></li>
              <li><Link to={`${prefix}/documents-required/`} className="hover:text-white">Documents & Eligibility Checker</Link></li>
              <li><Link to={`${prefix}/pickup-service/`} className="hover:text-white">Doorstep Pickup & Towing</Link></li>
              <li><Link to={`${prefix}/vehicle-scrapping-policy-gujarat/`} className="hover:text-white">Gujarat Scrapping Policy</Link></li>
              <li><Link to={`${prefix}/scrap-sell-or-repair/`} className="hover:text-white">Scrap, Sell or Repair Guide</Link></li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-bold text-white mb-3 font-display">{t.footer.cities}</p>
            <ul className="grid grid-cols-2 gap-y-2 gap-x-3 text-xs">
              <li><Link to={`${prefix}/vehicle-scrapping/ahmedabad/`} className="hover:text-white">Ahmedabad</Link></li>
              <li><Link to={`${prefix}/vehicle-scrapping/gandhinagar/`} className="hover:text-white">Gandhinagar</Link></li>
              <li><Link to={`${prefix}/vehicle-scrapping/vadodara/`} className="hover:text-white">Vadodara</Link></li>
              <li><Link to={`${prefix}/vehicle-scrapping/surat/`} className="hover:text-white">Surat</Link></li>
              <li><Link to={`${prefix}/vehicle-scrapping/rajkot/`} className="hover:text-white">Rajkot</Link></li>
              <li><Link to={`${prefix}/vehicle-scrapping/sanand/`} className="hover:text-white">Sanand</Link></li>
              <li><Link to={`${prefix}/vehicle-scrapping/mehsana/`} className="hover:text-white">Mehsana</Link></li>
              <li><Link to={`${prefix}/vehicle-scrapping/morbi/`} className="hover:text-white">Morbi</Link></li>
              <li><Link to={`${prefix}/locations/`} className="text-[#5DC28C] hover:underline col-span-2">All 24 Gujarat Locations →</Link></li>
            </ul>
            <div className="mt-4 pt-3 border-t border-[#2A2B27] flex flex-wrap gap-3 text-xs text-[#9C9A90]">
              <Link to={`${prefix}/about/`} className="hover:text-white">About</Link>
              <Link to={`${prefix}/authorisation/`} className="hover:text-white">Authorisation</Link>
              <Link to={`${prefix}/reviews/`} className="hover:text-white">Reviews</Link>
              <Link to={`${prefix}/faq/`} className="hover:text-white">FAQ</Link>
              <Link to={`${prefix}/contact/`} className="hover:text-white">Contact</Link>
            </div>
          </div>
        </div>

        <div className="border-t border-[#2A2B27]">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3 text-xs text-[#9C9A90]">
            <p>© {new Date().getFullYear()} {t.footer.rights}</p>
            <div className="flex items-center gap-4">
              <Link to={`${prefix}/privacy-policy/`} className="hover:text-white">Privacy Policy</Link>
              <Link to={`${prefix}/terms/`} className="hover:text-white">Terms & Discount T&C</Link>
              <Link to={switchLangPath} className="text-[#5DC28C] hover:underline">
                {t.langSwitch}
              </Link>
            </div>
          </div>
        </div>
      </footer>

      {/* Mobile-Only Compact Sticky Action Bar (~52px high) */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-[#DAD8CF] px-3 py-2 grid grid-cols-3 gap-2 no-print">
        <Link
          to={`${prefix}/get-scrap-value/`}
          className="inline-flex items-center justify-center gap-1.5 py-2 px-2 text-xs font-semibold text-white bg-[#145A38] rounded-[2px] whitespace-nowrap"
        >
          <Calculator className="w-3.5 h-3.5 shrink-0" />
          <span>{lang === 'gu' ? 'અંદાજ મેળવો' : 'Get Estimate'}</span>
        </Link>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent({ event: 'whatsapp_click', language: lang, label: 'mobile_sticky' })}
          className="inline-flex items-center justify-center gap-1.5 py-2 px-2 text-xs font-semibold text-[#145A38] bg-[#EAF3EE] border border-[#145A38]/25 rounded-[2px] whitespace-nowrap"
        >
          <MessageCircle className="w-3.5 h-3.5 shrink-0" />
          <span>WhatsApp</span>
        </a>
        <a
          href={`tel:${SITE_CONFIG.phoneRaw}`}
          onClick={() => trackEvent({ event: 'call_click', language: lang, label: 'mobile_sticky' })}
          className="inline-flex items-center justify-center gap-1.5 py-2 px-2 text-xs font-semibold text-[#151614] bg-[#ECEAE2] rounded-[2px] whitespace-nowrap"
        >
          <Phone className="w-3.5 h-3.5 shrink-0" />
          <span>{lang === 'gu' ? 'કૉલ કરો' : 'Call Now'}</span>
        </a>
      </div>
    </div>
  );
}
