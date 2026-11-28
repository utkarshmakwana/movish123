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

      <section className="max-w-[740px] mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="mb-6">
          <p className="text-xs font-mono text-[#145A38] font-semibold">
            MOVISH RECYCLING LLP · AHMEDABAD RVSF · {SITE_CONFIG.authorisation.rvsfRegNo}
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#151614] tracking-[-0.025em] mt-1.5">
            {lang === 'gu'
              ? 'તમારા વાહનનું તાત્કાલિક સ્ક્રેપ મૂલ્ય ગણો'
              : 'Calculate your instant vehicle scrap value in Gujarat'}
          </h1>
          <p className="text-sm text-[#52524B] mt-1.5">
            {lang === 'gu'
              ? '4 સરળ પગલાં · 3-લાઇન ભાવ વિગત · ગુજરાત રોડ-ટેક્સ રિબેટ અને CoD અંદાજ.'
              : '4 quick steps · Transparent 3-line price breakdown · Indicative Gujarat road-tax rebate & CoD benefits.'}
          </p>
        </div>

        <EstimateFormWidget lang={lang} compactHeader />

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-px bg-[#DAD8CF] border border-[#DAD8CF] text-xs text-[#52524B]">
          <div className="bg-white p-4">
            <p className="font-bold text-[#151614]">10-Minute Desk Response</p>
            <p className="mt-0.5">Our Gujarat scrapping desk calls or messages within 10 minutes.</p>
          </div>
          <div className="bg-white p-4">
            <p className="font-bold text-[#151614]">Verified Bank Payout</p>
            <p className="mt-0.5">NEFT/IMPS/UPI within 30 minutes of inspection & RC check.</p>
          </div>
          <div className="bg-white p-4">
            <p className="font-bold text-[#151614]">Vahan RC Cancellation</p>
            <p className="mt-0.5">Official CoD & CVS filed digitally with Gujarat RTO.</p>
          </div>
        </div>

        <p className="text-center text-xs text-[#52524B] mt-6">
          <Link to={`${prefix}/`} className="underline hover:text-[#151614]">
            ← Return to Movish Recycling LLP Homepage
          </Link>
        </p>
      </section>
    </Layout>
  );
}
