import { Link } from 'react-router-dom';
import { Check, ArrowRight, AlertCircle } from 'lucide-react';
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

      <section className="pt-14 pb-12 sm:pt-20 sm:pb-16 border-b border-[#eef0f5]/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="max-w-3xl">
              <p className="text-sm font-medium text-[#34b27b]">Our services</p>
              <h1 className="mt-2.5 text-3xl sm:text-5xl font-medium text-[#eef0f5]">
                Automation systems built for everyday operations
              </h1>
              <p className="mt-4 text-base sm:text-lg text-[#a3a9b8] leading-relaxed">
                Each service solves a specific operational bottleneck—from answering
                incoming WhatsApp enquiries to organizing bookings, orders, and customer
                records.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {services.map((service, index) => (
            <FadeIn key={service.id} delay={0.04}>
              <article
                id={service.id}
                className="scroll-mt-24 surface-card rounded-2xl p-6 sm:p-8 lg:p-10"
              >
                <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#eef0f5]/8">
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-lg bg-[#191e2a] border border-[#eef0f5]/10 flex items-center justify-center text-[#a3a9b8]">
                      <IconMapper name={service.iconName} className="w-[18px] h-[18px]" />
                    </div>
                    <div>
                      <span className="font-mono text-xs text-[#7a8296] tabular-nums">
                        Service {index + 1}
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-medium text-[#eef0f5]">
                        {service.title}
                      </h2>
                    </div>
                  </div>

                  <Link
                    to={`/contact?service=${encodeURIComponent(service.title)}`}
                    className="btn-primary inline-flex items-center gap-2 px-5 min-h-[44px] rounded-lg text-sm font-medium"
                  >
                    Request {service.title}
                    <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                  </Link>
                </div>

                {/* Problem & Solution */}
                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="rounded-xl bg-[#0d1017] border border-[#eef0f5]/8 p-5 sm:p-6">
                    <h3 className="text-sm font-medium text-[#e5484d] flex items-center gap-2">
                      <AlertCircle className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                      The problem
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-base text-[#a3a9b8] leading-relaxed">
                      {service.problem}
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#0d1017] border border-[#eef0f5]/8 p-5 sm:p-6">
                    <h3 className="text-sm font-medium text-[#34b27b]">
                      Our solution
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-base text-[#eef0f5] leading-relaxed">
                      {service.solution}
                    </p>
                  </div>
                </div>

                {/* Benefits & Use Cases */}
                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="rounded-xl bg-[#151923] border border-[#eef0f5]/8 p-5 sm:p-6">
                    <h3 className="text-sm font-medium text-[#eef0f5]">
                      Key benefits
                    </h3>
                    <ul className="mt-4 space-y-2.5">
                      {service.benefits.map((benefit) => (
                        <li
                          key={benefit}
                          className="flex items-start gap-2.5 text-sm text-[#a3a9b8]"
                        >
                          <Check
                            className="w-4 h-4 text-[#34b27b] shrink-0 mt-0.5"
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl bg-[#151923] border border-[#eef0f5]/8 p-5 sm:p-6">
                    <h3 className="text-sm font-medium text-[#eef0f5]">
                      Practical use cases
                    </h3>
                    <ul className="mt-4 space-y-2.5">
                      {service.useCases.map((useCase) => (
                        <li
                          key={useCase}
                          className="flex items-start gap-2.5 text-sm text-[#a3a9b8]"
                        >
                          <Check
                            className="w-4 h-4 text-[#7a8296] shrink-0 mt-0.5"
                            strokeWidth={1.5}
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
        headline="Not sure which automation fits best?"
        description="Book a free demo and we will walk through how these workflows can be combined for your business."
      />
    </>
  );
}
