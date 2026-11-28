export type VehicleCategoryId =
  | 'car'
  | 'two-wheeler'
  | 'three-wheeler'
  | 'truck'
  | 'bus'
  | 'other-commercial'
  | 'electric';

export type VehicleCondition = 'running' | 'not-running' | 'accident' | 'parts-missing';
export type FuelType = 'petrol' | 'diesel' | 'cng' | 'electric' | 'hybrid';

export interface EstimateInput {
  category: VehicleCategoryId;
  registrationNumber?: string;
  brand: string;
  model: string;
  fuel: FuelType;
  year: number;
  condition: VehicleCondition;
  citySlug: string;
  pincode: string;
  customerName?: string;
  mobile?: string;
}

export interface EstimateResult {
  quoteId: string;
  validUntilIso: string;
  minScrapValue: number;
  maxScrapValue: number;
  breakdown: {
    metalWeightKg: number;
    metalRatePerKg: number;
    metalWeightValue: number;
    usablePartsValue: number;
    deductionsValue: number;
    deductionReasonEn: string;
    deductionReasonGu: string;
  };
  newVehicleBenefits: {
    roadTaxRebatePercent: number;
    estimatedRoadTaxSaving: number;
    registrationFeeWaiver: number;
    dealerOemDiscountEstimate: number;
    totalIndicativeValueMin: number;
    totalIndicativeValueMax: number;
  };
  pickupNoteEn: string;
  pickupNoteGu: string;
}

/**
 * MOVISH RECYCLING LLP — CENTRAL RATE CARD
 * Update per-category base weights, scrap metal rates (INR/kg), city tier adjustments,
 * and condition multipliers here to calibrate instant indicative estimates.
 */
export const RATE_CARD = {
  lastUpdated: 'November 2026',
  scrapSteelRateInrPerKg: 26, // Base Ahmedabad ferrous/mixed automotive scrap rate
  categories: {
    car: {
      labelEn: 'Car / SUV',
      labelGu: 'કાર / SUV',
      avgKerbWeightKg: 1080,
      recoverableMetalRatio: 0.72,
      basePartsValue: 7200,
      dieselBonus: 3200,
      cngBonus: 1800,
      roadTaxRebatePct: 25,
      typicalNewVehiclePrice: 950000,
      typicalRoadTaxRate: 0.06,
      regFeeWaiver: 5000,
      oemDiscountCap: 25000,
    },
    'two-wheeler': {
      labelEn: 'Two-Wheeler',
      labelGu: 'બાઇક / સ્કૂટર',
      avgKerbWeightKg: 122,
      recoverableMetalRatio: 0.74,
      basePartsValue: 1350,
      dieselBonus: 0,
      cngBonus: 0,
      roadTaxRebatePct: 25,
      typicalNewVehiclePrice: 110000,
      typicalRoadTaxRate: 0.06,
      regFeeWaiver: 1500,
      oemDiscountCap: 4500,
    },
    'three-wheeler': {
      labelEn: 'Three-Wheeler / Auto',
      labelGu: 'ઓટો રિક્ષા',
      avgKerbWeightKg: 380,
      recoverableMetalRatio: 0.75,
      basePartsValue: 3400,
      dieselBonus: 1800,
      cngBonus: 2200,
      roadTaxRebatePct: 15,
      typicalNewVehiclePrice: 280000,
      typicalRoadTaxRate: 0.06,
      regFeeWaiver: 3000,
      oemDiscountCap: 10000,
    },
    truck: {
      labelEn: 'Truck / LCV / HCV',
      labelGu: 'ટ્રક / કોમર્શિયલ',
      avgKerbWeightKg: 4600,
      recoverableMetalRatio: 0.8,
      basePartsValue: 26000,
      dieselBonus: 9500,
      cngBonus: 5000,
      roadTaxRebatePct: 15,
      typicalNewVehiclePrice: 2400000,
      typicalRoadTaxRate: 0.06,
      regFeeWaiver: 12000,
      oemDiscountCap: 65000,
    },
    bus: {
      labelEn: 'Bus / School Bus',
      labelGu: 'બસ / સ્કૂલ બસ',
      avgKerbWeightKg: 6200,
      recoverableMetalRatio: 0.78,
      basePartsValue: 32000,
      dieselBonus: 11000,
      cngBonus: 6500,
      roadTaxRebatePct: 15,
      typicalNewVehiclePrice: 3200000,
      typicalRoadTaxRate: 0.06,
      regFeeWaiver: 15000,
      oemDiscountCap: 85000,
    },
    'other-commercial': {
      labelEn: 'Other Commercial',
      labelGu: 'અન્ય કોમર્શિયલ',
      avgKerbWeightKg: 2150,
      recoverableMetalRatio: 0.77,
      basePartsValue: 13500,
      dieselBonus: 5500,
      cngBonus: 3200,
      roadTaxRebatePct: 15,
      typicalNewVehiclePrice: 1200000,
      typicalRoadTaxRate: 0.06,
      regFeeWaiver: 7500,
      oemDiscountCap: 35000,
    },
    electric: {
      labelEn: 'Electric Vehicle',
      labelGu: 'ઇલેક્ટ્રિક વાહન (EV)',
      avgKerbWeightKg: 980,
      recoverableMetalRatio: 0.66,
      basePartsValue: 11500, // Includes compliant battery/motor recovery credit
      dieselBonus: 0,
      cngBonus: 0,
      roadTaxRebatePct: 25,
      typicalNewVehiclePrice: 1150000,
      typicalRoadTaxRate: 0.04,
      regFeeWaiver: 5000,
      oemDiscountCap: 30000,
    },
  },
  cityTierAdjustment: {
    tier1: { rateDelta: 0, pickupDeduction: 0, labelEn: 'Free same-day doorstep pickup from Ahmedabad RVSF', labelGu: 'અમદાવાદ RVSF થી મફત તે જ દિવસે ડોરસ્ટેપ પિકઅપ' },
    tier2: { rateDelta: -0.5, pickupDeduction: 0, labelEn: 'Scheduled 24–48 hr doorstep pickup included', labelGu: '24–48 કલાકમાં નિર્ધારિત ડોરસ્ટેપ પિકઅપ સામેલ' },
    tier3: { rateDelta: -1.0, pickupDeduction: 800, labelEn: 'Regional corridor carrier pickup (48–72 hrs)', labelGu: 'પ્રાદેશિક કોરિડોર કેરિયર પિકઅપ (48–72 કલાક)' },
    tier4: { rateDelta: 0.5, pickupDeduction: 0, labelEn: 'Priority GIDC industrial yard pickup with crane/flatbed', labelGu: 'ક્રેન/ફ્લેટબેડ સાથે પ્રાથમિક GIDC ઇન્ડસ્ટ્રિયલ યાર્ડ પિકઅપ' },
  },
  conditionMultipliers: {
    running: { partsFactor: 1.0, deduction: 0, reasonEn: 'No missing-part deductions (complete running vehicle)', reasonGu: 'કોઈ પાર્ટ કપાત નહીં (સંપૂર્ણ ચાલુ વાહન)' },
    'not-running': { partsFactor: 0.72, deduction: 1200, reasonEn: 'Flatbed winching & non-running drivetrain inspection margin', reasonGu: 'ફ્લેટબેડ વિન્ચિંગ અને બંધ એન્જિન તપાસ માર્જિન' },
    accident: { partsFactor: 0.48, deduction: 3200, reasonEn: 'Structural collision damage & non-recoverable assemblies', reasonGu: 'અકસ્માત નુકસાન અને બિન-ઉપયોગી ભાગોની કપાત' },
    'parts-missing': { partsFactor: 0.35, deduction: 4800, reasonEn: 'Missing major components (engine/battery/wheels/catalytic unit)', reasonGu: 'મુખ્ય ભાગો ખૂટતા હોવાની કપાત (એન્જિન/બેટરી/વ્હીલ)' },
  },
} as const;

