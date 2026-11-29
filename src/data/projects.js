/**
 * Editable portfolio project data.
 * Add real screenshot image paths and liveUrl when ready.
 */
export const projects = [
  {
    id: 'fair-aircon',
    title: 'Fair Aircon – WhatsApp AI Booking System',
    category: 'AC & Home Services',
    status: 'Completed Implementation',
    description:
      'An AI-powered WhatsApp booking solution integrated with an AC service business website to streamline customer enquiries and service bookings.',
    businessUseCase:
      'AC service and repair businesses handle frequent seasonal enquiries where customers need quick responses on service types, technician availability, and visit scheduling. Fair Aircon needed a way to capture website visitors and WhatsApp enquiries in a single structured booking workflow without manual back-and-forth.',
    technology: [
      'WhatsApp AI Chatbot Workflow',
      'Website Booking Integration',
      'Automated Enquiry & Slot Capture',
      'Google Sheets Record Sync',
    ],
    features: [
      'WhatsApp AI chatbot',
      'Customer enquiry handling',
      'Booking workflow',
      'Automated data recording',
    ],
    highlights: [
      'Captures customer name, service type, preferred date/time, and location details.',
      'Connects website booking intent directly into a structured WhatsApp workflow.',
      'Records enquiries and booking details automatically for service coordination.',
    ],
    // Replace with actual screenshot URLs or imported assets when available
    screenshots: [
      {
        label: 'Website Integration & Booking Flow',
        caption: 'Placeholder for Fair Aircon website booking interface screenshot',
      },
      {
        label: 'WhatsApp AI Conversation Workflow',
        caption: 'Placeholder for WhatsApp AI enquiry & booking chat screenshot',
      },
    ],
    // Set to the real project URL when ready to link externally
    liveUrl: null,
  },
];
