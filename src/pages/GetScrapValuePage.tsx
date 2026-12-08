import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { SEOHead } from '../components/SEOHead';
import { EstimateFormWidget } from '../components/EstimateFormWidget';
import { SITE_CONFIG } from '../data/siteConfig';
import { Lang } from '../data/i18n';

export function GetScrapValuePage({ lang = 'en' }: { lang?: Lang }) {
  const prefix = lang === 'gu' ? '/gu' : '';

  return (
    <Layout lang={lang} minimalHeader>
      <SEOHead
        lang={lang}
        title="Get Instant Vehicle Scrap Value in Gujarat | Movish RVSF"
        description="Calculate your old car, bike, auto, truck or bus scrap value in 60 seconds. Includes 3-line breakdown & Gujarat road-tax rebate estimate."
        breadcrumbs={[
          { name: 'Home', path: `${prefix}/` },
          { name: 'Get Scrap Value', path: `${prefix}/get-scrap-value/` },
        ]}
      />

      <section className="max-w-[780px] mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <div className="mb-8 text-center sm:text-left">
          <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#D62828]">
            Movish Recycling LLP · Ahmedabad RVSF
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight font-display mt-1.5">
            {lang === 'gu'
              ? 'તમારા વાહનનું તાત્કાલિક સ્ક્રેપ મૂલ્ય ગણો'
              : 'Get Your Instant Vehicle Scrap Quote'}
          </h1>
          <p className="text-base text-[#475569] mt-2">
            {lang === 'gu'
              ? '4 સરળ વિગતો · સીધો WhatsApp ક્વોટ · મફત ડોરસ્ટેપ પિકઅપ.'
              : '4 quick fields · Instant WhatsApp quote · Free doorstep pickup & legal RC cancellation.'}
          </p>
        </div>

        <EstimateFormWidget lang={lang} compactHeader />

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm text-[#475569]">
          <div className="bg-white border border-[#E2E8F0] rounded-2xl p-5">
            <p className="font-bold text-[#0F172A] font-display">10-Minute Desk Response</p>
            <p className="mt-1">Our Gujarat scrapping desk calls or messages within 10 minutes.</p>
          </div>
          <div className="bg-white border border-[#E2E8F0] rounded-2xl p-5">
            <p className="font-bold text-[#0F172A] font-display">Instant Bank Payout</p>
            <p className="mt-1">NEFT/IMPS/UPI within 30 minutes of inspection & RC check.</p>
          </div>
          <div className="bg-white border border-[#E2E8F0] rounded-2xl p-5">
            <p className="font-bold text-[#0F172A] font-display">Vahan RC Cancellation</p>
            <p className="mt-1">Official CoD & CVS filed digitally with Gujarat RTO.</p>
          </div>
        </div>

        <p className="text-center text-sm text-[#475569] mt-8">
          <Link to={`${prefix}/`} className="font-semibold text-[#1B3B73] hover:underline">
            ← Return to Movish Recycling LLP Homepage
          </Link>
        </p>
      </section>
    </Layout>
  );
}
