import { Link, useParams } from 'react-router-dom';
import { Phone, CheckCircle2, ArrowRight } from 'lucide-react';
import { Layout } from '../components/Layout';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { EstimateFormWidget } from '../components/EstimateFormWidget';
import { getCityBySlug, GUJARAT_CITIES } from '../data/cities';
import { VEHICLE_PAGES } from '../data/vehicles';
import { SITE_CONFIG } from '../data/siteConfig';
import { Lang } from '../data/i18n';

export function CityVehiclePage({ lang = 'en' }: { lang?: Lang }) {
  const { citySlug, vehicleSlug } = useParams<{ citySlug: string; vehicleSlug: string }>();
  const prefix = lang === 'gu' ? '/gu' : '';

  const city = getCityBySlug(citySlug ?? 'ahmedabad') ?? GUJARAT_CITIES[0];
  const vehicle = VEHICLE_PAGES.find((v) => v.slug === vehicleSlug) ?? VEHICLE_PAGES[0];

  const breadcrumbs = [
    { name: 'Home', path: `${prefix}/` },
    { name: 'Cities', path: `${prefix}/locations/` },
    { name: city.nameEn, path: `${prefix}/vehicle-scrapping/${city.slug}/` },
    { name: vehicle.nameEn, path: `${prefix}/vehicle-scrapping/${city.slug}/${vehicle.slug}/` },
  ];

  const otherVehicles = VEHICLE_PAGES.filter((v) => v.slug !== vehicle.slug);

  return (
    <Layout lang={lang}>
      <SEOHead
        lang={lang}
        title={`${vehicle.nameEn} in ${city.nameEn} (${city.rtoCode}) | Movish RVSF`}
        description={`Scrap your ${vehicle.nameEn.toLowerCase()} in ${city.nameEn} with Movish Recycling LLP. Indicative payout ${vehicle.indicativeRange}, ${city.rtoCode} RTO RC cancellation & ${city.pickupTiming.toLowerCase()}.`}
        schemaType="service"
        serviceName={`${vehicle.nameEn} in ${city.nameEn}`}
        serviceArea={`${city.nameEn}, Gujarat, India`}
        breadcrumbs={breadcrumbs}
      />

      <section className="bg-white border-b border-[#E2E8F0]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-10 lg:py-14">
          <Breadcrumbs items={breadcrumbs} />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mt-4">
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#D62828]">
                {city.nameEn} ({city.rtoCode}) · {vehicle.nameEn}
              </span>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] leading-tight font-display">
                {vehicle.nameEn} in {city.nameEn}
              </h1>
              <p className="text-base sm:text-lg text-[#475569] leading-relaxed">
                {vehicle.introEn}
              </p>

              <dl className="divide-y divide-[#E2E8F0] border-y border-[#E2E8F0] text-sm sm:text-base">
                <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-[#475569]">Indicative Scrap Payout</dt>
                  <dd className="font-mono font-bold text-[#1B3B73]">{vehicle.indicativeRange}</dd>
                </div>
                <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-[#475569]">Local RTO</dt>
                  <dd className="font-semibold text-[#0F172A]">{city.rtoOfficeName}</dd>
                </div>
                <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-[#475569]">Pickup Timing in {city.nameEn}</dt>
                  <dd className="font-semibold text-[#1B3B73]">{city.pickupTiming}</dd>
                </div>
                <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-[#475569]">New Vehicle Benefit</dt>
                  <dd className="font-semibold text-[#0F172A]">{vehicle.roadTaxRebate}</dd>
                </div>
              </dl>

              <div className="pt-1">
                <a
                  href={`tel:${SITE_CONFIG.phoneRaw}`}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-bold text-white bg-[#1B3B73] rounded-full hover:bg-[#132B54] transition-colors"
                >
                  <Phone className="w-4 h-4" /> Call {city.nameEn} Desk: {SITE_CONFIG.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <EstimateFormWidget
                lang={lang}
                defaultCategory={vehicle.categoryId}
                defaultCitySlug={city.slug}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 py-12 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-4">
            <h2 className="text-2xl font-extrabold text-[#0F172A] font-display">
              Documents Required in {city.nameEn}
            </h2>
            <ul className="space-y-3 text-base text-[#334155]">
              {vehicle.documents.map((doc) => (
                <li key={doc} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#1B3B73] shrink-0 mt-0.5" />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 bg-[#EFF4FA] border border-[#1B3B73]/20 rounded-2xl p-6 sm:p-8 space-y-4">
            <h2 className="text-xl font-extrabold text-[#0F172A] font-display">
              Areas Covered in {city.nameEn}
            </h2>
            <div className="flex flex-wrap gap-2">
              {city.localities.map((loc) => (
                <span key={loc} className="px-3 py-1.5 bg-white border border-[#E2E8F0] rounded-lg text-sm font-medium text-[#0F172A]">
                  {loc}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Other Vehicles We Scrap in This City */}
        <div className="space-y-4">
          <h2 className="text-2xl font-extrabold text-[#0F172A] font-display">
            Other Vehicles We Scrap in {city.nameEn}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {otherVehicles.map((ov) => (
              <Link
                key={ov.slug}
                to={`${prefix}/vehicle-scrapping/${city.slug}/${ov.slug}/`}
                className="bg-white border border-[#E2E8F0] rounded-2xl p-4 hover:border-[#1B3B73] transition-colors flex flex-col justify-between gap-2"
              >
                <span className="text-base font-bold text-[#0F172A]">{ov.nameEn}</span>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#D62828]">
                  View in {city.nameEn} <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
