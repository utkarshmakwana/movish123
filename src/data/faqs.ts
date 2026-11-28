export interface FaqItem {
  id: string;
  topic: 'Pricing & Payment' | 'Documents & RC' | 'CoD & Gujarat Benefits' | 'Pickup & Towing' | 'Fleet & Commercial';
  q: string;
  a: string;
}

export const ALL_FAQS: FaqItem[] = [
  // Pricing & Payment
  {
    id: 'p1',
    topic: 'Pricing & Payment',
    q: 'How is my vehicle’s scrap value calculated by Movish Recycling LLP?',
    a: 'Every quote is shown in three clear lines: recoverable metal weight (steel/aluminium) at current Ahmedabad scrap rates, usable component/drivetrain credit, minus any missing-part or heavy-towing deductions. All online figures are indicative and confirmed after physical inspection.',
  },
  {
    id: 'p2',
    topic: 'Pricing & Payment',
    q: 'What does "instant payment" mean at Movish Recycling LLP?',
    a: 'We initiate direct bank transfer (NEFT, IMPS, or UPI) to the registered vehicle owner’s account within 30 minutes of completing physical vehicle inspection and RC/KYC verification at pickup.',
  },
  {
    id: 'p3',
    topic: 'Pricing & Payment',
    q: 'Are there any hidden charges for RC cancellation or Certificate of Deposit?',
    a: 'No. Vahan RC deregistration, Certificate of Deposit (CoD) generation, and Certificate of Vehicle Scrapping (CVS) are included at zero extra fee.',
  },
  {
    id: 'p4',
    topic: 'Pricing & Payment',
    q: 'How long is my online scrap estimate valid?',
    a: 'Your WhatsApp & PDF estimate summary remains valid for 48 hours from generation, subject to physical inspection matching the declared vehicle condition and live metal-rate stability.',
  },
  {
    id: 'p5',
    topic: 'Pricing & Payment',
    q: 'Can you pay in cash at pickup?',
    a: 'Under MoRTH RVSF compliance and Indian financial regulations, payouts are transferred digitally via NEFT, IMPS, or UPI directly into the registered owner’s verified bank account for full audit traceability.',
  },
  // Documents & RC
  {
    id: 'd1',
    topic: 'Documents & RC',
    q: 'What documents are mandatory to scrap a personal car or bike in Gujarat?',
    a: 'You need the original Registration Certificate (RC), owner’s PAN card and Aadhaar card, and a cancelled cheque or bank account details. If a bank loan is still marked on the RC, Form 35 and lender NOC are required.',
  },
  {
    id: 'd2',
    topic: 'Documents & RC',
    q: 'Can I scrap my vehicle if I have lost the original RC?',
    a: 'Yes. File an online lost-document police report, download a Parivahan/DigiLocker RC record, and sign a notarised owner indemnity declaration. Use our Document & Eligibility Checker for exact guidance.',
  },
  {
    id: 'd3',
    topic: 'Documents & RC',
    q: 'Do I need to visit the RTO in Ahmedabad, Vadodara, or Surat to cancel my RC?',
    a: 'No. Movish Recycling LLP is integrated with the MoRTH Vahan RVSF portal and uploads your vehicle dismantling record and chassis plate proof digitally to complete RTO deregistration.',
  },
  {
    id: 'd4',
    topic: 'Documents & RC',
    q: 'Can I scrap a car with an active loan or uncleared hypothecation?',
    a: 'Vahan does not allow deregistration while hypothecation is active. If you already finished paying the loan, simply get a fresh Form 35 & NOC from the bank. Our desk guides you step-by-step.',
  },
  {
    id: 'd5',
    topic: 'Documents & RC',
    q: 'Can a vehicle registered outside Gujarat (MH, DL, RJ, MP) be scrapped at your Ahmedabad plant?',
    a: 'Yes. Under India’s national RVSF framework, any Indian state-registered vehicle can be legally scrapped in Gujarat after Vahan NCRB/theft and hypothecation checks pass.',
  },
  {
    id: 'd6',
    topic: 'Documents & RC',
    q: 'What if the registered vehicle owner has passed away?',
    a: 'Legal heirs can scrap the vehicle by providing the death certificate, legal heir/succession affidavit signed by heirs, KYC of the signing heir, and original RC.',
  },
  // CoD & Gujarat Benefits
  {
    id: 'c1',
    topic: 'CoD & Gujarat Benefits',
    q: 'What is a Certificate of Deposit (CoD) and how soon do I receive it?',
    a: 'The CoD is an official Vahan-generated electronic certificate issued within 24–48 hours of vehicle handover. It unlocks Gujarat road-tax rebates, zero new-vehicle registration fees, and OEM scrappage discounts.',
  },
  {
    id: 'c2',
    topic: 'CoD & Gujarat Benefits',
    q: 'How much road-tax rebate do I get in Gujarat after scrapping?',
    a: 'As per Gujarat Transport Department guidelines under the national scrappage policy (last verified November 2026), buyers presenting a valid CoD are eligible for up to 25% rebate on road tax for non-transport (personal) vehicles and up to 15% for transport (commercial) vehicles.',
  },
  {
    id: 'c3',
    topic: 'CoD & Gujarat Benefits',
    q: 'What is the difference between Certificate of Deposit (CoD) and Certificate of Vehicle Scrapping (CVS)?',
    a: 'The CoD is issued at vehicle deposit and used at a dealership to claim new-vehicle discounts and tax rebates. The CVS is issued after physical dismantling as your permanent legal proof of RC cancellation.',
  },
  {
    id: 'c4',
    topic: 'CoD & Gujarat Benefits',
    q: 'What if I am not planning to buy a new vehicle right away?',
    a: 'Your CoD remains valid for 2 years from issue, and under MoRTH rules it can also be traded electronically to another buyer through the Vahan DigiELV platform.',
  },
  {
    id: 'c5',
    topic: 'CoD & Gujarat Benefits',
    q: 'Which car brands accept the CoD for OEM scrappage discounts?',
    a: 'Major participating brands in Gujarat include Maruti Suzuki, Tata Motors, Hyundai, Mahindra, Kia, Toyota, Honda, Ashok Leyland, and Eicher, subject to each dealer/OEM’s active scheme terms.',
  },
  // Pickup & Towing
  {
    id: 't1',
    topic: 'Pickup & Towing',
    q: 'Which Gujarat cities get same-day free pickup?',
    a: 'Tier-1 locations — Ahmedabad, Gandhinagar, Sanand, Kalol, Nadiad, Kheda, and Ahmedabad GIDC clusters (Naroda, Vatva, Odhav, Changodar) — receive same-day doorstep pickup directly from our Ahmedabad facility.',
  },
  {
    id: 't2',
    topic: 'Pickup & Towing',
    q: 'Do you pick up vehicles from Surat, Vadodara, Rajkot, and Saurashtra/Kutch?',
    a: 'Yes. Vadodara, Surat, and Rajkot are served on 24–48 hour scheduled carrier runs; Tier-3 regional cities (Mehsana, Anand, Bharuch, Vapi, Bhavnagar, Jamnagar, Morbi, Gandhidham, Palanpur, etc.) are covered within 48–72 hours.',
  },
  {
    id: 't3',
    topic: 'Pickup & Towing',
    q: 'My car has flat tyres, a dead battery, and has not moved in 3 years. Can you still tow it?',
    a: 'Yes. We send hydraulic flatbed trucks with winches and wheel-dollies capable of safely extracting non-running vehicles from tight residential societies or basements.',
  },
  {
    id: 't4',
    topic: 'Pickup & Towing',
    q: 'Can I track my vehicle after pickup?',
    a: 'Yes. Use our Live Status Tracker page or the SMS/WhatsApp link sent at pickup to follow all 4 stages: Doorstep Pickup, RTO RC Deregistration, Certificate of Deposit, and Bank Payment.',
  },
  // Fleet & Commercial
  {
    id: 'f1',
    topic: 'Fleet & Commercial',
    q: 'Do you handle bulk scrapping for transporters, school buses, and GIDC factories?',
    a: 'Yes. Our Fleet & Dealers team manages multi-vehicle evaluations, weighbridge slips, corporate GST/asset-disposal documentation, and weekend/holiday campus pickups.',
  },
  {
    id: 'f2',
    topic: 'Fleet & Commercial',
    q: 'Does scrapping a commercial truck or bus stop future quarterly RTO tax?',
    a: 'Yes. Once your vehicle is permanently deregistered on Vahan and permit surrender is recorded, future commercial road-tax accrual stops.',
  },
  {
    id: 'f3',
    topic: 'Fleet & Commercial',
    q: 'Can car dealerships partner with Movish Recycling LLP for customer exchange scrapping?',
    a: 'Yes. We run a fast-track Dealer Referral Programme with 10-minute valuation response, priority CoD issuance, and direct pickup from showroom stockyards across Gujarat.',
  },
  {
    id: 'f4',
    topic: 'Fleet & Commercial',
    q: 'How are EV batteries and CNG cylinders handled safely?',
    a: 'CNG tanks are depressurised and isolated before cutting, while EV traction batteries undergo high-voltage discharge and are transferred strictly to CPCB/GPCB-authorised battery recyclers.',
  },
];
