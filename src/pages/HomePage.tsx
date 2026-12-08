import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronDown,
  Phone,
  MessageCircle,
  Check,
  X,
  Car,
  Bike,
  Truck,
  Bus,
  Zap,
  ShieldCheck,
  Banknote,
  FileCheck2,
  FileX2,
  Star,
  PlayCircle,
} from 'lucide-react';
import { Layout } from '../components/Layout';
import { SEOHead } from '../components/SEOHead';
import { EstimateFormWidget } from '../components/EstimateFormWidget';
import { GujaratCoverageMap } from '../components/ProofVisuals';
import { VEHICLE_PAGES } from '../data/vehicles';
import { GUJARAT_CITIES } from '../data/cities';
import { ALL_FAQS } from '../data/faqs';
import { SITE_CONFIG } from '../data/siteConfig';
import { FACILITY_MEDIA } from '../data/media';
import { UI_COPY, Lang } from '../data/i18n';
import { trackEvent, buildGeneralWhatsAppUrl } from '../utils/analytics';

export function HomePage({ lang = 'en' }: { lang?: Lang }) {
  const t = UI_COPY[lang];
  const prefix = lang === 'gu' ? '/gu' : '';
  const [openFaq, setOpenFaq] = useState<string | null>(ALL_FAQS[0].id);

  const homeFaqs = ALL_FAQS.slice(0, 6);
  const collectionCenters = GUJARAT_CITIES.filter((c) => c.slug !== 'ahmedabad' && c.tier <= 2);

  const trustIndicators = [
    { label: 'Govt. Approved RVSF', icon: ShieldCheck },
    { label: 'Instant Payment', icon: Banknote },
    { label: 'Certificate of Deposit', icon: FileCheck2 },
    { label: 'Free Pickup', icon: Truck },
    { label: 'RC Deregistration Help', icon: FileX2 },
  ];

  const whatWeScrap = [
    {
      title: 'Cars & SUVs',
      desc: 'Old petrol or diesel hatchbacks, sedans, and SUVs.',
      slug: 'scrap-car',
      icon: Car,
    },
    {
      title: 'Bikes & Scooters',
      desc: 'Two-wheelers, mopeds, and commuter motorcycles.',
      slug: 'scrap-bike-scooter',
      icon: Bike,
    },
    {
      title: 'Auto Rickshaws',
      desc: 'Passenger CNG autos and 3-wheeler cargo vehicles.',
      slug: 'scrap-auto-rickshaw',
      icon: ShieldCheck,
    },
    {
      title: 'Trucks & LCVs',
      desc: 'Light commercial vehicles, tempos, and heavy trucks.',
      slug: 'scrap-truck',
      icon: Truck,
    },
    {
      title: 'Buses & School Buses',
      desc: 'School buses, staff coaches, and passenger buses.',
      slug: 'scrap-bus',
      icon: Bus,
    },
    {
      title: 'Electric Vehicles (EV)',
      desc: 'E-cars, e-scooters, and e-autos with safe battery recycling.',
      slug: 'scrap-electric-vehicle',
      icon: Zap,
    },
  ];

  const comparisonRows = [
    { feature: 'Legal RTO RC Cancellation', rvsf: true, local: false },
    { feature: 'Official Certificate of Deposit (CoD)', rvsf: true, local: false },
    { feature: 'Up to 25% Road-Tax Rebate on New Vehicle', rvsf: true, local: false },
    { feature: 'Instant Bank Transfer (NEFT / IMPS / UPI)', rvsf: true, local: false },
    { feature: 'Free Doorstep Flatbed Pickup', rvsf: true, local: false },
    { feature: 'Eco-Friendly Fluid & Battery Disposal', rvsf: true, local: false },
  ];

  const processSteps = [
    { num: '01', title: 'Get Estimate', desc: 'Share your vehicle details online or on WhatsApp for a quick price.' },
    { num: '02', title: 'Free Pickup', desc: 'Our tow truck or flatbed picks up your vehicle from your doorstep.' },
    { num: '03', title: 'Vehicle Inspection & Payment', desc: 'Quick physical check followed by instant bank transfer.' },
    { num: '04', title: 'Certificate of Deposit', desc: 'Receive your official CoD for road-tax and new-car discounts.' },
    { num: '05', title: 'RC Cancellation', desc: 'We handle permanent RTO RC deregistration so you stay stress-free.' },
  ];

  const reviews = [
    {
      initials: 'RP',
      name: 'Rajeshbhai Patel',
      city: 'Bopal, Ahmedabad',
      vehicle: '2010 Maruti Swift VDi',
      quote:
        'Very smooth experience. Their flatbed came to my society the same afternoon, paid me by IMPS right after checking the car, and sent my Certificate of Deposit the next day.',
    },
    {
      initials: 'ND',
      name: 'Neha Desai',
      city: 'Sector 21, Gandhinagar',
      vehicle: '2009 Honda City',
      quote:
        'Our car was parked for two years and would not start. Movish handled everything cleanly, and we used the CoD to save on road tax for our new car.',
    },
    {
      initials: 'MS',
      name: 'Maheshbhai Shah',
      city: 'Adajan, Surat',
      vehicle: '4 × Commercial LCVs',
      quote:
        'Transparent pricing and proper weighbridge slips. Much safer than giving old vehicles to local scrap dealers without RC cancellation.',
    },
  ];

  const videoTestimonials = [
    {
      title: 'How Movish Scraps Your Car Safely in Ahmedabad',
      duration: '2:15 min · Plant Walkthrough',
      thumb: FACILITY_MEDIA.depollutionBay.src,
      caption: 'Inside our GPCB-approved Ahmedabad scrapping plant & depollution bay.',
    },
    {
      title: 'Customer Story: Instant Payment & RC Cancellation',
      duration: '1:45 min · Customer Review',
      thumb: FACILITY_MEDIA.flatbedPickup.src,
      caption: 'Doorstep flatbed pickup and instant bank transfer in Ahmedabad.',
    },
  ];

  return (
    <Layout lang={lang}>
      <SEOHead
        lang={lang}
        title={
          lang === 'gu'
            ? 'Movish Recycling LLP – અમદાવાદ અને ગુજરાતમાં વાહન સ્ક્રેપિંગ'
            : 'Movish Recycling LLP – Scrap Your Old Vehicle in Ahmedabad & Gujarat'
        }
        description="Government-approved RVSF in Ahmedabad & Gujarat. Get an instant scrap quote, free doorstep pickup, instant bank payment, Certificate of Deposit & RC cancellation."
        schemaType="home"
        breadcrumbs={[{ name: 'Home', path: `${prefix}/` }]}
        faqs={homeFaqs}
      />

      {/* 1. HERO SECTION (ABOVE THE FOLD) */}
      <section className="relative bg-[#0B1B3A] text-white overflow-hidden">
        <img
          src={FACILITY_MEDIA.heroFacility.src}
          alt={FACILITY_MEDIA.heroFacility.alt}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-[#0B1B3A]/95 via-[#132B54]/90 to-[#1B3B73]/80"
        />

        <div className="relative max-w-[1240px] mx-auto px-4 sm:px-6 py-10 lg:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left: Headline, Subheadline, CTAs & Plant/Service Images */}
          <div className="lg:col-span-6 space-y-5 sm:space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs sm:text-sm font-semibold text-[#E2E8F0]">
              <span className="w-2 h-2 rounded-full bg-[#D62828]" aria-hidden="true" />
              <span>{t.hero.kicker}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[3.15rem] font-extrabold text-white leading-[1.1] tracking-tight font-display">
              {t.hero.h1}
            </h1>

            <p className="text-base sm:text-xl text-[#DBEAFE] font-medium leading-relaxed">
              {t.hero.subtitle}
            </p>

            {/* Two Prominent CTA Buttons */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
              <a
                href={`tel:${SITE_CONFIG.phoneRaw}`}
                onClick={() => trackEvent({ event: 'call_click', language: lang, label: 'hero' })}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] text-[15px] font-bold text-[#0F172A] bg-white rounded-full hover:bg-[#F1F5F9] transition-all whitespace-nowrap shadow-md"
              >
                <Phone className="w-4 h-4 text-[#1B3B73]" />
                <span>Call Now</span>
              </a>
              <a
                href={buildGeneralWhatsAppUrl(
                  'Hello Movish Recycling LLP, I would like a scrap quote for my old vehicle.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent({ event: 'whatsapp_click', language: lang, label: 'hero' })}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] text-[15px] font-bold text-white bg-[#D62828] rounded-full hover:bg-[#B91C1C] transition-all whitespace-nowrap shadow-md"
              >
                <MessageCircle className="w-4 h-4 text-white" />
                <span>Get a Quote</span>
              </a>
            </div>

            {/* 3 High-Quality Images: Actual Scrapping Plant + Flatbed Pickup + Depollution Bay */}
            <div className="pt-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#93C5FD] mb-2.5">
                Our Ahmedabad Scrapping Plant & Pickup Fleet
              </p>
              <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                <figure className="rounded-xl overflow-hidden border border-white/20 bg-[#0B1B3A] shadow-md">
                  <img
                    src={FACILITY_MEDIA.heroFacility.src}
                    alt={FACILITY_MEDIA.heroFacility.alt}
                    className="w-full h-20 sm:h-24 object-cover"
                  />
                  <figcaption className="px-2 py-1.5 text-[11px] sm:text-xs font-medium text-[#E2E8F0] truncate">
                    Ahmedabad Plant
                  </figcaption>
                </figure>
                <figure className="rounded-xl overflow-hidden border border-white/20 bg-[#0B1B3A] shadow-md">
                  <img
                    src={FACILITY_MEDIA.flatbedPickup.src}
                    alt={FACILITY_MEDIA.flatbedPickup.alt}
                    className="w-full h-20 sm:h-24 object-cover"
                  />
                  <figcaption className="px-2 py-1.5 text-[11px] sm:text-xs font-medium text-[#E2E8F0] truncate">
                    Free Pickup
                  </figcaption>
                </figure>
                <figure className="rounded-xl overflow-hidden border border-white/20 bg-[#0B1B3A] shadow-md">
                  <img
                    src={FACILITY_MEDIA.depollutionBay.src}
                    alt={FACILITY_MEDIA.depollutionBay.alt}
                    className="w-full h-20 sm:h-24 object-cover"
                  />
                  <figcaption className="px-2 py-1.5 text-[11px] sm:text-xs font-medium text-[#E2E8F0] truncate">
                    Safe Depollution
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>

          {/* Right: 5-Field Instant Scrap Value Estimate Form */}
          <div className="lg:col-span-6">
            <EstimateFormWidget lang={lang} />
          </div>
        </div>
      </section>

      {/* 3. TRUST INDICATORS (BELOW THE FOLD) */}
      <section className="bg-white border-b border-[#E2E8F0] shadow-xs">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {trustIndicators.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="flex items-center justify-center gap-2.5 px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]"
                >
                  <span className="w-7 h-7 rounded-lg bg-[#1B3B73] text-white flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" />
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-[#0F172A] leading-tight">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. WHAT WE SCRAP SECTION */}
      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 py-14 sm:py-16 space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-[#D62828]">
              All Vehicle Categories
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight font-display mt-1">
              What We Scrap
            </h2>
            <p className="text-base sm:text-lg text-[#475569] mt-1.5">
              We legally scrap all types of personal, commercial, and electric vehicles across Gujarat.
            </p>
          </div>
          <a
            href="#estimate-widget"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-white bg-[#1B3B73] rounded-full hover:bg-[#132B54] transition-colors shadow-xs"
          >
            Get Instant Estimate <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {whatWeScrap.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.slug}
                to={`${prefix}/${item.slug}/`}
                className="group bg-white border border-[#E2E8F0] border-t-4 border-t-[#1B3B73] rounded-2xl p-6 hover:-translate-y-0.5 hover:shadow-lg hover:border-t-[#D62828] transition-all flex items-start gap-4"
              >
                <div className="w-12 h-12 rounded-xl bg-[#EFF4FA] text-[#1B3B73] group-hover:bg-[#1B3B73] group-hover:text-white transition-colors flex items-center justify-center shrink-0">
                  <Icon className="w-6 h-6" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-extrabold text-[#0F172A] group-hover:text-[#1B3B73] font-display">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#475569] mt-1 leading-relaxed">{item.desc}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-[#D62828]">
                    View details <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 5. BENEFITS SECTION (CLEAN COMPARISON TABLE ONLY — NO DUPLICATE CARDS) */}
      <section className="bg-white border-y border-[#E2E8F0] py-14 sm:py-16">
        <div className="max-w-[1040px] mx-auto px-4 sm:px-6 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#D62828]">
              Authorised vs Unorganised
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight font-display">
              Why Choose Movish RVSF?
            </h2>
            <p className="text-base sm:text-lg text-[#475569]">
              See how a government-approved scrapping centre protects you compared to local scrap yards.
            </p>
          </div>

          <div className="bg-white border border-[#CBD5E1] rounded-2xl overflow-hidden shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
                  <th scope="col" className="py-3.5 px-3 sm:py-4 sm:px-6 text-sm sm:text-base font-bold text-[#0F172A]">
                    Key Benefits
                  </th>
                  <th
                    scope="col"
                    className="py-3.5 px-2.5 sm:py-4 sm:px-6 text-xs sm:text-base font-extrabold text-white bg-[#1B3B73] text-center w-24 sm:w-52 border-t-4 border-t-[#D62828]"
                  >
                    MOVISH
                  </th>
                  <th scope="col" className="py-3.5 px-2 sm:py-4 sm:px-6 text-xs sm:text-base font-semibold text-[#64748B] text-center w-20 sm:w-44">
                    Local Yard
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0] text-sm sm:text-base">
                {comparisonRows.map((row) => (
                  <tr key={row.feature} className="hover:bg-[#F8FAFC]/80">
                    <td className="py-3.5 px-3 sm:py-4 sm:px-6 font-semibold text-[#0F172A]">{row.feature}</td>
                    <td className="py-3.5 px-2.5 sm:py-4 sm:px-6 bg-[#EFF4FA]/70 text-center">
                      <span className="inline-flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-emerald-600 text-white">
                        <Check className="w-4 h-4 sm:w-5 sm:h-5" aria-label="Yes" />
                      </span>
                    </td>
                    <td className="py-3.5 px-2 sm:py-4 sm:px-6 text-center">
                      <span className="inline-flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-red-50 text-[#D62828]">
                        <X className="w-4 h-4 sm:w-5 sm:h-5" aria-label="No" />
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 6. SCRAP VALUE BY VEHICLE CATEGORY */}
      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 py-14 sm:py-16 space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-[#D62828]">
              Transparent Indicative Rates
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight font-display mt-1">
              Scrap Value by Vehicle Category
            </h2>
            <p className="text-base sm:text-lg text-[#475569] mt-1.5">
              Check indicative scrap payouts and new-vehicle tax savings for your vehicle type.
            </p>
          </div>
          <a
            href="#estimate-widget"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-white bg-[#D62828] rounded-full hover:bg-[#B91C1C] transition-colors shadow-xs"
          >
            Get Exact Estimate <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* Mobile Card View */}
        <div className="grid grid-cols-1 gap-4 md:hidden">
          {VEHICLE_PAGES.map((v) => (
            <div key={v.slug} className="bg-white border border-[#E2E8F0] rounded-2xl p-5 space-y-3 shadow-sm">
              <div className="flex items-start justify-between gap-3">
                <Link to={`${prefix}/${v.slug}/`} className="text-lg font-extrabold text-[#0F172A] font-display">
                  {lang === 'gu' ? v.nameGu : v.nameEn}
                </Link>
                <span className="font-mono font-bold text-sm text-[#1B3B73] bg-[#EFF4FA] px-2.5 py-1 rounded-md shrink-0">
                  {v.indicativeRange}
                </span>
              </div>
              <p className="text-sm text-[#475569]">{v.roadTaxRebate}</p>
              <a
                href="#estimate-widget"
                className="w-full inline-flex items-center justify-center px-4 py-2.5 text-sm font-bold text-white bg-[#1B3B73] rounded-xl hover:bg-[#132B54] transition-colors"
              >
                Get Estimate
              </a>
            </div>
          ))}
        </div>

        {/* Desktop Table View */}
        <div className="hidden md:block bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E2E8F0] bg-[#1B3B73] text-sm font-bold uppercase tracking-wider text-white">
                <th scope="col" className="py-4 px-6">Vehicle Type</th>
                <th scope="col" className="py-4 px-6">Indicative Scrap Value</th>
                <th scope="col" className="py-4 px-6">Road-Tax Benefit (CoD)</th>
                <th scope="col" className="py-4 px-6 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] text-base">
              {VEHICLE_PAGES.map((v) => (
                <tr key={v.slug} className="hover:bg-[#EFF4FA]/50 transition-colors">
                  <td className="py-4 px-6 font-bold text-[#0F172A]">
                    <Link to={`${prefix}/${v.slug}/`} className="hover:text-[#1B3B73]">
                      {lang === 'gu' ? v.nameGu : v.nameEn}
                    </Link>
                  </td>
                  <td className="py-4 px-6 font-mono font-bold text-[#1B3B73]">
                    {v.indicativeRange}
                  </td>
                  <td className="py-4 px-6 text-[#334155]">{v.roadTaxRebate}</td>
                  <td className="py-4 px-6 text-right">
                    <a
                      href="#estimate-widget"
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-bold text-[#1B3B73] bg-[#EFF4FA] rounded-lg hover:bg-[#D62828] hover:text-white transition-colors whitespace-nowrap"
                    >
                      Get Estimate
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 7. TESTIMONIALS & YOUTUBE VIDEOS */}
      <section className="bg-white border-y border-[#E2E8F0] py-14 sm:py-16">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 space-y-10">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-wider text-[#D62828]">
              Verified Stories
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight font-display mt-1">
              What Our Customers Say
            </h2>
            <p className="text-base sm:text-lg text-[#475569] mt-2">
              Real reviews and video stories from vehicle owners across Ahmedabad and Gujarat.
            </p>
          </div>

          {/* Customer Review Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviews.map((r) => (
              <div
                key={r.name}
                className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl p-6 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-1 text-amber-500" aria-label="5 out of 5 stars">
                    {[...Array(5)].map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-base text-[#334155] leading-relaxed">“{r.quote}”</p>
                </div>
                <div className="pt-4 border-t border-[#E2E8F0] flex items-center gap-3">
                  <span className="w-10 h-10 rounded-full bg-[#1B3B73] text-white text-sm font-bold flex items-center justify-center shrink-0">
                    {r.initials}
                  </span>
                  <div>
                    <p className="text-base font-bold text-[#0F172A]">{r.name}</p>
                    <p className="text-xs sm:text-sm text-[#475569]">
                      {r.vehicle} · {r.city}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* YouTube Video Testimonials */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {videoTestimonials.map((vid) => (
              <div
                key={vid.title}
                className="bg-[#0B1B3A] text-white rounded-2xl overflow-hidden border border-[#1E293B] shadow-sm"
              >
                <div className="relative aspect-video bg-black">
                  <img
                    src={vid.thumb}
                    alt={vid.title}
                    className="w-full h-full object-cover opacity-65"
                  />
                  <a
                    href={SITE_CONFIG.social.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Watch ${vid.title} on YouTube`}
                    className="absolute inset-0 flex flex-col items-center justify-center gap-2.5 bg-black/30 hover:bg-black/20 transition-colors"
                  >
                    <span className="w-16 h-16 rounded-full bg-[#D62828] text-white flex items-center justify-center shadow-lg">
                      <PlayCircle className="w-9 h-9" />
                    </span>
                    <span className="px-3.5 py-1 rounded-full bg-black/75 text-xs font-semibold text-white">
                      Watch on YouTube · {vid.duration}
                    </span>
                  </a>
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold text-white font-display">{vid.title}</h3>
                  <p className="text-sm text-[#CBD5E1] mt-1">{vid.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FLEET AND DEALERS SECTION */}
      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 py-14 sm:py-16">
        <div className="bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-5 min-h-[260px] relative">
            <img
              src={FACILITY_MEDIA.commercialYard.src}
              alt={FACILITY_MEDIA.commercialYard.alt}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#D62828]">
                For Businesses, Schools & Car Dealers
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] mt-1.5 font-display tracking-tight">
                Fleet & Dealer Scrapping Solutions
              </h2>
              <p className="text-base sm:text-lg text-[#475569] mt-2.5 leading-relaxed">
                Retiring multiple commercial trucks, school buses, or dealership exchange cars? We make bulk scrapping fast and compliant.
              </p>
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-base text-[#334155]">
              <li className="flex items-center gap-2.5">
                <Check className="w-5 h-5 text-[#1B3B73] shrink-0" />
                <span>Calibrated weighbridge slips</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="w-5 h-5 text-[#1B3B73] shrink-0" />
                <span>GST-compliant asset write-off</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="w-5 h-5 text-[#1B3B73] shrink-0" />
                <span>Fast CoD for dealer showrooms</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="w-5 h-5 text-[#1B3B73] shrink-0" />
                <span>Priority pickup across Gujarat</span>
              </li>
            </ul>

            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                to={`${prefix}/fleet-and-dealers/`}
                className="px-6 py-3 text-[15px] font-bold text-white bg-[#1B3B73] rounded-full hover:bg-[#132B54] transition-colors shadow-xs"
              >
                Explore Fleet & Dealer Desk
              </Link>
              <a
                href={`tel:${SITE_CONFIG.phoneRaw}`}
                className="px-6 py-3 text-[15px] font-bold text-[#0F172A] border border-[#CBD5E1] rounded-full hover:bg-[#F8FAFC] transition-colors"
              >
                Call Fleet Team
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 9. PROCESS SECTION (TATA RE.WI.RE STYLE CONNECTED 5-STEP TIMELINE) */}
      <section className="bg-[#F4F7FB] border-y border-[#E2E8F0] py-16 sm:py-20">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 space-y-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-[#D62828]">
                How Movish Works
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight font-display mt-1">
                5 Simple Steps to Scrap Your Vehicle
              </h2>
              <p className="text-base sm:text-lg text-[#475569] mt-2">
                A clear, hassle-free process from quote to legal RC cancellation.
              </p>
            </div>
            <Link
              to={`${prefix}/how-it-works/`}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-bold text-[#1B3B73] bg-white border border-[#CBD5E1] rounded-full hover:bg-[#EFF4FA] transition-colors whitespace-nowrap"
            >
              Detailed Step Guide <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="relative">
            {/* Desktop Connector Line */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-8 left-[10%] right-[10%] h-0.5 bg-[#CBD5E1]"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 relative">
              {processSteps.map((step, idx) => (
                <div
                  key={step.num}
                  className="bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-[0_8px_30px_rgba(15,23,42,0.05)] hover:-translate-y-1 hover:shadow-lg transition-all flex flex-col items-start"
                >
                  <span
                    className={`w-12 h-12 rounded-full font-extrabold text-base flex items-center justify-center mb-4 shadow-sm ${
                      idx === 0 || idx === 4
                        ? 'bg-[#D62828] text-white'
                        : 'bg-[#1B3B73] text-white'
                    }`}
                  >
                    {step.num}
                  </span>
                  <h3 className="text-lg font-extrabold text-[#0F172A] font-display leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#475569] mt-2 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 10. CITIES SECTION (ONLY HEADING, SUBLINE, MAP, CITIES WITH HUB & COLLECTION CENTERS, AND ESTIMATE CTA) */}
      <section className="bg-white border-b border-[#E2E8F0] py-14 sm:py-16">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 space-y-10">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-wider text-[#D62828]">
              Statewide Coverage
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight font-display mt-1">
              Cities We Serve Across Gujarat
            </h2>
            <p className="text-base sm:text-lg text-[#475569] mt-2">
              Our main scrapping plant in Ahmedabad connects with collection centers across Gujarat.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6 space-y-6">
              {/* Hub Center */}
              <div className="bg-[#EFF4FA] border border-[#1B3B73]/25 border-l-4 border-l-[#D62828] rounded-2xl p-6">
                <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#D62828] mb-1">
                  Main Hub Center
                </span>
                <h3 className="text-2xl font-extrabold text-[#0F172A] font-display">
                  Ahmedabad RVSF Plant
                </h3>
                <p className="text-base text-[#334155] mt-1">
                  54/P2, Bakrol Circle SP Ring Road, Daskroi, Ahmedabad
                </p>
              </div>

              {/* Collection Centers */}
              <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl p-6 space-y-4">
                <h3 className="text-xl font-bold text-[#0F172A] font-display">
                  Collection Centers Across Gujarat
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3">
                  {collectionCenters.map((c) => (
                    <Link
                      key={c.slug}
                      to={`${prefix}/vehicle-scrapping/${c.slug}/`}
                      className="px-3.5 py-2.5 bg-white border border-[#E2E8F0] rounded-xl text-sm sm:text-base font-semibold text-[#0F172A] hover:border-[#1B3B73] hover:text-[#1B3B73] transition-colors flex items-center justify-between gap-2"
                    >
                      <span className="truncate">{lang === 'gu' ? c.nameGu : c.nameEn}</span>
                      <ArrowRight className="w-4 h-4 text-[#64748B] shrink-0" />
                    </Link>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#estimate-widget"
                  className="inline-flex items-center gap-2 px-6 py-3 text-[15px] font-bold text-white bg-[#D62828] rounded-full hover:bg-[#B91C1C] transition-colors shadow-xs"
                >
                  Get Instant Estimate <ArrowRight className="w-4 h-4" />
                </a>
                <Link
                  to={`${prefix}/locations/`}
                  className="text-[15px] font-semibold text-[#1B3B73] hover:underline"
                >
                  View all 24 Gujarat cities →
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <GujaratCoverageMap lang={lang} />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ ACCORDION */}
      <section className="max-w-[960px] mx-auto px-4 sm:px-6 py-14">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <h2 className="text-3xl font-extrabold text-[#0F172A] tracking-tight font-display">
            Frequently Asked Questions
          </h2>
          <Link to={`${prefix}/faq/`} className="text-base font-semibold text-[#1B3B73] hover:underline">
            View all FAQs →
          </Link>
        </div>

        <div className="bg-white border border-[#E2E8F0] rounded-2xl divide-y divide-[#E2E8F0] px-6">
          {homeFaqs.map((faq) => {
            const isOpen = openFaq === faq.id;
            return (
              <div key={faq.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                  className="w-full py-5 flex items-center justify-between gap-4 text-left"
                >
                  <span className="text-base sm:text-lg font-bold text-[#0F172A]">{faq.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#475569] shrink-0 transition-transform duration-150 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="pb-5 text-base text-[#475569] leading-relaxed">{faq.a}</div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* PRE-FOOTER CTA SECTION (HEADING, SHORT LINE, CTA BUTTONS ONLY) */}
      <section className="bg-gradient-to-r from-[#0B1B3A] to-[#1B3B73] text-white py-14 border-t-4 border-t-[#D62828]">
        <div className="max-w-[960px] mx-auto px-4 sm:px-6 text-center space-y-5">
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display">
            Ready to Scrap Your Old Vehicle?
          </h2>
          <p className="text-base sm:text-lg text-[#DBEAFE] max-w-xl mx-auto">
            Get a transparent quote in minutes with free doorstep pickup and instant bank payment.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <a
              href={`tel:${SITE_CONFIG.phoneRaw}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] text-[15px] font-bold text-[#0F172A] bg-white rounded-full hover:bg-[#F1F5F9] transition-all shadow-md"
            >
              <Phone className="w-4 h-4 text-[#1B3B73]" />
              Call Now
            </a>
            <a
              href={buildGeneralWhatsAppUrl('Hello Movish Recycling LLP, I would like a scrap quote.')}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] text-[15px] font-bold text-white bg-[#D62828] rounded-full hover:bg-[#B91C1C] transition-all shadow-md"
            >
              <MessageCircle className="w-4 h-4" />
              Get a Quote
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