export const GUJARAT_RTO_PREFIX_TO_CITY: Record<string, string> = {
  GJ01: 'ahmedabad',
  GJ27: 'ahmedabad',
  GJ18: 'gandhinagar',
  GJ38: 'sanand',
  GJ02: 'mehsana',
  GJ07: 'nadiad',
  GJ06: 'vadodara',
  GJ05: 'surat',
  GJ19: 'surat',
  GJ03: 'rajkot',
  GJ23: 'anand',
  GJ16: 'bharuch',
  GJ15: 'vapi',
  GJ21: 'navsari',
  GJ04: 'bhavnagar',
  GJ10: 'jamnagar',
  GJ11: 'junagadh',
  GJ36: 'morbi',
  GJ12: 'gandhidham',
  GJ08: 'palanpur',
  GJ09: 'himmatnagar',
  GJ13: 'surendranagar',
};

export function detectCityFromRegistration(regNo: string): string | null {
  const cleaned = regNo.toUpperCase().replace(/[^A-Z0-9]/g, '');
  const prefix = cleaned.slice(0, 4);
  return GUJARAT_RTO_PREFIX_TO_CITY[prefix] ?? null;
}

export function getCityTier(citySlug: string): 'tier1' | 'tier2' | 'tier3' | 'tier4' {
  if (['ahmedabad', 'gandhinagar', 'sanand', 'kalol', 'nadiad', 'kheda'].includes(citySlug)) {
    return 'tier1';
  }
  if (['vadodara', 'surat', 'rajkot'].includes(citySlug)) {
    return 'tier2';
  }
  if (['naroda-gidc', 'vatva-gidc', 'odhav-gidc', 'changodar-gidc'].includes(citySlug)) {
    return 'tier4';
  }
  return 'tier3';
}

