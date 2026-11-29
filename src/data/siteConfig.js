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
      'Hi, I would like to book a free demo for AI business automation.',
    // Set your form submission endpoint (e.g. Formspree, Web3Forms, or custom API URL)
    formEndpoint: '',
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

