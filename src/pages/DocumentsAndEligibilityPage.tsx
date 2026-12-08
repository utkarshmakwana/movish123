import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, AlertTriangle, MessageCircle, Phone } from 'lucide-react';
import { Layout } from '../components/Layout';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SITE_CONFIG } from '../data/siteConfig';
import { Lang } from '../data/i18n';
import { trackEvent, buildGeneralWhatsAppUrl } from '../utils/analytics';

type EdgeCaseKey = 'lostRc' | 'activeLoan' | 'accident' | 'missingParts' | 'companyOrDeceased';

const EDGE_CASES: {
  key: EdgeCaseKey;
  title: string;
  desc: string;
  guidance: string;
  extraDocs: string[];
}[] = [
  {
    key: 'lostRc',
    title: 'Original RC is lost or damaged',
    desc: 'Smart card or paper RC book is missing.',
    guidance:
      'Eligible for legal scrapping. File a free online lost-document report on Gujarat Police Citizen Portal and download your Parivahan / DigiLocker RC extract.',
    extraDocs: ['Online Police Lost-Document Report', 'Parivahan / DigiLocker RC Printout', 'Notarised Owner Indemnity Affidavit'],
  },
  {
    key: 'activeLoan',
    title: 'Active bank loan or uncleared hypothecation on RC',
    desc: 'Financier / bank name is still printed on Vahan RC.',
    guidance:
      'Eligible once hypothecation is cleared. If the loan is already repaid, collect Form 35 + fresh Bank NOC. Our desk checks Vahan hypothecation status for free.',
    extraDocs: ['Signed Bank Form 35 (2 copies)', 'Valid Financier No Objection Certificate (NOC)'],
  },
  {
    key: 'accident',
    title: 'Accident, flood, or fire damaged vehicle',
    desc: 'Vehicle is non-running or declared insurance total loss.',
    guidance:
      'Eligible with winch/flatbed extraction. Ensure chassis number is legible and bring insurance total-loss consent if a claim was settled.',
    extraDocs: ['Insurance Surveyor Total-Loss Consent (if claim filed)', 'Police Panchnama Copy (if third-party case)'],
  },
  {
    key: 'missingParts',
    title: 'Missing wheels, battery, or engine parts',
    desc: 'Vehicle has been parked long-term or partially stripped.',
    guidance:
      'Eligible as long as the vehicle frame has an intact, readable chassis number matching Vahan records. Final scrap value reflects remaining metal weight.',
    extraDocs: ['Clear photo of stamped chassis number & front/rear views via WhatsApp'],
  },
  {
    key: 'companyOrDeceased',
    title: 'Registered to a company, trust, or deceased owner',
    desc: 'Vehicle is not in an individual living owner’s name.',
    guidance:
      'Fully eligible with standard institutional resolution or legal heir declaration. Our compliance desk shares ready-to-print draft formats.',
    extraDocs: [
      'Company/Trust: Board or Trustee Resolution + GST/PAN + Signatory Aadhaar',
      'Deceased Owner: Death Certificate + Legal Heir Affidavit + Heir KYC',
    ],
  },
];

