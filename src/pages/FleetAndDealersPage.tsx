import React, { useState } from 'react';
import { CheckCircle2, Phone } from 'lucide-react';
import { Layout } from '../components/Layout';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SITE_CONFIG } from '../data/siteConfig';
import { FACILITY_MEDIA } from '../data/media';
import { Lang } from '../data/i18n';
import { trackEvent, submitLeadToCRM } from '../utils/analytics';

export function FleetAndDealersPage({ lang = 'en' }: { lang?: Lang }) {
  const prefix = lang === 'gu' ? '/gu' : '';
  const [activeTab, setActiveTab] = useState<'fleet' | 'dealer'>('fleet');

  const [companyName, setCompanyName] = useState('');
  const [segment, setSegment] = useState('Transporter / Logistics Fleet');
  const [vehicleCount, setVehicleCount] = useState('3–10 vehicles');
  const [fleetCity, setFleetCity] = useState('Ahmedabad / GIDC');
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [fleetSubmitted, setFleetSubmitted] = useState(false);

  const [dealerName, setDealerName] = useState('');
  const [oemBrand, setOemBrand] = useState('Maruti Suzuki');
  const [dealerCity, setDealerCity] = useState('Ahmedabad');
  const [monthlyExchange, setMonthlyExchange] = useState('5–15 cars / month');
  const [dealerPhone, setDealerPhone] = useState('');
  const [dealerSubmitted, setDealerSubmitted] = useState(false);

  const handleFleetSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFleetSubmitted(true);
    trackEvent({ event: 'fleet_enquiry', city: fleetCity, language: lang, label: segment });
    await submitLeadToCRM({
      type: 'bulk_fleet',
      companyName,
      segment,
      vehicleCount,
      fleetCity,
      contactName,
      contactPhone,
    });
  };

  const handleDealerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setDealerSubmitted(true);
    trackEvent({ event: 'fleet_enquiry', city: dealerCity, language: lang, label: `dealer_${oemBrand}` });
    await submitLeadToCRM({
      type: 'dealer_partner',
      dealerName,
      oemBrand,
      dealerCity,
      monthlyExchange,
      dealerPhone,
    });
  };

  const breadcrumbs = [
    { name: 'Home', path: `${prefix}/` },
    { name: 'Fleet & Car Dealers', path: `${prefix}/fleet-and-dealers/` },
  ];

  const segments = [
    {
      num: '01',
      title: 'Transporters & Logistics Fleets',
      desc: 'Retire aging BS-II/BS-III trucks, trailers, and LCVs with electronic weighbridge slips, heavy crane towing, and permanent RTO quarterly tax closure.',
    },
    {
      num: '02',
      title: 'School & College Bus Trusts',
      desc: 'Weekend/holiday campus pickups, ready-to-print Trustee resolution drafts, and complete fixed-asset write-off CVS paperwork for institutional audits.',
    },
    {
      num: '03',
      title: 'GIDC Factories & Corporate Plants',
      desc: 'Priority collection across Sanand, Changodar, Naroda, Vatva, Odhav, Makarpura, Ankleshwar, and Vapi GIDC with GST-compliant documentation.',
    },
    {
      num: '04',
      title: 'Car & Commercial Dealerships',
      desc: '10-minute showroom valuation response, stockyard pickup, and 24–48 hour Vahan CoD issuance so new-vehicle rebates punch on time.',
    },
  ];

  return (
    <Layout lang={lang}>
      <SEOHead
        lang={lang}
        title="Bulk Fleet Scrapping & Car Dealer Partner Gujarat | Movish"
        description="Dedicated bulk vehicle scrapping for Gujarat transporters, school buses, GIDC factories & car dealerships. Weighbridge rates, crane pickup & fast Vahan CoD."
        breadcrumbs={breadcrumbs}
      />

      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 py-10 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <Breadcrumbs items={breadcrumbs} />
            <p className="text-xs font-mono text-[#1B3B73] font-semibold">
              B2B FLEET & DEALERSHIP DESK · GUJARAT
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-[-0.025em] mt-1.5">
              Bulk fleet scrapping & showroom referral partner programme
            </h1>
            <p className="text-base text-[#475569] mt-2">
              Built for Gujarat transport fleets, school bus trusts, GIDC plants, and authorised dealerships needing weighbridge accuracy, GST audit trails, and rapid Vahan CoD turnaround.
            </p>
          </div>
          <figure className="lg:col-span-5 border border-[#E2E8F0] bg-white">
            <img
              src={FACILITY_MEDIA.commercialYard.src}
              alt={FACILITY_MEDIA.commercialYard.alt}
              referrerPolicy="no-referrer"
              className="w-full aspect-[16/9] object-cover"
            />
          </figure>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {segments.map((s) => (
            <div key={s.title} className="bg-white border border-[#E2E8F0] border-t-4 border-t-[#1B3B73] rounded-2xl p-6 shadow-xs">
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#EFF4FA] text-xs font-mono font-bold text-[#D62828]">{s.num}</span>
              <h2 className="text-lg font-extrabold text-[#0F172A] mt-3 font-display">{s.title}</h2>
              <p className="text-sm sm:text-base text-[#475569] mt-2 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 bg-white border border-[#E2E8F0] rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveTab('fleet')}
                className={`px-5 py-2.5 text-sm font-bold rounded-full transition-colors whitespace-nowrap ${
                  activeTab === 'fleet'
                    ? 'bg-[#1B3B73] text-white shadow-xs'
                    : 'bg-[#EFF4FA] text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                Bulk Fleet Pricing Enquiry
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('dealer')}
                className={`px-5 py-2.5 text-sm font-bold rounded-full transition-colors whitespace-nowrap ${
                  activeTab === 'dealer'
                    ? 'bg-[#1B3B73] text-white shadow-xs'
                    : 'bg-[#EFF4FA] text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                Car Dealer Partner Form
              </button>
            </div>

            {activeTab === 'fleet' ? (
              fleetSubmitted ? (
                <div className="p-5 bg-[#EFF4FA] border border-[#1B3B73]/30 space-y-2">
                  <div className="flex items-center gap-2 text-[#1B3B73] font-bold">
                    <CheckCircle2 className="w-5 h-5" />
                    Bulk fleet enquiry logged
                  </div>
                  <p className="text-sm text-[#0F172A]">
                    Our Ahmedabad Fleet Manager will contact <strong>{contactName}</strong> at{' '}
                    <span className="font-mono">{contactPhone}</span> within 2 business hours with tonnage rates and inspection scheduling.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleFleetSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                        Company / Trust / Fleet Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder="e.g. Shreeji Roadlines / Sunrise School Trust"
                        className="w-full px-3.5 py-2.5 text-sm border border-[#CBD5E1] rounded-xl"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                        Organisation Type
                      </label>
                      <select
                        value={segment}
                        onChange={(e) => setSegment(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm border border-[#CBD5E1] rounded-xl bg-white"
                      >
                        <option>Transporter / Logistics Fleet</option>
                        <option>School / College Bus Trust</option>
                        <option>GIDC Factory / Corporate Plant</option>
                        <option>Government / PSU Department</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                        Number of Vehicles
                      </label>
                      <select
                        value={vehicleCount}
                        onChange={(e) => setVehicleCount(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm border border-[#CBD5E1] rounded-xl bg-white"
                      >
                        <option>2–5 vehicles</option>
                        <option>6–15 vehicles</option>
                        <option>16–50 vehicles</option>
                        <option>50+ vehicles (Annual Rate Contract)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                        Primary Gujarat Location *
                      </label>
                      <input
                        type="text"
                        required
                        value={fleetCity}
                        onChange={(e) => setFleetCity(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm border border-[#CBD5E1] rounded-xl"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                        Contact Person *
                      </label>
                      <input
                        type="text"
                        required
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm border border-[#CBD5E1] rounded-xl"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                        Mobile Number *
                      </label>
                      <input
                        type="tel"
                        required
                        maxLength={10}
                        value={contactPhone}
                        onChange={(e) => setContactPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                        placeholder="10-digit mobile"
                        className="w-full px-3.5 py-2.5 text-sm font-mono border border-[#CBD5E1] rounded-xl"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="px-5 py-2.5 text-sm font-semibold text-white bg-[#1B3B73] rounded-full hover:bg-[#0E442A]"
                  >
                    Request Bulk Tonnage Proposal
                  </button>
                </form>
              )
            ) : dealerSubmitted ? (
              <div className="p-5 bg-[#EFF4FA] border border-[#1B3B73]/30 space-y-2">
                <div className="flex items-center gap-2 text-[#1B3B73] font-bold">
                  <CheckCircle2 className="w-5 h-5" />
                  Dealer partnership request received
                </div>
                <p className="text-sm text-[#0F172A]">
                  Our Dealer Partnerships lead will reach out to <strong>{dealerName}</strong> on{' '}
                  <span className="font-mono">{dealerPhone}</span> with our showroom CoD SLA.
                </p>
              </div>
            ) : (
              <form onSubmit={handleDealerSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                      Dealership / Showroom Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={dealerName}
                      onChange={(e) => setDealerName(e.target.value)}
                      placeholder="e.g. Kiran Motors / Progressive Auto"
                      className="w-full px-3.5 py-2.5 text-sm border border-[#CBD5E1] rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                      OEM Brand
                    </label>
                    <select
                      value={oemBrand}
                      onChange={(e) => setOemBrand(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-[#CBD5E1] rounded-xl bg-white"
                    >
                      {SITE_CONFIG.newVehicleDiscountTerms.partnerBrands.map((b) => (
                        <option key={b}>{b}</option>
                      ))}
                      <option>Multi-brand Used / Exchange Desk</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-semibold text-[#0F172A] mb-1">City *</label>
                    <input
                      type="text"
                      required
                      value={dealerCity}
                      onChange={(e) => setDealerCity(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-[#CBD5E1] rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                      Monthly Exchange Scrappage Volume
                    </label>
                    <select
                      value={monthlyExchange}
                      onChange={(e) => setMonthlyExchange(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-[#CBD5E1] rounded-xl bg-white"
                    >
                      <option>1–5 vehicles / month</option>
                      <option>5–15 vehicles / month</option>
                      <option>15+ vehicles / month</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                    Exchange Manager Mobile *
                  </label>
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    value={dealerPhone}
                    onChange={(e) => setDealerPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    placeholder="10-digit mobile"
                    className="w-full px-3.5 py-2.5 text-sm font-mono border border-[#CBD5E1] rounded-xl"
                  />
                </div>

                <button
                  type="submit"
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-[#1B3B73] rounded-full hover:bg-[#0E442A]"
                >
                  Apply for Dealer Partner Desk
                </button>
              </form>
            )}
          </div>

          <div className="lg:col-span-5 bg-[#0F172A] text-white p-6 sm:p-7 space-y-5">
            <h2 className="text-lg font-extrabold font-display">Dedicated Gujarat Fleet & Dealer SLA</h2>
            <ul className="space-y-3 text-sm text-[#C8C6BE] list-disc pl-5 leading-relaxed">
              <li>Calibrated electronic weighbridge slips for every commercial chassis.</li>
              <li>Corporate fixed-asset write-off pack: GST records, Vahan CoD, CVS, and stamped chassis-archive photos.</li>
              <li>Direct RTGS/NEFT transfer within 30 minutes of yard verification.</li>
              <li>Dedicated WhatsApp desk for car showroom exchange managers to issue customer quotes in under 10 minutes.</li>
            </ul>
            <div className="pt-4 border-t border-white/15 space-y-1.5 text-sm">
              <p className="text-xs text-[#9C9A90]">Direct Fleet & Dealer Desk</p>
              <a href={`tel:${SITE_CONFIG.phoneRaw}`} className="inline-flex items-center gap-2 font-mono text-[#7ED4A6]">
                <Phone className="w-4 h-4" />
                {SITE_CONFIG.phoneDisplay}
              </a>
              <p className="text-xs text-[#9C9A90]">{SITE_CONFIG.fleetEmail}</p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
