import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Phone,
  MessageCircle,
  CheckCircle2,
  Printer,
  Calendar,
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import {
  VehicleCategoryId,
  VehicleCondition,
  FuelType,
  EstimateResult,
  calculateScrapEstimate,
  detectCityFromRegistration,
  formatInr,
} from '../data/rateCard';
import { GUJARAT_CITIES } from '../data/cities';
import { SITE_CONFIG } from '../data/siteConfig';
import { UI_COPY, Lang } from '../data/i18n';
import { trackEvent, submitLeadToCRM, buildWhatsAppQuoteUrl } from '../utils/analytics';

interface EstimateFormWidgetProps {
  lang?: Lang;
  defaultCategory?: VehicleCategoryId;
  defaultCitySlug?: string;
  compactHeader?: boolean;
}

const CATEGORIES: { id: VehicleCategoryId; labelEn: string; labelGu: string; subEn: string }[] = [
  { id: 'car', labelEn: 'Car / SUV', labelGu: 'કાર / SUV', subEn: 'Hatchback, Sedan, MUV' },
  { id: 'two-wheeler', labelEn: 'Two-Wheeler', labelGu: 'બાઇક / સ્કૂટર', subEn: 'Bike or Scooter' },
  { id: 'three-wheeler', labelEn: 'Three-Wheeler', labelGu: 'ઓટો રિક્ષા', subEn: 'Auto or Cargo 3W' },
  { id: 'truck', labelEn: 'Truck / LCV', labelGu: 'ટ્રક / LCV', subEn: '407, 6W, 10W, Tipper' },
  { id: 'bus', labelEn: 'Bus / School Bus', labelGu: 'બસ / સ્કૂલ બસ', subEn: 'School, Staff, Coach' },
  { id: 'electric', labelEn: 'Electric (EV)', labelGu: 'ઇલેક્ટ્રિક (EV)', subEn: 'E-Car, E-Scooter, E-Auto' },
  { id: 'other-commercial', labelEn: 'Other Commercial', labelGu: 'અન્ય કોમર્શિયલ', subEn: 'Tempo, Van, Tractor' },
];

const YEARS = Array.from({ length: 28 }, (_, i) => 2024 - i);

