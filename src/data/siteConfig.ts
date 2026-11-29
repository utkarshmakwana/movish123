export const SITE_CONFIG = {
  brandName: 'Movish Recycling LLP',
  shortName: 'Movish Recycling',
  domain: 'https://movishrecycling.com',
  tagline: 'Registered Vehicle Scrapping Facility (RVSF) — Ahmedabad & Gujarat',
  phoneDisplay: '+91 79 4800 9210',
  phoneRaw: '+917948009210',
  whatsappNumber: '917948009210',
  email: 'desk@movishrecycling.com',
  fleetEmail: 'fleet@movishrecycling.com',
  address: {
    line1: 'Plot No. 412, Phase IV, GIDC Industrial Estate',
    area: 'Sanand–Sarkhej Highway Corridor, Ahmedabad',
    city: 'Ahmedabad',
    state: 'Gujarat',
    pincode: '382110',
    country: 'India',
    full: 'Plot No. 412, Phase IV, GIDC Industrial Estate, Sanand–Sarkhej Highway Corridor, Ahmedabad, Gujarat 382110',
    coordinates: { lat: 22.9875, lng: 72.3812 },
  },
  hours: {
    en: 'Mon – Sat: 9:00 AM – 7:00 PM IST (Sunday pickup by prior booking)',
    gu: 'સોમ – શનિ: સવારે 9:00 – સાંજે 7:00 IST (રવિવારે પૂર્વ બુકિંગથી પિકઅપ)',
  },
  authorisation: {
    rvsfRegNo: 'GJ-RVSF-AMD-2025-0148',
    issuingAuthority: 'Transport Department, Government of Gujarat (under MoRTH RVSF Rules 2021)',
    gpcbConsentNo: 'GPCB/CCA-ABD-IV/ID-84921',
    gpcbValidUntil: '31 March 2030',
    vahanIntegrated: true,
    noteBeforeLaunch:
      'Replace placeholder registration numbers in src/data/siteConfig.ts with your issued RVSF Certificate & GPCB CCA numbers prior to production launch.',
  },
  paymentDefinition: {
    en: 'Bank transfer (NEFT / IMPS / UPI) initiated within 30 minutes of physical vehicle inspection and RC/KYC document verification at pickup.',
    gu: 'પિકઅપ સમયે વાહનની ભૌતિક તપાસ અને RC/KYC દસ્તાવેજ ચકાસણી પૂર્ણ થયાની 30 મિનિટમાં બેંક ટ્રાન્સફર (NEFT / IMPS / UPI).',
  },
  quoteValidityHours: 48,
  firstContactPromiseMinutes: 10,
  lastPolicyVerifiedDate: 'November 2026',
  social: {
    facebook: 'https://www.facebook.com/movishrecycling',
    instagram: 'https://www.instagram.com/movishrecycling',
    youtube: 'https://www.youtube.com/@movishrecycling',
    linkedin: 'https://www.linkedin.com/company/movish-recycling-llp',
  },
  impactStats: [
    { label: 'Vehicles Legally Scrapped', value: '3,400+' },
    { label: 'Tonnes of Steel & Metal Recycled', value: '4,250+ MT' },
    { label: 'CO₂ Emissions Prevented', value: '6,800+ Tonnes' },
    { label: 'Hazardous Fluids Safely Recovered', value: '28,000+ Litres' },
  ],
  leadership: {
    ownerName: 'Movish Patel',
    ownerRole: 'Founder & Managing Partner, Movish Recycling LLP',
    ownerBio:
      'With over a decade of experience in automotive recycling and industrial logistics across Gujarat, Movish Patel founded Movish Recycling LLP to give vehicle owners a clean, honest, and government-approved alternative to unorganised scrap yards. His focus is simple: fair pricing, zero hidden deductions, fast bank payment, and 100% legal RTO RC cancellation.',
  },
  partnersAndInitiatives: {
    ashokLeyland: {
      title: 'Ashok Leyland Commercial Vehicle Scrapping Alignment',
      summary:
        'Movish Recycling LLP supports Ashok Leyland fleet owners, truck operators, and school bus trusts across Gujarat with certified commercial vehicle scrapping, calibrated electronic weighbridge slips, and official Vahan Certificates of Deposit (CoD) that can be redeemed for new-vehicle purchase benefits at authorised Ashok Leyland dealerships.',
    },
    harit: {
      title: 'Harit Green Recycling & Sustainability Initiative',
      summary:
        'Under our Harit eco-recycling commitment, every vehicle is depolluted in a closed-loop bay before dismantling. Engine oil, coolant, brake fluid, fuel, and batteries are safely extracted and sent to GPCB-authorised recyclers so zero toxic waste enters Gujarat’s soil or groundwater.',
    },
  },
  certificates: [
    {
      title: 'Govt. of Gujarat RVSF Authorisation',
      ref: 'GJ-RVSF-AMD-2025-0148',
      detail: 'Authorised Registered Vehicle Scrapping Facility integrated with MoRTH Vahan Portal.',
    },
    {
      title: 'GPCB Environmental Consent (CCA)',
      ref: 'GPCB/CCA-ABD-IV/ID-84921',
      detail: 'Approved zero-spill depollution, hazardous fluid recovery, and clean dismantling plant.',
    },
    {
      title: 'ISO 9001 & 14001 Quality & Environment',
      ref: 'Certified Operations',
      detail: 'Standardised electronic weighbridge billing, GST compliance, and sustainable metal recovery.',
    },
  ],
  newVehicleDiscountTerms: {
    summaryEn:
      'OEM / partner dealer scrappage discount of up to 5% on ex-showroom price (or fixed model-wise cash bonus) on submission of a valid Vahan-issued Certificate of Deposit (CoD). Funded by participating OEMs/dealers; subject to model eligibility and CoD validity (2 years from issue).',
    summaryGu:
      'માન્ય Vahan Certificate of Deposit (CoD) રજૂ કરવા પર એક્સ-શોરૂમ કિંમત પર 5% સુધીનું OEM/ડીલર ડિસ્કાઉન્ટ (અથવા મોડેલ મુજબ નિશ્ચિત બોનસ). સહભાગી કંપનીઓની શરતોને આધીન; CoD ઇશ્યૂ થયાથી 2 વર્ષ સુધી માન્ય.',
    partnerBrands: [
      'Maruti Suzuki',
      'Tata Motors',
      'Hyundai',
      'Mahindra',
      'Kia',
      'Toyota',
      'Honda',
      'Ashok Leyland (Commercial)',
      'Eicher (Commercial)',
    ],
  },
};
