import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ChevronDown, Phone } from 'lucide-react';
import { Layout } from '../components/Layout';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { EstimateFormWidget } from '../components/EstimateFormWidget';
import { GujaratCoverageMap } from '../components/ProofVisuals';
import { getCityBySlug, GUJARAT_CITIES } from '../data/cities';
import { VEHICLE_PAGES } from '../data/vehicles';
import { SITE_CONFIG } from '../data/siteConfig';
import { FACILITY_MEDIA } from '../data/media';
import { Lang } from '../data/i18n';

export function CityPage({ lang = 'en' }: { lang?: Lang }) {
  const { citySlug } = useParams<{ citySlug: string }>();
  const prefix = lang === 'gu' ? '/gu' : '';
  const city = getCityBySlug(citySlug ?? 'ahmedabad') ?? GUJARAT_CITIES[0];
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const breadcrumbs = [
    { name: 'Home', path: `${prefix}/` },
    { name: 'Locations', path: `${prefix}/locations/` },
    { name: city.nameEn, path: `${prefix}/vehicle-scrapping/${city.slug}/` },
  ];

  const nearbyCities = GUJARAT_CITIES.filter((c) => c.slug !== city.slug).slice(0, 6);

  return (
    <Layout lang={lang}>
      <SEOHead
        lang={lang}
        title={`Vehicle Scrapping in ${city.nameEn} (${city.rtoCode}) | Movish RVSF`}
        description={`Authorised vehicle scrapping in ${city.nameEn}. ${city.rtoCode} Vahan RC deregistration, Certificate of Deposit & ${city.pickupTiming.toLowerCase()}.`}
        schemaType="service"
        serviceName={`Vehicle Scrapping in ${city.nameEn}`}
        serviceArea={`${city.nameEn}, Gujarat, India`}
        breadcrumbs={breadcrumbs}
        faqs={city.faqs}
      />

      <section className="bg-white border-b border-[#E2E8F0]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-8 lg:py-12">
          <Breadcrumbs items={breadcrumbs} />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-mono text-[#1B3B73] font-semibold">
                {city.tierLabel} · RTO {city.rtoCode}
              </p>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] leading-[1.1] tracking-[-0.025em]">
                {lang === 'gu'
                  ? `${city.nameGu} માં અધિકૃત વાહન સ્ક્રેપિંગ (${city.rtoCode})`
                  : `Authorised Vehicle Scrapping in ${city.nameEn}`}
              </h1>
              <p className="text-base text-[#475569] leading-relaxed">{city.serviceMode}</p>

              <dl className="divide-y divide-[#E2E8F0] border-y border-[#E2E8F0] text-sm">
                <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-[#475569]">Local RTO Jurisdiction</dt>
                  <dd className="font-semibold text-[#0F172A] sm:text-right">{city.rtoOfficeName}</dd>
                </div>
                <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-[#475569]">Pickup Timing</dt>
                  <dd className="font-semibold text-[#1B3B73] sm:text-right">{city.pickupTiming}</dd>
                </div>
                <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-[#475569]">City Dispatch Desk</dt>
                  <dd className="font-mono font-semibold text-[#0F172A] sm:text-right">{city.contactDesk}</dd>
                </div>
              </dl>

              <div className="flex flex-wrap gap-2.5 text-xs font-semibold">
                {VEHICLE_PAGES.slice(0, 3).map((v) => (
                  <Link
                    key={v.slug}
                    to={`${prefix}/vehicle-scrapping/${city.slug}/${v.slug}/`}
                    className="px-3.5 py-2 bg-[#EFF4FA] border border-[#1B3B73]/25 rounded-lg text-[#0F172A] hover:border-[#1B3B73] hover:text-[#1B3B73]"
                  >
                    {v.nameEn} in {city.nameEn}
                  </Link>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <EstimateFormWidget lang={lang} defaultCitySlug={city.slug} />
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 py-14 space-y-12">
        {/* Vehicles We Scrap in This City */}
        <div className="space-y-5">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] font-display">
              Vehicles We Scrap in {city.nameEn}
            </h2>
            <p className="text-base text-[#475569] mt-1">
              Select a vehicle type below to view {city.nameEn}-specific scrap payouts, pickup timelines, and documents.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {VEHICLE_PAGES.map((v) => (
              <Link
                key={v.slug}
                to={`${prefix}/vehicle-scrapping/${city.slug}/${v.slug}/`}
                className="bg-white border border-[#E2E8F0] border-t-4 border-t-[#1B3B73] rounded-2xl p-5 hover:border-t-[#D62828] hover:shadow-md transition-all flex flex-col justify-between gap-2"
              >
                <div>
                  <h3 className="text-lg font-bold text-[#0F172A] font-display">
                    {v.nameEn} in {city.nameEn}
                  </h3>
                  <p className="text-sm font-mono font-bold text-[#1B3B73] mt-1">{v.indicativeRange}</p>
                </div>
                <span className="text-xs font-bold text-[#D62828] pt-2">
                  View {city.nameEn} rates & details →
                </span>
              </Link>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6">
              <h2 className="text-lg font-extrabold text-[#0F172A] font-display">
                {city.nameEn} localities & industrial estates covered
              </h2>
              <p className="text-sm text-[#475569] mt-2">
                Our flatbed trucks and two-wheeler vans collect directly from:
              </p>
              <div className="mt-4 flex flex-wrap gap-2 text-xs text-[#0F172A]">
                {city.localities.map((loc) => (
                  <span key={loc} className="px-2.5 py-1 bg-[#F8FAFC] border border-[#E2E8F0]">
                    {loc}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-4">
              <h2 className="text-lg font-extrabold text-[#0F172A] font-display">
                Local RTO deregistration & price notes for {city.nameEn}
              </h2>
              <p className="text-sm text-[#475569] leading-relaxed">{city.rtoAddressNote}</p>
              <p className="text-sm text-[#475569] leading-relaxed">{city.localPriceNotes}</p>
              <p className="text-xs text-[#475569] pt-3 border-t border-[#EFF4FA]">
                <strong className="text-[#0F172A]">Common vehicles scrapped here: </strong>
                {city.commonVehicles}
              </p>
            </div>

            <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-3">
              <h2 className="text-lg font-extrabold text-[#0F172A] font-display">
                How Movish Recycling LLP serves {city.nameEn}
              </h2>
              <p className="text-sm text-[#475569] leading-relaxed">
                Movish Recycling LLP operates from our real Ahmedabad RVSF at{' '}
                <strong className="text-[#0F172A]">{SITE_CONFIG.address.full}</strong>. Every {city.nameEn}{' '}
                vehicle is inspected by our team, paid via NEFT/IMPS/UPI within 30 minutes of inspection & RC check, and transported directly to our facility for GPCB-compliant dismantling.
              </p>
              <a
                href={`tel:${SITE_CONFIG.phoneRaw}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B3B73] hover:underline"
              >
                <Phone className="w-4 h-4" /> Call {city.contactDesk}
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <figure className="border border-[#E2E8F0] bg-white">
              <img
                src={city.tier === 4 ? FACILITY_MEDIA.commercialYard.src : FACILITY_MEDIA.flatbedPickup.src}
                alt={city.tier === 4 ? FACILITY_MEDIA.commercialYard.alt : FACILITY_MEDIA.flatbedPickup.alt}
                referrerPolicy="no-referrer"
                className="w-full aspect-[4/3] object-cover"
              />
              <figcaption className="px-4 py-2.5 text-xs text-[#475569] border-t border-[#EFF4FA]">
                Direct dispatch serving {city.nameEn} ({city.rtoCode})
              </figcaption>
            </figure>

            <GujaratCoverageMap activeCitySlug={city.slug} lang={lang} />

            <div className="bg-white border border-[#E2E8F0] p-5">
              <h3 className="text-sm font-bold text-[#0F172A] font-display">Other Gujarat cities</h3>
              <div className="mt-3 grid grid-cols-2 gap-px bg-[#E2E8F0] border border-[#E2E8F0] text-xs">
                {nearbyCities.map((nc) => (
                  <Link
                    key={nc.slug}
                    to={`${prefix}/vehicle-scrapping/${nc.slug}/`}
                    className="p-2.5 bg-white hover:bg-[#F8FAFC] text-[#0F172A]"
                  >
                    <span className="font-semibold block">{nc.nameEn}</span>
                    <span className="font-mono text-[#475569]">{nc.rtoCode}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-3xl">
          <h2 className="text-xl font-extrabold text-[#0F172A] font-display mb-4">
            FAQs — Vehicle scrapping in {city.nameEn}
          </h2>
          <div className="divide-y divide-[#E2E8F0] border-y border-[#0F172A] bg-white px-5">
            {city.faqs.map((f, idx) => {
              const open = openFaq === idx;
              return (
                <div key={f.q}>
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenFaq(open ? null : idx)}
                    className="w-full py-4 flex items-center justify-between gap-4 text-left"
                  >
                    <span className="text-sm font-bold text-[#0F172A]">{f.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#475569] shrink-0 transition-transform ${open ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {open && <p className="pb-4 text-sm text-[#475569] leading-relaxed">{f.a}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </Layout>
  );
}