export function DocumentsAndEligibilityPage({ lang = 'en' }: { lang?: Lang }) {
  const prefix = lang === 'gu' ? '/gu' : '';
  const [selectedCases, setSelectedCases] = useState<EdgeCaseKey[]>([]);
  const [phoneInput, setPhoneInput] = useState('');
  const [callbackSubmitted, setCallbackSubmitted] = useState(false);

  const toggleCase = (key: EdgeCaseKey) => {
    setSelectedCases((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const activeItems = EDGE_CASES.filter((c) => selectedCases.includes(c.key));

  const whatsappSummary = buildGeneralWhatsAppUrl(
    `Hello Movish Recycling LLP, I ran the Document & Eligibility Checker. My vehicle situation: ${
      activeItems.length > 0 ? activeItems.map((i) => i.title).join('; ') : 'Standard personal vehicle with RC'
    }. Please confirm my documents & pickup eligibility.`
  );

  const handleCallbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[6-9]\d{9}$/.test(phoneInput.replace(/\D/g, ''))) return;
    setCallbackSubmitted(true);
    trackEvent({
      event: 'eligibility_check',
      language: lang,
      label: selectedCases.join(',') || 'standard',
    });
  };

  const breadcrumbs = [
    { name: 'Home', path: `${prefix}/` },
    { name: 'Documents & Eligibility', path: `${prefix}/documents-required/` },
  ];

  return (
    <Layout lang={lang}>
      <SEOHead
        lang={lang}
        title="Documents Required to Scrap a Vehicle in Gujarat | Movish"
        description="Check vehicle scrapping eligibility for lost RC, active bank loan, accident damage, or missing parts in Gujarat. Complete document checklist for RVSF RC cancellation."
        breadcrumbs={breadcrumbs}
      />

      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 space-y-10">
        <div>
          <Breadcrumbs items={breadcrumbs} />
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
            {lang === 'gu'
              ? 'વાહન સ્ક્રેપિંગ માટે જરૂરી દસ્તાવેજો અને પાત્રતા ચેકર'
              : 'Documents required & vehicle scrapping eligibility checker'}
          </h1>
          <p className="text-base text-[#475569] mt-2 max-w-3xl">
            Unlike scrap yards that turn away complicated paperwork, our compliance team resolves lost RCs, legacy bank hypothecation, accident damage, and company/heir transfers before pickup.
          </p>
        </div>

        {/* Interactive Eligibility Checker */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-4">
            <h2 className="text-lg font-bold text-[#0F172A]">
              01. Tick any situation that applies to your vehicle
            </h2>
            <p className="text-xs text-[#64748B]">
              Leave all unchecked if you have the original RC with no active loan.
            </p>

            <div className="space-y-2.5 pt-1">
              {EDGE_CASES.map((item) => {
                const checked = selectedCases.includes(item.key);
                return (
                  <label
                    key={item.key}
                    className={`flex items-start gap-3 p-4 rounded-lg border cursor-pointer transition-colors ${
                      checked
                        ? 'border-[#1B3B73] bg-[#EFF4FA]/70'
                        : 'border-[#E2E8F0] hover:border-[#CBD5E1] bg-white'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleCase(item.key)}
                      className="mt-1 h-4 w-4 accent-[#1B3B73]"
                    />
                    <div>
                      <p className="text-sm font-semibold text-[#0F172A]">{item.title}</p>
                      <p className="text-xs text-[#475569] mt-0.5">{item.desc}</p>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Dynamic Eligibility Result Panel */}
          <div className="lg:col-span-5 bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-5">
            <div className="flex items-start gap-2.5">
              {activeItems.length === 0 ? (
                <CheckCircle2 className="w-5 h-5 text-[#1B3B73] shrink-0 mt-0.5" />
              ) : (
                <AlertTriangle className="w-5 h-5 text-[#B45309] shrink-0 mt-0.5" />
              )}
              <div>
                <h2 className="text-base font-bold text-[#0F172A]">
                  {activeItems.length === 0
                    ? 'Standard Fast-Track Eligible'
                    : `Eligible with ${activeItems.length} additional clearance step${activeItems.length > 1 ? 's' : ''}`}
                </h2>
                <p className="text-xs text-[#475569] mt-1">
                  {activeItems.length === 0
                    ? 'Your vehicle qualifies for same-day Ahmedabad pickup and direct Vahan CoD issuance.'
                    : 'Your vehicle can still be legally scrapped at Movish Recycling LLP. Keep these case-specific documents ready:'}
                </p>
              </div>
            </div>

            {/* Always-Required Base Docs */}
            <div className="p-4 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] space-y-2 text-xs">
              <p className="font-bold text-[#0F172A]">Core Documents (All Vehicles)</p>
              <ul className="list-disc pl-4 space-y-1 text-[#334155]">
                <li>Owner PAN Card & Aadhaar Card</li>
                <li>Cancelled cheque or bank passbook (matching registered owner)</li>
                {!selectedCases.includes('lostRc') && <li>Original Registration Certificate (RC)</li>}
              </ul>
            </div>

            {/* Case-specific guidance */}
            {activeItems.length > 0 && (
              <div className="space-y-3">
                {activeItems.map((item) => (
                  <div
                    key={item.key}
                    className="p-3.5 rounded-lg border border-amber-200 bg-amber-50/50 text-xs space-y-1.5"
                  >
                    <p className="font-bold text-[#0F172A]">{item.title}</p>
                    <p className="text-[#334155] leading-relaxed">{item.guidance}</p>
                    <ul className="list-disc pl-4 text-[#1E293B] font-medium space-y-0.5">
                      {item.extraDocs.map((d) => (
                        <li key={d}>{d}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}

            {/* Turn edge case into immediate lead */}
            <div className="pt-3 border-t border-[#E2E8F0] space-y-3">
              {!callbackSubmitted ? (
                <form onSubmit={handleCallbackSubmit} className="space-y-2">
                  <label htmlFor="elig-phone" className="block text-xs font-semibold text-[#1E293B]">
                    Want our RTO desk to check your Vahan status & send affidavit templates?
                  </label>
                  <div className="flex gap-2">
                    <input
                      id="elig-phone"
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      required
                      value={phoneInput}
                      onChange={(e) => setPhoneInput(e.target.value.replace(/\D/g, '').slice(0, 10))}
                      placeholder="10-digit mobile"
                      className="flex-1 px-3 py-2 text-sm font-mono border border-[#CBD5E1] rounded-lg focus:outline-none focus:border-[#1B3B73]"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 text-xs font-semibold text-white bg-[#1B3B73] rounded-full hover:bg-[#132B54] whitespace-nowrap shrink-0"
                    >
                      Request Call
                    </button>
                  </div>
                </form>
              ) : (
                <p className="text-xs font-semibold text-[#1B3B73] bg-[#EFF4FA] p-3 rounded-lg border border-[#1B3B73]/25">
                  Request received. Our Gujarat RTO compliance desk will call you within 10 minutes with your document checklist.
                </p>
              )}

              <div className="grid grid-cols-2 gap-2">
                <a
                  href={whatsappSummary}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent({ event: 'whatsapp_click', language: lang, label: 'eligibility_checker' })}
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 text-xs font-semibold text-[#1B3B73] bg-[#EFF4FA] border border-[#1B3B73]/25 rounded-lg"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  Send on WhatsApp
                </a>
                <a
                  href={`tel:${SITE_CONFIG.phoneRaw}`}
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 text-xs font-semibold text-[#0F172A] bg-slate-100 rounded-lg"
                >
                  <Phone className="w-3.5 h-3.5" />
                  Call RTO Desk
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="bg-[#0F172A] text-white rounded-xl p-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold">Ready to see your indicative scrap value?</h2>
            <p className="text-xs text-slate-300 mt-1">
              Get your 3-line scrap breakdown and Gujarat new-vehicle road-tax rebate in 60 seconds.
            </p>
          </div>
          <Link
            to={`${prefix}/get-scrap-value/`}
            className="px-5 py-2.5 text-sm font-semibold bg-[#1B3B73] text-white rounded-lg hover:bg-[#132B54] whitespace-nowrap"
          >
            Calculate Scrap Value
          </Link>
        </div>
      </section>
    </Layout>
  );
}
