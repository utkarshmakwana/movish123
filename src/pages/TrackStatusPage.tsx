import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Clock, Search, MessageCircle } from 'lucide-react';
import { Layout } from '../components/Layout';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Lang } from '../data/i18n';
import { buildGeneralWhatsAppUrl } from '../utils/analytics';

interface TrackedOrder {
  id: string;
  regNo: string;
  vehicle: string;
  city: string;
  rtoCode: string;
  currentStage: 1 | 2 | 3 | 4;
  stages: {
    stageNum: 1 | 2 | 3 | 4;
    title: string;
    status: 'completed' | 'in-progress' | 'pending';
    timestamp: string;
    detail: string;
  }[];
}

const SAMPLE_ORDERS: Record<string, TrackedOrder> = {
  'MV-AMD-4821': {
    id: 'MV-AMD-4821',
    regNo: 'GJ-01-KL-4821',
    vehicle: '2010 Maruti Suzuki Swift VDi (Diesel)',
    city: 'Ahmedabad (Bopal)',
    rtoCode: 'GJ-01 Subhash Bridge',
    currentStage: 4,
    stages: [
      {
        stageNum: 1,
        title: '01. Doorstep Pickup & Inspection',
        status: 'completed',
        timestamp: '19 Nov 2026 · 11:20 AM',
        detail: 'Chassis & engine numbers verified on site; flatbed loaded to Ahmedabad RVSF.',
      },
      {
        stageNum: 2,
        title: '02. Bank Payment Settled',
        status: 'completed',
        timestamp: '19 Nov 2026 · 11:44 AM',
        detail: '₹31,200 transferred via IMPS (24 mins after inspection & KYC verification).',
      },
      {
        stageNum: 3,
        title: '03. Certificate of Deposit (CoD) Issued',
        status: 'completed',
        timestamp: '20 Nov 2026 · 04:10 PM',
        detail: 'Vahan CoD generated and shared on WhatsApp & email (Valid until Nov 2028).',
      },
      {
        stageNum: 4,
        title: '04. RTO RC Deregistration & CVS Complete',
        status: 'completed',
        timestamp: '25 Nov 2026 · 01:15 PM',
        detail: 'Permanent deregistration recorded at GJ-01 RTO; chassis plate archived.',
      },
    ],
  },
  'MV-SRT-7190': {
    id: 'MV-SRT-7190',
    regNo: 'GJ-05-CP-7190',
    vehicle: '2011 Honda City i-VTEC (Petrol)',
    city: 'Surat (Adajan)',
    rtoCode: 'GJ-05 Nanpura',
    currentStage: 3,
    stages: [
      {
        stageNum: 1,
        title: '01. Doorstep Pickup & Inspection',
        status: 'completed',
        timestamp: '24 Nov 2026 · 03:05 PM',
        detail: 'Inspected in Adajan, Surat and loaded onto South Gujarat flatbed carrier.',
      },
      {
        stageNum: 2,
        title: '02. Bank Payment Settled',
        status: 'completed',
        timestamp: '24 Nov 2026 · 03:32 PM',
        detail: '₹36,400 NEFT/IMPS settled to registered owner account.',
      },
      {
        stageNum: 3,
        title: '03. Certificate of Deposit (CoD) Issued',
        status: 'completed',
        timestamp: '26 Nov 2026 · 10:40 AM',
        detail: 'Vahan CoD sent via WhatsApp; ready for showroom road-tax rebate redemption.',
      },
      {
        stageNum: 4,
        title: '04. RTO RC Deregistration & CVS',
        status: 'in-progress',
        timestamp: 'Expected by 01 Dec 2026',
        detail: 'Depollution & dismantling complete at Ahmedabad RVSF; Vahan CVS filing queued with GJ-05.',
      },
    ],
  },
};

