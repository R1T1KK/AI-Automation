import { useState, useRef, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Send,
  MessageCircle,
  AlertCircle,
  CheckCircle2,
  Mail,
  Phone,
} from 'lucide-react';
import PageHead from '../components/PageHead';
import { FadeIn } from '../components/MotionPrimitives';
import { services } from '../data/services';
import { siteConfig, trackCtaClick } from '../data/siteConfig';

export default function Contact() {
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get('service') || '';
  const intent = searchParams.get('intent') || '';
  const isDemoIntent = intent === 'demo';

  const formStartedAtRef = useRef(null);
  const [lastSubmittedHash, setLastSubmittedHash] = useState('');

  useEffect(() => {
    formStartedAtRef.current = Date.now();
  }, []);

  const [formData, setFormData] = useState({
    name: '',
    businessName: '',
    email: '',
    phone: '',
    serviceRequired: initialService || (isDemoIntent ? 'Free AI Demo' : ''),
    message: isDemoIntent
      ? 'I would like to book a free AI demo to see how automation can work for my business.'
      : '',
    // Honeypot field for bot detection
    companyWebsite: '',
  });

  const [errors, setErrors] = useState({});
  const [submitState, setSubmitState] = useState({
    status: 'idle', // 'idle' | 'submitting' | 'success' | 'error'
    feedback: '',
  });

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!formData.businessName.trim() || formData.businessName.trim().length < 2) {
      nextErrors.businessName = 'Please enter your business name.';
    }
    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.phone.trim()) {
      nextErrors.phone = 'Please enter your WhatsApp or phone number.';
    } else if (!/^[+\d\s()-]{7,20}$/.test(formData.phone.trim())) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (!formData.serviceRequired) {
      nextErrors.serviceRequired = 'Please select a service.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Please share a brief message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitState.status === 'submitting') return;

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const endpoint = siteConfig.contact.formEndpoint?.trim();
    if (!endpoint) {
      setSubmitState({
        status: 'error',
        feedback:
          'Form submission endpoint is not configured. Set contact.formEndpoint in src/data/siteConfig.js.',
      });
      return;
    }

    const payloadSignature = `${formData.email.trim().toLowerCase()}|${formData.serviceRequired}|${formData.message.trim()}`;
    if (payloadSignature === lastSubmittedHash) {
      setSubmitState({
        status: 'error',
        feedback: 'This enquiry was already submitted. Please edit your message to send another.',
      });
      return;
    }

    setSubmitState({ status: 'submitting', feedback: '' });
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          businessName: formData.businessName.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          serviceRequired: formData.serviceRequired,
          message: formData.message.trim(),
          companyWebsite: formData.companyWebsite,
          formStartedAt: formStartedAtRef.current,
          intent: isDemoIntent ? 'demo' : 'general',
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        if (data?.fields) {
          setErrors(data.fields);
        }
        setSubmitState({
          status: 'error',
          feedback:
            data?.error ||
            `We could not submit your request (status ${response.status}). Please try again.`,
        });
        return;
      }

      setLastSubmittedHash(payloadSignature);
      trackCtaClick('lead_form_submitted', formData.serviceRequired);
      setSubmitState({
        status: 'success',
        feedback:
          'Thank you! Your enquiry has been recorded and our team will reach out shortly.',
      });
      setFormData({
        name: '',
        businessName: '',
        email: '',
        phone: '',
        serviceRequired: isDemoIntent ? 'Free AI Demo' : '',
        message: '',
        companyWebsite: '',
      });
      formStartedAtRef.current = Date.now();
    } catch {
      setSubmitState({
        status: 'error',
        feedback:
          'Network error while submitting your enquiry. Please check your connection or reach out via WhatsApp.',
      });
    }
  };

  const { email, phoneDisplay, whatsappNumber, whatsappMessage } = siteConfig.contact;
  const whatsappUrl = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`
    : null;

  return (
    <>
      <PageHead
        title="Contact"
        description="Book a free AI automation demo or send us an enquiry for your local business."
      />

      <section className="pt-16 pb-12 sm:pt-20 sm:pb-16 bg-subtle-grid border-b border-slate-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-violet-400">
                Contact Us
              </p>
              <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold text-white">
                {isDemoIntent ? 'Book a Free AI Demo' : 'Let’s Automate Your Workflow'}
              </h1>
              <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed">
                Tell us about your business and what you would like to automate. We will
                walk you through a practical solution tailored to your operations.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Contact Form */}
            <FadeIn className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="glass-panel rounded-3xl p-7 sm:p-10 space-y-6"
              >
                {/* Honeypot anti-spam field */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="companyWebsite">Company Website</label>
                  <input
                    id="companyWebsite"
                    name="companyWebsite"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formData.companyWebsite}
                    onChange={handleChange}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-slate-200 mb-2"
                    >
                      Name *
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'name-error' : undefined}
                      placeholder="Your full name"
                      className="w-full rounded-xl bg-slate-900/80 border border-slate-700/80 px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-violet-500"
                    />
                    {errors.name && (
                      <p id="name-error" className="mt-1.5 text-xs text-rose-400">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="businessName"
                      className="block text-sm font-medium text-slate-200 mb-2"
                    >
                      Business Name *
                    </label>
                    <input
                      id="businessName"
                      name="businessName"
                      type="text"
                      value={formData.businessName}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.businessName)}
                      aria-describedby={
                        errors.businessName ? 'businessName-error' : undefined
                      }
                      placeholder="Your business or shop name"
                      className="w-full rounded-xl bg-slate-900/80 border border-slate-700/80 px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-violet-500"
                    />
                    {errors.businessName && (
                      <p
                        id="businessName-error"
                        className="mt-1.5 text-xs text-rose-400"
                      >
                        {errors.businessName}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-slate-200 mb-2"
                    >
                      Email *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                      placeholder="you@business.com"
                      className="w-full rounded-xl bg-slate-900/80 border border-slate-700/80 px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-violet-500"
                    />
                    {errors.email && (
                      <p id="email-error" className="mt-1.5 text-xs text-rose-400">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-medium text-slate-200 mb-2"
                    >
                      WhatsApp Number *
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'phone-error' : undefined}
                      placeholder="Your WhatsApp / phone number"
                      className="w-full rounded-xl bg-slate-900/80 border border-slate-700/80 px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-violet-500"
                    />
                    {errors.phone && (
                      <p id="phone-error" className="mt-1.5 text-xs text-rose-400">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="serviceRequired"
                    className="block text-sm font-medium text-slate-200 mb-2"
                  >
                    Service Required *
                  </label>
                  <select
                    id="serviceRequired"
                    name="serviceRequired"
                    value={formData.serviceRequired}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.serviceRequired)}
                    aria-describedby={
                      errors.serviceRequired ? 'service-error' : undefined
                    }
                    className="w-full rounded-xl bg-slate-900/80 border border-slate-700/80 px-4 py-3 text-sm text-white focus:outline-none focus:border-violet-500"
                  >
                    <option value="">Select a service</option>
                    <option value="Free AI Demo">Free AI Demo</option>
                    {services.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                    <option value="Custom Automation Bundle">
                      Custom Automation Bundle
                    </option>
                  </select>
                  {errors.serviceRequired && (
                    <p id="service-error" className="mt-1.5 text-xs text-rose-400">
                      {errors.serviceRequired}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-slate-200 mb-2"
                  >
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'message-error' : undefined}
                    placeholder="Share a quick overview of your business and what you'd like to automate..."
                    className="w-full rounded-xl bg-slate-900/80 border border-slate-700/80 px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-violet-500"
                  />
                  {errors.message && (
                    <p id="message-error" className="mt-1.5 text-xs text-rose-400">
                      {errors.message}
                    </p>
                  )}
                </div>

                {submitState.status === 'success' && (
                  <div
                    role="status"
                    className="rounded-xl bg-emerald-500/10 border border-emerald-500/30 p-4 flex items-start gap-3 text-sm text-emerald-300"
                  >
                    <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                    <p>{submitState.feedback}</p>
                  </div>
                )}

                {submitState.status === 'error' && (
                  <div
                    role="alert"
                    className="rounded-xl bg-amber-500/10 border border-amber-500/30 p-4 flex items-start gap-3 text-sm text-amber-200"
                  >
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                    <p>{submitState.feedback}</p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitState.status === 'submitting'}
                  className="btn-primary-gradient w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold text-white disabled:opacity-60 cursor-pointer"
                >
                  {submitState.status === 'submitting' ? 'Sending...' : 'Send Enquiry'}
                  <Send className="w-4 h-4" aria-hidden="true" />
                </button>
              </form>
            </FadeIn>

            {/* WhatsApp & Direct Contact */}
            <FadeIn delay={0.1} className="lg:col-span-5 space-y-6">
              <div className="glass-panel rounded-3xl p-7 sm:p-8">
                <div className="w-11 h-11 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400">
                  <MessageCircle className="w-5 h-5" aria-hidden="true" />
                </div>
                <h2 className="mt-5 text-xl font-bold text-white">
                  Connect on WhatsApp
                </h2>
                <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                  Prefer messaging directly? Start a WhatsApp conversation to discuss your
                  business automation requirements or schedule a demo.
                </p>

                {whatsappUrl ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackCtaClick('whatsapp_cta_click', 'Contact Page')
                    }
                    className="mt-6 w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold bg-emerald-600 hover:bg-emerald-500 text-white transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    Chat on WhatsApp
                  </a>
                ) : (
                  <div className="mt-6 rounded-xl bg-slate-900/80 border border-slate-800 p-4 text-xs text-slate-400">
                    WhatsApp number not configured yet. Add your number in{' '}
                    <code className="text-slate-200">src/data/siteConfig.js</code> to
                    activate the direct WhatsApp button.
                  </div>
                )}
              </div>

              <div className="glass-panel rounded-3xl p-7 sm:p-8 space-y-4">
                <h3 className="text-base font-semibold text-white">Direct Details</h3>
                {email ? (
                  <div className="flex items-center gap-3 text-sm text-slate-300">
                    <Mail className="w-4 h-4 text-violet-400 shrink-0" aria-hidden="true" />
                    <a href={`mailto:${email}`} className="hover:text-white">
                      {email}
                    </a>
                  </div>
                ) : (
                  <p className="text-xs text-slate-400">
                    Email placeholder — configure in{' '}
                    <code className="text-slate-200">src/data/siteConfig.js</code>
                  </p>
                )}

                {phoneDisplay ? (
                  <div className="flex items-center gap-3 text-sm text-slate-300">
                    <Phone className="w-4 h-4 text-violet-400 shrink-0" aria-hidden="true" />
                    <span>{phoneDisplay}</span>
                  </div>
                ) : (
                  <p className="text-xs text-slate-400">
                    Phone placeholder — configure in{' '}
                    <code className="text-slate-200">src/data/siteConfig.js</code>
                  </p>
                )}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </>
  );
}
