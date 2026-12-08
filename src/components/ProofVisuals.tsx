import { useNavigate } from 'react-router-dom';
import { GUJARAT_CITIES } from '../data/cities';
import { SITE_CONFIG } from '../data/siteConfig';
import { FACILITY_MEDIA } from '../data/media';

/**
 * Authentic Paper Specimen — Certificate of Deposit (Form 2)
 */
export function SampleCoDDocument() {
  return (
    <div className="bg-[#F8FAFC] border border-[#CBD5E1] p-6 sm:p-7 relative">
      <div className="flex items-start justify-between gap-4 pb-4 border-b-2 border-[#0F172A]">
        <div>
          <p className="text-[11px] font-mono tracking-wider text-[#475569]">
            MINISTRY OF ROAD TRANSPORT & HIGHWAYS · VAHAN RVSF PORTAL
          </p>
          <h3 className="text-lg font-extrabold text-[#0F172A] mt-1 font-display">
            Certificate of Deposit (Form 2)
          </h3>
        </div>
        <span className="text-[11px] font-mono font-semibold text-[#D62828] border border-[#D62828]/50 px-2 py-0.5 shrink-0">
          REDACTED SPECIMEN
        </span>
      </div>

      <dl className="mt-4 divide-y divide-[#E2E8F0] text-xs">
        <div className="py-2.5 flex justify-between gap-4">
          <dt className="text-[#475569]">CoD Reference Number</dt>
          <dd className="font-mono font-semibold text-[#0F172A]">
            GJ-COD-2026-<span className="blur-[3.5px] select-none">8849201</span>
          </dd>
        </div>
        <div className="py-2.5 flex justify-between gap-4">
          <dt className="text-[#475569]">Authorised RVSF Code</dt>
          <dd className="font-mono font-semibold text-[#1B3B73]">
            {SITE_CONFIG.authorisation.rvsfRegNo}
          </dd>
        </div>
        <div className="py-2.5 flex justify-between gap-4">
          <dt className="text-[#475569]">Registered Owner & Reg. No.</dt>
          <dd className="font-mono font-semibold text-[#0F172A]">
            <span className="blur-[3.5px] select-none">R. M. PATEL · GJ-01-KL-4920</span>
          </dd>
        </div>
        <div className="py-2.5 flex justify-between gap-4">
          <dt className="text-[#475569]">Archived Chassis Number</dt>
          <dd className="font-mono font-semibold text-[#0F172A]">
            MA3EHKD1S00<span className="blur-[3.5px] select-none">748291</span>
          </dd>
        </div>
        <div className="py-2.5 flex justify-between gap-4">
          <dt className="text-[#475569]">Validity & Tradability</dt>
          <dd className="font-medium text-[#0F172A]">2 Years · Tradable on Vahan DigiELV</dd>
        </div>
      </dl>

      <div className="mt-5 pt-4 border-t border-[#E2E8F0] flex items-center justify-between gap-4 text-xs text-[#475569]">
        <p className="leading-relaxed">
          Customer identifiers redacted for privacy. Original PDF & Vahan SMS issued within 24–48 hours of vehicle handover.
        </p>
        <svg
          width="54"
          height="54"
          viewBox="0 0 52 52"
          aria-label="Sample Vahan QR verification matrix"
          className="shrink-0 text-[#0F172A] border border-[#CBD5E1] bg-white p-1"
        >
          <rect x="4" y="4" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" />
          <rect x="8" y="8" width="6" height="6" fill="currentColor" />
          <rect x="34" y="4" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" />
          <rect x="38" y="8" width="6" height="6" fill="currentColor" />
          <rect x="4" y="34" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" />
          <rect x="8" y="38" width="6" height="6" fill="currentColor" />
          <rect x="23" y="23" width="6" height="6" fill="#1B3B73" />
          <rect x="34" y="24" width="5" height="5" fill="currentColor" />
          <rect x="24" y="36" width="8" height="4" fill="currentColor" />
          <rect x="38" y="35" width="8" height="8" fill="currentColor" />
        </svg>
      </div>
    </div>
  );
}

/**
 * Interactive Gujarat RVSF Service Coverage Map
 */
