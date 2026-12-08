import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { formatInr } from '../data/rateCard';
import { Lang } from '../data/i18n';

export function ScrapSellRepairPage({ lang = 'en' }: { lang?: Lang }) {
  const prefix = lang === 'gu' ? '/gu' : '';

  const [vehicleAge, setVehicleAge] = useState(15);
  const [annualRepairCost, setAnnualRepairCost] = useState(22000);
  const [usedMarketOffer, setUsedMarketOffer] = useState(52000);
  const [buyingNewCar, setBuyingNewCar] = useState(true);
  const [newCarBudget, setNewCarBudget] = useState(950000);

  // Indicative RVSF math for a typical Gujarat car
  const indicativeScrapCash = vehicleAge >= 15 ? 28000 : 32000;
  const roadTaxSaving = buyingNewCar ? Math.round(newCarBudget * 0.06 * 0.25) : 0;
  const regFeeWaiver = buyingNewCar ? 5000 : 0;
  const oemDiscount = buyingNewCar ? 22000 : 0;
  const totalScrapBenefit = indicativeScrapCash + roadTaxSaving + regFeeWaiver + oemDiscount;

  // Cost of keeping for 1 more year (15-yr RTO fitness/green tax + repair + insurance)
  const rtoRenewalCost = vehicleAge >= 15 ? 9500 : 2000;
  const insuranceEstimate = 6500;
  const oneYearKeepCost = annualRepairCost + rtoRenewalCost + insuranceEstimate;

  let recommendation: 'scrap' | 'sell' | 'keep' = 'scrap';
  let summaryText = '';

  if (totalScrapBenefit >= usedMarketOffer) {
    recommendation = 'scrap';
    summaryText = `Authorised RVSF scrapping yields an indicative combined value of ${formatInr(
      totalScrapBenefit
    )}, beating your used-market offer (${formatInr(usedMarketOffer)}) by ${formatInr(
      totalScrapBenefit - usedMarketOffer
    )} while permanently cancelling your RC liability.`;
  } else if (usedMarketOffer - totalScrapBenefit > 25000 && annualRepairCost > 15000) {
    recommendation = 'sell';
    summaryText = `Your used-market offer (${formatInr(usedMarketOffer)}) currently exceeds combined RVSF scrap benefits (${formatInr(
      totalScrapBenefit
    )}). Sell only if the buyer completes official Parivahan RC transfer immediately.`;
  } else if (vehicleAge < 14 && annualRepairCost < 12000) {
    recommendation = 'keep';
    summaryText = `With low repairs (${formatInr(annualRepairCost)}/yr) and remaining registration life, keeping the vehicle for another year is economical until fitness renewal approaches.`;
  } else {
    recommendation = 'scrap';
    summaryText = `Factoring in ${formatInr(oneYearKeepCost)} in upcoming 1-year upkeep/fitness renewal and RC transfer risk, authorised RVSF scrapping offers the cleanest risk-adjusted outcome.`;
  }

  const breadcrumbs = [
    { name: 'Home', path: `${prefix}/` },
    { name: 'Scrap, Sell or Repair Guide', path: `${prefix}/scrap-sell-or-repair/` },
  ];

  return (
    <Layout lang={lang}>
      <SEOHead
        lang={lang}
        title="Scrap, Sell or Repair a 12–20 Year Old Vehicle in Gujarat?"
        description="Interactive decision calculator for owners of 12–20 year old cars in Ahmedabad & Gujarat. Compare repair costs, resale offers, and authorised RVSF scrap benefits."
        breadcrumbs={breadcrumbs}
      />

      <section className="max-w-[1100px] mx-auto px-4 sm:px-6 py-10 space-y-10">
        <div>
          <Breadcrumbs items={breadcrumbs} />
          <p className="text-xs font-mono text-[#1B3B73] font-semibold">
            OWNER DECISION GUIDE · 12–20 YEAR OLD VEHICLES
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight mt-1.5">
            Scrap, sell, or repair your old vehicle in Gujarat?
          </h1>
          <p className="text-base text-[#475569] mt-2 max-w-3xl">
            Before spending on 15-year Gujarat RTO fitness renewal, clutch/AC overhauls, or accepting a risky delivery-note resale offer, compare the real 12-month numbers below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Interactive Sliders */}
          <div className="lg:col-span-6 bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-5">
            <h2 className="text-lg font-bold text-[#0F172A]">Enter your vehicle’s numbers</h2>

            <div>
              <div className="flex justify-between text-xs font-medium text-[#334155] mb-1.5">
                <span>Vehicle Age (Years)</span>
                <span className="font-mono font-bold text-[#0F172A]">{vehicleAge} years</span>
              </div>
              <input
                type="range"
                min={10}
                max={22}
                value={vehicleAge}
                onChange={(e) => setVehicleAge(Number(e.target.value))}
                className="w-full accent-[#1B3B73]"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium text-[#334155] mb-1.5">
                <span>Estimated Next-12-Month Repair Cost</span>
                <span className="font-mono font-bold text-[#0F172A]">{formatInr(annualRepairCost)}</span>
              </div>
              <input
                type="range"
                min={5000}
                max={80000}
                step={2500}
                value={annualRepairCost}
                onChange={(e) => setAnnualRepairCost(Number(e.target.value))}
                className="w-full accent-[#1B3B73]"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium text-[#334155] mb-1.5">
                <span>Best Used-Market Offer Received</span>
                <span className="font-mono font-bold text-[#0F172A]">{formatInr(usedMarketOffer)}</span>
              </div>
              <input
                type="range"
                min={15000}
                max={180000}
                step={5000}
                value={usedMarketOffer}
                onChange={(e) => setUsedMarketOffer(Number(e.target.value))}
                className="w-full accent-[#1B3B73]"
              />
            </div>

            <label className="flex items-center gap-2.5 text-sm font-medium text-[#1E293B] cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={buyingNewCar}
                onChange={(e) => setBuyingNewCar(e.target.checked)}
                className="h-4 w-4 accent-[#1B3B73]"
              />
              Planning to buy a new vehicle within 2 years (uses CoD rebate)
            </label>

            {buyingNewCar && (
              <div>
                <div className="flex justify-between text-xs font-medium text-[#334155] mb-1.5">
                  <span>Expected New Vehicle Ex-Showroom Price</span>
                  <span className="font-mono font-bold text-[#0F172A]">{formatInr(newCarBudget)}</span>
                </div>
                <input
                  type="range"
                  min={500000}
                  max={2500000}
                  step={50000}
                  value={newCarBudget}
                  onChange={(e) => setNewCarBudget(Number(e.target.value))}
                  className="w-full accent-[#1B3B73]"
                />
              </div>
            )}
          </div>

          {/* Decision Output */}
          <div className="lg:col-span-6 space-y-5">
            <div className="bg-[#0F172A] text-white rounded-xl p-6 space-y-3">
              <p className="text-xs font-mono text-emerald-400">INDICATIVE RECOMMENDATION</p>
              <h2 className="text-2xl font-bold">
                {recommendation === 'scrap'
                  ? 'Authorised RVSF Scrapping Wins'
                  : recommendation === 'sell'
                  ? 'Verified Resale Pays More Today'
                  : 'Keep & Maintain for Now'}
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">{summaryText}</p>
            </div>

            <div className="bg-white border border-[#E2E8F0] rounded-2xl p-5">
              <h3 className="text-sm font-bold text-[#0F172A] mb-3">Side-by-side financial snapshot</h3>
              <dl className="divide-y divide-slate-100 text-sm">
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#475569]">Option A: Keep & Repair (1-yr out-of-pocket)</dt>
                  <dd className="font-mono font-semibold text-red-700 tabular-nums">
                    -{formatInr(oneYearKeepCost)}
                  </dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#475569]">Option B: Used Market Offer (check RC transfer)</dt>
                  <dd className="font-mono font-semibold text-[#0F172A] tabular-nums">
                    {formatInr(usedMarketOffer)}
                  </dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#475569]">
                    Option C: Movish RVSF Scrap + CoD Benefits (Indicative)
                  </dt>
                  <dd className="font-mono font-bold text-[#1B3B73] tabular-nums">
                    {formatInr(totalScrapBenefit)}
                  </dd>
                </div>
              </dl>
              <div className="mt-4 pt-4 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-[#64748B]">Want an exact model-wise breakdown?</span>
                <Link
                  to={`${prefix}/get-scrap-value/`}
                  className="px-4 py-2 text-xs font-semibold text-white bg-[#1B3B73] rounded-full hover:bg-[#132B54]"
                >
                  Get Model-Specific Estimate →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
