import crypto from 'node:crypto';

// In-memory rate limit and deduplication stores (per serverless instance).
const rateLimitStore = new Map();
const recentLeadStore = new Map();

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;
const DUPLICATE_WINDOW_MS = 2 * 60 * 1000; // 2 minutes
const MIN_FORM_FILL_MS = 1500;

function getClientIp(req) {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

function isRateLimited(ip) {
  const now = Date.now();
  const timestamps = (rateLimitStore.get(ip) || []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    rateLimitStore.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateLimitStore.set(ip, timestamps);
  return false;
}

function isDuplicateSubmission(signature) {
  const now = Date.now();
  for (const [key, ts] of recentLeadStore.entries()) {
    if (now - ts > DUPLICATE_WINDOW_MS) {
      recentLeadStore.delete(key);
    }
  }
  if (recentLeadStore.has(signature)) {
    return true;
  }
  recentLeadStore.set(signature, now);
  return false;
}

function validateLeadPayload(body) {
  const errors = {};
  const name = typeof body?.name === 'string' ? body.name.trim() : '';
  const businessName =
    typeof body?.businessName === 'string' ? body.businessName.trim() : '';
  const email = typeof body?.email === 'string' ? body.email.trim() : '';
  const phone = typeof body?.phone === 'string' ? body.phone.trim() : '';
  const serviceRequired =
    typeof body?.serviceRequired === 'string' ? body.serviceRequired.trim() : '';
  const message = typeof body?.message === 'string' ? body.message.trim() : '';

  if (!name || name.length < 2 || name.length > 100) {
    errors.name = 'Please provide a valid name (2–100 characters).';
  }
  if (!businessName || businessName.length < 2 || businessName.length > 120) {
    errors.businessName = 'Please provide a valid business name.';
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Please provide a valid email address.';
  }
  if (!phone || !/^[+\d\s()-]{7,20}$/.test(phone)) {
    errors.phone = 'Please provide a valid WhatsApp / phone number.';
  }
  if (!serviceRequired) {
    errors.serviceRequired = 'Please select a required service.';
  }
  if (!message || message.length < 10 || message.length > 2000) {
    errors.message = 'Please provide a message (10–2000 characters).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    sanitized: {
      name,
      businessName,
      email,
      whatsappNumber: phone,
      serviceRequired,
      message,
    },
  };
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ error: 'Invalid JSON request body.' });
    }
  }

  // Honeypot spam check: silently accept without forwarding to CRM
  if (typeof body?.companyWebsite === 'string' && body.companyWebsite.trim() !== '') {
    return res.status(200).json({ ok: true });
  }

  // Minimum fill-time check to deter automated bot posts
  if (typeof body?.formStartedAt === 'number') {
    const elapsed = Date.now() - body.formStartedAt;
    if (elapsed >= 0 && elapsed < MIN_FORM_FILL_MS) {
      return res.status(400).json({
        error: 'Submission was too fast. Please review your details and try again.',
      });
    }
  }

  const clientIp = getClientIp(req);
  if (isRateLimited(clientIp)) {
    return res.status(429).json({
      error: 'Too many requests. Please wait a few minutes before submitting again.',
    });
  }

  const { isValid, errors, sanitized } = validateLeadPayload(body);
  if (!isValid) {
    return res.status(400).json({
      error: 'Please check the highlighted fields and try again.',
      fields: errors,
    });
  }

  const dedupeSignature = crypto
    .createHash('sha256')
    .update(
      `${sanitized.email.toLowerCase()}|${sanitized.serviceRequired}|${sanitized.message}`
    )
    .digest('hex');

  if (isDuplicateSubmission(dedupeSignature)) {
    return res.status(409).json({
      error: 'This enquiry was already submitted recently. Please wait before resending.',
    });
  }

  const webhookUrl = process.env.N8N_WEBHOOK_URL?.trim();
  if (!webhookUrl) {
    return res.status(503).json({
      error:
        'Lead intake backend is not configured yet. Set N8N_WEBHOOK_URL in your server environment variables.',
    });
  }

  const isDemoIntent = body?.intent === 'demo' || sanitized.serviceRequired === 'Free AI Demo';
  const leadPayload = {
    leadId: crypto.randomUUID(),
    ...sanitized,
    enquiryType: isDemoIntent ? 'Free AI Demo' : 'General Enquiry',
    source: isDemoIntent ? 'Website Demo CTA' : 'Website Contact Form',
    status: 'New',
    submittedAt: new Date().toISOString(),
  };

  try {
    const headers = {
      'Content-Type': 'application/json',
    };
    if (process.env.N8N_WEBHOOK_SECRET) {
      headers['x-webhook-secret'] = process.env.N8N_WEBHOOK_SECRET;
    }

    const upstreamRes = await fetch(webhookUrl, {
      method: 'POST',
      headers,
      body: JSON.stringify(leadPayload),
      signal: AbortSignal.timeout(10000),
    });

    if (!upstreamRes.ok) {
      return res.status(502).json({
        error:
          'Unable to record your enquiry right now due to an upstream workflow error. Please try again shortly.',
      });
    }

    return res.status(200).json({
      ok: true,
      leadId: leadPayload.leadId,
      message: 'Your enquiry has been received.',
    });
  } catch {
    return res.status(502).json({
      error:
        'Connection to the lead workflow timed out or failed. Please try again or contact us via WhatsApp.',
    });
  }
}

