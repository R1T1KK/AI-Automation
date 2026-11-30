/**
 * Central agency configuration.
 * Update these values with your real business details before deployment.
 */
export const siteConfig = {
  agencyName: 'NexaFlow AI',
  agencyTagline: 'AI Automation Agency',
  description:
    'We build intelligent AI-powered automation systems that help local businesses manage customers, streamline operations, and grow efficiently.',
  contact: {
    // Set your real contact details below (e.g. 'hello@yourdomain.com', '919876543210')
    email: '',
    phoneDisplay: '',
    whatsappNumber: '',
    whatsappMessage:
      'Hi, I would like to know more about AI automation for my business.',
    // Server-side proxy endpoint (forwards securely to N8N_WEBHOOK_URL)
    formEndpoint: '/api/leads',
  },
  analytics: {
    // Enable only when a real analytics script is loaded and user consent is granted
    enabled: false,
    hasConsent: false,
  },
};

/**
 * Fires an analytics event only when analytics is enabled and consent is granted.
 */
export function trackCtaClick(eventName, label) {
  if (!siteConfig.analytics.enabled || !siteConfig.analytics.hasConsent) {
    return;
  }
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', eventName, { event_label: label });
  }
}

