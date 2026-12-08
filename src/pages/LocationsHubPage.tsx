import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { GujaratCoverageMap } from '../components/ProofVisuals';
import { GUJARAT_CITIES } from '../data/cities';
import { Lang } from '../data/i18n';

export function LocationsHubPage({ lang = 'en' }: { lang?: Lang }) {
  const prefix = lang === 'gu' ? '/gu' : '';
  const [tierFilter, setTierFilter] = useState<'all' | 1 | 2 | 3 | 4>('all');

  const breadcrumbs = [
    { name: 'Home', path: `${prefix}/` },
    { name: 'Gujarat Locations', path: `${prefix}/locations/` },
  ];

  const filtered = tierFilter === 'all' ? GUJARAT_CITIES : GUJARAT_CITIES.filter((c) => c.tier === tierFilter);

  return (
    <Layout lang={lang}>
      <SEOHead
        lang={lang}
        title="Vehicle Scrapping Locations Across Gujarat | Movish RVSF"
        description="Find doorstep vehicle scrapping pickup, local RTO deregistration codes & timelines across 24 Gujarat cities and GIDC clusters served by Movish Recycling LLP."
        breadcrumbs={breadcrumbs}
      />

      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-10">
        <div>
          <Breadcrumbs items={breadcrumbs} />
          <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#D62828] mb-1">
            Gujarat Service Network
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F172A] tracking-tight font-display">
            {lang === 'gu'
              ? 'ગુજરાતના 24 શહેરો અને GIDC વિસ્તારોમાં વાહન સ્ક્રેપિંગ સેવા'
              : 'Vehicle Scrapping Locations Across Gujarat'}
          </h1>
          <p className="text-base sm:text-lg text-[#475569] mt-2 max-w-3xl leading-relaxed">
            Every city listed below is served by our Bakrol Circle, Ahmedabad RVSF facility via direct flatbed dispatch or scheduled highway carriers. Select your city to view local RTO codes, pickup timings, and vehicles we scrap.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5">
            <GujaratCoverageMap lang={lang} />
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              {[
                { key: 'all', label: 'All (24)' },
                { key: 1, label: 'Same-Day (6)' },
                { key: 2, label: 'Major Cities (3)' },
                { key: 3, label: 'Regional (11)' },
                { key: 4, label: 'GIDC Hubs (4)' },
              ].map((tab) => (
                <button
                  key={String(tab.key)}
                  type="button"
                  onClick={() => setTierFilter(tab.key as 'all' | 1 | 2 | 3 | 4)}
                  className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-full border transition-colors whitespace-nowrap ${
                    tierFilter === tab.key
                      ? 'bg-[#1B3B73] text-white border-[#1B3B73]'
                      : 'bg-white text-[#475569] border-[#CBD5E1] hover:border-[#1B3B73] hover:text-[#0F172A]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filtered.map((city) => (
                <Link
                  key={city.slug}
                  to={`${prefix}/vehicle-scrapping/${city.slug}/`}
                  className="bg-white border border-[#E2E8F0] border-t-4 border-t-[#1B3B73] rounded-2xl p-5 hover:border-t-[#D62828] hover:shadow-md transition-all"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h2 className="text-lg font-extrabold text-[#0F172A] font-display">
                      {lang === 'gu' ? `${city.nameGu} (${city.nameEn})` : city.nameEn}
                    </h2>
                    <span className="text-xs font-mono text-[#1B3B73] bg-[#EFF4FA] px-2.5 py-0.5 rounded-full font-bold shrink-0">
                      {city.rtoCode}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-[#D62828] mt-1">{city.tierLabel}</p>
                  <p className="text-sm text-[#475569] mt-2">{city.pickupTiming}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
