import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  MessageSquareText,
  CalendarCheck,
  TableProperties,
  Bot,
  CheckCircle2,
} from 'lucide-react';

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden pt-14 pb-20 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32 bg-subtle-grid">
      {/* Subtle architectural ambient gradient */}
      <div
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full bg-gradient-to-tr from-violet-600/15 via-blue-600/10 to-transparent blur-3xl"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Copy */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-700/70 text-xs font-medium text-slate-300 mb-6">
              <span className="w-2 h-2 rounded-full bg-violet-400" />
              AI Automation for Local Businesses
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.08]">
              Automate Your Business.{' '}
              <span className="text-accent-gradient">Grow Smarter.</span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              We build intelligent AI-powered automation systems that help businesses manage
              customers, streamline operations and grow efficiently.
            </p>

            <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <Link
                to="/services"
                className="btn-primary-gradient inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm sm:text-base font-semibold text-white"
              >
                Explore Services
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/contact?intent=demo"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm sm:text-base font-semibold text-slate-100 bg-slate-900/80 border border-slate-700/80 hover:border-violet-500/50 hover:bg-slate-800/80 transition-colors"
              >
                Book a Free Demo
              </Link>
            </div>
          </motion.div>

          {/* Right Abstract AI / Automation Visual */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="glass-panel rounded-2xl p-6 sm:p-7 relative overflow-hidden">
              <div className="flex items-center justify-between pb-4 border-b border-slate-800/80">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-violet-500/15 border border-violet-500/30 flex items-center justify-center text-violet-400">
                    <Bot className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white">Automation Pipeline</p>
                    <p className="text-[11px] text-slate-400">Enquiry to Confirmed Record</p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  Active Flow
                </span>
              </div>

              {/* Workflow Nodes */}
              <div className="mt-5 space-y-3.5">
                <div className="rounded-xl bg-slate-900/75 border border-slate-800 p-4 flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 shrink-0">
                    <MessageSquareText className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold text-white">
                      1. Customer Enquiry Received
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                      WhatsApp AI greets the customer, answers FAQs, and captures requirements.
                    </p>
                  </div>
                </div>

                <div className="flex justify-center">
                  <div className="w-px h-4 bg-gradient-to-b from-blue-500/50 to-violet-500/50" />
                </div>

                <div className="rounded-xl bg-slate-900/75 border border-violet-500/30 p-4 flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-violet-500/15 border border-violet-500/30 flex items-center justify-center text-violet-400 shrink-0">
                    <CalendarCheck className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold text-white">
                      2. Smart Booking & Scheduling
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                      Checks available slots, confirms the booking, and schedules reminders.
                    </p>
                  </div>
                </div>

                <div className="flex justify-center">
                  <div className="w-px h-4 bg-gradient-to-b from-violet-500/50 to-emerald-500/50" />
                </div>

                <div className="rounded-xl bg-slate-900/75 border border-slate-800 p-4 flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
                    <TableProperties className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-semibold text-white">
                        3. Synced to Google Sheets CRM
                      </p>
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
                    </div>
                    <p className="text-xs text-slate-400 mt-1">
                      Lead, booking, and order details logged automatically for your team.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

