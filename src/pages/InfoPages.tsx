import { Link } from 'react-router-dom';
import { ArrowRight, PlayCircle } from 'lucide-react';
import { Layout } from '../components/Layout';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SampleCoDDocument, GujaratCoverageMap } from '../components/ProofVisuals';
import { SITE_CONFIG } from '../data/siteConfig';
import { GUJARAT_CITIES } from '../data/cities';
import { FACILITY_MEDIA } from '../data/media';
import { Lang } from '../data/i18n';

export function HowItWorksPage({ lang = 'en' }: { lang?: Lang }) {
  const prefix = lang === 'gu' ? '/gu' : '';
  const breadcrumbs = [
    { name: 'Home', path: `${prefix}/` },
    { name: 'How It Works', path: `${prefix}/how-it-works/` },
  ];

  const steps = [
    {
      num: '01',
      title: 'Get Estimate',
      detail:
        'Share your vehicle category, model details, and location using our simple online form or WhatsApp. Within minutes, our team gives you a clear, honest scrap value quote with zero hidden charges.',
    },
    {
      num: '02',
      title: 'Free Pickup',
      detail:
        'Once you approve the quote, we schedule a free doorstep pickup at a time that suits you. Even if your car, bike, or commercial vehicle does not start, our hydraulic flatbed or tow truck will collect it safely.',
    },
    {
      num: '03',
      title: 'Vehicle Inspection and Payment',
      detail:
        'At pickup, our executive verifies your vehicle’s chassis number, original RC, and basic KYC documents. Immediately after verification, we transfer the full agreed amount directly to your bank account via NEFT, IMPS, or UPI.',
    },
    {
      num: '04',
      title: 'Certificate of Deposit',
      detail:
        'After your vehicle reaches our government-approved Ahmedabad plant, we issue your official Vahan Certificate of Deposit (CoD). You can use this certificate to get up to 25% road-tax rebate and dealer discounts on a new vehicle.',
    },
    {
      num: '05',
      title: 'RC Cancellation',
      detail:
        'You never need to visit the RTO. Our team dismantles your vehicle safely, archives the chassis plate as per government rules, and completes permanent RC deregistration on the Vahan portal so you have zero future liability.',
    },
  ];

  return (
    <Layout lang={lang}>
      <SEOHead
        lang={lang}
        title="How Vehicle Scrapping Works – 5 Simple Steps | Movish"
        description="Step-by-step vehicle scrapping process in Ahmedabad & Gujarat: Get estimate, Free pickup, Vehicle inspection and payment, Certificate of Deposit, and RC cancellation."
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-gradient-to-b from-[#EFF4FA] to-[#F8FAFC] border-b border-[#E2E8F0] py-10 sm:py-14">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 space-y-4">
          <Breadcrumbs items={breadcrumbs} />
          <span className="inline-block px-3 py-1 rounded-full bg-[#1B3B73]/10 text-xs font-bold uppercase tracking-wider text-[#D62828]">
            5-Step Scrapping Process
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0F172A] tracking-tight font-display max-w-3xl">
            How Vehicle Scrapping Works at Movish
          </h1>
          <p className="text-base sm:text-lg text-[#475569] leading-relaxed max-w-2xl">
            From getting your first quote to permanent RTO RC cancellation, our 5-step process is simple, fast, and 100% transparent.
          </p>
        </div>
      </section>

      <section className="max-w-[1160px] mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-12">
        {/* 5 Detailed Steps */}
        <div className="space-y-4 sm:space-y-5">
          {steps.map((s, idx) => (
            <div
              key={s.num}
              className="bg-white border border-[#E2E8F0] rounded-2xl p-5 sm:p-8 shadow-xs hover:shadow-md hover:border-[#1B3B73]/40 transition-all flex flex-col sm:flex-row gap-4 sm:gap-6 items-start"
            >
              <span
                className={`w-12 h-12 rounded-full font-extrabold text-base flex items-center justify-center shrink-0 shadow-sm ${
                  idx === 0 || idx === 4 ? 'bg-[#D62828] text-white' : 'bg-[#1B3B73] text-white'
                }`}
              >
                {s.num}
              </span>
              <div className="space-y-1.5 sm:space-y-2">
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] font-display">{s.title}</h2>
                <p className="text-sm sm:text-base lg:text-lg text-[#475569] leading-relaxed">{s.detail}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Step-by-Step Company & Scrapping Process Video */}
        <div className="bg-[#0B1B3A] text-white rounded-3xl overflow-hidden border border-[#1E293B] grid grid-cols-1 lg:grid-cols-12 shadow-lg">
          <div className="lg:col-span-7 relative aspect-video lg:aspect-auto lg:min-h-[300px] bg-black">
            <img
              src={FACILITY_MEDIA.heroFacility.src}
              alt="Movish Recycling LLP step-by-step vehicle scrapping plant walkthrough"
              className="w-full h-full object-cover opacity-65"
            />
            <a
              href={SITE_CONFIG.social.youtube}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Watch step-by-step vehicle scrapping process video on YouTube"
              className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/30 hover:bg-black/20 transition-colors p-4 text-center"
            >
              <span className="w-16 h-16 rounded-full bg-[#D62828] text-white flex items-center justify-center shadow-lg">
                <PlayCircle className="w-9 h-9" />
              </span>
              <span className="px-4 py-1.5 rounded-full bg-black/75 text-xs sm:text-sm font-semibold text-white">
                Watch Step-by-Step Plant Video on YouTube
              </span>
            </a>
          </div>
          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-center space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-[#93C5FD]">
              Plant Walkthrough Video
            </span>
            <h2 className="text-2xl font-extrabold text-white font-display">
              See How Your Vehicle Is Scrapped Step by Step
            </h2>
            <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
              Watch our Ahmedabad RVSF facility in action — from electronic weighbridge check-in and safe fluid draining to clean dismantling and digital RC cancellation.
            </p>
          </div>
        </div>

        {/* Estimated CTA */}
        <div className="bg-[#EFF4FA] border border-[#1B3B73]/20 rounded-3xl p-6 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="max-w-xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] font-display">
              Start Step 1: Get Your Scrap Value Estimate
            </h2>
            <p className="text-sm sm:text-base text-[#334155]">
              Fill out our quick form and receive your quote directly on WhatsApp.
            </p>
          </div>
          <Link
            to={`${prefix}/get-scrap-value/`}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-[15px] font-bold text-white bg-[#D62828] rounded-full hover:bg-[#B91C1C] transition-colors whitespace-nowrap shadow-md"
          >
            Get Instant Scrap Estimate <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </Layout>
  );
}

export function ScrappageBenefitsPage({ lang = 'en' }: { lang?: Lang }) {
  const prefix = lang === 'gu' ? '/gu' : '';
  const breadcrumbs = [
    { name: 'Home', path: `${prefix}/` },
    { name: 'Scrappage Benefits', path: `${prefix}/scrappage-benefits/` },
  ];

  return (
    <Layout lang={lang}>
      <SEOHead
        lang={lang}
        title="Vehicle Scrappage Benefits in Gujarat – Rebate & Discount"
        description="Explore Gujarat road-tax rebate (up to 25%), zero new registration fee, and OEM/dealer scrappage discounts available with a Vahan Certificate of Deposit."
        breadcrumbs={breadcrumbs}
      />

      <section className="max-w-[1100px] mx-auto px-4 sm:px-6 py-10 space-y-10">
        <div>
          <Breadcrumbs items={breadcrumbs} />
          <p className="text-xs font-mono text-[#1B3B73] font-semibold">
            LAST VERIFIED: {SITE_CONFIG.lastPolicyVerifiedDate.toUpperCase()} · GUJARAT TRANSPORT POLICY
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight mt-1.5">
            Gujarat vehicle scrappage benefits & new-vehicle incentives
          </h1>
          <p className="text-base text-[#475569] mt-2 max-w-3xl">
            Scrapping through an authorised RVSF gives you four distinct value layers beyond raw metal weight. Every new-vehicle benefit below requires a valid Vahan Certificate of Deposit (CoD).
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6">
            <span className="text-xs font-mono text-[#1B3B73] font-semibold">BENEFIT 01 · DIRECT PAYOUT</span>
            <h2 className="text-lg font-bold text-[#0F172A] mt-1">Transparent 3-line scrap value</h2>
            <p className="text-sm text-[#475569] mt-2 leading-relaxed">
              Typically 4%–6% of ex-showroom equivalent or calculated directly from recoverable ferrous/aluminium weight + usable components. Paid via NEFT/IMPS/UPI within 30 minutes of inspection & RC verification.
            </p>
          </div>
          <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6">
            <span className="text-xs font-mono text-[#1B3B73] font-semibold">BENEFIT 02 · GUJARAT ROAD TAX</span>
            <h2 className="text-lg font-bold text-[#0F172A] mt-1">Up to 25% road-tax rebate (Indicative)</h2>
            <p className="text-sm text-[#475569] mt-2 leading-relaxed">
              Up to 25% concession on Gujarat motor vehicle road tax when registering a new non-transport (personal) vehicle, and up to 15% for transport (commercial) vehicles against a valid CoD.
            </p>
          </div>
          <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6">
            <span className="text-xs font-mono text-[#1B3B73] font-semibold">BENEFIT 03 · MORTH WAIVER</span>
            <h2 className="text-lg font-bold text-[#0F172A] mt-1">Zero new vehicle registration fee</h2>
            <p className="text-sm text-[#475569] mt-2 leading-relaxed">
              100% waiver on central new-vehicle registration fees (₹1,500–₹15,000 depending on category) when your dealer enters the CoD code on Vahan before tax payment.
            </p>
          </div>
          <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6">
            <span className="text-xs font-mono text-[#1B3B73] font-semibold">BENEFIT 04 · OEM / DEALER OFFER</span>
            <h2 className="text-lg font-bold text-[#0F172A] mt-1">Participating OEM / Dealer Discount (T&C apply)</h2>
            <p className="text-sm text-[#475569] mt-2 leading-relaxed">
              {SITE_CONFIG.newVehicleDiscountTerms.summaryEn}
            </p>
          </div>
        </div>

        <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6">
          <h2 className="text-base font-bold text-[#0F172A]">Participating OEMs & Commercial Brands</h2>
          <p className="text-xs text-[#64748B] mt-1">
            Discount amounts, model exclusions, and validity are funded and governed by respective OEMs/dealers.
          </p>
          <div className="mt-4 flex flex-wrap gap-2 text-xs text-[#1E293B]">
            {SITE_CONFIG.newVehicleDiscountTerms.partnerBrands.map((b) => (
              <span key={b} className="px-3 py-1.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg font-medium">
                {b}
              </span>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap gap-4 text-xs font-semibold text-[#1B3B73]">
            <Link to={`${prefix}/get-scrap-value/`} className="hover:underline">
              Calculate your combined scrap + rebate value →
            </Link>
            <Link to={`${prefix}/terms/`} className="hover:underline">
              Read full Discount Terms & Conditions →
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}

export function CertificateOfDepositPage({ lang = 'en' }: { lang?: Lang }) {
  const prefix = lang === 'gu' ? '/gu' : '';
  const breadcrumbs = [
    { name: 'Home', path: `${prefix}/` },
    { name: 'Certificate of Deposit', path: `${prefix}/certificate-of-deposit/` },
  ];

  return (
    <Layout lang={lang}>
      <SEOHead
        lang={lang}
        title="Certificate of Deposit (CoD) – Meaning, Sample & Use | Movish"
        description="Learn what a Vahan Certificate of Deposit (CoD) is, view a blurred sample specimen, and see how to redeem it at Gujarat car & bike showrooms."
        breadcrumbs={breadcrumbs}
      />

      <section className="max-w-[1100px] mx-auto px-4 sm:px-6 py-10 space-y-10">
        <div>
          <Breadcrumbs items={breadcrumbs} />
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
            Certificate of Deposit (CoD): sample & showroom redemption guide
          </h1>
          <p className="text-base text-[#475569] mt-2 max-w-3xl">
            Issued digitally through the MoRTH Vahan portal by authorised RVSFs like Movish Recycling LLP, the CoD is your legal voucher for Gujarat road-tax rebates, zero registration fees, and OEM discounts.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6">
            <SampleCoDDocument />
          </div>
          <div className="lg:col-span-6 bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-4">
            <h2 className="text-lg font-bold text-[#0F172A]">How to use your CoD at a Gujarat dealership</h2>
            <ol className="space-y-3 text-sm text-[#334155] list-decimal pl-5 leading-relaxed">
              <li>Receive your digital CoD PDF & reference code from Movish within 24–48 hours of vehicle pickup.</li>
              <li>Inform your car, bike, or commercial showroom sales executive BEFORE booking invoice & RTO tax generation.</li>
              <li>The dealer enters your CoD code directly in the Vahan Dealer Portal to auto-apply zero registration fee and Gujarat road-tax rebate.</li>
              <li>Not buying a new vehicle? Your CoD stays valid for <strong>2 years</strong> and can be traded electronically on the MoRTH DigiELV portal.</li>
            </ol>
            <div className="pt-3 border-t border-slate-100">
              <Link
                to={`${prefix}/get-scrap-value/`}
                className="inline-block px-4 py-2.5 text-sm font-semibold text-white bg-[#1B3B73] rounded-full hover:bg-[#132B54]"
              >
                Estimate Scrap Value + CoD Savings
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}

export function RcDeregistrationPage({ lang = 'en' }: { lang?: Lang }) {
  const prefix = lang === 'gu' ? '/gu' : '';
  const breadcrumbs = [
    { name: 'Home', path: `${prefix}/` },
    { name: 'RC Deregistration', path: `${prefix}/rc-deregistration/` },
  ];

  return (
    <Layout lang={lang}>
      <SEOHead
        lang={lang}
        title="RTO RC Deregistration After Vehicle Scrapping in Gujarat"
        description="How Movish Recycling LLP cancels your Gujarat RTO Registration Certificate (RC) digitally on Vahan after scrapping — steps, documents & 5–10 day timeline."
        breadcrumbs={breadcrumbs}
      />

      <section className="max-w-[1000px] mx-auto px-4 sm:px-6 py-10 space-y-8">
        <div>
          <Breadcrumbs items={breadcrumbs} />
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
            RTO RC deregistration & cancellation in Gujarat
          </h1>
          <p className="text-base text-[#475569] mt-2">
            When you scrap through Movish Recycling LLP, you do not have to queue at Subhash Bridge (GJ-01), Vastral (GJ-27), Surat (GJ-05), Vadodara (GJ-06), or Rajkot (GJ-03) RTOs.
          </p>
        </div>

        <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-4 text-sm text-[#334155] leading-relaxed">
          <h2 className="text-lg font-bold text-[#0F172A]">Who files the cancellation & how long it takes</h2>
          <p>
            Under MoRTH RVSF Rules 2021, an authorised Registered Vehicle Scrapping Facility has direct API access to the central Vahan database. Once we verify no theft (NCRB) or active hypothecation block exists, Movish cuts and archives your stamped chassis plate for 6 months and submits the digital Certificate of Vehicle Scrapping (CVS).
          </p>
          <p>
            <strong>Expected timeline:</strong> 5 to 10 working days for permanent "Scrapped / Deregistered" status to reflect on Parivahan / mParivahan.
          </p>
          <div className="pt-3 border-t border-slate-100 flex flex-wrap gap-4 text-xs font-semibold text-[#1B3B73]">
            <Link to={`${prefix}/documents-required/`} className="hover:underline">
              Check RC & Hypothecation Eligibility →
            </Link>
            <Link to={`${prefix}/track-status/`} className="hover:underline">
              Track Deregistration Status →
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}

export function PickupServicePage({ lang = 'en' }: { lang?: Lang }) {
  const prefix = lang === 'gu' ? '/gu' : '';
  const breadcrumbs = [
    { name: 'Home', path: `${prefix}/` },
    { name: 'Pickup & Towing Service', path: `${prefix}/pickup-service/` },
  ];

  return (
    <Layout lang={lang}>
      <SEOHead
        lang={lang}
        title="Doorstep Vehicle Pickup & Towing for Scrapping in Gujarat"
        description="Free same-day vehicle scrapping pickup in Ahmedabad, Gandhinagar & Sanand; hydraulic flatbed towing for non-running cars & heavy cranes across Gujarat."
        breadcrumbs={breadcrumbs}
      />

      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 space-y-10">
        <div>
          <Breadcrumbs items={breadcrumbs} />
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
            Doorstep vehicle pickup & towing across Gujarat
          </h1>
          <p className="text-base text-[#475569] mt-2 max-w-3xl">
            Whether your car drives normally, sits with seized brakes in an apartment basement, or is a non-running truck inside a GIDC estate, we dispatch the right recovery vehicle.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 space-y-4">
            <div className="bg-white border border-[#E2E8F0] rounded-2xl p-5">
              <h2 className="text-base font-bold text-[#0F172A]">Tier 1 · Same-Day Free Pickup (4–8 hrs)</h2>
              <p className="text-xs text-[#475569] mt-1">
                {GUJARAT_CITIES.filter((c) => c.tier === 1).map((c) => c.nameEn).join(', ')} & Ahmedabad GIDC clusters.
              </p>
            </div>
            <div className="bg-white border border-[#E2E8F0] rounded-2xl p-5">
              <h2 className="text-base font-bold text-[#0F172A]">Tier 2 · Daily / 24–48 Hr Carrier Runs</h2>
              <p className="text-xs text-[#475569] mt-1">
                {GUJARAT_CITIES.filter((c) => c.tier === 2).map((c) => c.nameEn).join(', ')}.
              </p>
            </div>
            <div className="bg-white border border-[#E2E8F0] rounded-2xl p-5">
              <h2 className="text-base font-bold text-[#0F172A]">Tier 3 · Regional Gujarat Corridors (48–72 hrs)</h2>
              <p className="text-xs text-[#475569] mt-1">
                {GUJARAT_CITIES.filter((c) => c.tier === 3).map((c) => c.nameEn).join(', ')}.
              </p>
            </div>
            <Link
              to={`${prefix}/get-scrap-value/`}
              className="inline-block px-5 py-2.5 text-sm font-semibold text-white bg-[#1B3B73] rounded-full hover:bg-[#132B54]"
            >
              Check Pickup & Scrap Value for Your Pincode
            </Link>
          </div>
          <div className="lg:col-span-6">
            <GujaratCoverageMap lang={lang} />
          </div>
        </div>
      </section>
    </Layout>
  );
}

export function PolicyGuidePage({ lang = 'en' }: { lang?: Lang }) {
  const prefix = lang === 'gu' ? '/gu' : '';
  const breadcrumbs = [
    { name: 'Home', path: `${prefix}/` },
    { name: 'Gujarat Scrapping Policy', path: `${prefix}/vehicle-scrapping-policy-gujarat/` },
  ];

  return (
    <Layout lang={lang}>
      <SEOHead
        lang={lang}
        title="Gujarat Vehicle Scrapping Policy 2026 – Age & Fitness Rules"
        description="Verified Gujarat vehicle scrapping policy guide: 15-year & 20-year age rules, ATS fitness testing, road-tax rebates, and mandatory government vehicle retirement."
        breadcrumbs={breadcrumbs}
      />

      <section className="max-w-[1000px] mx-auto px-4 sm:px-6 py-10 space-y-8">
        <div>
          <Breadcrumbs items={breadcrumbs} />
          <p className="text-xs font-mono text-[#1B3B73] font-semibold">
            LAST VERIFIED: {SITE_CONFIG.lastPolicyVerifiedDate.toUpperCase()} · GUJARAT & MORTH V-VMP
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight mt-1.5">
            Gujarat vehicle scrapping policy: age limits, fitness & incentives
          </h1>
        </div>

        <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-xs text-[#475569]">
                <th className="py-3 px-5 font-semibold">Vehicle Category</th>
                <th className="py-3 px-5 font-semibold">Age / Fitness Rule</th>
                <th className="py-3 px-5 font-semibold">Gujarat CoD Tax Rebate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="py-3.5 px-5 font-semibold text-[#0F172A]">Private Cars & Two-Wheelers</td>
                <td className="py-3.5 px-5 text-[#334155]">Fitness/re-registration renewal at 15 years (higher fee + green tax); mandatory scrapping if failed at 20 years.</td>
                <td className="py-3.5 px-5 font-semibold text-[#1B3B73]">Up to 25% + Zero Reg Fee</td>
              </tr>
              <tr>
                <td className="py-3.5 px-5 font-semibold text-[#0F172A]">Commercial Trucks, Buses & Autos</td>
                <td className="py-3.5 px-5 text-[#334155]">Annual Automated Testing Station (ATS) fitness mandatory after 8 years; steep renewal fees post 15 years.</td>
                <td className="py-3.5 px-5 font-semibold text-[#1B3B73]">Up to 15% + Zero Reg Fee</td>
              </tr>
              <tr>
                <td className="py-3.5 px-5 font-semibold text-[#0F172A]">Government & PSU Vehicles</td>
                <td className="py-3.5 px-5 text-[#334155]">Mandatory deregistration and scrapping at 15 years across Gujarat & central departments.</td>
                <td className="py-3.5 px-5 text-[#334155]">Mandatory RVSF CVS audit record</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-bold text-[#0F172A]">Unsure whether to renew fitness, sell, or scrap?</h2>
            <p className="text-xs text-[#475569] mt-1">
              Use our interactive 12–20 year vehicle decision calculator to compare costs side-by-side.
            </p>
          </div>
          <Link
            to={`${prefix}/scrap-sell-or-repair/`}
            className="px-4 py-2 text-xs font-semibold text-white bg-[#1B3B73] rounded-full hover:bg-[#132B54]"
          >
            Open Scrap vs Sell Calculator →
          </Link>
        </div>
      </section>
    </Layout>
  );
}
