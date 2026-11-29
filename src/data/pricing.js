/**
 * Central configurable pricing data.
 * All prices are introductory offers and can be updated here.
 */
export const pricingConfig = {
  introductoryLabel: 'Introductory Offer',
  currencyNote:
    'All listed prices are introductory setup & service offers. Third-party API, WhatsApp Business API, and AI usage costs may be additional depending on message volume.',
  packages: [
    {
      id: 'starter',
      name: 'Starter',
      badge: 'Introductory Offer',
      price: '₹9,999',
      billingCycle: 'One-time setup',
      monthlySupport: 'Optional monthly maintenance',
      description:
        'Ideal for local businesses getting started with automated WhatsApp enquiries and lead capture.',
      highlighted: false,
      features: [
        'WhatsApp AI Chatbot setup',
        'Business FAQ handling',
        'Automated lead collection',
        'Google Sheets enquiry logging',
        'Basic launch support',
      ],
      ctaText: 'Book a Free Demo',
    },
    {
      id: 'growth',
      name: 'Growth',
      badge: 'Most Popular • Introductory Offer',
      price: '₹19,999',
      billingCycle: 'One-time setup',
      monthlySupport: 'Includes initial optimization',
      description:
        'Built for service businesses ready to automate bookings, customer support, and CRM tracking end-to-end.',
      highlighted: true,
      features: [
        'Everything in Starter',
        'Appointment & booking automation',
        'Confirmation and reminder workflows',
        'Google Sheets CRM with status tracking',
        'Website CTA & WhatsApp integration',
        'Priority technical support',
      ],
      ctaText: 'Book a Free Demo',
    },
    {
      id: 'premium',
      name: 'Premium',
      badge: 'Introductory Offer',
      price: 'Custom',
      billingCycle: 'Tailored scope',
      monthlySupport: 'Dedicated ongoing support',
      description:
        'For multi-workflow businesses needing custom order management, multi-step AI support, and tailored integrations.',
      highlighted: false,
      features: [
        'Everything in Growth',
        'Order capture & tracking workflow',
        'Custom AI customer support flows',
        'Multi-sheet or custom CRM structure',
        'Tailored business logic & integrations',
        'Dedicated onboarding & support',
      ],
      ctaText: 'Contact Us',
    },
  ],
};

