import { useNavigate } from 'react-router-dom';
import { GUJARAT_CITIES } from '../data/cities';
import { SITE_CONFIG } from '../data/siteConfig';
import { FACILITY_MEDIA } from '../data/media';

/**
 * Authentic Paper Specimen — Certificate of Deposit (Form 2)
 */
export function SampleCoDDocument() {
  return (
    <div className="bg-[#FAF9F5] border border-[#C8C5BA] p-6 sm:p-7 relative">
      <div className="flex items-start justify-between gap-4 pb-4 border-b-2 border-[#151614]">
        <div>
          <p className="text-[11px] font-mono tracking-wider text-[#52524B]">
            MINISTRY OF ROAD TRANSPORT & HIGHWAYS · VAHAN RVSF PORTAL
          </p>
          <h3 className="text-lg font-extrabold text-[#151614] mt-1 font-display">
            Certificate of Deposit (Form 2)
          </h3>
        </div>
        <span className="text-[11px] font-mono font-semibold text-[#A85412] border border-[#A85412]/50 px-2 py-0.5 shrink-0">
          REDACTED SPECIMEN
        </span>
      </div>

      <dl className="mt-4 divide-y divide-[#E2DFD5] text-xs">
        <div className="py-2.5 flex justify-between gap-4">
          <dt className="text-[#52524B]">CoD Reference Number</dt>
          <dd className="font-mono font-semibold text-[#151614]">
            GJ-COD-2026-<span className="blur-[3.5px] select-none">8849201</span>
          </dd>
        </div>
        <div className="py-2.5 flex justify-between gap-4">
          <dt className="text-[#52524B]">Authorised RVSF Code</dt>
          <dd className="font-mono font-semibold text-[#145A38]">
            {SITE_CONFIG.authorisation.rvsfRegNo}
          </dd>
        </div>
        <div className="py-2.5 flex justify-between gap-4">
          <dt className="text-[#52524B]">Registered Owner & Reg. No.</dt>
          <dd className="font-mono font-semibold text-[#151614]">
            <span className="blur-[3.5px] select-none">R. M. PATEL · GJ-01-KL-4920</span>
          </dd>
        </div>
        <div className="py-2.5 flex justify-between gap-4">
          <dt className="text-[#52524B]">Archived Chassis Number</dt>
          <dd className="font-mono font-semibold text-[#151614]">
            MA3EHKD1S00<span className="blur-[3.5px] select-none">748291</span>
          </dd>
        </div>
        <div className="py-2.5 flex justify-between gap-4">
          <dt className="text-[#52524B]">Validity & Tradability</dt>
          <dd className="font-medium text-[#151614]">2 Years · Tradable on Vahan DigiELV</dd>
        </div>
      </dl>

      <div className="mt-5 pt-4 border-t border-[#DAD8CF] flex items-center justify-between gap-4 text-xs text-[#52524B]">
        <p className="leading-relaxed">
          Customer identifiers redacted for privacy. Original PDF & Vahan SMS issued within 24–48 hours of vehicle handover.
        </p>
        <svg
          width="54"
          height="54"
          viewBox="0 0 52 52"
          aria-label="Sample Vahan QR verification matrix"
          className="shrink-0 text-[#151614] border border-[#C8C5BA] bg-white p-1"
        >
          <rect x="4" y="4" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" />
          <rect x="8" y="8" width="6" height="6" fill="currentColor" />
          <rect x="34" y="4" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" />
          <rect x="38" y="8" width="6" height="6" fill="currentColor" />
          <rect x="4" y="34" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" />
          <rect x="8" y="38" width="6" height="6" fill="currentColor" />
          <rect x="23" y="23" width="6" height="6" fill="#145A38" />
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
    <div className="bg-white border border-[#DAD8CF] p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 mb-3 border-b border-[#ECEAE2]">
        <div>
          <h3 className="text-sm font-bold text-[#151614] font-display">Gujarat Dispatch Network</h3>
          <p className="text-xs text-[#52524B]">Select a city marker to open local RTO & pickup details</p>
        </div>
        <div className="flex items-center gap-3 text-[11px] font-mono text-[#52524B]">
          <span className="inline-flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-[#145A38] inline-block" /> Tier 1
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-[#151614] inline-block" /> Tier 2
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-[#8A887E] inline-block" /> Tier 3
          </span>
        </div>
      </div>

      <svg
        viewBox="0 0 320 330"
        className="w-full h-auto max-h-[340px] bg-[#F4F3EE]"
        role="img"
        aria-label="Map of Gujarat cities served by Movish Recycling LLP Ahmedabad RVSF"
      >
        <path
          d="M42 125 L82 95 L138 96 L172 62 L222 58 L266 95 L278 158 L262 214 L256 308 L230 306 L220 245 L198 205 L182 238 L128 258 L78 228 L52 184 L88 164 L44 150 Z"
          fill="#FFFFFF"
          stroke="#C8C5BA"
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
              stroke="#DAD8CF"
              strokeWidth={c.tier <= 2 ? 1.4 : 0.9}
              strokeDasharray={c.tier === 3 ? '3 3' : undefined}
            />
          ))}

        {mapCities.map((city) => {
          const isHub = city.slug === 'ahmedabad';
          const isActive = city.slug === activeCitySlug;
          const fill = isHub || city.tier === 1 ? '#145A38' : city.tier === 2 ? '#151614' : '#737269';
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
                  fill="#145A38"
                  fillOpacity="0.16"
                />
              )}
              <circle
                cx={city.mapCoords.x}
                cy={city.mapCoords.y}
                r={isHub ? 5.5 : city.tier === 2 ? 4.5 : 3.5}
                fill={isActive ? '#A85412' : fill}
                stroke="#FFFFFF"
                strokeWidth="1.5"
              />
              {(isHub || city.tier === 2 || isActive || ['gandhinagar', 'morbi', 'gandhidham', 'bhavnagar', 'vapi', 'palanpur'].includes(city.slug)) && (
                <text
                  x={city.mapCoords.x + (city.slug === 'sanand' ? -38 : 7)}
                  y={city.mapCoords.y + 3}
                  fontSize={isHub ? '10' : '8.5'}
                  fontWeight={isHub || isActive ? '700' : '500'}
                  fill="#151614"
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
    <div className="bg-[#151614] text-white border border-[#2A2B27] grid grid-cols-1 lg:grid-cols-12">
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
        <p className="text-xs font-mono text-[#5DC28C]">AHMEDABAD RVSF · SANAND–SARKHEJ CORRIDOR</p>
        <h3 className="text-2xl font-extrabold mt-1.5 font-display tracking-tight">
          Four-bay GPCB & MoRTH compliant recycling line
        </h3>

        <div className="mt-6 divide-y divide-white/15 border-t border-white/15">
          {bays.map((b) => (
            <div key={b.num} className="py-3.5 grid grid-cols-12 gap-3 items-baseline">
              <span className="col-span-2 sm:col-span-1 text-xs font-mono text-[#5DC28C] font-semibold">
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
