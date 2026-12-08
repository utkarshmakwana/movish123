import React, { useState } from 'react';
import {
  Wrench,
  ShieldCheck,
  CheckCircle2,
  Phone,
  MessageCircle,
  ArrowRight,
  Cog,
  CarFront,
  Lightbulb,
  Disc,
  BatteryCharging,
  Wind,
} from 'lucide-react';
import { Layout } from '../components/Layout';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SITE_CONFIG } from '../data/siteConfig';
import { Lang } from '../data/i18n';
import { trackEvent, buildGeneralWhatsAppUrl, submitLeadToCRM } from '../utils/analytics';

export function BuySparesPage({ lang = 'en' }: { lang?: Lang }) {
  const prefix = lang === 'gu' ? '/gu' : '';
  const breadcrumbs = [
    { name: 'Home', path: `${prefix}/` },
    { name: 'Buy Spares', path: `${prefix}/buy-spares/` },
  ];

  const [vehicleModel, setVehicleModel] = useState('');
  const [partNeeded, setPartNeeded] = useState('');
  const [city, setCity] = useState('Ahmedabad');
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const spareCategories = [
    {
      title: 'Engines & Gearboxes',
      desc: 'Tested petrol, diesel, and CNG engine blocks, cylinder heads, and manual/automatic transmissions.',
      icon: Cog,
    },
    {
      title: 'Doors, Bonnets & Body Panels',
      desc: 'Original factory-fit doors, fenders, tailgates, and bumpers for hatchbacks, sedans, and SUVs.',
      icon: CarFront,
    },
    {
      title: 'Headlights, Tail Lights & Mirrors',
      desc: 'Genuine OEM headlamp assemblies, rear lamps, fog lights, and side-view mirrors.',
      icon: Lightbulb,
    },
    {
      title: 'Alloy Wheels, Rims & Axles',
      desc: 'Checked alloy rims, steel wheels, suspension struts, and steering racks.',
      icon: Disc,
    },
    {
      title: 'AC Compressors & Radiators',
      desc: 'Cooling fans, condensers, AC compressors, and alternators inspected before dispatch.',
      icon: Wind,
    },
    {
      title: 'Batteries, Starters & EV Parts',
      desc: 'Starter motors, wiring harnesses, ECUs, and tested EV motor/controller components.',
      icon: BatteryCharging,
    },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanMobile = mobile.replace(/\D/g, '');
    if (!vehicleModel.trim() || !partNeeded.trim() || !name.trim() || !/^[6-9]\d{9}$/.test(cleanMobile)) {
      setErrorMsg('Please fill in vehicle model, spare part needed, your name, and a valid 10-digit mobile number.');
      return;
    }
    setErrorMsg(null);
    const msg = `Hello Movish Recycling LLP,\nI want to enquire about buying a spare part:\n\n1. Vehicle Make & Model: ${vehicleModel.trim()}\n2. Spare Part Needed: ${partNeeded.trim()}\n3. City: ${city.trim()}\n4. Name: ${name.trim()}\n5. Mobile: ${cleanMobile}`;
    const url = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;
    setSubmittedUrl(url);
    trackEvent({ event: 'whatsapp_click', city: city.trim(), language: lang, label: 'buy_spares_form' });
    await submitLeadToCRM({
      type: 'buy_spares',
      vehicleModel: vehicleModel.trim(),
      partNeeded: partNeeded.trim(),
      city: city.trim(),
      customerName: name.trim(),
      mobile: cleanMobile,
    });
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <Layout lang={lang}>
      <SEOHead
        lang={lang}
        title="Buy Genuine Used Car & Bike Spare Parts in Ahmedabad | Movish"
        description="Buy tested, genuine OEM used spare parts recovered from end-of-life vehicles at Movish Recycling LLP Ahmedabad RVSF. Engines, doors, headlights, wheels & more."
        breadcrumbs={breadcrumbs}
      />

      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 space-y-12">
        <div className="max-w-3xl space-y-3">
          <Breadcrumbs items={breadcrumbs} />
          <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#D62828]">
            Genuine Recovered OEM Parts · Ahmedabad
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0F172A] tracking-tight font-display">
            Buy Quality-Checked OEM Spare Parts
          </h1>
          <p className="text-base sm:text-lg text-[#475569] leading-relaxed">
            Every usable part recovered at our Bakrol Circle, Ahmedabad RVSF plant is inspected, catalogued, and offered at transparent prices — saving up to 50–70% compared to brand-new showroom parts.
          </p>
        </div>

        {/* Highlights Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { title: '100% Original OEM Parts', desc: 'Sourced directly from legally scrapped vehicles at our RVSF.' },
            { title: 'Inspected Before Sale', desc: 'Physical check and photo/video confirmation before pickup or dispatch.' },
            { title: 'Pickup or Gujarat Delivery', desc: 'Collect from our Bakrol Circle plant or request courier/transport.' },
          ].map((h) => (
            <div key={h.title} className="bg-[#EFF4FA] border border-[#1B3B73]/20 rounded-2xl p-5 flex items-start gap-3">
              <ShieldCheck className="w-6 h-6 text-[#1B3B73] shrink-0 mt-0.5" />
              <div>
                <h2 className="text-base font-bold text-[#0F172A] font-display">{h.title}</h2>
                <p className="text-sm text-[#475569] mt-1">{h.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Spare Categories Grid */}
        <div className="space-y-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] font-display">
            Spare Part Categories Available
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {spareCategories.map((cat) => {
              const Icon = cat.icon;
              return (
                <div
                  key={cat.title}
                  className="bg-white border border-[#E2E8F0] border-t-4 border-t-[#1B3B73] rounded-2xl p-6 space-y-3"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#EFF4FA] text-[#1B3B73] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-[#0F172A] font-display">{cat.title}</h3>
                  <p className="text-sm sm:text-base text-[#475569] leading-relaxed">{cat.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Spare Part Enquiry Form + Direct Contact */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 bg-white border border-[#E2E8F0] border-t-4 border-t-[#D62828] rounded-3xl p-6 sm:p-8 shadow-sm">
            <h2 className="text-2xl font-extrabold text-[#0F172A] font-display mb-2">
              Check Spare Part Availability
            </h2>
            <p className="text-base text-[#475569] mb-6">
              Tell us which part you need and we will share photos and pricing on WhatsApp.
            </p>

            {errorMsg && (
              <div role="alert" className="mb-4 px-4 py-3 text-sm text-red-900 bg-red-50 border border-red-200 rounded-lg">
                {errorMsg}
              </div>
            )}

            {submittedUrl ? (
              <div role="status" aria-live="polite" className="p-6 bg-[#EFF4FA] rounded-2xl text-center space-y-4">
                <CheckCircle2 className="w-10 h-10 text-[#1B3B73] mx-auto" />
                <h3 className="text-xl font-bold text-[#0F172A]">Spare Enquiry Ready!</h3>
                <p className="text-sm text-[#475569]">Click below if WhatsApp did not open automatically.</p>
                <a
                  href={submittedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-bold text-white bg-[#1B3B73] rounded-full"
                >
                  <MessageCircle className="w-4 h-4" /> Send on WhatsApp
                </a>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="sp-model" className="block text-sm font-semibold text-[#0F172A] mb-1.5">
                      Vehicle Make & Model *
                    </label>
                    <input
                      id="sp-model"
                      type="text"
                      required
                      value={vehicleModel}
                      onChange={(e) => setVehicleModel(e.target.value)}
                      placeholder="e.g. Maruti Swift 2012"
                      className="w-full min-h-[48px] px-4 py-2.5 text-base bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg"
                    />
                  </div>
                  <div>
                    <label htmlFor="sp-part" className="block text-sm font-semibold text-[#0F172A] mb-1.5">
                      Spare Part Needed *
                    </label>
                    <input
                      id="sp-part"
                      type="text"
                      required
                      value={partNeeded}
                      onChange={(e) => setPartNeeded(e.target.value)}
                      placeholder="e.g. Left Front Door / Headlight"
                      className="w-full min-h-[48px] px-4 py-2.5 text-base bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="sp-city" className="block text-sm font-semibold text-[#0F172A] mb-1.5">
                      Your City *
                    </label>
                    <input
                      id="sp-city"
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full min-h-[48px] px-4 py-2.5 text-base bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg"
                    />
                  </div>
                  <div>
                    <label htmlFor="sp-name" className="block text-sm font-semibold text-[#0F172A] mb-1.5">
                      Your Name *
                    </label>
                    <input
                      id="sp-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full Name"
                      className="w-full min-h-[48px] px-4 py-2.5 text-base bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg"
                    />
                  </div>
                  <div>
                    <label htmlFor="sp-mobile" className="block text-sm font-semibold text-[#0F172A] mb-1.5">
                      Mobile Number *
                    </label>
                    <input
                      id="sp-mobile"
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      required
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
                      placeholder="95120 72087"
                      className="w-full min-h-[48px] px-4 py-2.5 text-base font-mono bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 text-[15px] font-bold text-white bg-[#D62828] rounded-full hover:bg-[#B91C1C] transition-colors cursor-pointer"
                >
                  <Wrench className="w-4 h-4" />
                  <span>Request Part on WhatsApp</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>

          <div className="lg:col-span-5 bg-[#0B1B3A] text-white rounded-3xl p-8 space-y-5">
            <h2 className="text-2xl font-extrabold font-display">Visit Our Spares Counter</h2>
            <p className="text-base text-[#DBEAFE] leading-relaxed">
              Need urgent parts for a workshop or personal car? Call or visit our Bakrol Circle facility in Ahmedabad.
            </p>
            <p className="text-sm text-[#CBD5E1]">{SITE_CONFIG.address.full}</p>
            <div className="flex flex-col gap-3 pt-2">
              <a
                href={`tel:${SITE_CONFIG.phoneRaw}`}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold text-[#0F172A] bg-white rounded-full hover:bg-[#F1F5F9]"
              >
                <Phone className="w-4 h-4 text-[#1B3B73]" />
                Call {SITE_CONFIG.phoneDisplay}
              </a>
              <a
                href={buildGeneralWhatsAppUrl('Hello Movish Recycling LLP, I am looking to buy used OEM spare parts.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold text-white bg-[#D62828] rounded-full hover:bg-[#B91C1C]"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Spares Desk
              </a>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
