import { SITE_CONFIG } from '../data/siteConfig';
import { EstimateInput, EstimateResult, formatInr } from '../data/rateCard';

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
  }
}

export interface AnalyticsPayload {
  event: 'estimate_submit' | 'call_click' | 'whatsapp_click' | 'pickup_slot_confirm' | 'fleet_enquiry' | 'eligibility_check';
  page_url?: string;
  city?: string;
  vehicle_category?: string;
  language?: 'en' | 'gu';
  traffic_source?: string;
  quote_id?: string;
  label?: string;
}

export function getTrafficSource(): string {
  if (typeof window === 'undefined') return 'direct';
  const params = new URLSearchParams(window.location.search);
  const utmSource = params.get('utm_source');
  const utmMedium = params.get('utm_medium');
  if (utmSource) return utmMedium ? `${utmSource}/${utmMedium}` : utmSource;
  if (document.referrer) {
    try {
      return new URL(document.referrer).hostname;
    } catch {
      return 'referral';
    }
  }
  return 'direct';
}

export function trackEvent(payload: AnalyticsPayload): void {
  if (typeof window === 'undefined') return;
  const enriched = {
    ...payload,
    page_url: payload.page_url ?? window.location.pathname,
    traffic_source: payload.traffic_source ?? getTrafficSource(),
    timestamp: new Date().toISOString(),
  };

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(enriched);

  if (typeof window.gtag === 'function') {
    window.gtag('event', payload.event, enriched);
  }
}

export async function submitLeadToCRM(record: Record<string, unknown>): Promise<{ ok: boolean }> {
  const webhookUrl = import.meta.env.VITE_LEAD_WEBHOOK_URL as string | undefined;
  const fullRecord = {
    ...record,
    page_url: typeof window !== 'undefined' ? window.location.href : '',
    traffic_source: getTrafficSource(),
    submitted_at: new Date().toISOString(),
  };

  try {
    // Store locally in browser session so user can revisit their quote ID in Track Status or summary
    const existing = JSON.parse(localStorage.getItem('movish_recent_leads') || '[]');
    localStorage.setItem('movish_recent_leads', JSON.stringify([fullRecord, ...existing].slice(0, 10)));
  } catch {
    // Ignore storage quota issues
  }

  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fullRecord),
        mode: 'no-cors',
      });
    } catch {
      // Non-blocking fallback so customer always sees their instant estimate
    }
  }

  return { ok: true };
}

export function buildWhatsAppQuoteUrl(input: EstimateInput, result: EstimateResult, lang: 'en' | 'gu' = 'en'): string {
  const text =
    lang === 'gu'
      ? `નમસ્તે Movish Recycling LLP,\nમારે વાહન સ્ક્રેપ ક્વોટ માટે RC અને ફોટા મોકલવા છે.\n\nક્વોટ ID: ${result.quoteId}\nવાહન: ${input.brand} ${input.model} (${input.year}, ${input.fuel.toUpperCase()})\nરજીસ્ટ્રેશન: ${input.registrationNumber || 'ઉપલબ્ધ નથી'}\nસ્થિતિ: ${input.condition}\nશહેર: ${input.citySlug} (${input.pincode})\nઅંદાજિત સ્ક્રેપ મૂલ્ય: ${formatInr(result.minScrapValue)} – ${formatInr(result.maxScrapValue)}\nનામ: ${input.customerName || ''}`
      : `Hello Movish Recycling LLP,\nI received an indicative scrap estimate and would like to share my RC & vehicle photos for final inspection.\n\nQuote ID: ${result.quoteId} (Valid 48 hrs)\nVehicle: ${input.brand} ${input.model} (${input.year}, ${input.fuel.toUpperCase()})\nReg No: ${input.registrationNumber || 'Not provided'}\nCondition: ${input.condition}\nCity: ${input.citySlug} (${input.pincode})\nIndicative Scrap Range: ${formatInr(result.minScrapValue)} - ${formatInr(result.maxScrapValue)}\nName: ${input.customerName || ''}`;

  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export function buildGeneralWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
