import React, { useState } from 'react';
import { MessageCircle, CheckCircle2, ArrowRight, RotateCcw } from 'lucide-react';
import { VehicleCategoryId } from '../data/rateCard';
import { GUJARAT_CITIES } from '../data/cities';
import { SITE_CONFIG } from '../data/siteConfig';
import { Lang } from '../data/i18n';
import { trackEvent, submitLeadToCRM } from '../utils/analytics';

interface EstimateFormWidgetProps {
  lang?: Lang;
  defaultCategory?: VehicleCategoryId;
  defaultCitySlug?: string;
  compactHeader?: boolean;
}

const VEHICLE_CATEGORIES = [
  { value: 'Car / SUV', labelEn: 'Car / SUV', labelGu: 'કાર / SUV', id: 'car' },
  { value: 'Two-Wheeler (Bike / Scooter)', labelEn: 'Two-Wheeler (Bike / Scooter)', labelGu: 'બાઇક / સ્કૂટર', id: 'two-wheeler' },
  { value: 'Auto Rickshaw (3-Wheeler)', labelEn: 'Auto Rickshaw (3-Wheeler)', labelGu: 'ઓટો રિક્ષા', id: 'three-wheeler' },
  { value: 'Truck / LCV / Tempo', labelEn: 'Truck / LCV / Tempo', labelGu: 'ટ્રક / LCV / ટેમ્પો', id: 'truck' },
  { value: 'Bus / School Bus', labelEn: 'Bus / School Bus', labelGu: 'બસ / સ્કૂલ બસ', id: 'bus' },
  { value: 'Electric Vehicle (EV)', labelEn: 'Electric Vehicle (EV)', labelGu: 'ઇલેક્ટ્રિક વાહન (EV)', id: 'electric' },
  { value: 'Other Commercial Vehicle', labelEn: 'Other Commercial Vehicle', labelGu: 'અન્ય કોમર્શિયલ વાહન', id: 'other-commercial' },
];

