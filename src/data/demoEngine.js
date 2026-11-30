/**
 * Scripted conversation engine for the Simulated WhatsApp AI Demo.
 * Pure functions — no external API calls, no hardcoded dates.
 */

export function formatWhatsAppTime(date = new Date()) {
  return date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
}

export function formatTodayLabel(date = new Date()) {
  const day = String(date.getDate()).padStart(2, '0');
  const month = date.toLocaleString('en-US', { month: 'short' });
  const year = date.getFullYear();
  return `Today · ${day} ${month} ${year}`;
}

function formatDateDDMMYYYY(date) {
  const d = String(date.getDate()).padStart(2, '0');
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const y = date.getFullYear();
  return `${d}-${m}-${y}`;
}

export function parseRelativeDate(input) {
  const lower = input.toLowerCase().trim();
  const now = new Date();

  if (/\b(aaj|today)\b/.test(lower)) {
    return formatDateDDMMYYYY(now);
  }
  if (/\b(kal|tomorrow)\b/.test(lower)) {
    const tmr = new Date(now);
    tmr.setDate(tmr.getDate() + 1);
    return formatDateDDMMYYYY(tmr);
  }
  if (/\b(parso|day after tomorrow)\b/.test(lower)) {
    const dayAfter = new Date(now);
    dayAfter.setDate(dayAfter.getDate() + 2);
    return formatDateDDMMYYYY(dayAfter);
  }

  const dmy = lower.match(/\b(\d{1,2})[-/](\d{1,2})[-/](\d{2,4})\b/);
  if (dmy) {
    const day = dmy[1].padStart(2, '0');
    const month = dmy[2].padStart(2, '0');
    const year = dmy[3].length === 2 ? `20${dmy[3]}` : dmy[3];
    return `${day}-${month}-${year}`;
  }

  const ymd = lower.match(/\b(\d{4})[-/](\d{1,2})[-/](\d{1,2})\b/);
  if (ymd) {
    return `${ymd[3].padStart(2, '0')}-${ymd[2].padStart(2, '0')}-${ymd[1]}`;
  }

  return null;
}

export function parseTimeSlot(input) {
  const lower = input.toLowerCase().trim();
  const match = lower.match(/\b(\d{1,2})(?::(\d{2}))?\s*(am|pm)?\b/);
  if (!match) return null;

  let hour = parseInt(match[1], 10);
  const minute = match[2] ? parseInt(match[2], 10) : 0;
  const meridiem = match[3];

  if (hour > 23 || minute > 59) return null;

  if (meridiem === 'pm' && hour < 12) hour += 12;
  if (meridiem === 'am' && hour === 12) hour = 0;
  if (!meridiem && hour >= 1 && hour <= 7 && /\b(shaam|evening|night)\b/.test(lower)) {
    hour += 12;
  }

  const startHour = String(hour).padStart(2, '0');
  const startMin = String(minute).padStart(2, '0');
  const endHour = String((hour + 1) % 24).padStart(2, '0');
  return `${startHour}:${startMin} – ${endHour}:${startMin}`;
}

function matchService(text, services) {
  const lower = text.toLowerCase();
  for (const s of services) {
    if (lower.includes(s.toLowerCase())) return s;
  }
  const keywordMap = [
    ['general', 'AC General Servicing'],
    ['servicing', 'AC General Servicing'],
    ['deep', 'AC Deep Cleaning'],
    ['clean', 'AC Deep Cleaning'],
    ['repair', 'AC Repair and Troubleshooting'],
    ['cool', 'AC Repair and Troubleshooting'],
    ['gas', 'AC Gas Refilling'],
    ['install', 'AC Installation'],
    ['uninstall', 'AC Uninstallation'],
    ['maint', 'AC Maintenance'],
    ['table', 'Table Reservation'],
    ['takeaway', 'Takeaway Order'],
    ['combo', 'Family Combo Enquiry'],
    ['general consultation', 'General Consultation'],
    ['consult', 'General Consultation'],
    ['follow', 'Follow-up Visit'],
    ['checkup', 'Health Checkup'],
    ['haircut', 'Haircut & Styling'],
    ['color', 'Hair Coloring'],
    ['facial', 'Facial & Grooming'],
  ];
  for (const [kw, target] of keywordMap) {
    if (lower.includes(kw) && services.includes(target)) {
      return target;
    }
  }
  return null;
}

function matchAcType(text, acTypes = []) {
  const lower = text.toLowerCase();
  for (const t of acTypes) {
    if (lower.includes(t.toLowerCase())) return t;
  }
  return null;
}

function isGreeting(text) {
  return /^(hi+|hello+|hii+|hey+|namaste|hola|good\s*(morning|afternoon|evening))\b/i.test(
    text.trim()
  );
}

function isPriceQuery(text) {
  return /\b(price|cost|rate|rates|charge|charges|kitna|kitne|discount|offer|fee|fees)\b/i.test(
    text
  );
}