export function formatInr(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

export function calculateScrapEstimate(input: EstimateInput): EstimateResult {
  const cat = RATE_CARD.categories[input.category];
  const tierKey = getCityTier(input.citySlug);
  const tier = RATE_CARD.cityTierAdjustment[tierKey];
  const cond = RATE_CARD.conditionMultipliers[input.condition];

  // Adjust metal weight slightly for popular heavier models/brands
  const modelText = `${input.brand} ${input.model}`.toLowerCase();
  let weightBoost = 1.0;
  if (input.category === 'car') {
    if (/(innova|scorpio|safari|fortuner|xuv|bolero|hexa|harrier|hector)/.test(modelText)) {
      weightBoost = 1.48;
    } else if (/(city|verna|ciaz|dzire|amaze|honda|civic|corolla|octavia|vento|rapid)/.test(modelText)) {
      weightBoost = 1.12;
    } else if (/(alto|nano|kwid|800|santro|eeco|wagon)/.test(modelText)) {
      weightBoost = 0.82;
    }
  } else if (input.category === 'two-wheeler') {
    if (/(enfield|bullet|classic|avenger|pulsar 220|dominar|ktm)/.test(modelText)) {
      weightBoost = 1.45;
    } else if (/(activa|jupiter|access|dio|pleasure|scooty)/.test(modelText)) {
      weightBoost = 0.9;
    }
  } else if (input.category === 'truck') {
    if (/(10 wheel|12 wheel|hyva|tipper|prima|signa|bharatbenz|2518|3118|3518)/.test(modelText)) {
      weightBoost = 1.55;
    } else if (/(ace|dost|bolero pickup|chota hathi|intra|supro|407)/.test(modelText)) {
      weightBoost = 0.45;
    }
  }

  const metalWeightKg = Math.round(cat.avgKerbWeightKg * weightBoost * cat.recoverableMetalRatio);
  const metalRatePerKg = Math.max(21, RATE_CARD.scrapSteelRateInrPerKg + tier.rateDelta);
  const metalWeightValue = Math.round(metalWeightKg * metalRatePerKg);

  // Age band adjustment: newer (<12 yrs) have higher usable part value; >20 yrs slightly lower
  const currentYear = 2026;
  const age = Math.max(1, currentYear - input.year);
  const ageFactor = age <= 10 ? 1.18 : age <= 15 ? 1.0 : age <= 20 ? 0.9 : 0.82;

  const fuelBonus =
    input.fuel === 'diesel' ? cat.dieselBonus : input.fuel === 'cng' ? cat.cngBonus : 0;

  const usablePartsValue = Math.round((cat.basePartsValue + fuelBonus) * ageFactor * cond.partsFactor);

  // Scale condition deduction sensibly for two-wheelers vs heavy vehicles
  const deductionScale =
    input.category === 'two-wheeler'
      ? 0.22
      : input.category === 'three-wheeler'
      ? 0.45
      : input.category === 'truck' || input.category === 'bus'
      ? 2.2
      : 1.0;

  const rawDeduction = Math.round(
    cond.deduction * deductionScale + (input.category === 'two-wheeler' ? tier.pickupDeduction * 0.25 : tier.pickupDeduction)
  );

  const baseMid = Math.max(
    input.category === 'two-wheeler' ? 2200 : 12000,
    metalWeightValue + usablePartsValue - rawDeduction
  );

  const minScrapValue = Math.round((baseMid * 0.93) / 100) * 100;
  const maxScrapValue = Math.round((baseMid * 1.08) / 100) * 100;

  const estimatedRoadTaxSaving = Math.round(
    (cat.typicalNewVehiclePrice * cat.typicalRoadTaxRate * (cat.roadTaxRebatePct / 100)) / 100
  ) * 100;

  const dealerOemDiscountEstimate = cat.oemDiscountCap;
  const registrationFeeWaiver = cat.regFeeWaiver;
  const totalBenefitAddon = estimatedRoadTaxSaving + registrationFeeWaiver + dealerOemDiscountEstimate;

  const validUntil = new Date(Date.now() + 48 * 60 * 60 * 1000).toISOString();
  const quoteId = `MV-${input.citySlug.slice(0, 3).toUpperCase()}-${String(Math.floor(1000 + Math.random() * 9000))}`;

  return {
    quoteId,
    validUntilIso: validUntil,
    minScrapValue,
    maxScrapValue,
    breakdown: {
      metalWeightKg,
      metalRatePerKg,
      metalWeightValue,
      usablePartsValue,
      deductionsValue: rawDeduction,
      deductionReasonEn: cond.reasonEn,
      deductionReasonGu: cond.reasonGu,
    },
    newVehicleBenefits: {
      roadTaxRebatePercent: cat.roadTaxRebatePct,
      estimatedRoadTaxSaving,
      registrationFeeWaiver,
      dealerOemDiscountEstimate,
      totalIndicativeValueMin: minScrapValue + totalBenefitAddon,
      totalIndicativeValueMax: maxScrapValue + totalBenefitAddon,
    },
    pickupNoteEn: tier.labelEn,
    pickupNoteGu: tier.labelGu,
  };
}
