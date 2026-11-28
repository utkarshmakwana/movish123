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

      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 py-10 space-y-10">
        <div>
          <Breadcrumbs items={breadcrumbs} />
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#151614] tracking-[-0.025em]">
            {lang === 'gu'
              ? 'ગુજરાતના 24 શહેરો અને GIDC વિસ્તારોમાં વાહન સ્ક્રેપિંગ સેવા'
              : 'Vehicle scrapping locations across Gujarat'}
          </h1>
          <p className="text-base text-[#52524B] mt-2 max-w-3xl">
            Every city listed below is genuinely served by our Ahmedabad RVSF facility via direct flatbed dispatch (Tier 1 & GIDC) or scheduled highway carrier runs (Tier 2 & Tier 3). Select your city to view local RTO codes, pickup timings, and rate notes.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5">
            <GujaratCoverageMap lang={lang} />
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div className="flex flex-wrap items-center gap-1 p-1 bg-[#ECEAE2] w-fit">
              {[
                { key: 'all', label: 'All (24)' },
                { key: 1, label: 'Tier 1 · Same-Day (6)' },
                { key: 2, label: 'Tier 2 · Major Cities (3)' },
                { key: 3, label: 'Tier 3 · Regional (11)' },
                { key: 4, label: 'Tier 4 · GIDC Hubs (4)' },
              ].map((tab) => (
                <button
                  key={String(tab.key)}
                  type="button"
                  onClick={() => setTierFilter(tab.key as 'all' | 1 | 2 | 3 | 4)}
                  className={`px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                    tierFilter === tab.key
                      ? 'bg-white text-[#151614]'
                      : 'text-[#52524B] hover:text-[#151614]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-[#DAD8CF] border border-[#DAD8CF]">
              {filtered.map((city) => (
                <Link
                  key={city.slug}
                  to={`${prefix}/vehicle-scrapping/${city.slug}/`}
                  className="bg-white p-4 hover:bg-[#F4F3EE] transition-colors"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h2 className="text-base font-bold text-[#151614]">
                      {lang === 'gu' ? `${city.nameGu} (${city.nameEn})` : city.nameEn}
                    </h2>
                    <span className="text-xs font-mono text-[#145A38] font-semibold shrink-0">
                      {city.rtoCode}
                    </span>
                  </div>
                  <p className="text-xs text-[#52524B] mt-1">{city.tierLabel}</p>
                  <p className="text-xs text-[#151614] mt-2">{city.pickupTiming}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
