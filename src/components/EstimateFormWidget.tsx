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
  variant?: 'card' | 'horizontal';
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
  variant = 'card',
}: EstimateFormWidgetProps) {
  const initialCategory =
    VEHICLE_CATEGORIES.find((c) => c.id === defaultCategory)?.value ?? 'Car / SUV';
  const initialCity =
    GUJARAT_CITIES.find((c) => c.slug === defaultCitySlug)?.nameEn ?? 'Ahmedabad';

  const [vehicleCategory, setVehicleCategory] = useState(initialCategory);
  const [vehicleLocation, setVehicleLocation] = useState(initialCity);
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');

  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedWhatsAppUrl, setSubmittedWhatsAppUrl] = useState<string | null>(null);

  const buildDirectWhatsAppUrl = () => {
    const message =
      lang === 'gu'
        ? `નમસ્તે Movish Recycling LLP,\nમારે વાહન સ્ક્રેપ અંદાજ જોઈએ છે:\n\n1. વાહનની શ્રેણી: ${vehicleCategory}\n2. સ્થળ: ${vehicleLocation.trim()}\n3. નામ: ${name.trim()}\n4. મોબાઇલ નંબર: ${mobile.trim()}`
        : `Hello Movish Recycling LLP,\nI would like an instant vehicle scrap quote:\n\n1. Vehicle Category: ${vehicleCategory}\n2. Vehicle Location: ${vehicleLocation.trim()}\n3. Name: ${name.trim()}\n4. Mobile Number: ${mobile.trim()}`;

    return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanMobile = mobile.replace(/\D/g, '');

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
      vehicleLocation: vehicleLocation.trim(),
      customerName: name.trim(),
      mobile: cleanMobile,
      language: lang,
    });

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const handleReset = () => {
    setSubmittedWhatsAppUrl(null);
    setName('');
    setMobile('');
    setErrorMsg(null);
  };

  const isHorizontal = variant === 'horizontal';

  return (
    <div
      id="estimate-widget"
      className={`bg-white border border-[#E2E8F0] text-[#0F172A] ${
        isHorizontal
          ? 'rounded-2xl sm:rounded-3xl p-5 sm:p-6 lg:px-8 lg:py-6 shadow-[0_24px_60px_-15px_rgba(11,27,58,0.35)] border-t-4 border-t-[#D62828]'
          : 'rounded-3xl p-6 sm:p-8 shadow-[0_24px_60px_-15px_rgba(11,27,58,0.35)] border-t-4 border-t-[#D62828]'
      }`}
    >
      {!submittedWhatsAppUrl ? (
        <>
          {!compactHeader && (
            <div className={isHorizontal ? 'mb-4' : 'mb-5'}>
              <h2 className="text-lg sm:text-xl font-extrabold text-[#0F172A] tracking-tight font-display">
                {lang === 'gu' ? 'તાત્કાલિક સ્ક્રેપ મૂલ્ય અંદાજ મેળવો' : 'Get Instant Scrap Value Estimate'}
              </h2>
            </div>
          )}

          {errorMsg && (
            <div
              role="alert"
              className="mb-4 px-4 py-3 text-sm font-medium text-red-900 bg-red-50 border border-red-200 rounded-lg"
            >
              {errorMsg}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className={
              isHorizontal
                ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3.5 items-end'
                : 'space-y-4'
            }
            noValidate
          >
            {/* 1. Vehicle Category */}
            <div className={isHorizontal ? 'lg:col-span-3' : ''}>
              <label htmlFor="est-category" className="block text-xs sm:text-sm font-semibold text-[#0F172A] mb-1.5">
                {lang === 'gu' ? '1. વાહનની શ્રેણી *' : 'Vehicle Category *'}
              </label>
              <select
                id="est-category"
                name="vehicleCategory"
                required
                value={vehicleCategory}
                onChange={(e) => setVehicleCategory(e.target.value)}
                className="w-full min-h-[46px] px-3.5 py-2 text-sm sm:text-base bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-[#0F172A] focus:bg-white focus:border-[#1B3B73]"
              >
                {VEHICLE_CATEGORIES.map((cat) => (
                  <option key={cat.value} value={cat.value}>
                    {lang === 'gu' ? cat.labelGu : cat.labelEn}
                  </option>
                ))}
              </select>
            </div>

            {/* 2. Vehicle Location */}
            <div className={isHorizontal ? 'lg:col-span-2' : ''}>
              <label htmlFor="est-location" className="block text-xs sm:text-sm font-semibold text-[#0F172A] mb-1.5">
                {lang === 'gu' ? '2. વાહનનું સ્થળ *' : 'Vehicle Location *'}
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
                placeholder="e.g. Ahmedabad"
                className="w-full min-h-[46px] px-3.5 py-2 text-sm sm:text-base bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-[#0F172A] placeholder:text-[#64748B] focus:bg-white focus:border-[#1B3B73]"
              />
              <datalist id="gujarat-cities-list">
                {GUJARAT_CITIES.map((c) => (
                  <option key={c.slug} value={c.nameEn} />
                ))}
              </datalist>
            </div>

            {/* 3. Name & 4. Mobile Number */}
            <div
              className={
                isHorizontal
                  ? 'sm:col-span-2 lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 gap-3.5'
                  : 'grid grid-cols-1 sm:grid-cols-2 gap-4'
              }
            >
              <div>
                <label htmlFor="est-name" className="block text-xs sm:text-sm font-semibold text-[#0F172A] mb-1.5">
                  {lang === 'gu' ? '3. તમારું નામ *' : 'Name *'}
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
                  className="w-full min-h-[46px] px-3.5 py-2 text-sm sm:text-base bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-[#0F172A] placeholder:text-[#64748B] focus:bg-white focus:border-[#1B3B73]"
                />
              </div>

              <div>
                <label htmlFor="est-mobile" className="block text-xs sm:text-sm font-semibold text-[#0F172A] mb-1.5">
                  {lang === 'gu' ? '4. મોબાઇલ નંબર *' : 'Mobile Number *'}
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
                  placeholder="95120 72087"
                  className="w-full min-h-[46px] px-3.5 py-2 text-sm sm:text-base font-mono bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-[#0F172A] placeholder:text-[#64748B] focus:bg-white focus:border-[#1B3B73]"
                />
              </div>
            </div>

            <div className={isHorizontal ? 'sm:col-span-2 lg:col-span-3' : ''}>
              <button
                type="submit"
                className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-2.5 text-[15px] font-bold text-white bg-[#D62828] rounded-full hover:bg-[#B91C1C] transition-all shadow-md hover:shadow-lg cursor-pointer whitespace-nowrap"
              >
                <span>
                  {lang === 'gu'
                    ? 'તાત્કાલિક અંદાજ મેળવો'
                    : 'Get Instant Estimate'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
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
            <p><strong className="text-[#0F172A]">Vehicle:</strong> {vehicleCategory}</p>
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