function isCancelIntent(text) {
  return /\b(cancel|reschedule|hatana|radd)\b/i.test(text);
}

function isConfirmationYes(text) {
  return /^(yes|haan|ha|ok|okay|confirm|ji|yep|sure|done)\b/i.test(text.trim());
}

function isChangeRequest(text) {
  return /\b(change|edit|badalna|galat|wrong|modify|no|nahi)\b/i.test(text);
}

function needsProblemField(scenarioId, serviceName) {
  if (scenarioId !== 'home-services' || !serviceName) return false;
  return (
    serviceName === 'AC Repair and Troubleshooting' ||
    serviceName === 'AC Gas Refilling'
  );
}

function getNextStep(scenario, collected) {
  for (const field of scenario.fields) {
    if (field.key === 'problem' && !needsProblemField(scenario.id, collected.service)) {
      continue;
    }
    if (!collected[field.key]) {
      return field.key;
    }
  }
  return 'confirm';
}

function promptForStep(scenario, stepKey) {
  switch (stepKey) {
    case 'service':
      return {
        text: scenario.prompts.askService,
        quickReplies: scenario.initialQuickReplies,
      };
    case 'acType':
      return {
        text: scenario.prompts.askAcType,
        quickReplies: scenario.acTypes || ['Split', 'Window', 'Cassette'],
      };
    case 'problem':
      return {
        text: scenario.prompts.askProblem,
        quickReplies: ['Cooling kam hai', 'Water leakage', 'Strange noise'],
      };
    case 'guests':
      return {
        text: scenario.prompts.askGuests,
        quickReplies: ['2 Guests', '4 Guests', '6 Guests'],
      };
    case 'name':
      return {
        text: scenario.prompts.askName,
        quickReplies: [],
      };
    case 'date':
      return {
        text: scenario.prompts.askDate,
        quickReplies: ['Today', 'Tomorrow'],
      };
    case 'time':
      return {
        text: scenario.prompts.askTime,
        quickReplies: ['10:00 AM', '2:00 PM', '5:00 PM'],
      };
    case 'address':
      return {
        text: scenario.prompts.askAddress,
        quickReplies: [],
      };
    default:
      return { text: scenario.prompts.fallback, quickReplies: [] };
  }
}

function buildSummaryText(scenario, collected) {
  const lines = ['Please verify your booking details:', ''];
  if (collected.service) lines.push(`*Service:* ${collected.service}`);
  if (collected.acType) lines.push(`*AC Type:* ${collected.acType}`);
  if (collected.problem) lines.push(`*Problem:* ${collected.problem}`);
  if (collected.guests) lines.push(`*Guests:* ${collected.guests}`);
  if (collected.name) lines.push(`*Name:* ${collected.name}`);
  if (collected.date) lines.push(`*Date:* ${collected.date}`);
  if (collected.time) lines.push(`*Time:* ${collected.time}`);
  if (collected.address) lines.push(`*Address:* ${collected.address}`);
  lines.push('');
  lines.push('Sab details sahi hain? Confirm karne ke liye *Yes* bhejein.');
  return lines.join('\n');
}

export function createInitialConversationState() {
  return {
    collected: {},
    awaitingStep: 'service',
    confirmed: false,
    bookingId: null,
    intentTag: 'intent = greeting',
  };
}