export function TrackStatusPage({ lang = 'en' }: { lang?: Lang }) {
  const prefix = lang === 'gu' ? '/gu' : '';
  const [query, setQuery] = useState('MV-AMD-4821');
  const [activeOrder, setActiveOrder] = useState<TrackedOrder | null>(SAMPLE_ORDERS['MV-AMD-4821']);
  const [notFound, setNotFound] = useState(false);

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = query.trim().toUpperCase();
    const matchById = SAMPLE_ORDERS[cleaned];
    const matchByReg = Object.values(SAMPLE_ORDERS).find(
      (o) => o.regNo.replace(/[^A-Z0-9]/g, '') === cleaned.replace(/[^A-Z0-9]/g, '')
    );

    if (matchById || matchByReg) {
      setActiveOrder(matchById || matchByReg || null);
      setNotFound(false);
      return;
    }

    // Also check locally stored recent quote IDs from EstimateFormWidget
    try {
      const recent = JSON.parse(localStorage.getItem('movish_recent_leads') || '[]') as {
        quoteId?: string;
        brand?: string;
        model?: string;
        year?: number;
        citySlug?: string;
        registrationNumber?: string;
      }[];
      const foundLocal = recent.find((r) => r.quoteId?.toUpperCase() === cleaned);
      if (foundLocal) {
        setActiveOrder({
          id: foundLocal.quoteId || cleaned,
          regNo: foundLocal.registrationNumber || 'Pending RC Upload',
          vehicle: `${foundLocal.year || ''} ${foundLocal.brand || ''} ${foundLocal.model || ''}`.trim(),
          city: foundLocal.citySlug || 'Gujarat',
          rtoCode: 'Vahan Verification Pending',
          currentStage: 1,
          stages: [
            {
              stageNum: 1,
              title: '01. Pickup Scheduling & Inspection',
              status: 'in-progress',
              timestamp: 'Quote Created Today',
              detail: 'Share RC & vehicle photos on WhatsApp to confirm your pickup slot.',
            },
            {
              stageNum: 2,
              title: '02. Bank Payment Settlement',
              status: 'pending',
              timestamp: 'Within 30 mins of inspection',
              detail: 'Direct NEFT/IMPS/UPI transfer upon physical verification at pickup.',
            },
            {
              stageNum: 3,
              title: '03. Certificate of Deposit (CoD)',
              status: 'pending',
              timestamp: '24–48 hours after pickup',
              detail: 'Issued digitally via MoRTH Vahan RVSF portal.',
            },
            {
              stageNum: 4,
              title: '04. RTO RC Deregistration & CVS',
              status: 'pending',
              timestamp: '5–10 working days',
              detail: 'Permanent deregistration and Certificate of Vehicle Scrapping.',
            },
          ],
        });
        setNotFound(false);
        return;
      }
    } catch {
      // Ignore storage read errors
    }

    setActiveOrder(null);
    setNotFound(true);
  };

  const breadcrumbs = [
    { name: 'Home', path: `${prefix}/` },
    { name: 'Live Status Tracker', path: `${prefix}/track-status/` },
  ];

  return (
    <Layout lang={lang}>
      <SEOHead
        lang={lang}
        title="Live Vehicle Scrapping Status Tracker | Movish RVSF"
        description="Track your vehicle pickup, bank payment, Certificate of Deposit (CoD), and Gujarat RTO RC deregistration status live using your Movish reference ID."
        breadcrumbs={breadcrumbs}
      />

      <section className="max-w-[960px] mx-auto px-4 sm:px-6 py-10 space-y-8">
        <div>
          <Breadcrumbs items={breadcrumbs} />
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
            {lang === 'gu'
              ? 'વાહન સ્ક્રેપિંગ લાઇવ સ્ટેટસ ટ્રેકર'
              : 'Live 4-stage vehicle scrapping status tracker'}
          </h1>
          <p className="text-base text-[#475569] mt-2">
            Track pickup, bank payment, Certificate of Deposit (CoD), and RTO RC deregistration. Every milestone is also sent automatically by SMS and WhatsApp.
          </p>
        </div>

        {/* Search Box */}
        <form
          onSubmit={handleLookup}
          className="bg-white border border-[#E2E8F0] rounded-2xl p-5 space-y-3"
        >
          <label htmlFor="track-id" className="block text-xs font-semibold text-[#334155]">
            Enter your Movish Quote / Pickup ID or Vehicle Registration Number
          </label>
          <div className="flex flex-col sm:flex-row gap-2.5">
            <input
              id="track-id"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. MV-AMD-4821 or GJ-01-KL-4821"
              className="flex-1 px-4 py-2.5 text-sm font-mono uppercase border border-[#CBD5E1] rounded-lg focus:outline-none focus:border-[#1B3B73]"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1B3B73] rounded-full hover:bg-[#132B54] whitespace-nowrap shrink-0"
            >
              <Search className="w-4 h-4" />
              Track Status
            </button>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
            <span>Try sample records:</span>
            {Object.keys(SAMPLE_ORDERS).map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setQuery(id);
                  setActiveOrder(SAMPLE_ORDERS[id]);
                  setNotFound(false);
                }}
                className="font-mono text-[#1B3B73] underline hover:text-[#132B54]"
              >
                {id}
              </button>
            ))}
          </div>
        </form>

        {notFound && (
          <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 text-sm text-[#334155] space-y-3">
            <p className="font-semibold text-[#0F172A]">No record found for “{query}”.</p>
            <p className="text-[#475569]">
              If your vehicle was picked up recently, message our desk on WhatsApp with your registration number for an instant status link.
            </p>
            <a
              href={buildGeneralWhatsAppUrl(`Hello Movish Recycling LLP, please share the status update for vehicle/ID: ${query}`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#1B3B73] bg-[#EFF4FA] border border-[#1B3B73]/25 rounded-lg"
            >
              <MessageCircle className="w-4 h-4" />
              Check via WhatsApp
            </a>
          </div>
        )}

        {activeOrder && (
          <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-[#E2E8F0]">
              <div>
                <p className="text-xs font-mono text-[#1B3B73] font-semibold">
                  ID: {activeOrder.id} · {activeOrder.regNo}
                </p>
                <h2 className="text-xl font-bold text-[#0F172A] mt-1">{activeOrder.vehicle}</h2>
                <p className="text-xs text-[#64748B] mt-0.5">
                  {activeOrder.city} · {activeOrder.rtoCode}
                </p>
              </div>
              <div className="text-right text-xs font-mono text-[#475569]">
                Stage {activeOrder.currentStage} of 4
              </div>
            </div>

            <div className="space-y-4">
              {activeOrder.stages.map((st) => {
                const isDone = st.status === 'completed';
                const isProgress = st.status === 'in-progress';
                return (
                  <div
                    key={st.stageNum}
                    className={`p-4 rounded-lg border ${
                      isDone
                        ? 'border-[#1B3B73]/30 bg-[#EFF4FA]/40'
                        : isProgress
                        ? 'border-amber-300 bg-amber-50/40'
                        : 'border-[#E2E8F0] bg-[#F8FAFC]/50'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        {isDone ? (
                          <CheckCircle2 className="w-4 h-4 text-[#1B3B73] shrink-0" />
                        ) : (
                          <Clock className="w-4 h-4 text-[#64748B] shrink-0" />
                        )}
                        <h3 className="text-sm font-bold text-[#0F172A]">{st.title}</h3>
                      </div>
                      <span className="text-xs font-mono text-[#475569]">
                        {isDone ? 'Completed' : isProgress ? 'In Progress' : 'Scheduled'} · {st.timestamp}
                      </span>
                    </div>
                    <p className="text-xs text-[#475569] mt-1.5 pl-6 leading-relaxed">{st.detail}</p>
                  </div>
                );
              })}
            </div>

            <div className="pt-3 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3 text-xs text-[#475569]">
              <span>Need a duplicate copy of your CoD or CVS?</span>
              <Link to={`${prefix}/contact/`} className="font-semibold text-[#1B3B73] hover:underline">
                Contact Ahmedabad RVSF Desk →
              </Link>
            </div>
          </div>
        )}
      </section>
    </Layout>
  );
}
