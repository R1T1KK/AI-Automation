/**
 * Data-driven scripted scenarios for the Simulated WhatsApp AI Demo.
 * To add a new industry script, append a new scenario object to `demoScenarios`.
 */
export const demoScenarios = [
  {
    id: 'home-services',
    label: 'Home Services',
    businessName: 'Fair Aircon Service',
    initials: 'FA',
    assistantRole: 'WhatsApp Booking Assistant',
    services: [
      'AC General Servicing',
      'AC Deep Cleaning',
      'AC Repair and Troubleshooting',
      'AC Gas Refilling',
      'AC Installation',
      'AC Uninstallation',
      'AC Maintenance',
    ],
    acTypes: ['Split', 'Window', 'Cassette'],
    priceReply: 'Technician inspection ke baad exact price bataya jayega.',
    greetingBody:
      'Hi! Fair Aircon me aapka swagat hai 😊\n\nHamari services:\n• AC General Servicing\n• AC Deep Cleaning\n• AC Repair and Troubleshooting\n• AC Gas Refilling\n• AC Installation\n• AC Uninstallation\n• AC Maintenance\n\nAapko kaunsi service chahiye?',
    initialQuickReplies: [
      'AC General Servicing',
      'AC Deep Cleaning',
      'AC Repair and Troubleshooting',
    ],
    fields: [
      { key: 'service', label: 'Service' },
      { key: 'acType', label: 'AC Type' },
      { key: 'problem', label: 'Problem', conditional: true },
      { key: 'name', label: 'Name' },
      { key: 'date', label: 'Date' },
      { key: 'time', label: 'Time' },
      { key: 'address', label: 'Address' },
    ],
    prompts: {
      askService: 'Aapko kaunsi service chahiye?',
      askAcType: 'Aapka AC kis type ka hai?',
      askProblem: 'AC me kya problem aa rahi hai? (e.g., cooling kam hai, water leakage, noise)',
      askName: 'Aapka shubh naam kya hai?',
      askDate: 'Kis date ko visit schedule karni hai? (e.g., today, kal, ya DD-MM-YYYY)',
      askTime: 'Kis time par technician visit kar sakte hain? (e.g., 10:00 AM ya 4:00 PM)',
      askAddress: 'Please apna complete address aur area share karein.',
      confirmed:
        'Aapki booking confirm ho gayi hai ✅ Hamari team aapko jald contact karegi.',
      cancelNotice:
        'Abhi automated cancellation is demo me enabled nahi hai. Hamari team aapko call karke booking update ya cancel karne me help karegi.',
      fallback:
        'Main samajh nahi paaya — aap neeche diye gaye options me se choose kar sakte hain ya apni requirement likh sakte hain.',
    },
  },
  {
    id: 'restaurants',
    label: 'Restaurants',
    businessName: 'Spice & Ember Kitchen',
    initials: 'SE',
    assistantRole: 'Reservation & Order Bot',
    services: ['Table Reservation', 'Takeaway Order', 'Family Combo Enquiry'],
    priceReply:
      'Menu items ke exact rates current daily menu ke hisab se order confirm karte waqt share kiye jaate hain.',
    greetingBody:
      'Hi! Spice & Ember Kitchen me aapka swagat hai 😊\n\nAaj hum kaise help kar sakte hain?\n• Table Reservation\n• Takeaway Order\n• Family Combo Enquiry\n\nAap kya book ya order karna chahenge?',
    initialQuickReplies: ['Table Reservation', 'Takeaway Order'],
    fields: [
      { key: 'service', label: 'Service' },
      { key: 'guests', label: 'Guests' },
      { key: 'name', label: 'Name' },
      { key: 'date', label: 'Date' },
      { key: 'time', label: 'Time' },
    ],
    prompts: {
      askService: 'Aap Table Reservation karna chahenge ya Takeaway Order?',
      askGuests: 'Kitne guests ke liye table reserve karni hai?',
      askName: 'Reservation kis naam se book karni hai?',
      askDate: 'Kis date ke liye booking chahiye? (e.g., today, kal, ya DD-MM-YYYY)',
      askTime: 'Kis time par aana chahenge? (e.g., 8:00 PM)',
      confirmed:
        'Aapki booking confirm ho gayi hai ✅ Hamari team aapko jald contact karegi.',
      cancelNotice:
        'Abhi automated cancellation is demo me enabled nahi hai. Hamari restaurant desk aapko call karke change ya cancel karne me help karegi.',
      fallback:
        'Please batayein aap Table Reservation karna chahte hain ya Takeaway Order.',
    },
  },
  {
    id: 'clinics',
    label: 'Clinics',
    businessName: 'CareWell Family Clinic',
    initials: 'CW',
    assistantRole: 'Patient Appointment Desk',
    services: ['General Consultation', 'Follow-up Visit', 'Health Checkup'],
    priceReply:
      'Consultation aur test charges doctor visit ke type par depend karte hain; reception par exact details share ki jaati hain.',
    greetingBody:
      'Hello! CareWell Family Clinic me aapka swagat hai 😊\n\nAvailable appointment types:\n• General Consultation\n• Follow-up Visit\n• Health Checkup\n\nAapko kaunsi appointment book karni hai?',
    initialQuickReplies: ['General Consultation', 'Follow-up Visit', 'Health Checkup'],
    fields: [
      { key: 'service', label: 'Visit Type' },
      { key: 'name', label: 'Patient Name' },
      { key: 'date', label: 'Date' },
      { key: 'time', label: 'Time' },
    ],
    prompts: {
      askService: 'Kaunsi appointment book karni hai?',
      askName: 'Patient ka poora naam batayein.',
      askDate: 'Kis date ko visit karna chahenge? (e.g., today, kal, ya DD-MM-YYYY)',
      askTime: 'Preferred consultation time batayein (e.g., 5:30 PM).',
      confirmed:
        'Aapki booking confirm ho gayi hai ✅ Hamari team aapko jald contact karegi.',
      cancelNotice:
        'Abhi automated cancellation is demo me enabled nahi hai. Hamara clinic reception aapko call karke reschedule ya cancel karne me help karega.',
      fallback:
        'Kripya upar diye gaye appointment options me se ek select karein.',
    },
  },
  {
    id: 'salons',
    label: 'Salons',
    businessName: 'Aura Studio Salon',
    initials: 'AS',
    assistantRole: 'Salon Booking Concierge',
    services: ['Haircut & Styling', 'Hair Coloring', 'Facial & Grooming'],
    priceReply:
      'Exact service price hair length aur treatment selection ke baad stylist confirm karte hain.',
    greetingBody:
      'Hi! Aura Studio Salon me aapka swagat hai 😊\n\nHamari popular services:\n• Haircut & Styling\n• Hair Coloring\n• Facial & Grooming\n\nAap kaunsi service book karna chahenge?',
    initialQuickReplies: ['Haircut & Styling', 'Hair Coloring', 'Facial & Grooming'],
    fields: [
      { key: 'service', label: 'Service' },
      { key: 'name', label: 'Name' },
      { key: 'date', label: 'Date' },
      { key: 'time', label: 'Time' },
    ],
    prompts: {
      askService: 'Aapko kaunsi salon service chahiye?',
      askName: 'Booking kis naam se karni hai?',
      askDate: 'Kis date ko slot chahiye? (e.g., today, kal, ya DD-MM-YYYY)',
      askTime: 'Preferred time batayein (e.g., 1:30 PM).',
      confirmed:
        'Aapki booking confirm ho gayi hai ✅ Hamari team aapko jald contact karegi.',
      cancelNotice:
        'Abhi automated cancellation is demo me enabled nahi hai. Hamara salon desk aapko call karke slot update karne me help karega.',
      fallback:
        'Kripya batayein aapko kaunsi salon service book karni hai.',
    },
  },
];

export const workflowSteps = [
  {
    id: 'customer-message',
    title: 'Customer Message',
    description: 'Customer sends a WhatsApp message in English or Hinglish.',
  },
  {
    id: 'ai-chatbot',
    title: 'AI Chatbot',
    description: 'Detects intent and extracts service, date, time, or issue.',
  },
  {
    id: 'business-logic',
    title: 'Business Logic',
    description: 'Collects required booking fields one question at a time.',
  },
  {
    id: 'google-sheets-crm',
    title: 'Google Sheets / CRM',
    description: 'Appends the confirmed booking row automatically.',
  },
  {
    id: 'automated-confirmation',
    title: 'Automated Confirmation',
    description: 'Sends confirmation on WhatsApp and schedules a reminder.',
  },
];
