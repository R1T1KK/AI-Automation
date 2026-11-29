import { Link } from 'react-router-dom';
import { Check, ArrowRight, AlertCircle, Sparkles } from 'lucide-react';
import PageHead from '../components/PageHead';
import IconMapper from '../components/IconMapper';
import CTA from '../components/CTA';
import { FadeIn } from '../components/MotionPrimitives';
import { services } from '../data/services';

export default function Services() {
  return (
    <>
      <PageHead
        title="Services"
        description="Explore our AI automation services: WhatsApp AI Chatbots, Appointment Booking Automation, Order Management Automation, Google Sheets CRM Automation, and AI Customer Support."
      />

      <section className="pt-16 pb-12 sm:pt-20 sm:pb-16 bg-subtle-grid border-b border-slate-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-violet-400">
                Our Services
              </p>
              <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold text-white">
                Automation Systems Built for Everyday Operations
              </h1>
              <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed">
                Each service is designed to solve a specific operational bottleneck—from
                answering incoming WhatsApp enquiries to organizing bookings, orders, and
                customer records.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {services.map((service, index) => (
            <FadeIn key={service.id} delay={0.05}>
              <article
                id={service.id}
                className="scroll-mt-24 glass-panel rounded-3xl p-7 sm:p-10 lg:p-12 border border-slate-800/80"
              >
                <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-800/80">
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-xl bg-violet-500/10 border border-violet-500/25 flex items-center justify-center text-violet-400">
                      <IconMapper name={service.iconName} className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-xs font-mono text-slate-400">
                        0{index + 1} / SERVICE
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-bold text-white">
                        {service.title}
                      </h2>
                    </div>
                  </div>

                  <Link
                    to={`/contact?service=${encodeURIComponent(service.title)}`}
                    className="btn-primary-gradient inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white"
                  >
                    Request {service.title}
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>

                {/* Problem & Solution */}
                <div className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="rounded-2xl bg-slate-900/70 border border-rose-500/20 p-6">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-rose-300 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4" aria-hidden="true" />
                      The Problem
                    </h3>
                    <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                      {service.problem}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-slate-900/70 border border-violet-500/25 p-6">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-violet-300 flex items-center gap-2">
                      <Sparkles className="w-4 h-4" aria-hidden="true" />
                      Our Solution
                    </h3>
                    <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                      {service.solution}
                    </p>
                  </div>
                </div>

                {/* Benefits & Use Cases */}
                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="rounded-2xl bg-slate-900/50 border border-slate-800 p-6">
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-emerald-300">
                      Key Benefits
                    </h3>
                    <ul className="mt-4 space-y-3">
                      {service.benefits.map((benefit) => (
                        <li
                          key={benefit}
                          className="flex items-start gap-2.5 text-sm text-slate-300"
                        >
                          <Check
                            className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl bg-slate-900/50 border border-slate-800 p-6">
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-blue-300">
                      Practical Use Cases
                    </h3>
                    <ul className="mt-4 space-y-3">
                      {service.useCases.map((useCase) => (
                        <li
                          key={useCase}
                          className="flex items-start gap-2.5 text-sm text-slate-300"
                        >
                          <Check
                            className="w-4 h-4 text-blue-400 shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{useCase}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </section>

      <CTA
        headline="Not Sure Which Automation Fits Best?"
        description="Book a free demo and we will walk through how these workflows can be combined for your business."
      />
    </>
  );
}
