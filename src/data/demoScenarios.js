/**
 * Simulated business scenarios for the interactive WhatsApp AI Demo.
 * Responses are generated locally in the browser for demonstration purposes.
 */
export const demoScenarios = [
  {
    id: 'home-services',
    label: 'Home Services',
    businessName: 'Fair Aircon Service',
    assistantRole: 'AI Booking Assistant',
    initialMessages: [
      {
        id: 'hs-1',
        sender: 'customer',
        text: 'Hi, my split AC is not cooling properly. Can I book a technician visit?',
        time: '09:15 AM',
      },
      {
        id: 'hs-2',
        sender: 'ai',
        text: 'Hello! I can help you schedule an AC inspection. Could you share your preferred date/time and area? We have slots open today at 2:00 PM and 4:30 PM.',
        time: '09:15 AM',
      },
    ],
    responses: {
      appointment:
        'Great! Available technician slots: Today 2:00 PM, Today 4:30 PM, or Tomorrow 10:00 AM. Reply with your preferred time and address to confirm your booking in our CRM.',
      pricing:
        'Standard AC inspection starts at an introductory visit fee, with repair quotes shared transparently after diagnosis. Would you like to book an inspection slot?',
      support:
        'I have flagged your request for our service coordinator. Please share your phone number or area, and a team member will follow up shortly.',
      fallback:
        'Thanks for the details! In a live setup, I would log your AC service requirement to Google Sheets CRM and confirm your technician slot immediately.',
    },
  },
  {
    id: 'restaurants',
    label: 'Restaurants',
    businessName: 'Spice & Ember Kitchen',
    assistantRole: 'AI Reservation & Order Bot',
    initialMessages: [
      {
        id: 'res-1',
        sender: 'customer',
        text: 'Hi! Do you have a table for 4 tonight around 8 PM?',
        time: '06:40 PM',
      },
      {
        id: 'res-2',
        sender: 'ai',
        text: 'Welcome to Spice & Ember Kitchen! Yes, we have availability for 4 guests at 8:00 PM tonight. Would you like me to reserve it or share our takeaway menu?',
        time: '06:40 PM',
      },
    ],
    responses: {
      appointment:
        'Table reservation slots for tonight: 7:30 PM, 8:00 PM, or 8:45 PM. Share your name and party size, and I will log your table confirmation right away.',
      pricing:
        'Our signature combos and family platters are available for dine-in and takeaway. Ask for a category (Starters, Mains, or Combos) to view details.',
      support:
        'Connecting you with our restaurant host for special dietary requests or group bookings. You can also leave your contact number here.',
      fallback:
        'Got it! In a live deployment, your reservation or takeaway order would be recorded in our order sheet and confirmed on WhatsApp automatically.',
    },
  },
  {
    id: 'clinics',
    label: 'Clinics',
    businessName: 'CareWell Family Clinic',
    assistantRole: 'AI Patient Desk',
    initialMessages: [
      {
        id: 'cl-1',
        sender: 'customer',
        text: 'Hello, what are the evening consultation timings today?',
        time: '03:10 PM',
      },
      {
        id: 'cl-2',
        sender: 'ai',
        text: 'Hello! Evening consultations run from 5:00 PM to 8:30 PM today. Would you like to book an appointment slot?',
        time: '03:10 PM',
      },
    ],
    responses: {
      appointment:
        'Available evening consultation slots: 5:30 PM, 6:15 PM, and 7:00 PM. Reply with your preferred time and patient name to receive a confirmation.',
      pricing:
        'General consultation fees are shared at the front desk and depend on the visit type. Would you like to book a slot or speak with our reception?',
      support:
        'For urgent medical concerns, please call our reception directly. For routine rescheduling or reports, leave your details and our staff will assist.',
      fallback:
        'Thank you! In production, this enquiry is logged in your clinic appointment sheet and an automated reminder is scheduled before your visit.',
    },
  },
  {
    id: 'salons',
    label: 'Salons',
    businessName: 'Aura Studio Salon',
    assistantRole: 'AI Booking Concierge',
    initialMessages: [
      {
        id: 'sal-1',
        sender: 'customer',
        text: 'Hi, is a haircut and styling slot available this Saturday?',
        time: '11:20 AM',
      },
      {
        id: 'sal-2',
        sender: 'ai',
        text: 'Hi there! Yes, we have Saturday openings at 11:00 AM, 1:30 PM, and 4:00 PM. Which slot works best for you?',
        time: '11:20 AM',
      },
    ],
    responses: {
      appointment:
        'We have Saturday slots at 11:00 AM, 1:30 PM, and 4:00 PM. Let me know your preferred time and service, and I will confirm your chair.',
      pricing:
        'Haircut, styling, and grooming packages vary by service selection. Tell me which service you are interested in and I can share our starting menu.',
      support:
        'Happy to help! Share your question or bridal/group enquiry details, and our salon coordinator will follow up with you.',
      fallback:
        'All set! In a live setup, your salon appointment is saved to the booking sheet and you receive an automated reminder before Saturday.',
    },
  },
];

export const workflowSteps = [
  {
    id: 'customer-message',
    title: 'Customer Message',
    description: 'A customer sends a WhatsApp message asking about services, slots, or prices.',
  },
  {
    id: 'ai-chatbot',
    title: 'AI Chatbot',
    description: 'The AI understands the question and replies naturally within seconds.',
  },
  {
    id: 'business-logic',
    title: 'Business Logic',
    description: 'Your rules check available time slots, service types, and required fields.',
  },
  {
    id: 'google-sheets-crm',
    title: 'Google Sheets / CRM',
    description: 'Lead, booking, or order details are saved automatically with zero manual typing.',
  },
  {
    id: 'automated-confirmation',
    title: 'Automated Confirmation',
    description: 'The customer receives a clear confirmation and timely visit reminders.',
  },
];

