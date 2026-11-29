import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, CheckCheck, TableProperties } from 'lucide-react';

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-24 lg:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-medium text-[#eef0f5] tracking-[-0.025em] leading-[1.06]">
              WhatsApp booking and customer automation for local businesses
            </h1>

            <p className="mt-5 text-base sm:text-lg text-[#a3a9b8] leading-relaxed max-w-xl">
              We build automated WhatsApp replies, appointment scheduling, order capture,
              and Google Sheets CRM workflows for salons, clinics, restaurants, and service
              teams.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <Link
                to="/contact?intent=demo"
                className="btn-primary inline-flex items-center justify-center gap-2 px-5 min-h-[46px] rounded-lg text-sm font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-[#34b27b]"
              >
                Book a Free Demo
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
              <Link
                to="/services"
                className="btn-secondary inline-flex items-center justify-center px-5 min-h-[46px] rounded-lg text-sm font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-[#34b27b]"
              >
                Explore Services
              </Link>
            </div>
          </motion.div>

          {/* Right Product Preview: Clean WhatsApp-style Chat + CRM Record */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="surface-card rounded-2xl overflow-hidden">
              {/* WhatsApp Header */}
              <div className="px-5 py-3.5 bg-[#151923] border-b border-[#eef0f5]/8 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-full bg-[#191e2a] border border-[#eef0f5]/10 flex items-center justify-center text-xs font-mono font-medium text-[#eef0f5] shrink-0">
                    FA
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[#eef0f5] truncate">
                      Fair Aircon Service
                    </p>
                    <p className="text-xs text-[#34b27b] truncate">
                      WhatsApp booking assistant
                    </p>
                  </div>
                </div>
                <span className="font-mono text-[11px] text-[#7a8296] shrink-0">
                  Sample flow
                </span>
              </div>

              {/* Conversation Body */}
              <div className="p-5 space-y-3 bg-[#0d1017]">
                <div className="flex justify-end">
                  <div className="max-w-[84%] rounded-xl rounded-br-sm bg-[#192334] border border-[#eef0f5]/8 px-3.5 py-2.5 text-sm text-[#eef0f5]">
                    <p>Hi, my split AC needs servicing. Any slot open tomorrow?</p>
                    <div className="mt-1 flex items-center justify-end gap-1 font-mono text-[11px] text-[#7a8296] tabular-nums">
                      <span>09:14</span>
                      <CheckCheck className="w-3.5 h-3.5 text-[#34b27b]" strokeWidth={1.5} aria-hidden="true" />
                    </div>
                  </div>
                </div>

                <div className="flex justify-start">
                  <div className="max-w-[86%] rounded-xl rounded-bl-sm bg-[#151923] border border-[#eef0f5]/8 px-3.5 py-2.5 text-sm text-[#eef0f5]">
                    <p>
                      Yes, we have technician slots tomorrow at 10:30 AM and 3:00 PM.
                      Reply with your preferred time and area to confirm.
                    </p>
                    <div className="mt-1 flex justify-end font-mono text-[11px] text-[#7a8296] tabular-nums">
                      <span>09:14</span>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end">
                  <div className="max-w-[84%] rounded-xl rounded-br-sm bg-[#192334] border border-[#eef0f5]/8 px-3.5 py-2.5 text-sm text-[#eef0f5]">
                    <p>10:30 AM works. Indiranagar, 12th Main.</p>
                    <div className="mt-1 flex items-center justify-end gap-1 font-mono text-[11px] text-[#7a8296] tabular-nums">
                      <span>09:15</span>
                      <CheckCheck className="w-3.5 h-3.5 text-[#34b27b]" strokeWidth={1.5} aria-hidden="true" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Signature Detail: WhatsApp · CRM Synced Footer */}
              <div className="px-5 py-3 bg-[#11141c] border-t border-[#eef0f5]/8 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs text-[#a3a9b8]">
                  <TableProperties className="w-4 h-4 text-[#7a8296] shrink-0" strokeWidth={1.5} aria-hidden="true" />
                  <span>Logged to Google Sheets CRM</span>
                </div>
                <div className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#34b27b]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#34b27b]" />
                  <span>WhatsApp · CRM Synced</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
