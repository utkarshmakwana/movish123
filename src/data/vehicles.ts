import { VehicleCategoryId } from './rateCard';

export interface VehiclePageData {
  slug: string;
  categoryId: VehicleCategoryId;
  nameEn: string;
  nameGu: string;
  h1En: string;
  h1Gu: string;
  seoTitle: string;
  seoDescription: string;
  introEn: string;
  introGu: string;
  indicativeRange: string;
  pickupTimeline: string;
  roadTaxRebate: string;
  specialNotesTitle: string;
  specialNotes: string[];
  priceFactors: { factor: string; impact: string; example: string }[];
  documents: string[];
  timelineSteps: { step: string; duration: string; detail: string }[];
  topCities: string[];
  linkToFleet?: boolean;
  faqs: { q: string; a: string }[];
}

export const VEHICLE_PAGES: VehiclePageData[] = [
  {
    slug: 'scrap-car',
    categoryId: 'car',
    nameEn: 'Car & SUV Scrapping',
    nameGu: 'કાર અને SUV સ્ક્રેપિંગ',
    h1En: 'Scrap Your Old Car in Ahmedabad & Gujarat',
    h1Gu: 'અમદાવાદ અને ગુજરાતમાં જૂની કાર સ્ક્રેપ કરો',
    seoTitle: 'Scrap Old Car in Gujarat – Instant Car Scrap Value | Movish',
    seoDescription:
      'Get an instant scrap value estimate for your old car or SUV in Ahmedabad & Gujarat. Legal RTO RC cancellation, Certificate of Deposit & up to 25% road-tax rebate.',
    introEn:
      'Whether your petrol car has crossed 15 years, your diesel SUV failed fitness renewal, or a flood/accident vehicle is occupying parking space, Movish Recycling LLP dismantles your car at our authorised Ahmedabad RVSF with full Vahan RC deregistration.',
    introGu:
      'તમારી 15 વર્ષ જૂની પેટ્રોલ/ડીઝલ કાર હોય કે બંધ હાલતમાં પડેલી SUV, Movish Recycling LLP અધિકૃત અમદાવાદ RVSF માં Vahan RC રદ અને CoD સાથે સંપૂર્ણ કાયદેસર સ્ક્રેપિંગ પૂરું પાડે છે.',
    indicativeRange: '₹22,000 – ₹78,000+',
    pickupTimeline: 'Same-day in Ahmedabad · 24–48 hrs in major Gujarat cities',
    roadTaxRebate: 'Up to 25% Gujarat road-tax rebate on a new personal vehicle',
    specialNotesTitle: 'What makes authorised car scrapping different from local junkyards',
    specialNotes: [
      'Chassis number cut-out is preserved and uploaded to the MoRTH Vahan RVSF portal so the car can never be misused or linked to future challans.',
      'You receive both the Certificate of Deposit (CoD) for new-car tax/dealer benefits and the Certificate of Vehicle Scrapping (CVS) as legal proof.',
      'All fluids (engine oil, coolant, brake fluid, AC refrigerant) are depolluted under GPCB norms before shredding.',
    ],
    priceFactors: [
      { factor: 'Kerb weight & body class', impact: 'Primary driver (65–75% of payout)', example: 'Hatchback (~850 kg) vs Sedan (~1,100 kg) vs SUV (~1,650 kg)' },
      { factor: 'Fuel & engine assembly', impact: 'Higher recovery on diesel & alloy blocks', example: 'Diesel blocks & intact CNG kits add ₹1,800–₹4,500' },
      { factor: 'Condition & completeness', impact: 'Affects usable component credit', example: 'Missing battery, wheels, or catalytic converter reduces quote' },
      { factor: 'Pickup city & towing access', impact: 'Free in Tier-1 Ahmedabad region', example: 'Flatbed winching included for non-running basement/society cars' },
    ],
    documents: [
      'Original Registration Certificate (RC) — or police non-traceable report / Form 26 affidavit if lost',
      'Owner PAN Card and Aadhaar Card (or company GST + board resolution for corporate cars)',
      'Cancelled cheque or bank passbook copy for direct NEFT/IMPS/UPI payout',
      'Form 35 & Bank NOC (only if an active hypothecation/loan is printed on the RC)',
    ],
    timelineSteps: [
      { step: '01. Online estimate & RC photo check', duration: '10 minutes', detail: 'Receive indicative range with 3-line breakdown and share RC photos on WhatsApp.' },
      { step: '02. Doorstep inspection & payment', duration: 'Same day / 24 hrs', detail: 'Physical check at your doorstep; bank payment initiated within 30 minutes of verification.' },
      { step: '03. Certificate of Deposit (CoD)', duration: 'Within 24–48 hrs', detail: 'Digital CoD generated via Vahan portal and delivered on WhatsApp & email.' },
      { step: '04. RTO RC deregistration', duration: '5–10 working days', detail: 'Chassis plate archived and permanent RC cancellation completed with Gujarat RTO.' },
    ],
    topCities: ['ahmedabad', 'gandhinagar', 'vadodara', 'surat', 'rajkot', 'sanand'],
    faqs: [
      { q: 'How much scrap value does a 15-year-old car get in Gujarat?', a: 'Indicative scrap value typically ranges from ₹22,000–₹32,000 for small hatchbacks (Alto, WagonR), ₹30,000–₹45,000 for sedans (Swift Dzire, Honda City), and ₹48,000–₹78,000+ for heavier SUVs (Innova, Scorpio), depending on steel rates and completeness.' },
      { q: 'Do I have to visit the RTO in Ahmedabad or my city to cancel the RC?', a: 'No. As an authorised RVSF integrated with Vahan, Movish Recycling LLP files the scrapping record and Certificate of Vehicle Scrapping directly so your RC is permanently deregistered without agent visits.' },
      { q: 'When is the scrap payment transferred?', a: 'We initiate NEFT, IMPS, or UPI transfer directly to the registered owner’s bank account within 30 minutes of physical vehicle inspection and RC/KYC document verification at pickup.' },
      { q: 'Can I sell or transfer my Certificate of Deposit (CoD) if I am not buying a new car?', a: 'Yes. Under MoRTH RVSF rules, a Vahan Certificate of Deposit is tradable electronically on the DigiELV / Vahan marketplace once issued.' },
      { q: 'What if my car has been parked for years and does not start?', a: 'We dispatch a hydraulic flatbed or wheel-lift tow truck equipped with winches to remove non-running cars safely from residential societies, bungalows, or garages.' },
      { q: 'Can I scrap a car registered in another state (e.g., MH, DL, RJ) in Gujarat?', a: 'Yes, under India’s One Nation One Scrapping Policy, vehicles registered in any Indian state can be scrapped at our Gujarat RVSF after Vahan NCRB/hypothecation clearance.' },
    ],
  },
  {
    slug: 'scrap-bike-scooter',
    categoryId: 'two-wheeler',
    nameEn: 'Two-Wheeler & Scooter Scrapping',
    nameGu: 'બાઇક અને સ્કૂટર સ્ક્રેપિંગ',
    h1En: 'Scrap Old Bike or Scooter in Ahmedabad & Gujarat',
    h1Gu: 'અમદાવાદ અને ગુજરાતમાં જૂની બાઇક કે સ્કૂટર સ્ક્રેપ કરો',
    seoTitle: 'Scrap Bike & Scooter in Gujarat – RVSF Value | Movish',
    seoDescription:
      'Scrap your old motorcycle or scooter legally in Ahmedabad & Gujarat. Doorstep pickup, instant bank payment after inspection, RC cancellation & CoD certificate.',
    introEn:
      'Old two-wheelers left in apartment basements attract society notices, rust, and continued legal liability if sold without RC transfer. Scrap your bike or scooter cleanly with Vahan deregistration and verified bank payout.',
    introGu:
      'સોસાયટી પાર્કિંગમાં પડેલી જૂની બાઇક કે સ્કૂટર કાયદેસર Vahan RC રદ અને બેંક પેમેન્ટ સાથે Movish Recycling LLP માં સ્ક્રેપ કરાવો.',
    indicativeRange: '₹2,400 – ₹7,500',
    pickupTimeline: 'Same-day / next-day clubbed pickup in Ahmedabad & Gandhinagar',
    roadTaxRebate: 'Up to 25% Gujarat road-tax rebate on a new two-wheeler',
    specialNotesTitle: 'Two-wheeler scrapping specifics in Gujarat',
    specialNotes: [
      'Avoid informal kabadi buyers who strip parts and leave your number plate active in RTO records.',
      'Heavier metal-body bikes (Royal Enfield, older Bajaj/Yamaha) fetch higher metal-weight payout than fibre-body scooters.',
      'Even if your bike has expired insurance or 15-year fitness lapse, you can legally scrap it without paying renewal penalties.',
    ],
    priceFactors: [
      { factor: 'Dry weight & chassis material', impact: 'Core scrap value driver', example: 'Fibre scooter (~105 kg) vs 150cc+ steel motorcycle (~145–190 kg)' },
      { factor: 'Engine & alloy wheels', impact: 'Aluminium crankcase adds value', example: 'Complete engine block & silencer increase recoverable metal yield' },
      { factor: 'Missing components', impact: 'Deduction if stripped', example: 'Missing battery, engine head, or wheels adjusts final quote' },
      { factor: 'Batch / multi-bike pickup', impact: 'Zero pickup charge on 2+ units', example: 'Housing societies & hostels can book bulk two-wheeler clearance' },
    ],
    documents: [
      'Original RC smart card / paper RC (or lost-RC declaration with police report)',
      'Owner Aadhaar & PAN card copy',
      'UPI ID or bank account details matching the registered owner',
    ],
    timelineSteps: [
      { step: '01. 60-second estimate', duration: '2 minutes', detail: 'Enter brand, model, year, and city to see indicative metal & parts payout.' },
      { step: '02. Doorstep van collection', duration: '24 hours', detail: 'Our pickup van verifies engine/chassis number and completes bank transfer within 30 minutes.' },
      { step: '03. CoD & RC cancellation', duration: '2–7 working days', detail: 'Vahan Certificate of Deposit issued and RTO deregistration filed.' },
    ],
    topCities: ['ahmedabad', 'gandhinagar', 'vadodara', 'surat', 'rajkot', 'nadiad'],
    faqs: [
      { q: 'How much do I get for scrapping an old Activa or Splendor in Ahmedabad?', a: 'Depending on model weight and completeness, scooters generally yield ₹2,400–₹3,800 and commuter/cruiser motorcycles ₹3,200–₹7,500 as indicative scrap value, plus new-vehicle registration & road-tax benefits via CoD.' },
      { q: 'Do I need active insurance or PUC to scrap my two-wheeler?', a: 'No. Expired insurance, lapsed PUC, or expired 15-year green tax does not block legal scrapping at an authorised RVSF.' },
      { q: 'Will you pick up a single scooter from my apartment in Ahmedabad?', a: 'Yes. We run daily multi-stop collection vans across Ahmedabad, Gandhinagar, Sanand, and Kalol.' },
      { q: 'Can a housing society scrap unclaimed abandoned bikes?', a: 'Unclaimed vehicles require local police station panchnama / RTO auction clearance before RVSF dismantling. Contact our compliance desk for society clearance guidance.' },
      { q: 'Is the RC really cancelled on Parivahan / Vahan?', a: 'Yes. Once dismantled, your vehicle status updates to Scrapped on the central Vahan database and you receive your digital CVS.' },
      { q: 'How long is the Certificate of Deposit valid for buying a new bike?', a: 'The CoD remains valid for 2 years from issuance and can be redeemed at authorised dealerships in Gujarat.' },
    ],
  },
  {
    slug: 'scrap-auto-rickshaw',
    categoryId: 'three-wheeler',
    nameEn: 'Auto Rickshaw & Three-Wheeler Scrapping',
    nameGu: 'ઓટો રિક્ષા અને થ્રી-વ્હીલર સ્ક્રેપિંગ',
    h1En: 'Scrap Auto Rickshaw & Three-Wheeler in Gujarat',
    h1Gu: 'ગુજરાતમાં ઓટો રિક્ષા અને થ્રી-વ્હીલર સ્ક્રેપ કરો',
    seoTitle: 'Auto Rickshaw Scrapping Gujarat – Permit & CoD | Movish',
    seoDescription:
      'Scrap old CNG, petrol, diesel or cargo three-wheelers in Ahmedabad & Gujarat. Complete RTO permit surrender guidance, CoD & fast bank transfer.',
    introEn:
      'Commercial passenger auto rickshaws and loading tempos face strict annual fitness inspections and CNG cylinder hydro-testing rules. Scrap your end-of-life three-wheeler legally with permit surrender support and commercial CoD benefits.',
    introGu:
      'પેસેન્જર ઓટો રિક્ષા અને લોડિંગ ટેમ્પો માટે કાયદેસર પરમિટ સરેન્ડર માર્ગદર્શન, CNG સિલિન્ડર સુરક્ષિત નિકાલ અને Vahan CoD સાથે સ્ક્રેપિંગ.',
    indicativeRange: '₹9,500 – ₹19,500',
    pickupTimeline: 'Same-day in Ahmedabad · 24–48 hrs in Surat, Vadodara & Rajkot',
    roadTaxRebate: 'Up to 15% Gujarat road-tax rebate on a new transport vehicle',
    specialNotesTitle: 'Commercial permit & CNG cylinder handling for three-wheelers',
    specialNotes: [
      'Passenger and goods three-wheelers require RTO permit surrender or transfer confirmation alongside RC deregistration — our desk guides you through the exact form.',
      'CNG cylinders are safely depressurised and isolated before chassis cutting under GPCB safety protocols.',
      'Commercial owners replacing old autos with new CNG or E-rickshaws can claim up to 15% road-tax concession plus registration fee waiver using the CoD.',
    ],
    priceFactors: [
      { factor: 'Passenger vs Cargo loading body', impact: 'Cargo decks carry heavier steel', example: '3W loading tempo (~480 kg) pays more than passenger auto (~360 kg)' },
      { factor: 'CNG kit & cylinder presence', impact: 'Adds certified component value', example: 'Intact CNG tank & regulator add ₹1,500–₹2,500' },
      { factor: 'Pending commercial tax / permit', impact: 'Affects paperwork timeline', example: 'Check Vahan tax dues & hypothecation clearance before handover' },
      { factor: 'Running vs towed pickup', impact: 'Towing margin if seized', example: 'Free pickup for complete autos in Tier-1 areas' },
    ],
    documents: [
      'Original Commercial RC & Fitness Certificate copy',
      'RTO Permit copy & permit surrender acknowledgement (or transfer request)',
      'Owner Aadhaar, PAN, and cancelled bank cheque',
      'Hypothecation NOC (Form 35) if financed by a co-operative bank or NBFC',
    ],
    timelineSteps: [
      { step: '01. Quote & Vahan dues check', duration: '15 minutes', detail: 'We check hypothecation, NCRB, and challan status before dispatching pickup.' },
      { step: '02. Pickup, verification & payout', duration: 'Same day / 24 hrs', detail: 'Inspection at your stand or home; bank payment within 30 minutes of document check.' },
      { step: '03. CoD & commercial deregistration', duration: '3–10 working days', detail: 'Digital CoD issued for new auto/e-auto purchase and RTO cancellation recorded.' },
    ],
    topCities: ['ahmedabad', 'surat', 'vadodara', 'rajkot', 'bhavnagar', 'jamnagar'],
    linkToFleet: true,
    faqs: [
      { q: 'Can I scrap my auto rickshaw if my commercial permit is still active?', a: 'You should apply for permit surrender or permit transfer to a replacement vehicle at your local Gujarat RTO. Our team shares the exact checklist before pickup.' },
      { q: 'Do you accept CNG auto rickshaws with expired cylinder testing?', a: 'Yes. Our facility follows certified gas evacuation and cylinder decommissioning procedures regardless of hydro-test expiry.' },
      { q: 'What road-tax rebate applies when buying a new auto after scrapping?', a: 'Commercial transport vehicles are eligible for up to 15% road-tax rebate in Gujarat plus zero new-registration fee upon submitting a valid CoD.' },
      { q: 'My auto has an old NBFC loan that I finished paying years ago, but hypothecation is still on RC.', a: 'Use our Document & Eligibility Checker — we guide you on obtaining a fresh Form 35 / NOC from the lender so Vahan deregistration goes through smoothly.' },
      { q: 'How much scrap payout does a Piaggio Ape or Bajaj RE get?', a: 'Indicative payouts typically range between ₹9,500 and ₹19,500 depending on passenger vs goods body weight, fuel kit, and completeness.' },
      { q: 'Do you handle fleet scrapping for goods delivery 3-wheelers?', a: 'Yes, logistics operators with 3+ vehicles receive priority bulk valuation via our Fleet & Dealers desk.' },
    ],
  },
  {
    slug: 'scrap-truck',
    categoryId: 'truck',
    nameEn: 'Truck & Commercial Vehicle Scrapping',
    nameGu: 'ટ્રક અને કોમર્શિયલ વાહન સ્ક્રેપિંગ',
    h1En: 'Scrap Old Trucks, LCVs & Commercial Fleets in Gujarat',
    h1Gu: 'ગુજરાતમાં જૂની ટ્રક, LCV અને કોમર્શિયલ ફ્લીટ સ્ક્રેપ કરો',
    seoTitle: 'Truck & Commercial Vehicle Scrapping Gujarat | Movish RVSF',
    seoDescription:
      'Scrap LCVs, 6-wheeler, 10-wheeler trucks & tippers across Gujarat GIDC hubs. Weighbridge transparency, RTO tax/fitness closure & bulk fleet rates.',
    introEn:
      'Heavy and light commercial trucks past 15 years face steep automated fitness testing (ATS) costs and green-tax escalations. Movish Recycling LLP offers weighbridge-verified scrap pricing, heavy recovery crane pickup across Gujarat industrial corridors, and clean RTO deregistration.',
    introGu:
      '15 વર્ષથી જૂની ટ્રક, ટેમ્પો અને LCV માટે વે-બ્રિજ આધારિત પારદર્શક ભાવ, ક્રેન/ટોઇંગ પિકઅપ અને કાયદેસર RTO રજીસ્ટ્રેશન રદ.',
    indicativeRange: '₹55,000 – ₹3,60,000+',
    pickupTimeline: '24–48 hrs across Ahmedabad, Sanand, Changodar, Vadodara, Surat, Morbi & Gandhidham',
    roadTaxRebate: 'Up to 15% Gujarat road-tax rebate + OEM commercial fleet incentives',
    specialNotesTitle: 'Fitness rules, weighbridge pricing & heavy towing',
    specialNotes: [
      'Automated Testing Station (ATS) mandatory fitness rules make maintaining 15+ year old BS-II/BS-III trucks uneconomical; scrapping unlocks CoD value for BS-VI upgrades.',
      'We provide calibrated electronic weighbridge slips for heavy trucks and multi-axle chassis so fleet owners get transparent per-kg steel accounting.',
      'Dedicated heavy-duty recovery vehicles handle non-running trucks from transport nagars, highway yards, and GIDC plots.',
    ],
    priceFactors: [
      { factor: 'GVW & axle configuration', impact: 'Direct metal tonnage driver', example: 'LCV Tata 407 (~2.2T) vs 6-Wheeler (~4.8T) vs 10-Wheeler Hyva (~8.5T+)' },
      { factor: 'Body build (iron/container/tipper)', impact: 'Major weight differential', example: 'Steel tipper/closed container bodies add ₹18,000–₹75,000 over bare chassis' },
      { factor: 'Drivetrain & axles intact', impact: 'High ferrous/alloy yield', example: 'Complete diesel engine, gearbox & differential maximise payout' },
      { factor: 'Fleet volume (3+ units)', impact: 'Bulk rate bonus + priority crane', example: 'Transporters get consolidated invoicing & GST documentation' },
    ],
    documents: [
      'Original Commercial RC, National/State Permit surrender proof & latest tax receipt',
      'Proprietor KYC or Company GST Certificate, PAN & Authorised Signatory Letter',
      'Bank NOC / Form 35 if hypothecated',
      'Signed Sale/Scrapping Authority Letter on company letterhead (for fleet entities)',
    ],
    timelineSteps: [
      { step: '01. Fleet / truck valuation', duration: 'Same day', detail: 'Share RC & photos on WhatsApp for tonnage-based indicative pricing.' },
      { step: '02. Yard inspection & weighbridge check', duration: '24–48 hours', detail: 'Inspection at your transport yard; bank RTGS/NEFT transfer within 30 minutes of verification.' },
      { step: '03. CoD issuance for fleet renewal', duration: '24–48 hours', detail: 'Receive Vahan CoD usable against new Tata, Ashok Leyland, Eicher or Mahindra trucks.' },
      { step: '04. RTO RC & tax liability closure', duration: '7–14 working days', detail: 'Permanent deregistration stops future quarterly road-tax accrual.' },
    ],
    topCities: ['ahmedabad', 'gandhidham', 'morbi', 'surat', 'vadodara', 'bharuch', 'changodar-gidc'],
    linkToFleet: true,
    faqs: [
      { q: 'Does scrapping a truck stop ongoing quarterly commercial road tax?', a: 'Yes. Once the RVSF submits the Certificate of Vehicle Scrapping on Vahan and the RTO marks the vehicle permanently deregistered, future quarterly tax liability ceases.' },
      { q: 'Can you tow a seized or accident-damaged 10-wheeler from a highway yard?', a: 'Yes. We arrange heavy recovery cranes and low-bed trailers across Gujarat highways and GIDC estates.' },
      { q: 'Do you provide GST invoices and corporate audit paperwork for company-owned trucks?', a: 'Yes. Movish Recycling LLP issues proper tax documentation, weighbridge records, CoD, and CVS required for corporate fixed-asset write-offs.' },
      { q: 'What is the mandatory scrapping age for commercial trucks in Gujarat?', a: 'Commercial vehicles must pass strict fitness testing (ATS) after 8 years annually and face steep re-registration/fitness penalties after 15 years; government-owned vehicles are mandatorily scrapped at 15 years.' },
      { q: 'Can we scrap multiple trucks at once under a single contract?', a: 'Yes. Visit our Fleet & Dealers page for custom multi-vehicle scheduling and bulk tonnage rates.' },
      { q: 'How much does a 6-wheeler truck pay in scrap?', a: 'Indicative payouts generally span ₹1,10,000 to ₹2,20,000 depending on steel body type, tare weight, and current ferrous metal index.' },
    ],
  },
  {
    slug: 'scrap-bus',
    categoryId: 'bus',
    nameEn: 'Bus & School Bus Scrapping',
    nameGu: 'બસ અને સ્કૂલ બસ સ્ક્રેપિંગ',
    h1En: 'Scrap Old Buses, School Buses & Staff Coaches in Gujarat',
    h1Gu: 'ગુજરાતમાં જૂની બસ, સ્કૂલ બસ અને સ્ટાફ કોચ સ્ક્રેપ કરો',
    seoTitle: 'Bus & School Bus Scrapping in Gujarat | Movish RVSF',
    seoDescription:
      'Authorised scrapping for school buses, luxury coaches & factory staff buses in Ahmedabad & Gujarat. Weighbridge payout, RTO closure & fleet CoD benefits.',
    introEn:
      'Schools, colleges, industrial plants, and tour operators across Gujarat must retire aging buses on strict safety and RTO fitness timelines. Movish Recycling LLP handles compliant bus dismantling with complete trust paperwork for institutions.',
    introGu:
      'શાળા-કોલેજો, ફેક્ટરી સ્ટાફ બસો અને ટ્રાવેલ ઓપરેટરો માટે સંપૂર્ણ દસ્તાવેજી પ્રક્રિયા, વે-બ્રિજ મૂલ્યાંકન અને RTO રદ સાથે બસ સ્ક્રેપિંગ.',
    indicativeRange: '₹95,000 – ₹3,90,000+',
    pickupTimeline: 'Scheduled 24–72 hr pickup from school campuses, depots & GIDC plants',
    roadTaxRebate: 'Up to 15% Gujarat road-tax rebate on replacement buses',
    specialNotesTitle: 'Built for schools, trusts, factories & travel fleets',
    specialNotes: [
      'Complete institutional compliance: Trust / School Board resolution templates, weighbridge slips, and Vahan CVS for audit closure.',
      'Safe removal of AC units, glass, seating foam, and diesel tanks in accordance with GPCB environmental norms.',
      'CoD helps educational institutions and fleet owners reduce capital outlay on new BS-VI or electric buses.',
    ],
    priceFactors: [
      { factor: 'Bus length & seating capacity', impact: 'Primary steel & aluminium yield', example: '26-seater Mini Bus vs 52-seater Standard Bus vs AC Sleeper Coach' },
      { factor: 'Body construction (MS steel vs aluminium)', impact: 'Significant metal rate difference', example: 'Aluminium-panel coaches carry higher non-ferrous recovery credit' },
      { factor: 'AC compressor & diesel engine status', impact: 'Adds usable recovery credit', example: 'Intact roof-mounted AC & Cummins/Ashok Leyland engine increase value' },
      { factor: 'Multi-bus institutional lot', impact: 'Dedicated bulk pricing', example: 'Scrap 2+ school/staff buses together with zero towing deductions' },
    ],
    documents: [
      'Original Bus RC, Permit surrender letter & Fitness record',
      'School Trust / Institution / Company PAN, GST (if applicable) & Resolution Letter',
      'Authorised Signatory Aadhaar & Bank details of the Trust/Company',
      'Bank NOC (Form 35) if under commercial loan',
    ],
    timelineSteps: [
      { step: '01. Campus / depot assessment', duration: '24 hours', detail: 'On-site or photo-based valuation for single or multiple buses.' },
      { step: '02. Documentation & RTGS payout', duration: 'Pickup day', detail: 'Direct bank transfer to institution account within 30 minutes of inspection & document check.' },
      { step: '03. CoD & permanent RTO closure', duration: '5–12 working days', detail: 'Receive CoD and final CVS for institutional fixed-asset register.' },
    ],
    topCities: ['ahmedabad', 'gandhinagar', 'vadodara', 'surat', 'rajkot', 'anand', 'mehsana'],
    linkToFleet: true,
    faqs: [
      { q: 'Can a registered educational trust scrap its old school buses directly?', a: 'Yes. We work directly with school managements and trusts using a standard Managing Trustee resolution letter and trust KYC.' },
      { q: 'Will you collect buses during school holidays or weekends?', a: 'Yes. We schedule weekend and summer/Diwali vacation campus pickups so student movement is never disturbed.' },
      { q: 'How is an AC sleeper coach valued compared to a standard school bus?', a: 'AC coaches generally have higher kerb weight, copper AC coils, and aluminium cladding, which increases their metal-weight payout.' },
      { q: 'Are replacement school buses eligible for CoD road-tax rebates in Gujarat?', a: 'Yes, commercial/transport vehicle CoDs qualify for up to 15% road-tax rebate and registration fee waiver on new bus purchases.' },
      { q: 'What happens to the yellow school bus signage and registration plates?', a: 'All registration plates are defaced and logged, and the chassis number piece is preserved for 6 months as mandated by MoRTH RVSF rules.' },
      { q: 'Can you handle non-running buses parked at a depot for 3+ years?', a: 'Yes, we bring heavy-duty towing equipment and air-brake release tools for long-parked buses.' },
    ],
  },
  {
    slug: 'scrap-electric-vehicle',
    categoryId: 'electric',
    nameEn: 'Electric Vehicle (EV) & Battery Scrapping',
    nameGu: 'ઇલેક્ટ્રિક વાહન (EV) અને બેટરી સ્ક્રેપિંગ',
    h1En: 'Scrap Electric Vehicles & Lithium-Ion Packs Safely in Gujarat',
    h1Gu: 'ગુજરાતમાં ઇલેક્ટ્રિક વાહનો અને બેટરીનું સુરક્ષિત સ્ક્રેપિંગ',
    seoTitle: 'Electric Vehicle (EV) & Battery Scrapping Gujarat | Movish',
    seoDescription:
      'Compliant EV car, e-scooter & e-rickshaw scrapping in Ahmedabad & Gujarat. Safe high-voltage battery isolation, copper motor recovery & Vahan CoD.',
    introEn:
      'Electric cars, e-scooters, and e-autos cannot be handed over to roadside scrap dealers due to high-voltage thermal runaway hazards and Battery Waste Management Rules (2022). Movish Recycling LLP isolates high-voltage packs safely and channels batteries to authorised recyclers while issuing your legal Vahan CoD.',
    introGu:
      'ઇલેક્ટ્રિક કાર, ઇ-સ્કૂટર અને ઇ-રિક્ષાનું બેટરી વેસ્ટ મેનેજમેન્ટ નિયમો મુજબ સુરક્ષિત હાઇ-વોલ્ટેજ ડિસ્ચાર્જ, કોપર મોટર રિકવરી અને Vahan CoD સાથે સ્ક્રેપિંગ.',
    indicativeRange: '₹4,500 (E-2W) – ₹62,000+ (E-Car)',
    pickupTimeline: 'Same-day in Ahmedabad · 24–48 hrs across Gujarat',
    roadTaxRebate: 'CoD registration waiver + OEM EV upgrade incentives',
    specialNotesTitle: 'Battery handling & what changes in EV recycling',
    specialNotes: [
      'High-voltage disconnect & controlled discharge: Technicians isolate the traction battery pack before any mechanical dismantling begins.',
      'Certified battery downstream routing: Lithium-ion (LFP/NMC) and lead-acid packs are logged and transferred strictly to CPCB/GPCB-authorised battery recyclers under Battery Waste Management Rules 2022.',
      'High copper & aluminium recovery: Electric drive motors, inverters, and aluminium battery enclosures yield higher non-ferrous value than standard ICE parts.',
    ],
    priceFactors: [
      { factor: 'EV class (E-Scooter / E-Auto / E-Car)', impact: 'Determines chassis + motor mass', example: 'E-Scooter (~95 kg) vs E-Car (~1,350 kg)' },
      { factor: 'Battery pack presence & chemistry', impact: 'Key valuation component', example: 'Intact LFP/NMC battery pack adds recovery value vs chassis-only shell' },
      { factor: 'Motor & power electronics', impact: 'High copper/aluminium content', example: 'Intact hub/traction motor & controller improve payout' },
      { factor: 'Thermal / flood damage status', impact: 'Requires insulated transport', example: 'Flooded or damaged battery packs use specialised containment pickup' },
    ],
    documents: [
      'Original Green-Plate EV Registration Certificate (RC) — if RTO registered',
      'Owner Aadhaar, PAN & Bank details',
      'Battery serial number / purchase invoice (helpful for low-speed non-RTO e-scooters)',
      'Bank NOC (Form 35) if under active EV finance',
    ],
    timelineSteps: [
      { step: '01. EV & battery status check', duration: '10 minutes', detail: 'Confirm EV type, battery chemistry (Lithium/Lead-acid), and whether pack is intact.' },
      { step: '02. Insulated pickup & payout', duration: 'Same day / 24 hrs', detail: 'Safe pickup with high-voltage checklist; bank transfer within 30 minutes of verification.' },
      { step: '03. Depollution, battery transfer & CoD', duration: '2–7 working days', detail: 'Battery routed to authorised recycler; Vahan CoD & RC cancellation issued.' },
    ],
    topCities: ['ahmedabad', 'gandhinagar', 'surat', 'vadodara', 'rajkot', 'sanand'],
    faqs: [
      { q: 'Can I scrap an electric scooter whose battery is completely dead?', a: 'Yes. Even degraded or zero-charge lithium-ion and lead-acid EVs are accepted and valued for both chassis metal and battery material recovery.' },
      { q: 'Do low-speed e-scooters (without RTO number plate) need RC cancellation?', a: 'Low-speed EVs under 25 km/h are exempt from RTO registration, so we issue a Recycling Certificate and direct bank payout without requiring Vahan deregistration.' },
      { q: 'Is it safe to transport a flood-damaged or accident-hit electric car?', a: 'Yes — inform our desk during step 2 so we send trained technicians with high-voltage isolation tools and flatbed transport.' },
      { q: 'Does an RTO-registered EV qualify for a Certificate of Deposit (CoD)?', a: 'Yes. Any RTO-registered electric car, e-auto, or high-speed e-scooter scrapped at our RVSF receives an official Vahan CoD.' },
      { q: 'Why does an EV quote differ from a petrol car of the same size?', a: 'EVs lack exhaust/catalytic units and heavy iron engine blocks, but have high-value copper traction motors, aluminium housings, and battery packs requiring certified hazardous handling.' },
      { q: 'Do you scrap commercial EV delivery fleets (e-cargo 3W & 2W)?', a: 'Yes. Last-mile delivery and e-commerce fleet operators in Ahmedabad, Surat, and Vadodara can book bulk EV battery & chassis retirement through our Fleet page.' },
    ],
  },
];

export function getVehicleBySlug(slug: string): VehiclePageData | undefined {
  return VEHICLE_PAGES.find((v) => v.slug === slug);
}
