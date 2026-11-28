import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, Phone, MessageCircle, Check, X } from 'lucide-react';
import { Layout } from '../components/Layout';
import { SEOHead } from '../components/SEOHead';
import { EstimateFormWidget } from '../components/EstimateFormWidget';
import { SampleCoDDocument, GujaratCoverageMap, RvsfFacilitySchematic } from '../components/ProofVisuals';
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

  const homeFaqs = ALL_FAQS.slice(0, 7);
  const tier1Cities = GUJARAT_CITIES.filter((c) => c.tier === 1);
  const tier2Cities = GUJARAT_CITIES.filter((c) => c.tier === 2);

  const benefits = [
    {
      num: '01',
      title: lang === 'gu' ? '3-લાઇન પારદર્શક ભાવ વિગત' : 'Transparent 3-line scrap pricing',
      desc:
        lang === 'gu'
          ? 'ધાતુનું વજન, ઉપયોગી ભાગો અને કોઈપણ કપાત પહેલાં જ સ્પષ્ટ બતાવવામાં આવે છે.'
          : 'Every quote separates recoverable metal weight, usable parts credit, and condition/towing deductions.',
    },
    {
      num: '02',
      title: lang === 'gu' ? '25% સુધી ગુજરાત રોડ-ટેક્સ રિબેટ' : 'Up to 25% Gujarat road-tax rebate',
      desc:
        lang === 'gu'
          ? 'Vahan CoD દ્વારા ખાનગી વાહન પર 25% અને કોમર્શિયલ પર 15% સુધી રોડ-ટેક્સ બચત.'
          : 'Official Vahan Certificate of Deposit unlocks up to 25% road-tax rebate on personal vehicles and 15% on commercial.',
    },
    {
      num: '03',
      title: lang === 'gu' ? 'શૂન્ય રજીસ્ટ્રેશન ફી અને ડીલર ડિસ્કાઉન્ટ' : 'Zero registration fee & OEM offers',
      desc:
        lang === 'gu'
          ? 'નવા વાહન પર MoRTH રજીસ્ટ્રેશન ફી માફી અને સહભાગી ડીલર સ્ક્રેપેજ બોનસ.'
          : '100% MoRTH registration fee waiver plus participating dealer/OEM scrappage bonuses (T&C apply).',
    },
    {
      num: '04',
      title: lang === 'gu' ? 'RTO મુલાકાત વગર કાયદેસર RC રદ' : 'Direct Vahan RC deregistration',
      desc:
        lang === 'gu'
          ? 'ચેસીસ નંબર કટ-આઉટ સંગ્રહિત થાય છે અને Vahan પોર્ટલ પર સીધું RC રદ થાય છે.'
          : 'Chassis plate archived per MoRTH rules and RC cancelled digitally on Vahan — zero future challan risk.',
    },
    {
      num: '05',
      title: lang === 'gu' ? 'તપાસની 30 મિનિટમાં બેંક પેમેન્ટ' : 'Verified bank transfer in 30 mins',
      desc: SITE_CONFIG.paymentDefinition[lang],
    },
    {
      num: '06',
      title: lang === 'gu' ? 'ગુજરાતભરમાં ડોરસ્ટેપ ફ્લેટબેડ પિકઅપ' : 'Doorstep flatbed pickup across Gujarat',
      desc:
        lang === 'gu'
          ? 'અમદાવાદમાં તે જ દિવસે મફત પિકઅપ અને સુરત, વડોદરા, રાજકોટ સહિત 20+ શહેરોમાં સેવા.'
          : 'Same-day free pickup in Ahmedabad, Gandhinagar & Sanand; scheduled 24–72 hr carriers across 20+ cities.',
    },
  ];

  const comparisonRows = [
    { feature: 'Permanent Vahan RC Deregistration (Zero Legal Liability)', rvsf: true, local: false },
    { feature: 'Official Certificate of Deposit (CoD) — Valid 2 Years', rvsf: true, local: false },
    { feature: 'Up to 25% Gujarat Road-Tax Rebate & Zero Reg. Fee', rvsf: true, local: false },
    { feature: 'Written 3-Line Weight + Parts Pricing Breakdown', rvsf: true, local: false },
    { feature: 'Traceable Bank Transfer (NEFT/IMPS/UPI) within 30 mins', rvsf: true, local: false },
    { feature: 'GPCB-Compliant Fluid, CNG & EV Battery Depollution', rvsf: true, local: false },
  ];

  return (
    <Layout lang={lang}>
      <SEOHead
        lang={lang}
        title={
          lang === 'gu'
            ? 'Movish Recycling LLP – અમદાવાદ અને ગુજરાતમાં વાહન સ્ક્રેપિંગ'
            : 'Movish Recycling LLP – Vehicle Scrapping Ahmedabad & Gujarat'
        }
        description={
          lang === 'gu'
            ? 'અમદાવાદ અને ગુજરાતમાં અધિકૃત RVSF વાહન સ્ક્રેપિંગ. 60 સેકન્ડમાં સ્ક્રેપ મૂલ્ય, Vahan CoD, RTO RC રદ અને ડોરસ્ટેપ પિકઅપ.'
            : 'Authorised RVSF vehicle scrapping in Ahmedabad & Gujarat. Instant scrap value with 3-line breakdown, Gujarat road-tax rebate, CoD & doorstep pickup.'
        }
        schemaType="home"
        breadcrumbs={[{ name: 'Home', path: `${prefix}/` }]}
        faqs={homeFaqs}
      />

      {/* 1. HERO: FULL-BLEED DOCUMENTARY FACILITY PHOTO + ENGINE-SHARP CALCULATOR */}
      <section className="relative bg-[#151614] text-white overflow-hidden">
        <img
          src={FACILITY_MEDIA.heroFacility.src}
          alt={FACILITY_MEDIA.heroFacility.alt}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#151614]/95 via-[#151614]/82 to-[#151614]/65"
        />

        <div className="relative max-w-[1240px] mx-auto px-4 sm:px-6 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Editorial Statement */}
          <div className="lg:col-span-6 space-y-6 lg:pt-3">
            <p className="text-xs font-mono text-[#7ED4A6] tracking-wide">
              {t.hero.kicker} · {SITE_CONFIG.authorisation.rvsfRegNo}
            </p>

            <h1 className="text-3xl sm:text-4xl lg:text-[3rem] font-extrabold text-white leading-[1.08] tracking-[-0.03em] font-display">
              {t.hero.h1}
            </h1>

            <p className="text-base sm:text-[17px] text-[#D8D6CE] leading-relaxed max-w-xl">
              {t.hero.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={`tel:${SITE_CONFIG.phoneRaw}`}
                onClick={() => trackEvent({ event: 'call_click', language: lang, label: 'hero' })}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#151614] bg-white rounded-[2px] hover:bg-[#ECEAE2] transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-[#145A38]" />
                {SITE_CONFIG.phoneDisplay}
              </a>
              <a
                href={buildGeneralWhatsAppUrl(
                  'Hello Movish Recycling LLP, I would like to share my vehicle RC for a quick scrap valuation.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent({ event: 'whatsapp_click', language: lang, label: 'hero' })}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-white/10 border border-white/25 rounded-[2px] hover:bg-white/15 transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-[#7ED4A6]" />
                {t.hero.whatsappNow}
              </a>
            </div>

            <div className="pt-5 border-t border-white/15 flex flex-wrap gap-x-6 gap-y-2 text-xs text-[#C8C6BE]">
              <Link to={`${prefix}/documents-required/`} className="hover:text-white underline underline-offset-4">
                Lost RC or active loan? Check eligibility →
              </Link>
              <Link to={`${prefix}/scrap-sell-or-repair/`} className="hover:text-white underline underline-offset-4">
                12–20 yr old car? Scrap vs sell calculator →
              </Link>
            </div>
          </div>

          {/* Right Instant Estimate Calculator */}
          <div className="lg:col-span-6">
            <EstimateFormWidget lang={lang} />
          </div>
        </div>
      </section>

      {/* 2. HORIZONTAL SPEC LEDGER BAR */}
      <section className="bg-white border-b border-[#DAD8CF]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#DAD8CF]">
          <div className="py-5 pr-4">
            <p className="text-[11px] font-mono text-[#52524B]">AHMEDABAD PLANT</p>
            <p className="text-sm font-bold text-[#151614] mt-1">Sanand–Sarkhej GIDC Corridor</p>
          </div>
          <div className="py-5 lg:px-6">
            <p className="text-[11px] font-mono text-[#52524B]">PAYMENT STANDARD</p>
            <p className="text-sm font-bold text-[#151614] mt-1">NEFT / IMPS within 30 mins of check</p>
          </div>
          <div className="py-5 pr-4 lg:px-6">
            <p className="text-[11px] font-mono text-[#52524B]">GUJARAT TAX REBATE</p>
            <p className="text-sm font-bold text-[#145A38] mt-1">Up to 25% Private · 15% Commercial</p>
          </div>
          <div className="py-5 lg:pl-6">
            <p className="text-[11px] font-mono text-[#52524B]">RTO DEREGISTRATION</p>
            <p className="text-sm font-bold text-[#151614] mt-1">Direct Vahan CoD & CVS Filing</p>
          </div>
        </div>
      </section>

      {/* 3. EDITORIAL SPLIT: REAL AHMEDABAD FLATBED PHOTO + RVSF VS KABADI LEDGER */}
      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 py-16 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <figure className="bg-white border border-[#DAD8CF]">
              <img
                src={FACILITY_MEDIA.flatbedPickup.src}
                alt={FACILITY_MEDIA.flatbedPickup.alt}
                referrerPolicy="no-referrer"
                className="w-full aspect-[4/3] object-cover"
              />
              <figcaption className="px-4 py-3 text-xs text-[#52524B] border-t border-[#ECEAE2] flex items-center justify-between gap-2">
                <span>{FACILITY_MEDIA.flatbedPickup.caption}</span>
                <span className="font-mono text-[#151614] shrink-0">TIER 1 FREE</span>
              </figcaption>
            </figure>
            <p className="text-sm text-[#52524B] leading-relaxed">
              Every non-running hatchback, society basement sedan, or highway commercial vehicle is extracted cleanly with hydraulic flatbeds — never towed roughly by ropes or dismantled on roadside pavements.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-xs font-mono text-[#145A38] font-semibold">WHY AUTHORISED RVSF MATTERS</p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#151614] tracking-[-0.025em] mt-1.5">
                {t.home.benefitsHeading}
              </h2>
              <p className="text-sm sm:text-base text-[#52524B] mt-2">{t.home.benefitsSub}</p>
            </div>

            {/* Clean Hairline Comparison Ledger */}
            <div className="bg-white border border-[#DAD8CF] overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="border-b border-[#DAD8CF] bg-[#FAF9F5] text-xs font-mono text-[#52524B]">
                    <th className="py-3 px-4 font-semibold">LEGAL & FINANCIAL PROTECTION</th>
                    <th className="py-3 px-4 font-semibold text-[#145A38]">MOVISH RVSF</th>
                    <th className="py-3 px-4 font-semibold">LOCAL YARD</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#ECEAE2]">
                  {comparisonRows.map((row) => (
                    <tr key={row.feature}>
                      <td className="py-3 px-4 text-[#151614]">{row.feature}</td>
                      <td className="py-3 px-4">
                        <span className="inline-flex items-center gap-1 font-semibold text-[#145A38]">
                          <Check className="w-4 h-4" /> Yes
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span className="inline-flex items-center gap-1 text-[#737269]">
                          <X className="w-4 h-4 text-red-700" /> No
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* 6 Benefits as a tight architectural 3x2 hairline matrix (zero puffy cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#DAD8CF] border border-[#DAD8CF]">
          {benefits.map((b) => (
            <div key={b.num} className="bg-white p-6">
              <span className="text-xs font-mono font-semibold text-[#145A38]">{b.num}</span>
              <h3 className="text-base font-bold text-[#151614] mt-2 font-display">{b.title}</h3>
              <p className="text-sm text-[#52524B] mt-2 leading-relaxed">{b.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. VEHICLE CATEGORIES: ENGINEERED RATE TABLE + COMMERCIAL YARD SPOTLIGHT */}
      <section className="bg-white border-y border-[#DAD8CF] py-16">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 space-y-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-mono text-[#145A38] font-semibold">VEHICLE RATE DIRECTORY</p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#151614] tracking-[-0.025em] mt-1.5">
                {t.home.vehiclesHeading}
              </h2>
              <p className="text-sm sm:text-base text-[#52524B] mt-2">{t.home.vehiclesSub}</p>
            </div>
            <Link
              to={`${prefix}/get-scrap-value/`}
              className="text-sm font-semibold text-[#145A38] hover:underline whitespace-nowrap"
            >
              Calculate exact model payout →
            </Link>
          </div>

          {/* Full-width horizontal clickable rows (replaces generic 6-card grid) */}
          <div className="border-t border-[#151614]">
            {VEHICLE_PAGES.map((v) => (
              <Link
                key={v.slug}
                to={`${prefix}/${v.slug}/`}
                className="group grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-center py-5 border-b border-[#DAD8CF] hover:bg-[#F4F3EE]/70 px-2 transition-colors"
              >
                <div className="md:col-span-4">
                  <h3 className="text-lg font-bold text-[#151614] group-hover:text-[#145A38] font-display transition-colors">
                    {lang === 'gu' ? v.nameGu : v.nameEn}
                  </h3>
                  <p className="text-xs text-[#52524B] mt-0.5 line-clamp-1">{v.pickupTimeline}</p>
                </div>
                <div className="md:col-span-3">
                  <span className="text-[11px] font-mono text-[#52524B] block">INDICATIVE PAYOUT</span>
                  <span className="text-base font-mono font-bold text-[#151614] tabular-nums">
                    {v.indicativeRange}
                  </span>
                </div>
                <div className="md:col-span-3">
                  <span className="text-[11px] font-mono text-[#52524B] block">GUJARAT COD BENEFIT</span>
                  <span className="text-xs font-medium text-[#145A38]">{v.roadTaxRebate}</span>
                </div>
                <div className="md:col-span-2 md:text-right">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#151614] group-hover:text-[#145A38]">
                    Rates & Docs <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* Commercial Fleet & GIDC Yard Documentary Spotlight */}
          <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#DAD8CF] bg-[#F4F3EE]">
            <figure className="lg:col-span-7 relative min-h-[240px]">
              <img
                src={FACILITY_MEDIA.commercialYard.src}
                alt={FACILITY_MEDIA.commercialYard.alt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <figcaption className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent px-4 py-2.5 text-xs text-white/90">
                {FACILITY_MEDIA.commercialYard.caption}
              </figcaption>
            </figure>
            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-5">
              <div>
                <p className="text-xs font-mono text-[#A85412] font-semibold">
                  TRANSPORTERS · SCHOOL BUSES · GIDC PLANTS · DEALERS
                </p>
                <h3 className="text-xl sm:text-2xl font-extrabold text-[#151614] mt-2 font-display tracking-tight">
                  Retiring 3 or more commercial vehicles?
                </h3>
                <p className="text-sm text-[#52524B] mt-2.5 leading-relaxed">
                  We issue calibrated weighbridge slips, corporate GST asset-write-off packs, weekend school campus pickups, and a 10-minute exchange quote desk for Gujarat car dealerships.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  to={`${prefix}/fleet-and-dealers/`}
                  className="px-4 py-2.5 text-sm font-semibold text-white bg-[#151614] rounded-[2px] hover:bg-[#2A2B27] whitespace-nowrap"
                >
                  Open Fleet & Dealer Desk
                </Link>
                <Link
                  to={`${prefix}/track-status/`}
                  className="px-4 py-2.5 text-sm font-semibold text-[#151614] border border-[#151614]/30 rounded-[2px] hover:bg-white whitespace-nowrap"
                >
                  Track Live Status
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. 4-STAGE PROCESS & REAL BAY 3 DEPOLLUTION PHOTOGRAPHY */}
      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 py-16 space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-mono text-[#145A38] font-semibold">4-STAGE LEGAL PROCESS</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#151614] tracking-[-0.025em] mt-1.5">
              {t.home.processHeading}
            </h2>
            <p className="text-sm sm:text-base text-[#52524B] mt-2">{t.home.processSub}</p>
          </div>
          <Link
            to={`${prefix}/how-it-works/`}
            className="text-sm font-semibold text-[#145A38] hover:underline whitespace-nowrap"
          >
            Read detailed timeline & responsibilities →
          </Link>
        </div>

        <RvsfFacilitySchematic />
      </section>

      {/* 6. GUJARAT CITIES & RTO DIRECTORY + INTERACTIVE MAP */}
      <section className="bg-white border-y border-[#DAD8CF] py-16">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-xs font-mono text-[#145A38] font-semibold">GUJARAT RTO & PICKUP COVERAGE</p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#151614] tracking-[-0.025em] mt-1.5">
                {t.home.citiesHeading}
              </h2>
              <p className="text-sm sm:text-base text-[#52524B] mt-2">{t.home.citiesSub}</p>
            </div>

            <div className="border-t border-[#151614]">
              {[...tier1Cities, ...tier2Cities].map((c) => (
                <Link
                  key={c.slug}
                  to={`${prefix}/vehicle-scrapping/${c.slug}/`}
                  className="group grid grid-cols-12 gap-3 items-center py-3.5 border-b border-[#ECEAE2] hover:bg-[#F4F3EE]/80 px-2 transition-colors"
                >
                  <span className="col-span-4 text-sm font-bold text-[#151614] group-hover:text-[#145A38]">
                    {lang === 'gu' ? c.nameGu : c.nameEn}
                  </span>
                  <span className="col-span-3 text-xs font-mono text-[#52524B]">{c.rtoCode}</span>
                  <span className="col-span-4 text-xs text-[#52524B] truncate">
                    {c.tier === 1 ? 'Same-day free pickup' : '24–48 hr carrier'}
                  </span>
                  <span className="col-span-1 text-right text-[#145A38] font-semibold">→</span>
                </Link>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-1 text-sm">
              <Link
                to={`${prefix}/locations/`}
                className="font-semibold text-[#145A38] hover:underline"
              >
                Explore all 24 Gujarat cities & GIDC hubs →
              </Link>
              <Link
                to={`${prefix}/pickup-service/`}
                className="text-[#52524B] hover:text-[#151614] underline underline-offset-4"
              >
                Towing & flatbed rules
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <GujaratCoverageMap lang={lang} />
          </div>
        </div>
      </section>

      {/* 7. VERIFIABLE AUTHORISATION DOSSIER & PAPER SPECIMEN COD */}
      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 py-16 space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-mono text-[#145A38] font-semibold">STATUTORY PROOF</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#151614] tracking-[-0.025em] mt-1.5">
              {t.home.proofHeading}
            </h2>
            <p className="text-sm sm:text-base text-[#52524B] mt-2">{t.home.proofSub}</p>
          </div>
          <Link
            to={`${prefix}/authorisation/`}
            className="text-sm font-semibold text-[#145A38] hover:underline whitespace-nowrap"
          >
            View full authorisation & GPCB consent →
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 bg-white border border-[#DAD8CF] p-6 sm:p-7 space-y-5">
            <div>
              <h3 className="text-xl font-extrabold text-[#151614] font-display">
                {SITE_CONFIG.brandName}
              </h3>
              <p className="text-sm text-[#52524B] mt-1.5 leading-relaxed">
                Before handing over your Registration Certificate, verify our physical Ahmedabad facility, RVSF registration reference, and written 30-minute bank transfer standard.
              </p>
            </div>

            <dl className="divide-y divide-[#ECEAE2] text-sm">
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-[#52524B]">RVSF Registration No.</dt>
                <dd className="font-mono font-semibold text-[#145A38] text-right">
                  {SITE_CONFIG.authorisation.rvsfRegNo}
                </dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-[#52524B]">GPCB Consent (CCA)</dt>
                <dd className="font-mono font-semibold text-[#151614] text-right">
                  {SITE_CONFIG.authorisation.gpcbConsentNo}
                </dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-[#52524B]">Ahmedabad Plant</dt>
                <dd className="text-[#151614] text-right max-w-xs">{SITE_CONFIG.address.full}</dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-[#52524B]">Payment Definition</dt>
                <dd className="text-[#151614] text-right max-w-xs">
                  NEFT / IMPS / UPI within 30 mins of inspection & RC check
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-6">
            <SampleCoDDocument />
          </div>
        </div>
      </section>

      {/* 8. EDITORIAL FAQ ACCORDION */}
      <section className="bg-white border-t border-[#DAD8CF] py-16">
        <div className="max-w-[920px] mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#151614] tracking-[-0.025em]">
              {t.home.faqHeading}
            </h2>
            <Link to={`${prefix}/faq/`} className="text-sm font-semibold text-[#145A38] hover:underline">
              All 24 Gujarat FAQs →
            </Link>
          </div>

          <div className="divide-y divide-[#DAD8CF] border-y border-[#151614]">
            {homeFaqs.map((faq) => {
              const isOpen = openFaq === faq.id;
              return (
                <div key={faq.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                    className="w-full py-4 flex items-center justify-between gap-4 text-left"
                  >
                    <span className="text-sm sm:text-base font-bold text-[#151614]">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#52524B] shrink-0 transition-transform duration-150 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-5 text-sm text-[#52524B] leading-relaxed max-w-3xl">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </Layout>
  );
}
