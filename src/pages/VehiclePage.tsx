import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { Layout } from '../components/Layout';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { EstimateFormWidget } from '../components/EstimateFormWidget';
import { VEHICLE_PAGES, VehiclePageData } from '../data/vehicles';
import { GUJARAT_CITIES } from '../data/cities';
import { FACILITY_MEDIA } from '../data/media';
import { Lang } from '../data/i18n';

interface VehiclePageProps {
  vehicle: VehiclePageData;
  lang?: Lang;
}

export function VehiclePage({ vehicle, lang = 'en' }: VehiclePageProps) {
  const prefix = lang === 'gu' ? '/gu' : '';
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const breadcrumbs = [
    { name: 'Home', path: `${prefix}/` },
    { name: lang === 'gu' ? vehicle.nameGu : vehicle.nameEn, path: `${prefix}/${vehicle.slug}/` },
  ];

  const relatedVehicles = VEHICLE_PAGES.filter((v) => v.slug !== vehicle.slug);
  const linkedCities = GUJARAT_CITIES.filter((c) => vehicle.topCities.includes(c.slug));
  const isCommercial = ['truck', 'bus', 'three-wheeler'].includes(vehicle.categoryId);
  const photo = isCommercial ? FACILITY_MEDIA.commercialYard : FACILITY_MEDIA.flatbedPickup;

  return (
    <Layout lang={lang}>
      <SEOHead
        lang={lang}
        title={vehicle.seoTitle}
        description={vehicle.seoDescription}
        schemaType="service"
        serviceName={`${vehicle.nameEn} in Gujarat`}
        serviceArea="Ahmedabad and Gujarat, India"
        breadcrumbs={breadcrumbs}
        faqs={vehicle.faqs}
      />

      {/* Hero + Embedded Category Estimate Form */}
      <section className="bg-white border-b border-[#E2E8F0]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-8 lg:py-12">
          <Breadcrumbs items={breadcrumbs} />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-mono text-[#1B3B73] font-semibold">
                AUTHORISED GUJARAT RVSF · INDICATIVE RANGE: {vehicle.indicativeRange}
              </p>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] leading-[1.1] tracking-[-0.025em]">
                {lang === 'gu' ? vehicle.h1Gu : vehicle.h1En}
              </h1>
              <p className="text-base text-[#475569] leading-relaxed">
                {lang === 'gu' ? vehicle.introGu : vehicle.introEn}
              </p>

              <dl className="divide-y divide-[#E2E8F0] border-y border-[#E2E8F0] text-sm">
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#475569]">Pickup Coverage</dt>
                  <dd className="font-semibold text-[#0F172A] text-right">{vehicle.pickupTimeline}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#475569]">Gujarat Tax Rebate (Indicative)</dt>
                  <dd className="font-semibold text-[#1B3B73] text-right">{vehicle.roadTaxRebate}</dd>
                </div>
              </dl>

              <figure className="border border-[#E2E8F0] bg-[#F8FAFC]">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  referrerPolicy="no-referrer"
                  className="w-full aspect-[16/9] object-cover"
                />
                <figcaption className="px-3.5 py-2 text-xs text-[#475569]">{photo.caption}</figcaption>
              </figure>

              {vehicle.linkToFleet && (
                <div className="p-4 bg-[#EFF4FA] border border-[#1B3B73]/25 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-bold text-[#0F172A]">Scrapping 3+ commercial vehicles?</p>
                    <p className="text-xs text-[#475569] mt-0.5">
                      Get weighbridge tonnage rates, crane pickup & corporate GST paperwork.
                    </p>
                  </div>
                  <Link
                    to={`${prefix}/fleet-and-dealers/`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#1B3B73] hover:underline whitespace-nowrap"
                  >
                    Fleet Enquiry <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              )}
            </div>

            <div className="lg:col-span-6">
              <EstimateFormWidget lang={lang} defaultCategory={vehicle.categoryId} />
            </div>
          </div>
        </div>
      </section>

      {/* Price Factors Table & Specifics */}
      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 py-14 space-y-12">
        <div className="bg-white border border-[#E2E8F0] overflow-hidden">
          <div className="px-6 py-4 border-b border-[#E2E8F0] bg-[#F8FAFC]">
            <h2 className="text-xl font-extrabold text-[#0F172A] font-display">
              Price factors for {vehicle.nameEn.toLowerCase()} in Gujarat
            </h2>
            <p className="text-xs text-[#475569] mt-1">
              All online estimates are indicative and confirmed after physical vehicle & weighbridge inspection.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b border-[#E2E8F0] text-xs font-mono text-[#475569]">
                  <th className="py-3 px-6 font-semibold">VALUATION FACTOR</th>
                  <th className="py-3 px-6 font-semibold">HOW IT AFFECTS PAYOUT</th>
                  <th className="py-3 px-6 font-semibold">GUJARAT EXAMPLE</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFF4FA]">
                {vehicle.priceFactors.map((pf) => (
                  <tr key={pf.factor}>
                    <td className="py-3.5 px-6 font-semibold text-[#0F172A]">{pf.factor}</td>
                    <td className="py-3.5 px-6 text-[#475569]">{pf.impact}</td>
                    <td className="py-3.5 px-6 text-[#475569]">{pf.example}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Specifics & Documents Hairline Split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-[#E2E8F0] border border-[#E2E8F0]">
          <div className="bg-white p-6 sm:p-8">
            <h2 className="text-lg font-extrabold text-[#0F172A] font-display">{vehicle.specialNotesTitle}</h2>
            <ul className="mt-4 space-y-3 text-sm text-[#475569] list-disc pl-5 leading-relaxed">
              {vehicle.specialNotes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </div>

          <div className="bg-white p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <h2 className="text-lg font-extrabold text-[#0F172A] font-display">Documents required</h2>
              <ul className="mt-4 space-y-3 text-sm text-[#475569] list-disc pl-5 leading-relaxed">
                {vehicle.documents.map((doc) => (
                  <li key={doc}>{doc}</li>
                ))}
              </ul>
            </div>
            <div className="mt-6 pt-4 border-t border-[#EFF4FA] flex flex-wrap gap-5 text-xs font-semibold text-[#1B3B73]">
              <Link to={`${prefix}/documents-required/`} className="hover:underline">
                Lost RC or Active Loan? Check Eligibility →
              </Link>
              <Link to={`${prefix}/rc-deregistration/`} className="hover:underline">
                How RTO RC Cancellation Works →
              </Link>
            </div>
          </div>
        </div>

        {/* Timeline Ledger */}
        <div>
          <h2 className="text-xl font-extrabold text-[#0F172A] font-display mb-4">Scrapping timeline</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-[#E2E8F0] border border-[#E2E8F0]">
            {vehicle.timelineSteps.map((step) => (
              <div key={step.step} className="bg-white p-5">
                <span className="text-xs font-mono text-[#1B3B73] font-semibold">{step.duration}</span>
                <h3 className="text-sm font-bold text-[#0F172A] mt-1.5">{step.step}</h3>
                <p className="text-xs text-[#475569] mt-1.5 leading-relaxed">{step.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Cross-links */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6">
            <h2 className="text-sm font-bold text-[#0F172A] font-display">
              Top Gujarat cities for {vehicle.nameEn.toLowerCase()}
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {linkedCities.map((c) => (
                <Link
                  key={c.slug}
                  to={`${prefix}/vehicle-scrapping/${c.slug}/`}
                  className="px-3 py-1.5 text-xs font-medium text-[#0F172A] bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#1B3B73] hover:text-[#1B3B73]"
                >
                  {c.nameEn} ({c.rtoCode})
                </Link>
              ))}
            </div>
          </div>

          <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6">
            <h2 className="text-sm font-bold text-[#0F172A] font-display">Other vehicle categories we scrap</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {relatedVehicles.map((rv) => (
                <Link
                  key={rv.slug}
                  to={`${prefix}/${rv.slug}/`}
                  className="px-3 py-1.5 text-xs font-medium text-[#0F172A] bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#1B3B73] hover:text-[#1B3B73]"
                >
                  {rv.nameEn}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* 6+ FAQs */}
        <div className="max-w-3xl">
          <h2 className="text-xl font-extrabold text-[#0F172A] font-display mb-4">
            FAQs — {vehicle.nameEn}
          </h2>
          <div className="divide-y divide-[#E2E8F0] border-y border-[#0F172A] bg-white px-5">
            {vehicle.faqs.map((faq, idx) => {
              const open = openFaqIdx === idx;
              return (
                <div key={faq.q}>
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenFaqIdx(open ? null : idx)}
                    className="w-full py-4 flex items-center justify-between gap-4 text-left"
                  >
                    <span className="text-sm font-bold text-[#0F172A]">{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#475569] shrink-0 transition-transform ${open ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {open && <p className="pb-4 text-sm text-[#475569] leading-relaxed">{faq.a}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </Layout>
  );
}
