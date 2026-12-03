import { SITE_CONFIG } from '@/config/site';

export type AnalyticsEventName =
  | 'cta_click'
  | 'main_website_click'
  | 'enquiry_submit_attempt'
  | 'enquiry_submit_success'
  | 'enquiry_submit_unconfigured'
  | 'package_select'
  | 'journey_select';

export interface AnalyticsPayload {
  label: string;
  location?: string;
  category?: string;
  [key: string]: string | number | boolean | undefined;
}

/**
 * Privacy-conscious event tracker.
 * Emits structured CustomEvents on window and optionally forwards to configured analytics
 * without storing PII or tracking cookies.
 */
export function trackEvent(eventName: AnalyticsEventName, payload: AnalyticsPayload): void {
  if (typeof window === 'undefined') return;

  const detail = {
    event: eventName,
    timestamp: new Date().toISOString(),
    analyticsIdConfigured: Boolean(SITE_CONFIG.analyticsId),
    ...payload,
  };

  window.dispatchEvent(new CustomEvent('sd:analytics', { detail }));

  // Support optional global gtag / dataLayer if injected by deployment host
  const win = window as unknown as {
    gtag?: (command: string, event: string, params: Record<string, unknown>) => void;
    dataLayer?: Array<Record<string, unknown>>;
  };

  if (SITE_CONFIG.analyticsId && typeof win.gtag === 'function') {
    win.gtag('event', eventName, payload);
  } else if (Array.isArray(win.dataLayer)) {
    win.dataLayer.push({ event: eventName, ...payload });
  }
}
