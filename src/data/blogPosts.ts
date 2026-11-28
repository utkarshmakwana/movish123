export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  publishedDate: string;
  lastVerified: string;
  readTime: string;
  excerpt: string;
  relatedVehicleSlug: string;
  relatedBenefitPath: string;
  workedExample: {
    title: string;
    rows: { label: string; value: string }[];
    totalLabel: string;
    totalValue: string;
  };
  sections: { heading: string; body: string[]; bullets?: string[] }[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'how-much-does-scrapping-15-year-old-car-pay-gujarat',
    title: 'How much does scrapping a 15-year-old car pay in Gujarat?',
    category: 'Pricing & Valuation',
    publishedDate: '18 November 2026',
    lastVerified: 'November 2026',
    readTime: '5 min read',
    excerpt:
      'A transparent breakdown of metal weight, usable parts, Gujarat road-tax rebate (up to 25%), and registration fee waiver on a 15-year-old petrol or diesel car.',
    relatedVehicleSlug: 'scrap-car',
    relatedBenefitPath: '/scrappage-benefits/',
    workedExample: {
      title: 'Worked Example: 2011 Maruti Swift VDi (Diesel, GJ-01 Ahmedabad, Running)',
      rows: [
        { label: 'Recoverable steel & aluminium (~770 kg @ ₹26/kg)', value: '₹20,020' },
        { label: 'Usable drivetrain, battery & alloy/component credit', value: '₹10,400' },
        { label: 'Condition / pickup deductions (Ahmedabad Tier-1)', value: '₹0' },
        { label: 'Indicative Direct Scrap Payout', value: '₹28,500 – ₹32,800' },
        { label: 'Indicative Gujarat Road-Tax Rebate (25% on ₹10L new car)', value: '₹15,000' },
        { label: 'New Vehicle Registration Fee Waiver (MoRTH)', value: '₹5,000' },
        { label: 'Indicative OEM / Dealer CoD Discount (T&C apply)', value: '₹20,000 – ₹25,000' },
      ],
      totalLabel: 'Combined Indicative Value (Scrap + New Car Benefits)',
      totalValue: '₹68,500 – ₹77,800',
    },
    sections: [
      {
        heading: 'Why scrap value alone tells only half the story',
        body: [
          'Most Gujarat car owners call a local scrap dealer, hear a flat ₹20,000–₹25,000 quote, and assume that is all an old car is worth. At an authorised Registered Vehicle Scrapping Facility (RVSF), your total financial recovery has two distinct parts: the immediate bank payout for your car’s metal and usable assemblies, plus the government-backed Certificate of Deposit (CoD) incentives.',
          'When you factor in Gujarat’s road-tax rebate (up to 25% for non-transport vehicles), zero new registration fee, and partner OEM discounts, authorised scrapping frequently beats unorganised junkyards by ₹35,000 to ₹55,000.',
        ],
      },
      {
        heading: 'The three factors that move your car’s direct scrap payout',
        body: [
          'Instead of arbitrary bargaining at your doorstep, Movish Recycling LLP calculates indicative quotes from three transparent lines:',
        ],
        bullets: [
          'Recoverable metal weight: Typically 70–75% of kerb weight multiplied by the live Ahmedabad ferrous/non-ferrous automotive scrap index.',
          'Usable components: Intact diesel/petrol engine blocks, gearboxes, catalytic converters, battery, and CNG kits add measurable credit.',
          'Missing-part or towing deductions: Missing wheels, stripped engine heads, or severe structural collision damage lower the quote openly.',
        ],
      },
    ],
  },
  {
    slug: 'scrap-or-sell-old-car-ahmedabad-which-pays-more',
    title: 'Scrap or sell an old car in Ahmedabad: which pays more?',
    category: 'Decision Guide',
    publishedDate: '12 November 2026',
    lastVerified: 'November 2026',
    readTime: '6 min read',
    excerpt:
      'Compare used-car dealer offers, 15-year RTO fitness renewal costs in Gujarat, and total authorised RVSF scrappage value before deciding.',
    relatedVehicleSlug: 'scrap-car',
    relatedBenefitPath: '/scrap-sell-or-repair/',
    workedExample: {
      title: 'Worked Comparison: 2010 Petrol Hatchback in Ahmedabad (Needs ₹18,000 AC + Clutch Repair)',
      rows: [
        { label: 'Used dealer offer (as-is, transfer risk)', value: '₹42,000' },
        { label: 'If kept: 15-yr RTO Fitness + Green Tax + Insurance + Repairs', value: '-₹34,500 out of pocket' },
        { label: 'RVSF Direct Scrap Payout (indicative)', value: '₹24,000 – ₹28,000' },
        { label: 'RVSF CoD Benefits (Road-tax rebate + Reg waiver + OEM offer)', value: '₹35,000 – ₹45,000' },
      ],
      totalLabel: 'Net RVSF Advantage if Buying a New Car',
      totalValue: '+₹17,000 to +₹31,000 ahead of resale',
    },
    sections: [
      {
        heading: 'When selling makes sense vs when scrapping wins',
        body: [
          'If your 12–14 year old car is mechanically sound, has clean service history, and commands ₹1.2 lakh+ from a verified buyer who completes RTO Form 29/30 transfer immediately, selling usually yields more cash.',
          'However, once a car crosses 14–15 years, requires ₹15,000+ in mechanical repairs, or receives sub-₹65,000 used-dealer quotes, authorised scrapping almost always wins — especially if anyone in your family plans to purchase a new vehicle within the next 2 years using the Certificate of Deposit.',
        ],
      },
      {
        heading: 'The hidden legal cost of "delivery-note" resale',
        body: [
          'Every week, Ahmedabad owners receive e-challans or police notices for cars they sold years ago on an informal stamp-paper delivery note because the dealer never transferred the RC. Scrapping at an RVSF eliminates liability permanently through Vahan RC deregistration.',
        ],
      },
    ],
  },
  {
    slug: 'how-to-scrap-vehicle-lost-rc-or-active-loan',
    title: 'How to scrap a vehicle with a lost RC or an active loan',
    category: 'Documents & Compliance',
    publishedDate: '05 November 2026',
    lastVerified: 'November 2026',
    readTime: '5 min read',
    excerpt:
      'Step-by-step Gujarat RTO guidance for vehicles with missing RC cards, unpaid/uncleared hypothecation, or accident damage.',
    relatedVehicleSlug: 'scrap-car',
    relatedBenefitPath: '/documents-required/',
    workedExample: {
      title: 'Typical Resolution Timeline for Edge-Case Vehicles in Gujarat',
      rows: [
        { label: 'Lost RC (e-FIR / Police Non-Traceable + Parivahan DigiLocker print)', value: '2–3 days' },
        { label: 'Paid-off loan still showing on RC (Bank Form 35 + NOC)', value: '5–7 working days' },
        { label: 'Deceased owner vehicle (Death certificate + Legal heir affidavit)', value: '7–10 working days' },
        { label: 'Accident-damaged total loss (Insurance NOC / Police panchnama)', value: '3–5 working days' },
      ],
      totalLabel: 'Scrap Eligibility After Clearance',
      totalValue: '100% Legal Vahan Deregistration',
    },
    sections: [
      {
        heading: 'Scrapping when your physical RC is lost',
        body: [
          'A missing physical smart card does not trap your old car in your parking lot forever. File an online lost-document report via Gujarat Police Citizen Portal, download your Vahan / DigiLocker RC extract, and sign a standard notarised indemnity affidavit confirming ownership.',
          'Once Vahan verifies no theft/NCRB record or active hypothecation, our RVSF completes legal scrapping and RC deregistration.',
        ],
      },
      {
        heading: 'Clearing an old hypothecation or active loan',
        body: [
          'Vahan blocks RC cancellation if a bank or NBFC hypothecation is still active. If the loan is already repaid, request a fresh NOC and signed Form 35 from the lender. If an active balance remains, the loan must be foreclosed before the CoD can be issued.',
        ],
      },
    ],
  },
  {
    slug: 'what-is-certificate-of-deposit-how-to-use-dealership',
    title: 'What the Certificate of Deposit (CoD) is and how to use it at a dealership',
    category: 'Certificates & Benefits',
    publishedDate: '29 October 2026',
    lastVerified: 'November 2026',
    readTime: '4 min read',
    excerpt:
      'How Vahan generates your digital CoD, how long it remains valid, how to present it at a Gujarat showroom, and how CoD trading works.',
    relatedVehicleSlug: 'scrap-car',
    relatedBenefitPath: '/certificate-of-deposit/',
    workedExample: {
      title: 'CoD Validity & Redemption Checklist (MoRTH Rules)',
      rows: [
        { label: 'Issuing platform', value: 'Central MoRTH Vahan RVSF Portal' },
        { label: 'Issue turnaround after handover', value: '24 – 48 hours' },
        { label: 'Validity period', value: '2 years from date of issue' },
        { label: 'Transferable / tradable?', value: 'Yes, electronically via DigiELV' },
      ],
      totalLabel: 'Where to submit',
      totalValue: 'Any authorised OEM dealer & Gujarat RTO',
    },
    sections: [
      {
        heading: 'What the Certificate of Deposit actually proves',
        body: [
          'Issued digitally through the Ministry of Road Transport and Highways (MoRTH) Vahan portal immediately after your vehicle is accepted at an RVSF, the Certificate of Deposit (CoD) is your official voucher proving you legally retired an end-of-life vehicle.',
        ],
      },
      {
        heading: 'How to redeem your CoD at a Gujarat showroom',
        body: [
          'Before your new vehicle invoice and RTO tax payment are punched by the dealer, hand over your CoD reference number. The dealer enters the CoD code directly in the Vahan Dealer Registration screen, which automatically applies the zero registration fee waiver and Gujarat road-tax rebate, alongside any participating OEM scrappage bonus.',
        ],
      },
    ],
  },
  {
    slug: 'road-tax-rebate-on-scrapping-gujarat-how-it-works',
    title: 'Road-tax rebate on scrapping in Gujarat: how it works',
    category: 'Gujarat Policy',
    publishedDate: '22 October 2026',
    lastVerified: 'November 2026',
    readTime: '5 min read',
    excerpt:
      'Verified breakdown of Gujarat’s non-transport (up to 25%) and transport (up to 15%) motor vehicle tax concessions against a valid RVSF Certificate of Deposit.',
    relatedVehicleSlug: 'scrap-car',
    relatedBenefitPath: '/vehicle-scrapping-policy-gujarat/',
    workedExample: {
      title: 'Indicative Gujarat Road-Tax Savings by New Vehicle Price (Non-Transport @ 6% Base Tax)',
      rows: [
        { label: '₹1,10,000 Two-Wheeler (25% rebate on ~₹6,600 tax)', value: '₹1,650 + ₹1,500 reg waiver' },
        { label: '₹8,00,000 Hatchback / Compact SUV (25% on ~₹48,000 tax)', value: '₹12,000 + ₹5,000 reg waiver' },
        { label: '₹15,00,000 Mid-Size SUV (25% on ~₹90,000 tax)', value: '₹22,500 + ₹5,000 reg waiver' },
        { label: '₹24,00,000 Commercial Truck (15% transport rebate)', value: '₹21,600+ + ₹12,000 reg waiver' },
      ],
      totalLabel: 'Note on Policy Dates',
      totalValue: 'Last verified November 2026 · Subject to active Gujarat Transport Dept notification',
    },
    sections: [
      {
        heading: 'Who qualifies for the Gujarat motor vehicle tax rebate?',
        body: [
          'Under the MoRTH Voluntary Vehicle-Fleet Modernization Program (V-VMP) adopted by the Government of Gujarat, buyers presenting a valid RVSF-issued Certificate of Deposit at the time of registering a new vehicle receive up to 25% rebate on motor vehicle road tax for non-transport (personal) vehicles and up to 15% for transport (commercial) vehicles.',
        ],
      },
      {
        heading: 'Important verification note before purchasing',
        body: [
          'Always verify that your showroom enters the CoD number BEFORE generating the Vahan tax challan — road-tax rebates are applied at the moment of registration and cannot be claimed retroactively after the number plate is allotted.',
        ],
      },
    ],
  },
  {
    slug: 'scrapping-truck-or-school-bus-fitness-rules-fleet-checklist',
    title: 'Scrapping a truck or school bus in Gujarat: fitness rules & fleet checklist',
    category: 'Fleet & Commercial',
    publishedDate: '14 October 2026',
    lastVerified: 'November 2026',
    readTime: '6 min read',
    excerpt:
      'Automated Testing Station (ATS) fitness mandates, permit surrender steps, and how GIDC plants, transporters, and schools manage bulk vehicle retirement.',
    relatedVehicleSlug: 'scrap-truck',
    relatedBenefitPath: '/fleet-and-dealers/',
    workedExample: {
      title: 'Worked Example: 2009 6-Wheeler Steel Body Truck (4,900 kg tare, Ahmedabad GIDC)',
      rows: [
        { label: 'Recoverable steel tonnage (~3,920 kg @ ₹26.5/kg GIDC tier)', value: '₹1,03,880' },
        { label: 'Diesel engine, gearbox, axles & differential credit', value: '₹31,500' },
        { label: 'Indicative Direct Scrap Payout (Weighbridge verified)', value: '₹1,26,000 – ₹1,46,000' },
        { label: 'Commercial CoD Road-Tax Rebate (15%) + Reg Waiver + OEM Fleet Bonus', value: '₹85,000 – ₹1,15,000' },
      ],
      totalLabel: 'Combined Fleet Upgrade Value',
      totalValue: '₹2,11,000 – ₹2,61,000',
    },
    sections: [
      {
        heading: 'Why 15-year commercial fitness renewals rarely pay back',
        body: [
          'With Automated Testing Stations (ATS) enforcing strict brake, emission, and structural standards alongside multiplied fitness renewal fees after 15 years, operating aging BS-II/BS-III trucks and school buses exposes owners to sudden detention and maintenance spikes.',
        ],
      },
      {
        heading: 'Fleet & School Trust scrapping checklist',
        body: [
          'Keep these four documents ready to complete bulk commercial scrapping in a single visit:',
        ],
        bullets: [
          'Original RC & latest tax clearance / permit surrender acknowledgement.',
          'Board or Managing Trustee resolution authorising vehicle disposal on letterhead.',
          'Company/Trust PAN, GST (if applicable), and cancelled cheque for RTGS credit.',
          'Bank NOC (Form 35) for any legacy hypothecation still reflected on Vahan.',
        ],
      },
    ],
  },
  {
    slug: 'scrapping-accident-damaged-vehicle-documents-valuation',
    title: 'Scrapping an accident-damaged vehicle: documents and valuation',
    category: 'Special Cases',
    publishedDate: '06 October 2026',
    lastVerified: 'November 2026',
    readTime: '4 min read',
    excerpt:
      'How total-loss insurance settlements, police panchnama, chassis verification, and salvage deductions work for damaged vehicles in Gujarat.',
    relatedVehicleSlug: 'scrap-car',
    relatedBenefitPath: '/documents-required/',
    workedExample: {
      title: 'Valuation Impact on an Accident-Damaged Sedan (Ahmedabad)',
      rows: [
        { label: 'Base ferrous & aluminium metal weight (unchanged if body intact)', value: '₹19,500' },
        { label: 'Adjusted usable parts credit (front-end collision)', value: '₹3,600' },
        { label: 'Winch / crane extraction & non-recoverable assemblies', value: '-₹3,200' },
      ],
      totalLabel: 'Indicative Accident-Damaged Payout',
      totalValue: '₹18,500 – ₹21,500 + Full Vahan RC Cancellation',
    },
    sections: [
      {
        heading: 'Total-loss insurance vs direct owner scrapping',
        body: [
          'When an insurer declares a vehicle a Constructive Total Loss (CTL), NEVER sign a blank Form 29/30 handing the wrecked chassis to an unverified salvage bidder. Doing so risks your chassis number being cloned onto a stolen car.',
          'Instead, insist on RVSF scrapping with a Certificate of Vehicle Scrapping so the chassis identity is permanently retired on Vahan.',
        ],
      },
      {
        heading: 'Required paperwork for accident-hit vehicles',
        body: [
          'Along with the RC and owner KYC, keep the insurance surveyor’s Total Loss / Cancellation consent (if a claim was filed) and the local police panchnama copy if the vehicle was involved in a third-party incident.',
        ],
      },
    ],
  },
];

export function getBlogBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}
