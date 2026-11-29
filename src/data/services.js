export const services = [
  {
    id: 'whatsapp-ai-chatbot',
    title: 'WhatsApp AI Chatbots',
    shortDesc:
      'Respond to customer enquiries on WhatsApp automatically, answer common questions, and capture qualified leads around the clock.',
    bullets: [
      'Automated customer replies',
      'FAQ handling',
      'Lead collection',
    ],
    iconName: 'MessageSquareText',
    problem:
      'Local businesses often miss incoming WhatsApp messages during busy hours or after closing, causing potential customers to move on to a competitor.',
    solution:
      'We deploy a custom-trained WhatsApp AI Chatbot that replies immediately in natural language, answers service FAQs, and collects customer enquiry details automatically.',
    detailedDesc:
      'Turn WhatsApp into an always-on front desk for your business. Our AI chatbot understands natural customer messages, provides accurate business information, and collects contact and service details without manual intervention.',
    benefits: [
      'Instant first response for every incoming WhatsApp message',
      'Consistent answers about pricing, timings, and services',
      'Structured lead capture ready for your team to follow up',
    ],
    useCases: [
      'Answering service availability, location, and timing enquiries 24/7',
      'Collecting customer name, phone, and requirement before a callback',
      'Routing complex or urgent requests cleanly to a staff member',
    ],
    features: [
      'Natural language understanding tailored to your business',
      'Automated FAQ responses for services, location, and hours',
      'Step-by-step lead collection (name, phone, requirement)',
      'Smooth handoff to a human team member when needed',
    ],
  },
  {
    id: 'appointment-automation',
    title: 'Appointment Booking Automation',
    shortDesc:
      'Let customers check availability, book time slots, and receive automated confirmations and reminders without back-and-forth calls.',
    bullets: [
      'Booking management',
      'Availability checking',
      'Confirmation and reminders',
    ],
    iconName: 'CalendarCheck',
    problem:
      'Manual appointment scheduling creates endless phone tag, double-bookings, and forgotten visits when staff are busy serving walk-in customers.',
    solution:
      'Our Appointment Booking Automation lets customers view open slots, pick a preferred time, and receive instant confirmations and reminders automatically.',
    detailedDesc:
      'Eliminate manual scheduling overhead for clinics, salons, and service teams. Customers can pick available slots directly through automated chat or web workflows while your schedule stays synchronized.',
    benefits: [
      'Reduces phone tag and manual calendar updates',
      'Helps prevent double-bookings with structured slot checks',
      'Keeps customers informed with timely confirmations and reminders',
    ],
    useCases: [
      'Clinic patient consultation booking and pre-visit reminders',
      'Salon stylist or treatment slot reservations',
      'AC & home service technician visit scheduling',
    ],
    features: [
      'Real-time availability checking against your schedule',
      'Automated booking confirmation messages',
      'Scheduled appointment reminders before the visit',
      'Easy rescheduling and cancellation workflows',
    ],
  },
  {
    id: 'order-management',
    title: 'Order Management Automation',
    shortDesc:
      'Capture customer orders accurately, log every detail automatically, and keep customers updated on their order status.',
    bullets: [
      'Order capture',
      'Automatic record keeping',
      'Order tracking',
    ],
    iconName: 'ShoppingBag',
    problem:
      'Taking orders through scattered chat messages or phone calls leads to missed items, unclear quantities, and manual entry mistakes during peak hours.',
    solution:
      'We build guided order capture flows that collect itemized order details, generate structured records automatically, and send status updates to customers.',
    detailedDesc:
      'Designed for restaurants, retail shops, and local sellers who receive orders over chat or web forms. Standardize how orders are collected and tracked so nothing gets lost in busy hours.',
    benefits: [
      'Structured order summaries with item quantities and customer details',
      'Automatic logging into your central spreadsheet or dashboard',
      'Clear order status updates for customers',
    ],
    useCases: [
      'Restaurant takeaway and pickup order capture via WhatsApp',
      'Local retail shop product reservation and delivery requests',
      'Automated order confirmation and status notifications',
    ],
    features: [
      'Guided order capture via WhatsApp or web interface',
      'Automatic order ID generation and record keeping',
      'Order status tracking and notification updates',
      'Daily order summary organization',
    ],
  },
  {
    id: 'google-sheets-crm',
    title: 'Google Sheets CRM Automation',
    shortDesc:
      'Automatically organize customer enquiries, bookings, and order records inside a clean, familiar Google Sheets database.',
    bullets: [
      'Customer database',
      'Enquiry tracking',
      'Booking records',
    ],
    iconName: 'TableProperties',
    problem:
      'Customer phone numbers and enquiries get buried in chat history or notebooks, making follow-ups inconsistent and hard for teams to track.',
    solution:
      'We connect your website forms and WhatsApp workflows directly to Google Sheets so every lead, booking, and customer status updates in real time.',
    detailedDesc:
      'Not every local business needs complex enterprise software. We connect your website and WhatsApp workflows directly to Google Sheets so your team can view and manage every lead, booking, and customer in one place.',
    benefits: [
      'Zero learning curve—manage data in a familiar spreadsheet',
      'Automatic real-time updates with no manual copy-pasting',
      'Clean separation of new enquiries, active bookings, and completed jobs',
    ],
    useCases: [
      'Centralizing website and WhatsApp leads with timestamps and status',
      'Tracking technician dispatch or service job completion',
      'Maintaining repeat customer booking and service history',
    ],
    features: [
      'Structured customer database synced automatically',
      'Timestamped enquiry tracking with source and status',
      'Linked booking and service history records',
      'Status columns for team follow-ups',
    ],
  },
  {
    id: 'ai-customer-support',
    title: 'AI Customer Support',
    shortDesc:
      'Deliver helpful, accurate responses to customer questions and route complex enquiries cleanly to your team.',
    bullets: [
      'Intelligent FAQ responses',
      'Customer assistance',
      'Automated enquiry handling',
    ],
    iconName: 'Headphones',
    problem:
      'Staff spend hours every week answering the same repetitive questions about pricing, policies, service areas, and order status.',
    solution:
      'Our AI Customer Support workflows answer common questions accurately from your approved knowledge base and escalate edge cases with a clear summary.',
    detailedDesc:
      'Provide reliable customer assistance across your website and messaging channels. Our AI support workflows resolve repetitive questions instantly and organize escalated requests for faster human resolution.',
    benefits: [
      'Reduces repetitive support workload for your staff',
      'Keeps responses aligned with your actual policies and services',
      'Captures context before routing complex issues to your team',
    ],
    useCases: [
      'Handling post-booking or post-order customer questions',
      'Guiding customers on service coverage, preparation, or warranty terms',
      'Logging support tickets with full customer context for staff review',
    ],
    features: [
      'Knowledge-grounded FAQ answering',
      'Guided troubleshooting and service guidance',
      'Automated enquiry categorization and logging',
      'Seamless escalation summary for staff follow-up',
    ],
  },
];