export function GujaratCoverageMap({ activeCitySlug, lang = 'en' }: { activeCitySlug?: string; lang?: 'en' | 'gu' }) {
  const navigate = useNavigate();
  const prefix = lang === 'gu' ? '/gu' : '';
  const mapCities = GUJARAT_CITIES.filter((c) => c.tier <= 3);

  return (
    <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-sm">
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 mb-4 border-b border-[#E2E8F0]">
        <div>
          <h3 className="text-lg font-bold text-[#0F172A] font-display">Gujarat Service Network</h3>
          <p className="text-sm text-[#475569]">Click any city to view local service details</p>
        </div>
        <div className="flex items-center gap-4 text-xs font-semibold text-[#334155]">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#1B3B73] inline-block" /> Hub Center
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#0F172A] inline-block" /> Collection Center
          </span>
        </div>
      </div>

      <svg
        viewBox="0 0 320 330"
        className="w-full h-auto max-h-[340px] bg-[#F8FAFC]"
        role="img"
        aria-label="Map of Gujarat cities served by Movish Recycling LLP Ahmedabad RVSF"
      >
        <path
          d="M42 125 L82 95 L138 96 L172 62 L222 58 L266 95 L278 158 L262 214 L256 308 L230 306 L220 245 L198 205 L182 238 L128 258 L78 228 L52 184 L88 164 L44 150 Z"
          fill="#FFFFFF"
          stroke="#CBD5E1"
          strokeWidth="1.5"
        />

        {mapCities
          .filter((c) => c.slug !== 'ahmedabad')
          .map((c) => (
            <line
              key={`line-${c.slug}`}
              x1={205}
              y1={158}
              x2={c.mapCoords.x}
              y2={c.mapCoords.y}
              stroke="#E2E8F0"
              strokeWidth={c.tier <= 2 ? 1.4 : 0.9}
              strokeDasharray={c.tier === 3 ? '3 3' : undefined}
            />
          ))}

        {mapCities.map((city) => {
          const isHub = city.slug === 'ahmedabad';
          const isActive = city.slug === activeCitySlug;
          const fill = isHub || city.tier === 1 ? '#1B3B73' : city.tier === 2 ? '#0F172A' : '#737269';
          return (
            <g
              key={city.slug}
              className="cursor-pointer"
              onClick={() => navigate(`${prefix}/vehicle-scrapping/${city.slug}/`)}
            >
              {(isHub || isActive) && (
                <circle
                  cx={city.mapCoords.x}
                  cy={city.mapCoords.y}
                  r={isHub ? 11 : 9}
                  fill="#1B3B73"
                  fillOpacity="0.16"
                />
              )}
              <circle
                cx={city.mapCoords.x}
                cy={city.mapCoords.y}
                r={isHub ? 5.5 : city.tier === 2 ? 4.5 : 3.5}
                fill={isActive ? '#D62828' : fill}
                stroke="#FFFFFF"
                strokeWidth="1.5"
              />
              {(isHub || city.tier === 2 || isActive || ['gandhinagar', 'morbi', 'gandhidham', 'bhavnagar', 'vapi', 'palanpur'].includes(city.slug)) && (
                <text
                  x={city.mapCoords.x + (city.slug === 'sanand' ? -38 : 7)}
                  y={city.mapCoords.y + 3}
                  fontSize={isHub ? '10' : '8.5'}
                  fontWeight={isHub || isActive ? '700' : '500'}
                  fill="#0F172A"
                  fontFamily="DM Sans, sans-serif"
                >
                  {city.nameEn}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/**
 * Facility Depollution & 4-Bay Architecture Band backed by real documentary photography
 */
export function RvsfFacilitySchematic() {
  const bays = [
    { num: '01', name: 'Electronic Weighbridge & Intake', detail: 'Calibrated digital tare weight slip + Vahan RC & chassis verification.' },
    { num: '02', name: 'Zero-Spill Depollution Bay', detail: 'Closed-loop draining of oil, coolant, brake fluid, fuel & CNG/EV battery isolation.' },
    { num: '03', name: 'Controlled Dismantling & Baling', detail: 'Stamped chassis number cut-out preserved for 6 months per MoRTH RVSF Rules.' },
    { num: '04', name: 'Vahan CoD & CVS Issuance', detail: 'Direct digital RTO RC cancellation & bank transfer within 30 mins of inspection.' },
  ];

  return (
    <div className="bg-[#0F172A] text-white border border-[#1E293B] grid grid-cols-1 lg:grid-cols-12">
      <figure className="lg:col-span-5 relative min-h-[260px] bg-[#222320]">
        <img
          src={FACILITY_MEDIA.depollutionBay.src}
          alt={FACILITY_MEDIA.depollutionBay.alt}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
        <figcaption className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-5 py-3 text-xs text-[#E4E2DA]">
          {FACILITY_MEDIA.depollutionBay.caption}
        </figcaption>
      </figure>

      <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center">
        <p className="text-xs font-mono text-[#93C5FD]">AHMEDABAD RVSF · SANAND–SARKHEJ CORRIDOR</p>
        <h3 className="text-2xl font-extrabold mt-1.5 font-display tracking-tight">
          Four-bay GPCB & MoRTH compliant recycling line
        </h3>

        <div className="mt-6 divide-y divide-white/15 border-t border-white/15">
          {bays.map((b) => (
            <div key={b.num} className="py-3.5 grid grid-cols-12 gap-3 items-baseline">
              <span className="col-span-2 sm:col-span-1 text-xs font-mono text-[#93C5FD] font-semibold">
                {b.num}
              </span>
              <h4 className="col-span-10 sm:col-span-5 text-sm font-bold text-white">{b.name}</h4>
              <p className="col-span-12 sm:col-span-6 text-xs text-[#B5B3AA] leading-relaxed">
                {b.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
