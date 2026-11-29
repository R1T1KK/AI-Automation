import { Link } from 'react-router-dom';
import { Check, ArrowRight } from 'lucide-react';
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
        description="Explore our AI automation services: WhatsApp AI Chatbot, Appointment Automation, Order Management, Google Sheets CRM, and AI Customer Support."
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
                Each service is designed to solve a real operational bottleneck—from answering
                incoming WhatsApp enquiries to organizing bookings, orders, and customer records.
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
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                  <div className="lg:col-span-6">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-violet-500/10 border border-violet-500/25 flex items-center justify-center text-violet-400">
                        <IconMapper name={service.iconName} className="w-6 h-6" />
                      </div>
                      <span className="text-xs font-mono text-slate-400">
                        0{index + 1} / SERVICE
                      </span>
                    </div>

                    <h2 className="mt-5 text-2xl sm:text-3xl font-bold text-white">
                      {service.title}
                    </h2>
                    <p className="mt-4 text-slate-300 text-base leading-relaxed">
                      {service.detailedDesc}
                    </p>

                    <div className="mt-7">
                      <Link
                        to={`/contact?service=${encodeURIComponent(service.title)}`}
                        className="btn-primary-gradient inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white"
                      >
                        Request {service.title}
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>

                  <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="rounded-2xl bg-slate-900/70 border border-slate-800 p-6">
                      <h3 className="text-sm font-semibold uppercase tracking-wider text-violet-300">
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

                    <div className="rounded-2xl bg-slate-900/70 border border-slate-800 p-6">
                      <h3 className="text-sm font-semibold uppercase tracking-wider text-blue-300">
                        Included Features
                      </h3>
                      <ul className="mt-4 space-y-3">
                        {service.features.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-2.5 text-sm text-slate-300"
                          >
                            <Check
                              className="w-4 h-4 text-blue-400 shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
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
