import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  Phone,
  MessageCircle,
  Calculator,
  Languages,
  Facebook,
  Instagram,
  Youtube,
  Linkedin,
  MapPin,
  Mail,
} from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { UI_COPY, Lang } from '../data/i18n';
import { trackEvent, buildGeneralWhatsAppUrl } from '../utils/analytics';

interface LayoutProps {
  children: React.ReactNode;
  lang: Lang;
  minimalHeader?: boolean;
}

export function BrandLogo({ dark = false }: { dark?: boolean }) {
  return (
    <span className="inline-flex items-center">
      <img
        src="/movish-logo.jpg"
        alt="Movish Recycling LLP"
        className={`w-auto object-contain ${
          dark ? 'h-14 sm:h-20 bg-white px-3 py-1.5 rounded-lg' : 'h-11 sm:h-16'
        }`}
      />
    </span>
  );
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

  const primaryNavLinks = [
    { label: t.nav.vehicles, to: `${prefix}/scrap-car/` },
    { label: t.nav.howItWorks, to: `${prefix}/how-it-works/` },
    { label: 'Buy Spares', to: `${prefix}/buy-spares/` },
    { label: t.nav.cities, to: `${prefix}/locations/` },
    { label: t.nav.about, to: `${prefix}/about/` },
    { label: t.nav.contact, to: `${prefix}/contact/` },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#1B3B73] focus:text-white focus:rounded-md focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      {/* TOP BAR */}
      <header className="bg-white border-b border-[#E2E8F0] sticky top-0 z-30 no-print">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-4 sm:gap-6">
          <Link to={`${prefix}/`} className="whitespace-nowrap shrink-0">
            <BrandLogo />
          </Link>

          {!minimalHeader && (
            <nav
              aria-label="Primary"
              className="hidden lg:flex items-center gap-6 text-[15px] font-semibold text-[#334155]"
            >
              {primaryNavLinks.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="hover:text-[#1B3B73] transition-colors whitespace-nowrap shrink-0 py-1"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          )}

          <div className="flex items-center gap-3 shrink-0">
            {!minimalHeader ? (
              <>
                <a
                  href={`tel:${SITE_CONFIG.phoneRaw}`}
                  onClick={() => trackEvent({ event: 'call_click', language: lang, label: 'top_bar' })}
                  className="hidden xl:inline-flex items-center gap-2 px-3.5 py-2.5 text-sm font-semibold text-[#0F172A] border border-[#CBD5E1] rounded-lg hover:bg-[#F1F5F9] transition-colors whitespace-nowrap shrink-0"
                >
                  <Phone className="w-4 h-4 text-[#1B3B73]" />
                  {SITE_CONFIG.phoneDisplay}
                </a>
                <Link
                  to={`${prefix}/get-scrap-value/`}
                  className="hidden sm:inline-flex items-center px-5 py-2.5 text-sm font-bold text-white bg-[#D62828] rounded-full hover:bg-[#B91C1C] transition-colors whitespace-nowrap shrink-0 shadow-sm"
                >
                  {t.nav.cta}
                </Link>
              </>
            ) : (
              <a
                href={`tel:${SITE_CONFIG.phoneRaw}`}
                onClick={() => trackEvent({ event: 'call_click', language: lang, label: 'minimal_header' })}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#1B3B73] rounded-lg hover:bg-[#132B54] transition-colors whitespace-nowrap shrink-0"
              >
                <Phone className="w-4 h-4" />
                {SITE_CONFIG.phoneDisplay}
              </a>
            )}

            {!minimalHeader && (
              <button
                type="button"
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileMenuOpen}
                onClick={() => setMobileMenuOpen((v) => !v)}
                className="lg:hidden p-2.5 text-[#0F172A] border border-[#CBD5E1] rounded-lg hover:bg-[#F1F5F9] min-w-[44px] min-h-[44px] inline-flex items-center justify-center"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            )}
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && !minimalHeader && (
          <div className="lg:hidden border-t border-[#E2E8F0] bg-white px-4 py-5 space-y-4">
            <nav aria-label="Mobile" className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[15px] font-semibold text-[#0F172A]">
              {primaryNavLinks.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2.5 px-2 rounded-md hover:bg-[#F1F5F9]"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                to={`${prefix}/documents-required/`}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 px-2 rounded-md hover:bg-[#F1F5F9]"
              >
                Documents Required
              </Link>
              <Link
                to={`${prefix}/fleet-and-dealers/`}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 px-2 rounded-md hover:bg-[#F1F5F9]"
              >
                Fleet & Dealers
              </Link>
              <Link
                to={`${prefix}/track-status/`}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 px-2 rounded-md hover:bg-[#F1F5F9]"
              >
                Track Status
              </Link>
              <Link
                to={`${prefix}/faq/`}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 px-2 rounded-md hover:bg-[#F1F5F9]"
              >
                FAQs
              </Link>
            </nav>
            <div className="pt-3 border-t border-[#E2E8F0] flex items-center justify-between gap-3">
              <Link
                to={switchLangPath}
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B3B73]"
              >
                <Languages className="w-4 h-4" />
                {t.langSwitch}
              </Link>
              <Link
                to={`${prefix}/get-scrap-value/`}
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 text-sm font-semibold text-white bg-[#1B3B73] rounded-lg"
              >
                {t.nav.cta}
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Quiet Utility Bar */}
      {!minimalHeader && (
        <div className="bg-[#F1F5F9] border-b border-[#E2E8F0] no-print">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-3 text-sm text-[#475569]">
            <div className="flex items-center gap-4 overflow-x-auto whitespace-nowrap">
              <Link to={`${prefix}/documents-required/`} className="hover:text-[#0F172A] font-medium">
                Documents Required
              </Link>
              <span aria-hidden="true" className="text-[#CBD5E1]">·</span>
              <Link to={`${prefix}/certificate-of-deposit/`} className="hover:text-[#0F172A] font-medium">
                Certificate of Deposit
              </Link>
              <span aria-hidden="true" className="text-[#CBD5E1]">·</span>
              <Link to={`${prefix}/fleet-and-dealers/`} className="hover:text-[#0F172A] font-medium">
                Fleet & Dealers
              </Link>
              <span aria-hidden="true" className="text-[#CBD5E1]">·</span>
              <Link to={`${prefix}/track-status/`} className="hover:text-[#0F172A] font-medium">
                Track Status
              </Link>
            </div>
            <div className="flex items-center gap-5 shrink-0">
              <a
                href={`tel:${SITE_CONFIG.phoneRaw}`}
                onClick={() => trackEvent({ event: 'call_click', language: lang, label: 'utility_bar' })}
                className="font-mono font-semibold text-[#0F172A] hover:text-[#1B3B73] hidden sm:inline"
              >
                {SITE_CONFIG.phoneDisplay}
              </a>
              <Link
                to={switchLangPath}
                className="inline-flex items-center gap-1.5 font-semibold text-[#1B3B73] hover:underline whitespace-nowrap"
              >
                <Languages className="w-4 h-4" />
                {t.langSwitch}
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main id="main-content" tabIndex={-1} className="flex-1 pb-20 lg:pb-0">
        {children}
      </main>

      {/* Modern Professional Footer */}
      <footer className="bg-[#0B1528] text-[#CBD5E1] border-t border-[#1E293B] no-print">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-12 sm:py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Column 1: Company Logo, Summary & Social Icons */}
          <div className="lg:col-span-4 space-y-5">
            <Link to={`${prefix}/`} className="inline-block">
              <BrandLogo dark />
            </Link>
            <p className="text-sm text-[#94A3B8] leading-relaxed max-w-sm">
              Government-approved Registered Vehicle Scrapping Facility (RVSF) in Ahmedabad & Gujarat. Fast, legal, and eco-friendly vehicle recycling.
            </p>
            <div className="space-y-2 text-sm text-[#CBD5E1]">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D62828] shrink-0 mt-1" />
                <span>{SITE_CONFIG.address.full}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#60A5FA] shrink-0" />
                <a
                  href={`tel:${SITE_CONFIG.phoneRaw}`}
                  onClick={() => trackEvent({ event: 'call_click', language: lang, label: 'footer' })}
                  className="text-white font-semibold hover:text-[#93C5FD]"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#60A5FA] shrink-0" />
                <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-white">
                  {SITE_CONFIG.email}
                </a>
              </p>
            </div>

            {/* Social Media Icons & Links */}
            <div className="pt-1">
              <div className="flex items-center gap-2.5">
                <a
                  href={SITE_CONFIG.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Movish Recycling on Facebook"
                  className="w-9 h-9 rounded-lg bg-[#162440] border border-[#243659] flex items-center justify-center text-[#CBD5E1] hover:bg-[#1B3B73] hover:text-white transition-colors"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href={SITE_CONFIG.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Movish Recycling on Instagram"
                  className="w-9 h-9 rounded-lg bg-[#162440] border border-[#243659] flex items-center justify-center text-[#CBD5E1] hover:bg-[#D62828] hover:text-white transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href={SITE_CONFIG.social.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Movish Recycling on YouTube"
                  className="w-9 h-9 rounded-lg bg-[#162440] border border-[#243659] flex items-center justify-center text-[#CBD5E1] hover:bg-[#D62828] hover:text-white transition-colors"
                >
                  <Youtube className="w-4 h-4" />
                </a>
                <a
                  href={SITE_CONFIG.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Movish Recycling on LinkedIn"
                  className="w-9 h-9 rounded-lg bg-[#162440] border border-[#243659] flex items-center justify-center text-[#CBD5E1] hover:bg-[#1B3B73] hover:text-white transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat with Movish Recycling on WhatsApp"
                  className="w-9 h-9 rounded-lg bg-[#162440] border border-[#243659] flex items-center justify-center text-[#93C5FD] hover:bg-[#1B3B73] hover:text-white transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Company Main Pages */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4 font-display">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm text-[#94A3B8]">
              <li><Link to={`${prefix}/`} className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to={`${prefix}/about/`} className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to={`${prefix}/how-it-works/`} className="hover:text-white transition-colors">How It Works</Link></li>
              <li><Link to={`${prefix}/buy-spares/`} className="hover:text-white transition-colors">Buy Spares</Link></li>
              <li><Link to={`${prefix}/fleet-and-dealers/`} className="hover:text-white transition-colors">Fleet & Dealers</Link></li>
              <li><Link to={`${prefix}/locations/`} className="hover:text-white transition-colors">Gujarat Cities</Link></li>
              <li><Link to={`${prefix}/track-status/`} className="hover:text-white transition-colors">Track Status</Link></li>
              <li><Link to={`${prefix}/contact/`} className="hover:text-white transition-colors">Contact Support</Link></li>
            </ul>
          </div>

          {/* Column 3: Vehicle Scrapping Services */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4 font-display">
              {t.footer.quickLinks}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#94A3B8]">
              <li><Link to={`${prefix}/scrap-car/`} className="hover:text-white transition-colors">Car & SUV Scrapping</Link></li>
              <li><Link to={`${prefix}/scrap-bike-scooter/`} className="hover:text-white transition-colors">Bike & Scooter Scrapping</Link></li>
              <li><Link to={`${prefix}/scrap-auto-rickshaw/`} className="hover:text-white transition-colors">Auto Rickshaw Scrapping</Link></li>
              <li><Link to={`${prefix}/scrap-truck/`} className="hover:text-white transition-colors">Truck & LCV Scrapping</Link></li>
              <li><Link to={`${prefix}/scrap-bus/`} className="hover:text-white transition-colors">Bus & School Bus Scrapping</Link></li>
              <li><Link to={`${prefix}/scrap-electric-vehicle/`} className="hover:text-white transition-colors">Electric Vehicle (EV)</Link></li>
            </ul>
          </div>

          {/* Column 4: Legal & Support */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4 font-display">
              Legal & Help
            </h3>
            <ul className="space-y-2.5 text-sm text-[#94A3B8]">
              <li><Link to={`${prefix}/privacy-policy/`} className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link to={`${prefix}/terms/`} className="hover:text-white transition-colors">Terms & Conditions</Link></li>
              <li><Link to={`${prefix}/authorisation/`} className="hover:text-white transition-colors">RVSF Authorisation</Link></li>
              <li><Link to={`${prefix}/certificate-of-deposit/`} className="hover:text-white transition-colors">Certificate of Deposit</Link></li>
              <li><Link to={`${prefix}/documents-required/`} className="hover:text-white transition-colors">Documents Required</Link></li>
              <li><Link to={`${prefix}/faq/`} className="hover:text-white transition-colors">FAQs</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#162440]">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-5 flex flex-wrap items-center justify-between gap-4 text-sm text-[#94A3B8]">
            <p>© {new Date().getFullYear()} {t.footer.rights}</p>
            <div className="flex flex-wrap items-center gap-5">
              <Link to={`${prefix}/privacy-policy/`} className="hover:text-white">Privacy Policy</Link>
              <Link to={`${prefix}/terms/`} className="hover:text-white">Terms & Conditions</Link>
              <Link to={switchLangPath} className="text-[#93C5FD] font-semibold hover:underline">
                {t.langSwitch}
              </Link>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Movish Recycling on WhatsApp"
        onClick={() => trackEvent({ event: 'whatsapp_click', language: lang, label: 'floating_button' })}
        className="fixed bottom-20 right-4 lg:bottom-6 lg:right-6 z-50 inline-flex items-center gap-2.5 px-4 py-3 sm:px-5 sm:py-3.5 rounded-full bg-[#25D366] hover:bg-[#1EBE57] text-white font-bold text-sm shadow-[0_10px_25px_rgba(37,211,102,0.4)] transition-transform hover:scale-105 no-print"
      >
        <MessageCircle className="w-5 h-5 fill-current shrink-0" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>

      {/* Mobile-Only Sticky Action Bar */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-[#E2E8F0] px-3 py-2.5 grid grid-cols-3 gap-2 shadow-lg no-print">
        <Link
          to={`${prefix}/get-scrap-value/`}
          className="inline-flex items-center justify-center gap-1.5 py-2.5 px-2 text-sm font-semibold text-white bg-[#1B3B73] rounded-lg whitespace-nowrap"
        >
          <Calculator className="w-4 h-4 shrink-0" />
          <span>{lang === 'gu' ? 'અંદાજ' : 'Estimate'}</span>
        </Link>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent({ event: 'whatsapp_click', language: lang, label: 'mobile_sticky' })}
          className="inline-flex items-center justify-center gap-1.5 py-2.5 px-2 text-sm font-semibold text-[#1B3B73] bg-[#EFF4FA] border border-[#1B3B73]/30 rounded-lg whitespace-nowrap"
        >
          <MessageCircle className="w-4 h-4 shrink-0" />
          <span>WhatsApp</span>
        </a>
        <a
          href={`tel:${SITE_CONFIG.phoneRaw}`}
          onClick={() => trackEvent({ event: 'call_click', language: lang, label: 'mobile_sticky' })}
          className="inline-flex items-center justify-center gap-1.5 py-2.5 px-2 text-sm font-semibold text-[#0F172A] bg-[#F1F5F9] rounded-lg whitespace-nowrap"
        >
          <Phone className="w-4 h-4 shrink-0" />
          <span>{lang === 'gu' ? 'કૉલ કરો' : 'Call Now'}</span>
        </a>
      </div>
    </div>
  );
}
