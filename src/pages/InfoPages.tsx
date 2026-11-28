import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SampleCoDDocument, GujaratCoverageMap, RvsfFacilitySchematic } from '../components/ProofVisuals';
import { SITE_CONFIG } from '../data/siteConfig';
import { GUJARAT_CITIES } from '../data/cities';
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
      title: 'Instant Estimate & WhatsApp Verification',
      ownerDoes: 'Complete our 4-step estimate form and send RC + 4 vehicle photos on WhatsApp.',
      movishDoes: 'Calculates 3-line scrap breakdown, checks Vahan hypothecation/NCRB, and locks a 48-hour quote.',
      time: '10 minutes',
    },
    {
      num: '02',
      title: 'Doorstep Inspection & Verified Bank Payment',
      ownerDoes: 'Hand over original RC, KYC copies, keys, and cancelled cheque at your address.',
      movishDoes: 'Verifies stamped chassis/engine numbers, loads vehicle onto flatbed, and initiates NEFT/IMPS/UPI within 30 minutes.',
      time: 'Same day (Tier 1) / 24–72 hrs',
    },
    {
      num: '03',
      title: 'Certificate of Deposit (CoD) Generation',
      ownerDoes: 'Receive digital CoD on WhatsApp/email — share with any Gujarat showroom when buying a new vehicle.',
      movishDoes: 'Uploads intake record to MoRTH Vahan RVSF portal and issues your 2-year valid, tradable CoD.',
      time: '24 – 48 hours',
    },
    {
      num: '04',
      title: 'Depollution, Dismantling & RTO RC Deregistration',
      ownerDoes: 'Download final Certificate of Vehicle Scrapping (CVS) and verify "Scrapped" status on Parivahan.',
      movishDoes: 'Drains hazardous fluids per GPCB rules, archives chassis plate for 6 months, and completes Gujarat RTO cancellation.',
      time: '5 – 10 working days',
    },
  ];

  return (
    <Layout lang={lang}>
      <SEOHead
        lang={lang}
        title="How Vehicle Scrapping Works in Gujarat – 4 Steps | Movish"
        description="Step-by-step RVSF vehicle scrapping workflow in Ahmedabad & Gujarat: instant quote, doorstep pickup, 30-min bank payment, CoD & RTO RC cancellation."
        breadcrumbs={breadcrumbs}
      />

      <section className="max-w-[1100px] mx-auto px-4 sm:px-6 py-10 space-y-10">
        <div>
          <Breadcrumbs items={breadcrumbs} />
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
            How legal vehicle scrapping works in Gujarat
          </h1>
          <p className="text-base text-slate-600 mt-2 max-w-3xl">
            Clear timeline of who does what — from online estimate to final Vahan RC deregistration at our Ahmedabad RVSF.
          </p>
        </div>

        <div className="space-y-4">
          {steps.map((s) => (
            <div key={s.num} className="bg-white border border-slate-200 rounded-xl p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-slate-100">
                <h2 className="text-lg font-bold text-slate-900">
                  {s.num}. {s.title}
                </h2>
                <span className="text-xs font-mono text-[#0D6E52] font-semibold">{s.time}</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 text-sm">
                <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200/80">
                  <p className="text-xs font-semibold text-slate-500">What you do</p>
                  <p className="text-slate-800 mt-1">{s.ownerDoes}</p>
                </div>
                <div className="p-3.5 rounded-lg bg-[#ECFDF5]/60 border border-[#0D6E52]/20">
                  <p className="text-xs font-semibold text-[#0D6E52]">What Movish Recycling LLP does</p>
                  <p className="text-slate-800 mt-1">{s.movishDoes}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <RvsfFacilitySchematic />

        <div className="flex flex-wrap gap-3">
          <Link
            to={`${prefix}/get-scrap-value/`}
            className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0D6E52] rounded-lg hover:bg-[#09543E]"
          >
            Start Step 1: Get Instant Estimate
          </Link>
          <Link
            to={`${prefix}/track-status/`}
            className="px-5 py-2.5 text-sm font-semibold text-slate-900 bg-white border border-slate-300 rounded-lg hover:bg-slate-50"
          >
            View Live 4-Stage Status Tracker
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
          <p className="text-xs font-mono text-[#0D6E52] font-semibold">
            LAST VERIFIED: {SITE_CONFIG.lastPolicyVerifiedDate.toUpperCase()} · GUJARAT TRANSPORT POLICY
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight mt-1.5">
            Gujarat vehicle scrappage benefits & new-vehicle incentives
          </h1>
          <p className="text-base text-slate-600 mt-2 max-w-3xl">
            Scrapping through an authorised RVSF gives you four distinct value layers beyond raw metal weight. Every new-vehicle benefit below requires a valid Vahan Certificate of Deposit (CoD).
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <span className="text-xs font-mono text-[#0D6E52] font-semibold">BENEFIT 01 · DIRECT PAYOUT</span>
            <h2 className="text-lg font-bold text-slate-900 mt-1">Transparent 3-line scrap value</h2>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              Typically 4%–6% of ex-showroom equivalent or calculated directly from recoverable ferrous/aluminium weight + usable components. Paid via NEFT/IMPS/UPI within 30 minutes of inspection & RC verification.
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <span className="text-xs font-mono text-[#0D6E52] font-semibold">BENEFIT 02 · GUJARAT ROAD TAX</span>
            <h2 className="text-lg font-bold text-slate-900 mt-1">Up to 25% road-tax rebate (Indicative)</h2>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              Up to 25% concession on Gujarat motor vehicle road tax when registering a new non-transport (personal) vehicle, and up to 15% for transport (commercial) vehicles against a valid CoD.
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <span className="text-xs font-mono text-[#0D6E52] font-semibold">BENEFIT 03 · MORTH WAIVER</span>
            <h2 className="text-lg font-bold text-slate-900 mt-1">Zero new vehicle registration fee</h2>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              100% waiver on central new-vehicle registration fees (₹1,500–₹15,000 depending on category) when your dealer enters the CoD code on Vahan before tax payment.
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <span className="text-xs font-mono text-[#0D6E52] font-semibold">BENEFIT 04 · OEM / DEALER OFFER</span>
            <h2 className="text-lg font-bold text-slate-900 mt-1">Participating OEM / Dealer Discount (T&C apply)</h2>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              {SITE_CONFIG.newVehicleDiscountTerms.summaryEn}
            </p>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6">
          <h2 className="text-base font-bold text-slate-900">Participating OEMs & Commercial Brands</h2>
          <p className="text-xs text-slate-500 mt-1">
            Discount amounts, model exclusions, and validity are funded and governed by respective OEMs/dealers.
          </p>
          <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-800">
            {SITE_CONFIG.newVehicleDiscountTerms.partnerBrands.map((b) => (
              <span key={b} className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg font-medium">
                {b}
              </span>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap gap-4 text-xs font-semibold text-[#0D6E52]">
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
          <p className="text-base text-slate-600 mt-2 max-w-3xl">
            Issued digitally through the MoRTH Vahan portal by authorised RVSFs like Movish Recycling LLP, the CoD is your legal voucher for Gujarat road-tax rebates, zero registration fees, and OEM discounts.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6">
            <SampleCoDDocument />
          </div>
          <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <h2 className="text-lg font-bold text-slate-900">How to use your CoD at a Gujarat dealership</h2>
            <ol className="space-y-3 text-sm text-slate-700 list-decimal pl-5 leading-relaxed">
              <li>Receive your digital CoD PDF & reference code from Movish within 24–48 hours of vehicle pickup.</li>
              <li>Inform your car, bike, or commercial showroom sales executive BEFORE booking invoice & RTO tax generation.</li>
              <li>The dealer enters your CoD code directly in the Vahan Dealer Portal to auto-apply zero registration fee and Gujarat road-tax rebate.</li>
              <li>Not buying a new vehicle? Your CoD stays valid for <strong>2 years</strong> and can be traded electronically on the MoRTH DigiELV portal.</li>
            </ol>
            <div className="pt-3 border-t border-slate-100">
              <Link
                to={`${prefix}/get-scrap-value/`}
                className="inline-block px-4 py-2.5 text-sm font-semibold text-white bg-[#0D6E52] rounded-lg hover:bg-[#09543E]"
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
          <p className="text-base text-slate-600 mt-2">
            When you scrap through Movish Recycling LLP, you do not have to queue at Subhash Bridge (GJ-01), Vastral (GJ-27), Surat (GJ-05), Vadodara (GJ-06), or Rajkot (GJ-03) RTOs.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4 text-sm text-slate-700 leading-relaxed">
          <h2 className="text-lg font-bold text-slate-900">Who files the cancellation & how long it takes</h2>
          <p>
            Under MoRTH RVSF Rules 2021, an authorised Registered Vehicle Scrapping Facility has direct API access to the central Vahan database. Once we verify no theft (NCRB) or active hypothecation block exists, Movish cuts and archives your stamped chassis plate for 6 months and submits the digital Certificate of Vehicle Scrapping (CVS).
          </p>
          <p>
            <strong>Expected timeline:</strong> 5 to 10 working days for permanent "Scrapped / Deregistered" status to reflect on Parivahan / mParivahan.
          </p>
          <div className="pt-3 border-t border-slate-100 flex flex-wrap gap-4 text-xs font-semibold text-[#0D6E52]">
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
          <p className="text-base text-slate-600 mt-2 max-w-3xl">
            Whether your car drives normally, sits with seized brakes in an apartment basement, or is a non-running truck inside a GIDC estate, we dispatch the right recovery vehicle.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 space-y-4">
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <h2 className="text-base font-bold text-slate-900">Tier 1 · Same-Day Free Pickup (4–8 hrs)</h2>
              <p className="text-xs text-slate-600 mt-1">
                {GUJARAT_CITIES.filter((c) => c.tier === 1).map((c) => c.nameEn).join(', ')} & Ahmedabad GIDC clusters.
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <h2 className="text-base font-bold text-slate-900">Tier 2 · Daily / 24–48 Hr Carrier Runs</h2>
              <p className="text-xs text-slate-600 mt-1">
                {GUJARAT_CITIES.filter((c) => c.tier === 2).map((c) => c.nameEn).join(', ')}.
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <h2 className="text-base font-bold text-slate-900">Tier 3 · Regional Gujarat Corridors (48–72 hrs)</h2>
              <p className="text-xs text-slate-600 mt-1">
                {GUJARAT_CITIES.filter((c) => c.tier === 3).map((c) => c.nameEn).join(', ')}.
              </p>
            </div>
            <Link
              to={`${prefix}/get-scrap-value/`}
              className="inline-block px-5 py-2.5 text-sm font-semibold text-white bg-[#0D6E52] rounded-lg hover:bg-[#09543E]"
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
          <p className="text-xs font-mono text-[#0D6E52] font-semibold">
            LAST VERIFIED: {SITE_CONFIG.lastPolicyVerifiedDate.toUpperCase()} · GUJARAT & MORTH V-VMP
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight mt-1.5">
            Gujarat vehicle scrapping policy: age limits, fitness & incentives
          </h1>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs text-slate-600">
                <th className="py-3 px-5 font-semibold">Vehicle Category</th>
                <th className="py-3 px-5 font-semibold">Age / Fitness Rule</th>
                <th className="py-3 px-5 font-semibold">Gujarat CoD Tax Rebate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="py-3.5 px-5 font-semibold text-slate-900">Private Cars & Two-Wheelers</td>
                <td className="py-3.5 px-5 text-slate-700">Fitness/re-registration renewal at 15 years (higher fee + green tax); mandatory scrapping if failed at 20 years.</td>
                <td className="py-3.5 px-5 font-semibold text-[#0D6E52]">Up to 25% + Zero Reg Fee</td>
              </tr>
              <tr>
                <td className="py-3.5 px-5 font-semibold text-slate-900">Commercial Trucks, Buses & Autos</td>
                <td className="py-3.5 px-5 text-slate-700">Annual Automated Testing Station (ATS) fitness mandatory after 8 years; steep renewal fees post 15 years.</td>
                <td className="py-3.5 px-5 font-semibold text-[#0D6E52]">Up to 15% + Zero Reg Fee</td>
              </tr>
              <tr>
                <td className="py-3.5 px-5 font-semibold text-slate-900">Government & PSU Vehicles</td>
                <td className="py-3.5 px-5 text-slate-700">Mandatory deregistration and scrapping at 15 years across Gujarat & central departments.</td>
                <td className="py-3.5 px-5 text-slate-700">Mandatory RVSF CVS audit record</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-bold text-slate-900">Unsure whether to renew fitness, sell, or scrap?</h2>
            <p className="text-xs text-slate-600 mt-1">
              Use our interactive 12–20 year vehicle decision calculator to compare costs side-by-side.
            </p>
          </div>
          <Link
            to={`${prefix}/scrap-sell-or-repair/`}
            className="px-4 py-2 text-xs font-semibold text-white bg-[#0D6E52] rounded-lg hover:bg-[#09543E]"
          >
            Open Scrap vs Sell Calculator →
          </Link>
        </div>
      </section>
    </Layout>
  );
}