export function EstimateFormWidget({
  lang = 'en',
  defaultCategory,
  defaultCitySlug = 'ahmedabad',
  compactHeader = false,
}: EstimateFormWidgetProps) {
  const t = UI_COPY[lang].form;
  const prefix = lang === 'gu' ? '/gu' : '';

  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(defaultCategory ? 2 : 1);
  const [category, setCategory] = useState<VehicleCategoryId>(defaultCategory ?? 'car');
  const [registrationNumber, setRegistrationNumber] = useState('');
  const [rtoDetectedNote, setRtoDetectedNote] = useState<string | null>(null);
  const [brand, setBrand] = useState('');
  const [model, setModel] = useState('');
  const [fuel, setFuel] = useState<FuelType>(defaultCategory === 'electric' ? 'electric' : 'petrol');
  const [year, setYear] = useState<number>(2011);
  const [condition, setCondition] = useState<VehicleCondition>('running');
  const [citySlug, setCitySlug] = useState(defaultCitySlug);
  const [pincode, setPincode] = useState(
    GUJARAT_CITIES.find((c) => c.slug === defaultCitySlug)?.defaultPincode ?? '380015'
  );

  const [customerName, setCustomerName] = useState('');
  const [mobile, setMobile] = useState('');
  const [consentChecked, setConsentChecked] = useState(true);
  const [otpSent, setOtpSent] = useState(false);
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [otpInput, setOtpInput] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [result, setResult] = useState<EstimateResult | null>(null);
  const [pickupSlot, setPickupSlot] = useState('Tomorrow · 10:00 AM – 1:00 PM');
  const [pickupConfirmed, setPickupConfirmed] = useState(false);

  useEffect(() => {
    if (defaultCategory) {
      setCategory(defaultCategory);
      if (defaultCategory === 'electric') setFuel('electric');
    }
  }, [defaultCategory]);

  useEffect(() => {
    setCitySlug(defaultCitySlug);
    const cityObj = GUJARAT_CITIES.find((c) => c.slug === defaultCitySlug);
    if (cityObj) setPincode(cityObj.defaultPincode);
  }, [defaultCitySlug]);

  const handleCategorySelect = (catId: VehicleCategoryId) => {
    setCategory(catId);
    if (catId === 'electric') {
      setFuel('electric');
    } else if (fuel === 'electric') {
      setFuel('petrol');
    }
    setErrorMsg(null);
    setStep(2);
  };

  const handleRegChange = (val: string) => {
    const upper = val.toUpperCase();
    setRegistrationNumber(upper);
    const detectedSlug = detectCityFromRegistration(upper);
    if (detectedSlug) {
      const city = GUJARAT_CITIES.find((c) => c.slug === detectedSlug);
      if (city) {
        setCitySlug(city.slug);
        setPincode(city.defaultPincode);
        setRtoDetectedNote(`${city.rtoCode} · ${city.nameEn} RTO detected`);
      }
    } else {
      setRtoDetectedNote(null);
    }
  };

  const handleStep2Next = (e: React.FormEvent) => {
    e.preventDefault();
    if (!brand.trim() || !model.trim()) {
      setErrorMsg(lang === 'gu' ? 'કૃપા કરીને વાહનની બ્રાન્ડ અને મોડેલ દાખલ કરો.' : 'Please enter both vehicle brand and model.');
      return;
    }
    setErrorMsg(null);
    setStep(3);
  };

  const handleStep3Next = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(pincode.trim())) {
      setErrorMsg(lang === 'gu' ? 'કૃપા કરીને માન્ય 6-અંકનો પિનકોડ દાખલ કરો.' : 'Please enter a valid 6-digit Gujarat pincode.');
      return;
    }
    setErrorMsg(null);
    setStep(4);
  };

  const handleSendOtp = () => {
    const cleanMobile = mobile.replace(/\D/g, '');
    if (!customerName.trim() || customerName.trim().length < 2) {
      setErrorMsg(lang === 'gu' ? 'કૃપા કરીને તમારું નામ દાખલ કરો.' : 'Please enter your full name.');
      return;
    }
    if (!/^[6-9]\d{9}$/.test(cleanMobile)) {
      setErrorMsg(
        lang === 'gu'
          ? 'કૃપા કરીને માન્ય 10-અંકનો ભારતીય મોબાઇલ નંબર દાખલ કરો.'
          : 'Please enter a valid 10-digit Indian mobile number.'
      );
      return;
    }
    if (!consentChecked) {
      setErrorMsg(
        lang === 'gu'
          ? 'અંદાજ જોવા માટે કૃપા કરીને સંમતિ બોક્સ ટીક કરો.'
          : 'Please accept the call/WhatsApp consent checkbox to continue.'
      );
      return;
    }
    setErrorMsg(null);
    const code = String(Math.floor(1000 + Math.random() * 9000));
    setGeneratedOtp(code);
    setOtpInput(code);
    setOtpSent(true);
  };

  const handleVerifyAndCalculate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!otpSent) {
      handleSendOtp();
      return;
    }
    if (otpInput.trim() !== generatedOtp) {
      setErrorMsg(lang === 'gu' ? 'અમાન્ય વેરિફિકેશન કોડ. ફરી પ્રયાસ કરો.' : 'Invalid verification code. Please check and retry.');
      return;
    }

    const inputPayload = {
      category,
      registrationNumber: registrationNumber.trim(),
      brand: brand.trim(),
      model: model.trim(),
      fuel,
      year,
      condition,
      citySlug,
      pincode: pincode.trim(),
      customerName: customerName.trim(),
      mobile: mobile.replace(/\D/g, ''),
    };

    const computed = calculateScrapEstimate(inputPayload);
    setResult(computed);
    setErrorMsg(null);
    setStep(5);

    trackEvent({
      event: 'estimate_submit',
      city: citySlug,
      vehicle_category: category,
      language: lang,
      quote_id: computed.quoteId,
    });

    await submitLeadToCRM({
      ...inputPayload,
      quoteId: computed.quoteId,
      minScrapValue: computed.minScrapValue,
      maxScrapValue: computed.maxScrapValue,
      language: lang,
    });
  };

  const handleConfirmPickup = () => {
    setPickupConfirmed(true);
    trackEvent({
      event: 'pickup_slot_confirm',
      city: citySlug,
      vehicle_category: category,
      language: lang,
      quote_id: result?.quoteId,
      label: pickupSlot,
    });
  };

  const resetForm = () => {
    setResult(null);
    setPickupConfirmed(false);
    setOtpSent(false);
    setOtpInput('');
    setStep(1);
  };

  const selectedCityObj = GUJARAT_CITIES.find((c) => c.slug === citySlug);

  return (
    <div
      id="estimate-widget"
      className="bg-white border border-[#151614]/15 rounded-[2px] p-5 sm:p-7 shadow-[0_18px_40px_-24px_rgba(21,22,20,0.35)] text-[#151614]"
    >
      {step < 5 ? (
        <>
          <div className="mb-5">
            <div className="flex items-center justify-between gap-4 mb-2">
              <span className="text-xs font-mono font-semibold text-[#145A38]">
                {t.stepLabel(step)}
              </span>
              <span className="text-xs text-[#52524B] font-mono tabular-nums">
                {Math.round((step / 4) * 100)}%
              </span>
            </div>
            <div className="h-[3px] w-full bg-[#ECEAE2] overflow-hidden mb-4">
              <div
                className="h-full bg-[#145A38] transition-all duration-200"
                style={{ width: `${(step / 4) * 100}%` }}
              />
            </div>
            {!compactHeader && (
              <h2 className="text-xl font-extrabold text-[#151614] tracking-[-0.02em] font-display">
                {t.heading}
              </h2>
            )}
            <p className="text-sm text-[#52524B] mt-0.5">{t.stepTitles[step - 1]}</p>
          </div>

          {errorMsg && (
            <div
              role="alert"
              className="mb-4 px-3.5 py-2.5 text-sm text-red-900 bg-red-50 border border-red-200 rounded-[2px]"
            >
              {errorMsg}
            </div>
          )}

          {/* STEP 1: Architectural 1-Tap Category Grid (typographic, zero cluttered icon icons) */}
          {step === 1 && (
            <div className="grid grid-cols-2 gap-px bg-[#DAD8CF] border border-[#DAD8CF]">
              {CATEGORIES.map((item, idx) => {
                const active = category === item.id;
                const isLastOdd = idx === CATEGORIES.length - 1;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleCategorySelect(item.id)}
                    className={`flex flex-col items-start justify-between p-3.5 text-left transition-colors min-h-[68px] focus-visible:outline-2 focus-visible:outline-[#145A38] ${
                      isLastOdd ? 'col-span-2' : ''
                    } ${
                      active
                        ? 'bg-[#EAF3EE] text-[#151614]'
                        : 'bg-white text-[#151614] hover:bg-[#F4F3EE]'
                    }`}
                  >
                    <span className="text-sm font-bold leading-snug">
                      {lang === 'gu' ? item.labelGu : item.labelEn}
                    </span>
                    <span className="text-[11px] text-[#52524B] mt-0.5">{item.subEn}</span>
                  </button>
                );
              })}
            </div>
          )}

          {/* STEP 2: Vehicle Details */}
          {step === 2 && (
            <form onSubmit={handleStep2Next} className="space-y-4">
              <div>
                <label htmlFor="reg-no" className="block text-xs font-semibold text-[#151614] mb-1">
                  {t.regLabel}
                </label>
                <input
                  id="reg-no"
                  type="text"
                  value={registrationNumber}
                  onChange={(e) => handleRegChange(e.target.value)}
                  placeholder={t.regPlaceholder}
                  className="w-full px-3.5 py-2.5 text-sm font-mono uppercase bg-[#F9F9F7] border border-[#CBC8BE] rounded-[2px] focus:bg-white focus:outline-none focus:border-[#145A38]"
                />
                {rtoDetectedNote && (
                  <p className="text-xs text-[#145A38] mt-1 font-mono font-medium">{rtoDetectedNote}</p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="v-brand" className="block text-xs font-semibold text-[#151614] mb-1">
                    {t.brandLabel} *
                  </label>
                  <input
                    id="v-brand"
                    type="text"
                    required
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    placeholder={t.brandPlaceholder}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F9F9F7] border border-[#CBC8BE] rounded-[2px] focus:bg-white focus:outline-none focus:border-[#145A38]"
                  />
                </div>
                <div>
                  <label htmlFor="v-model" className="block text-xs font-semibold text-[#151614] mb-1">
                    {t.modelLabel} *
                  </label>
                  <input
                    id="v-model"
                    type="text"
                    required
                    value={model}
                    onChange={(e) => setModel(e.target.value)}
                    placeholder={t.modelPlaceholder}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F9F9F7] border border-[#CBC8BE] rounded-[2px] focus:bg-white focus:outline-none focus:border-[#145A38]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="v-fuel" className="block text-xs font-semibold text-[#151614] mb-1">
                    {t.fuelLabel}
                  </label>
                  <select
                    id="v-fuel"
                    value={fuel}
                    onChange={(e) => setFuel(e.target.value as FuelType)}
                    className="w-full px-3 py-2.5 text-sm border border-[#CBC8BE] rounded-[2px] bg-white focus:outline-none focus:border-[#145A38]"
                  >
                    <option value="petrol">Petrol</option>
                    <option value="diesel">Diesel</option>
                    <option value="cng">CNG / LPG</option>
                    <option value="electric">Electric</option>
                    <option value="hybrid">Hybrid</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="v-year" className="block text-xs font-semibold text-[#151614] mb-1">
                    {t.yearLabel}
                  </label>
                  <select
                    id="v-year"
                    value={year}
                    onChange={(e) => setYear(Number(e.target.value))}
                    className="w-full px-3 py-2.5 text-sm font-mono tabular-nums border border-[#CBC8BE] rounded-[2px] bg-white focus:outline-none focus:border-[#145A38]"
                  >
                    {YEARS.map((y) => (
                      <option key={y} value={y}>
                        {y}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <span className="block text-xs font-semibold text-[#151614] mb-1.5">
                  {t.conditionLabel}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {(['running', 'not-running', 'accident', 'parts-missing'] as VehicleCondition[]).map(
                    (condKey) => (
                      <button
                        key={condKey}
                        type="button"
                        onClick={() => setCondition(condKey)}
                        className={`px-3 py-2.5 text-xs font-medium rounded-[2px] border text-left transition-colors ${
                          condition === condKey
                            ? 'border-[#145A38] bg-[#EAF3EE] text-[#151614] font-semibold'
                            : 'border-[#DAD8CF] text-[#52524B] hover:border-[#151614]/40'
                        }`}
                      >
                        {t.conditions[condKey]}
                      </button>
                    )
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-[#151614] border border-[#CBC8BE] rounded-[2px] hover:bg-[#F4F3EE] whitespace-nowrap shrink-0"
                >
                  <ArrowLeft className="w-4 h-4" />
                  {t.back}
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-white bg-[#145A38] rounded-[2px] hover:bg-[#0E442A] transition-colors whitespace-nowrap shrink-0"
                >
                  {t.next}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}

          {/* STEP 3: Gujarat Location & Pincode */}
          {step === 3 && (
            <form onSubmit={handleStep3Next} className="space-y-4">
              <div>
                <label htmlFor="g-city" className="block text-xs font-semibold text-[#151614] mb-1">
                  {t.cityLabel} *
                </label>
                <select
                  id="g-city"
                  value={citySlug}
                  onChange={(e) => {
                    const slug = e.target.value;
                    setCitySlug(slug);
                    const found = GUJARAT_CITIES.find((c) => c.slug === slug);
                    if (found) setPincode(found.defaultPincode);
                  }}
                  className="w-full px-3.5 py-2.5 text-sm border border-[#CBC8BE] rounded-[2px] bg-white focus:outline-none focus:border-[#145A38]"
                >
                  <optgroup label="Tier 1 — Same-Day Free Pickup (Ahmedabad Region)">
                    {GUJARAT_CITIES.filter((c) => c.tier === 1).map((c) => (
                      <option key={c.slug} value={c.slug}>
                        {c.nameEn} ({c.rtoCode})
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="Tier 2 — Major Gujarat Cities (24–48 hrs)">
                    {GUJARAT_CITIES.filter((c) => c.tier === 2).map((c) => (
                      <option key={c.slug} value={c.slug}>
                        {c.nameEn} ({c.rtoCode})
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="Tier 3 — Regional Gujarat Cities">
                    {GUJARAT_CITIES.filter((c) => c.tier === 3).map((c) => (
                      <option key={c.slug} value={c.slug}>
                        {c.nameEn} ({c.rtoCode})
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="Tier 4 — GIDC Industrial Clusters">
                    {GUJARAT_CITIES.filter((c) => c.tier === 4).map((c) => (
                      <option key={c.slug} value={c.slug}>
                        {c.nameEn} ({c.rtoCode})
                      </option>
                    ))}
                  </optgroup>
                </select>
              </div>

              <div>
                <label htmlFor="g-pin" className="block text-xs font-semibold text-[#151614] mb-1">
                  {t.pincodeLabel} *
                </label>
                <input
                  id="g-pin"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  required
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="380015"
                  className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums bg-[#F9F9F7] border border-[#CBC8BE] rounded-[2px] focus:bg-white focus:outline-none focus:border-[#145A38]"
                />
              </div>

              {selectedCityObj && (
                <div className="p-3.5 bg-[#F4F3EE] border border-[#DAD8CF] text-xs text-[#52524B] space-y-1">
                  <p className="font-semibold text-[#151614]">
                    {selectedCityObj.nameEn} · {selectedCityObj.rtoOfficeName}
                  </p>
                  <p>{selectedCityObj.pickupTiming}</p>
                </div>
              )}

              <div className="flex items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-[#151614] border border-[#CBC8BE] rounded-[2px] hover:bg-[#F4F3EE] whitespace-nowrap shrink-0"
                >
                  <ArrowLeft className="w-4 h-4" />
                  {t.back}
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-white bg-[#145A38] rounded-[2px] hover:bg-[#0E442A] transition-colors whitespace-nowrap shrink-0"
                >
                  {t.next}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}

          {/* STEP 4: Name + Mobile Verification + DPDP Consent */}
          {step === 4 && (
            <form onSubmit={handleVerifyAndCalculate} className="space-y-4">
              <div>
                <label htmlFor="c-name" className="block text-xs font-semibold text-[#151614] mb-1">
                  {t.nameLabel} *
                </label>
                <input
                  id="c-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g. Rajeshbhai Patel"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F9F9F7] border border-[#CBC8BE] rounded-[2px] focus:bg-white focus:outline-none focus:border-[#145A38]"
                />
              </div>

              <div>
                <label htmlFor="c-mobile" className="block text-xs font-semibold text-[#151614] mb-1">
                  {t.mobileLabel} *
                </label>
                <div className="flex">
                  <span className="inline-flex items-center px-3 text-sm font-mono text-[#52524B] bg-[#ECEAE2] border border-r-0 border-[#CBC8BE]">
                    +91
                  </span>
                  <input
                    id="c-mobile"
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    required
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    placeholder="98250 12345"
                    className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums bg-[#F9F9F7] border border-[#CBC8BE] focus:bg-white focus:outline-none focus:border-[#145A38]"
                  />
                </div>
              </div>

              <label className="flex items-start gap-2.5 text-xs text-[#52524B] cursor-pointer">
                <input
                  type="checkbox"
                  checked={consentChecked}
                  onChange={(e) => setConsentChecked(e.target.checked)}
                  className="mt-0.5 h-4 w-4 accent-[#145A38]"
                />
                <span>
                  {t.consentPrefix}{' '}
                  <Link
                    to={`${prefix}/privacy-policy/`}
                    className="text-[#145A38] underline font-semibold"
                  >
                    {t.privacyLink}
                  </Link>
                  .
                </span>
              </label>

              {otpSent && (
                <div className="p-3.5 bg-[#EAF3EE] border border-[#145A38]/30 space-y-2">
                  <div className="flex items-center justify-between text-xs text-[#145A38] font-semibold">
                    <span>{t.otpLabel}</span>
                    <span className="font-mono">Demo Code: {generatedOtp}</span>
                  </div>
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={4}
                    value={otpInput}
                    onChange={(e) => setOtpInput(e.target.value.replace(/\D/g, '').slice(0, 4))}
                    className="w-full px-3.5 py-2 text-base font-mono tracking-widest text-center bg-white border border-[#145A38]/40 focus:outline-none focus:border-[#145A38]"
                  />
                </div>
              )}

              <div className="flex items-center justify-between gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setOtpSent(false);
                    setStep(3);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-[#151614] border border-[#CBC8BE] rounded-[2px] hover:bg-[#F4F3EE] whitespace-nowrap shrink-0"
                >
                  <ArrowLeft className="w-4 h-4" />
                  {t.back}
                </button>
                {!otpSent ? (
                  <button
                    type="button"
                    onClick={handleSendOtp}
                    className="px-5 py-2.5 text-sm font-semibold text-white bg-[#145A38] rounded-[2px] hover:bg-[#0E442A] transition-colors whitespace-nowrap shrink-0"
                  >
                    {t.sendOtp}
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="px-5 py-2.5 text-sm font-semibold text-white bg-[#145A38] rounded-[2px] hover:bg-[#0E442A] transition-colors whitespace-nowrap shrink-0"
                  >
                    {t.verifyAndShow}
                  </button>
                )}
              </div>
            </form>
          )}
        </>
      ) : (
        /* STEP 5: ONE RESULT SCREEN — ARCHITECTURAL QUOTE LEDGER */
        result && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#DAD8CF]">
              <div>
                <p className="text-xs font-mono text-[#52524B]">
                  {result.quoteId} · {brand} {model} ({year})
                </p>
                <h3 className="text-lg font-extrabold text-[#151614] mt-0.5 font-display">{t.resultTitle}</h3>
              </div>
              <button
                type="button"
                onClick={resetForm}
                className="text-xs font-semibold text-[#145A38] hover:underline whitespace-nowrap shrink-0 no-print"
              >
                {t.recalculate}
              </button>
            </div>

            {/* Primary Scrap Range */}
            <div className="p-4 bg-[#151614] text-white">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-xs text-[#C8C6BE]">{t.scrapValueLabel}</span>
                <span className="text-xs text-[#E8B168] font-medium">{t.indicativeBadge}</span>
              </div>
              <p className="text-2xl sm:text-3xl font-bold font-mono tabular-nums mt-1.5 tracking-tight">
                {formatInr(result.minScrapValue)} – {formatInr(result.maxScrapValue)}
              </p>
              <p className="text-xs text-[#C8C6BE] mt-2">
                {lang === 'gu' ? result.pickupNoteGu : result.pickupNoteEn}
              </p>
            </div>

            {/* 3-Line "Why This Price" Breakdown */}
            <div className="border-t border-b border-[#DAD8CF] py-4">
              <h4 className="text-xs font-mono font-semibold text-[#52524B] uppercase tracking-wider mb-3">
                {t.whyThisPrice}
              </h4>
              <dl className="space-y-2.5 text-sm">
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-[#52524B]">
                    1. {t.lineMetal}{' '}
                    <span className="text-xs font-mono">
                      (~{result.breakdown.metalWeightKg} kg × ₹{result.breakdown.metalRatePerKg}/kg)
                    </span>
                  </dt>
                  <dd className="font-mono font-semibold text-[#151614] tabular-nums shrink-0">
                    +{formatInr(result.breakdown.metalWeightValue)}
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-[#52524B]">2. {t.lineParts}</dt>
                  <dd className="font-mono font-semibold text-[#151614] tabular-nums shrink-0">
                    +{formatInr(result.breakdown.usablePartsValue)}
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4 pt-2 border-t border-[#ECEAE2]">
                  <dt className="text-[#52524B]">
                    3. {t.lineDeductions}
                    <span className="block text-xs text-[#737269]">
                      {lang === 'gu' ? result.breakdown.deductionReasonGu : result.breakdown.deductionReasonEn}
                    </span>
                  </dt>
                  <dd className="font-mono font-semibold text-[#151614] tabular-nums shrink-0">
                    {result.breakdown.deductionsValue > 0
                      ? `-${formatInr(result.breakdown.deductionsValue)}`
                      : '₹0'}
                  </dd>
                </div>
              </dl>
            </div>

            {/* New-Vehicle Benefits */}
            <div className="p-4 bg-[#F4F3EE] border border-[#DAD8CF]">
              <h4 className="text-xs font-mono font-semibold text-[#145A38] uppercase tracking-wider mb-3">
                {t.newVehicleBenefitsTitle}
              </h4>
              <dl className="space-y-2 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-[#52524B]">
                    {t.roadTaxLabel} ({result.newVehicleBenefits.roadTaxRebatePercent}%)
                  </dt>
                  <dd className="font-mono font-semibold text-[#145A38] tabular-nums shrink-0">
                    ~{formatInr(result.newVehicleBenefits.estimatedRoadTaxSaving)}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-[#52524B]">{t.regFeeLabel}</dt>
                  <dd className="font-mono font-semibold text-[#145A38] tabular-nums shrink-0">
                    ~{formatInr(result.newVehicleBenefits.registrationFeeWaiver)}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-[#52524B]">{t.dealerDiscountLabel}</dt>
                  <dd className="font-mono font-semibold text-[#145A38] tabular-nums shrink-0">
                    Up to {formatInr(result.newVehicleBenefits.dealerOemDiscountEstimate)}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3 pt-2.5 mt-2 border-t border-[#DAD8CF] font-bold text-[#151614]">
                  <dt>{t.combinedPotential}</dt>
                  <dd className="font-mono tabular-nums text-base shrink-0">
                    {formatInr(result.newVehicleBenefits.totalIndicativeValueMin)} –{' '}
                    {formatInr(result.newVehicleBenefits.totalIndicativeValueMax)}
                  </dd>
                </div>
              </dl>
              <p className="text-xs text-[#52524B] mt-2.5">
                {t.valid48}.{' '}
                <Link to={`${prefix}/terms/`} className="underline text-[#151614]">
                  View discount T&C
                </Link>
              </p>
            </div>

            {!pickupConfirmed ? (
              <div className="space-y-3 no-print">
                <div className="flex flex-col sm:flex-row gap-2">
                  <select
                    aria-label="Preferred pickup slot"
                    value={pickupSlot}
                    onChange={(e) => setPickupSlot(e.target.value)}
                    className="flex-1 px-3 py-2.5 text-sm border border-[#CBC8BE] rounded-[2px] bg-white"
                  >
                    <option>Today · 2:00 PM – 6:00 PM (Tier-1 Cities)</option>
                    <option>Tomorrow · 10:00 AM – 1:00 PM</option>
                    <option>Tomorrow · 2:00 PM – 6:00 PM</option>
                    <option>This Weekend · 10:00 AM – 4:00 PM</option>
                  </select>
                  <button
                    type="button"
                    onClick={handleConfirmPickup}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#145A38] rounded-[2px] hover:bg-[#0E442A] transition-colors whitespace-nowrap shrink-0"
                  >
                    <Calendar className="w-4 h-4" />
                    {t.btnConfirmPickup}
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <a
                    href={buildWhatsAppQuoteUrl(
                      {
                        category,
                        registrationNumber,
                        brand,
                        model,
                        fuel,
                        year,
                        condition,
                        citySlug,
                        pincode,
                        customerName,
                        mobile,
                      },
                      result,
                      lang
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent({
                        event: 'whatsapp_click',
                        city: citySlug,
                        vehicle_category: category,
                        language: lang,
                        quote_id: result.quoteId,
                      })
                    }
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#145A38] bg-[#EAF3EE] border border-[#145A38]/30 rounded-[2px] hover:bg-[#145A38]/10 transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" />
                    {t.btnWhatsApp}
                  </a>
                  <a
                    href={`tel:${SITE_CONFIG.phoneRaw}`}
                    onClick={() =>
                      trackEvent({
                        event: 'call_click',
                        city: citySlug,
                        vehicle_category: category,
                        language: lang,
                        quote_id: result.quoteId,
                      })
                    }
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#151614] bg-white border border-[#CBC8BE] rounded-[2px] hover:bg-[#F4F3EE] transition-colors whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4 shrink-0" />
                    {t.btnCall}: {SITE_CONFIG.phoneDisplay}
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#52524B] hover:text-[#151614]"
                >
                  <Printer className="w-3.5 h-3.5" />
                  {t.btnPrint}
                </button>
              </div>
            ) : (
              <div className="p-4 bg-[#EAF3EE] border border-[#145A38]/30 text-sm text-[#151614] space-y-2">
                <div className="flex items-center gap-2 font-semibold text-[#145A38]">
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  <span>{t.pickupConfirmedTitle}</span>
                </div>
                <p className="text-xs text-[#52524B]">
                  Slot: <strong>{pickupSlot}</strong> · Reference ID:{' '}
                  <span className="font-mono font-semibold text-[#151614]">{result.quoteId}</span>
                </p>
                <p className="text-xs text-[#52524B]">
                  Track progress anytime on our{' '}
                  <Link to={`${prefix}/track-status/`} className="text-[#145A38] font-semibold underline">
                    Live Status Tracker
                  </Link>
                  .
                </p>
              </div>
            )}

            <div className="pt-3 border-t border-[#DAD8CF]">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#151614] mb-2">
                <ShieldCheck className="w-4 h-4 text-[#145A38]" />
                <span>{t.docsChecklistTitle}</span>
              </div>
              <ul className="text-xs text-[#52524B] space-y-1 list-disc pl-4">
                <li>Original RC (or police lost-RC report + DigiLocker extract)</li>
                <li>Registered owner PAN Card & Aadhaar Card</li>
                <li>Cancelled cheque / bank passbook for NEFT/IMPS/UPI transfer</li>
                <li>Form 35 + Bank NOC only if an active loan is shown on RC</li>
              </ul>
              <p className="text-xs text-[#52524B] mt-2">
                Missing RC or active loan?{' '}
                <Link to={`${prefix}/documents-required/`} className="text-[#145A38] font-semibold underline">
                  Run Eligibility Checker
                </Link>
              </p>
            </div>
          </div>
        )
      )}
    </div>
  );
}