export function EstimateFormWidget({
  lang = 'en',
  defaultCategory,
  defaultCitySlug = 'ahmedabad',
  compactHeader = false,
}: EstimateFormWidgetProps) {
  const initialCategory =
    VEHICLE_CATEGORIES.find((c) => c.id === defaultCategory)?.value ?? 'Car / SUV';
  const initialCity =
    GUJARAT_CITIES.find((c) => c.slug === defaultCitySlug)?.nameEn ?? 'Ahmedabad';

  const [vehicleCategory, setVehicleCategory] = useState(initialCategory);
  const [vehicleDetails, setVehicleDetails] = useState('');
  const [vehicleLocation, setVehicleLocation] = useState(initialCity);
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');

  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedWhatsAppUrl, setSubmittedWhatsAppUrl] = useState<string | null>(null);

  const buildDirectWhatsAppUrl = () => {
    const message =
      lang === 'gu'
        ? `નમસ્તે Movish Recycling LLP,\nમારે વાહન સ્ક્રેપ અંદાજ જોઈએ છે:\n\n1. વાહનની શ્રેણી: ${vehicleCategory}\n2. મોડેલ અને વિગતો: ${vehicleDetails.trim()}\n3. સ્થળ: ${vehicleLocation.trim()}\n4. નામ: ${name.trim()}\n5. મોબાઇલ નંબર: ${mobile.trim()}`
        : `Hello Movish Recycling LLP,\nI would like an instant vehicle scrap quote:\n\n1. Vehicle Category: ${vehicleCategory}\n2. Vehicle Model & Details: ${vehicleDetails.trim()}\n3. Vehicle Location: ${vehicleLocation.trim()}\n4. Name: ${name.trim()}\n5. Mobile Number: ${mobile.trim()}`;

    return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanMobile = mobile.replace(/\D/g, '');

    if (!vehicleDetails.trim() || vehicleDetails.trim().length < 2) {
      setErrorMsg(
        lang === 'gu'
          ? 'કૃપા કરીને વાહનનું મોડેલ અને વિગતો દાખલ કરો.'
          : 'Please enter your vehicle model and details (e.g. Swift 2010 Petrol).'
      );
      return;
    }
    if (!vehicleLocation.trim() || vehicleLocation.trim().length < 2) {
      setErrorMsg(
        lang === 'gu'
          ? 'કૃપા કરીને વાહનનું સ્થળ દાખલ કરો.'
          : 'Please enter your vehicle location in Gujarat.'
      );
      return;
    }
    if (!name.trim() || name.trim().length < 2) {
      setErrorMsg(
        lang === 'gu' ? 'કૃપા કરીને તમારું નામ દાખલ કરો.' : 'Please enter your name.'
      );
      return;
    }
    if (!/^[6-9]\d{9}$/.test(cleanMobile)) {
      setErrorMsg(
        lang === 'gu'
          ? 'કૃપા કરીને માન્ય 10-અંકનો મોબાઇલ નંબર દાખલ કરો.'
          : 'Please enter a valid 10-digit mobile number.'
      );
      return;
    }

    setErrorMsg(null);
    const whatsappUrl = buildDirectWhatsAppUrl();
    setSubmittedWhatsAppUrl(whatsappUrl);

    trackEvent({
      event: 'estimate_submit',
      city: vehicleLocation.trim(),
      vehicle_category: vehicleCategory,
      language: lang,
    });

    await submitLeadToCRM({
      vehicleCategory,
      vehicleDetails: vehicleDetails.trim(),
      vehicleLocation: vehicleLocation.trim(),
      customerName: name.trim(),
      mobile: cleanMobile,
      language: lang,
    });

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const handleReset = () => {
    setSubmittedWhatsAppUrl(null);
    setVehicleDetails('');
    setName('');
    setMobile('');
    setErrorMsg(null);
  };

  return (
    <div
      id="estimate-widget"
      className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 shadow-[0_20px_50px_-20px_rgba(15,23,42,0.22)] text-[#0F172A]"
    >
      {!submittedWhatsAppUrl ? (
        <>
          {!compactHeader && (
            <div className="mb-6">
              <h2 className="text-2xl font-extrabold text-[#0F172A] tracking-tight font-display">
                {lang === 'gu' ? 'તાત્કાલિક સ્ક્રેપ મૂલ્ય અંદાજ મેળવો' : 'Get Instant Scrap Value Estimate'}
              </h2>
              <p className="text-base text-[#475569] mt-1">
                {lang === 'gu'
                  ? 'ફક્ત 5 વિગતો ભરો — તમારી વિગતો સીધી અમારા WhatsApp પર જશે.'
                  : 'Fill in 5 quick details — sent directly to our WhatsApp desk for an instant quote.'}
              </p>
            </div>
          )}

          {errorMsg && (
            <div
              role="alert"
              className="mb-5 px-4 py-3 text-sm font-medium text-red-900 bg-red-50 border border-red-200 rounded-lg"
            >
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {/* 1. Vehicle Category */}
            <div>
              <label htmlFor="est-category" className="block text-sm font-semibold text-[#0F172A] mb-1.5">
                {lang === 'gu' ? '1. વાહનની શ્રેણી *' : 'Vehicle Category *'}
              </label>
              <select
                id="est-category"
                name="vehicleCategory"
                required
                value={vehicleCategory}
                onChange={(e) => setVehicleCategory(e.target.value)}
                className="w-full min-h-[48px] px-4 py-2.5 text-base bg-white border border-[#CBD5E1] rounded-lg text-[#0F172A] focus:border-[#1B3B73]"
              >
                {VEHICLE_CATEGORIES.map((cat) => (
                  <option key={cat.value} value={cat.value}>
                    {lang === 'gu' ? cat.labelGu : cat.labelEn}
                  </option>
                ))}
              </select>
            </div>

            {/* 2. Vehicle Model & Details */}
            <div>
              <label htmlFor="est-details" className="block text-sm font-semibold text-[#0F172A] mb-1.5">
                {lang === 'gu' ? '2. વાહનનું મોડેલ અને વિગતો *' : 'Vehicle Model & Details *'}
              </label>
              <input
                id="est-details"
                name="vehicleDetails"
                type="text"
                required
                value={vehicleDetails}
                onChange={(e) => {
                  setVehicleDetails(e.target.value);
                  if (errorMsg) setErrorMsg(null);
                }}
                placeholder={
                  lang === 'gu'
                    ? 'દા.ત. Maruti Swift 2010 Petrol, ચાલુ સ્થિતિ'
                    : 'e.g. Maruti Swift 2010 Petrol, Running'
                }
                className="w-full min-h-[48px] px-4 py-2.5 text-base bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg text-[#0F172A] placeholder:text-[#64748B] focus:bg-white focus:border-[#1B3B73]"
              />
            </div>

            {/* 3. Vehicle Location */}
            <div>
              <label htmlFor="est-location" className="block text-sm font-semibold text-[#0F172A] mb-1.5">
                {lang === 'gu' ? '3. વાહનનું સ્થળ (શહેર / વિસ્તાર) *' : 'Vehicle Location *'}
              </label>
              <input
                id="est-location"
                name="vehicleLocation"
                type="text"
                list="gujarat-cities-list"
                required
                autoComplete="address-level2"
                value={vehicleLocation}
                onChange={(e) => {
                  setVehicleLocation(e.target.value);
                  if (errorMsg) setErrorMsg(null);
                }}
                placeholder="e.g. Satellite, Ahmedabad"
                className="w-full min-h-[48px] px-4 py-2.5 text-base bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg text-[#0F172A] placeholder:text-[#64748B] focus:bg-white focus:border-[#1B3B73]"
              />
              <datalist id="gujarat-cities-list">
                {GUJARAT_CITIES.map((c) => (
                  <option key={c.slug} value={c.nameEn} />
                ))}
              </datalist>
            </div>

            {/* 4. Name & 5. Mobile Number */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="est-name" className="block text-sm font-semibold text-[#0F172A] mb-1.5">
                  {lang === 'gu' ? '4. તમારું નામ *' : 'Name *'}
                </label>
                <input
                  id="est-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errorMsg) setErrorMsg(null);
                  }}
                  placeholder={lang === 'gu' ? 'તમારું પૂરું નામ' : 'Your full name'}
                  className="w-full min-h-[48px] px-4 py-2.5 text-base bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg text-[#0F172A] placeholder:text-[#64748B] focus:bg-white focus:border-[#1B3B73]"
                />
              </div>

              <div>
                <label htmlFor="est-mobile" className="block text-sm font-semibold text-[#0F172A] mb-1.5">
                  {lang === 'gu' ? '5. મોબાઇલ નંબર *' : 'Mobile Number *'}
                </label>
                <input
                  id="est-mobile"
                  name="mobile"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  maxLength={10}
                  required
                  value={mobile}
                  onChange={(e) => {
                    setMobile(e.target.value.replace(/\D/g, '').slice(0, 10));
                    if (errorMsg) setErrorMsg(null);
                  }}
                  placeholder="98250 12345"
                  className="w-full min-h-[48px] px-4 py-2.5 text-base font-mono bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg text-[#0F172A] placeholder:text-[#64748B] focus:bg-white focus:border-[#1B3B73]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full min-h-[52px] mt-2 inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-base font-bold text-white bg-[#1B3B73] rounded-xl hover:bg-[#132B54] transition-colors shadow-sm cursor-pointer"
            >
              <MessageCircle className="w-5 h-5" />
              <span>
                {lang === 'gu'
                  ? 'WhatsApp પર તાત્કાલિક અંદાજ મેળવો'
                  : 'Get Instant Estimate on WhatsApp'}
              </span>
              <ArrowRight className="w-5 h-5" />
            </button>

            <p className="text-sm text-[#475569] text-center pt-1">
              {lang === 'gu'
                ? 'કોઈ OTP કે કેપ્ચા નહીં · સીધો WhatsApp ક્વોટ'
                : 'No OTP · No CAPTCHA · Instant WhatsApp response'}
            </p>
          </form>
        </>
      ) : (
        <div role="status" aria-live="polite" className="py-4 space-y-5 text-center">
          <div className="w-14 h-14 rounded-full bg-[#EFF4FA] text-[#1B3B73] flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <div className="space-y-2">
            <h3 className="text-2xl font-extrabold text-[#0F172A] font-display">
              {lang === 'gu' ? 'તમારી વિગતો તૈયાર છે!' : 'Details Ready for WhatsApp!'}
            </h3>
            <p className="text-base text-[#475569]">
              {lang === 'gu'
                ? 'જો WhatsApp આપમેળે ન ખૂલ્યું હોય, તો નીચેના બટન પર ક્લિક કરીને સીધો સંદેશ મોકલો.'
                : 'Your vehicle details have been prepared. Click below if WhatsApp did not open automatically.'}
            </p>
          </div>

          <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-4 text-left text-sm space-y-1.5">
            <p><strong className="text-[#0F172A]">Vehicle:</strong> {vehicleCategory} — {vehicleDetails}</p>
            <p><strong className="text-[#0F172A]">Location:</strong> {vehicleLocation}</p>
            <p><strong className="text-[#0F172A]">Contact:</strong> {name} ({mobile})</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={submittedWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 text-base font-bold text-white bg-[#1B3B73] rounded-xl hover:bg-[#132B54] transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              {lang === 'gu' ? 'WhatsApp પર મોકલો' : 'Send on WhatsApp Now'}
            </a>
            <button
              type="button"
              onClick={handleReset}
              className="min-h-[48px] inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-[#0F172A] border border-[#CBD5E1] rounded-xl hover:bg-[#F1F5F9]"
            >
              <RotateCcw className="w-4 h-4" />
              {lang === 'gu' ? 'નવો અંદાજ' : 'New Estimate'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