export function processUserMessage(scenario, state, userText) {
  const text = userText.trim();
  const nextCollected = { ...state.collected };

  // Post-confirmation cancel or follow-up handling
  if (state.confirmed) {
    if (isCancelIntent(text)) {
      return {
        replyText: scenario.prompts.cancelNotice,
        quickReplies: ['Start New Booking'],
        nextState: {
          ...state,
          intentTag: 'intent = cancel_request (manual handoff)',
        },
      };
    }
    if (text.toLowerCase().includes('new booking') || isGreeting(text)) {
      return {
        replyText: scenario.greetingBody,
        quickReplies: scenario.initialQuickReplies,
        nextState: {
          collected: {},
          awaitingStep: 'service',
          confirmed: false,
          bookingId: null,
          intentTag: 'intent = new_booking',
        },
      };
    }
    return {
      replyText:
        'Aapki booking already confirmed hai. Agar aapko nayi booking karni hai to "Start New Booking" par tap karein.',
      quickReplies: ['Start New Booking'],
      nextState: {
        ...state,
        intentTag: 'intent = follow_up',
      },
    };
  }

  // Price question anywhere before confirmation (never invent prices)
  if (isPriceQuery(text)) {
    const prompt = promptForStep(scenario, state.awaitingStep);
    return {
      replyText: `${scenario.priceReply}\n\n${prompt.text}`,
      quickReplies: prompt.quickReplies,
      nextState: {
        ...state,
        intentTag: 'intent = pricing_enquiry',
      },
    };
  }

  // Greeting resets/shows services if nothing collected yet
  if (isGreeting(text) && Object.keys(nextCollected).length === 0) {
    return {
      replyText: scenario.greetingBody,
      quickReplies: scenario.initialQuickReplies,
      nextState: {
        ...state,
        awaitingStep: 'service',
        intentTag: 'intent = greeting',
      },
    };
  }

  // Confirmation step
  if (state.awaitingStep === 'confirm') {
    if (isConfirmationYes(text)) {
      const bookingId = `FA-${Math.floor(1000 + Math.random() * 9000)}`;
      return {
        replyText: scenario.prompts.confirmed,
        quickReplies: [],
        nextState: {
          ...state,
          confirmed: true,
          bookingId,
          intentTag: `intent = booking_confirmed, id = ${bookingId}`,
        },
      };
    }
    if (isChangeRequest(text)) {
      return {
        replyText: 'Koi baat nahi, hum phir se start karte hain.\n\n' + scenario.prompts.askService,
        quickReplies: scenario.initialQuickReplies,
        nextState: {
          collected: {},
          awaitingStep: 'service',
          confirmed: false,
          bookingId: null,
          intentTag: 'intent = edit_booking',
        },
      };
    }
    return {
      replyText: 'Confirm karne ke liye *Yes* bhejein, ya details badalne ke liye *Change* tap karein.',
      quickReplies: ['Yes', 'Change'],
      nextState: {
        ...state,
        intentTag: 'intent = awaiting_confirmation',
      },
    };
  }

  // Opportunistic extraction + active step capture
  const matchedService = matchService(text, scenario.services);
  if (matchedService && !nextCollected.service) {
    nextCollected.service = matchedService;
  }

  const matchedAc = matchAcType(text, scenario.acTypes);
  if (matchedAc && !nextCollected.acType) {
    nextCollected.acType = matchedAc;
  }

  const parsedDate = parseRelativeDate(text);
  if (parsedDate && !nextCollected.date) {
    nextCollected.date = parsedDate;
  }

  const parsedTime = parseTimeSlot(text);
  if (parsedTime && !nextCollected.time) {
    nextCollected.time = parsedTime;
  }

  let intentTag = 'intent = booking';

  // Capture current awaitingStep if not already extracted
  if (state.awaitingStep === 'service' && !nextCollected.service) {
    return {
      replyText: `${scenario.prompts.fallback}\n\n${scenario.prompts.askService}`,
      quickReplies: scenario.initialQuickReplies,
      nextState: {
        ...state,
        intentTag: 'intent = clarify_service',
      },
    };
  }

  if (state.awaitingStep === 'acType' && !nextCollected.acType) {
    return {
      replyText: scenario.prompts.askAcType,
      quickReplies: scenario.acTypes || ['Split', 'Window', 'Cassette'],
      nextState: {
        collected: nextCollected,
        awaitingStep: 'acType',
        confirmed: false,
        bookingId: null,
        intentTag: 'intent = clarify_ac_type',
      },
    };
  }

  if (state.awaitingStep === 'problem' && !nextCollected.problem) {
    nextCollected.problem = text;
  } else if (state.awaitingStep === 'guests' && !nextCollected.guests) {
    nextCollected.guests = text;
  } else if (state.awaitingStep === 'name' && !nextCollected.name) {
    nextCollected.name = text;
  } else if (state.awaitingStep === 'date' && !nextCollected.date) {
    return {
      replyText:
        'Please valid date batayein — jaise "Today", "Tomorrow", "kal", ya DD-MM-YYYY format me.',
      quickReplies: ['Today', 'Tomorrow'],
      nextState: {
        collected: nextCollected,
        awaitingStep: 'date',
        confirmed: false,
        bookingId: null,
        intentTag: 'intent = clarify_date',
      },
    };
  } else if (state.awaitingStep === 'time' && !nextCollected.time) {
    return {
      replyText: 'Please valid time batayein — jaise "10:00 AM" ya "4:30 PM".',
      quickReplies: ['10:00 AM', '2:00 PM', '5:00 PM'],
      nextState: {
        collected: nextCollected,
        awaitingStep: 'time',
        confirmed: false,
        bookingId: null,
        intentTag: 'intent = clarify_time',
      },
    };
  } else if (state.awaitingStep === 'address' && !nextCollected.address) {
    nextCollected.address = text;
  }

  if (nextCollected.service) {
    intentTag = `intent = booking, service = ${nextCollected.service}`;
  }

  const nextStep = getNextStep(scenario, nextCollected);
  if (nextStep === 'confirm') {
    return {
      replyText: buildSummaryText(scenario, nextCollected),
      quickReplies: ['Yes', 'Change'],
      nextState: {
        collected: nextCollected,
        awaitingStep: 'confirm',
        confirmed: false,
        bookingId: null,
        intentTag: `${intentTag} (ready to confirm)`,
      },
    };
  }

  const nextPrompt = promptForStep(scenario, nextStep);
  return {
    replyText: nextPrompt.text,
    quickReplies: nextPrompt.quickReplies,
    nextState: {
      collected: nextCollected,
      awaitingStep: nextStep,
      confirmed: false,
      bookingId: null,
      intentTag,
    },
  };
}
