import { Link } from 'react-router-dom';
import { Check, ArrowRight, Layers } from 'lucide-react';
import PageHead from '../components/PageHead';
import IconMapper from '../components/IconMapper';
import CTA from '../components/CTA';
import { FadeIn } from '../components/MotionPrimitives';
import { solutions } from '../data/solutions';

export default function Solutions() {
  return (
    <>
      <PageHead
        title="Solutions"
        description="Industry-specific AI automation solutions for restaurants, clinics, salons, retail shops, and AC & home service businesses."
      />

      <section className="pt-14 pb-12 sm:pt-20 sm:pb-16 border-b border-[#eef0f5]/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="max-w-3xl">
              <p className="text-sm font-medium text-[#34b27b]">Industry solutions</p>
              <h1 className="mt-2.5 text-3xl sm:text-5xl font-medium text-[#eef0f5]">
                How automation helps your industry
              </h1>
              <p className="mt-4 text-base sm:text-lg text-[#a3a9b8] leading-relaxed">
                Every local business handles enquiries, bookings, and customer follow-ups
                differently. Explore practical automation examples tailored to your sector.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {solutions.map((item) => (
            <FadeIn key={item.id}>
              <article
                id={item.id}
                className="scroll-mt-24 surface-card rounded-2xl p-6 sm:p-8 lg:p-10"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-5">
                    <div className="inline-flex items-center gap-2 text-sm font-medium text-[#34b27b]">
                      <IconMapper name={item.iconName} className="w-4 h-4" />
                      <span>{item.industry}</span>
                    </div>
                    <h2 className="mt-3 text-2xl sm:text-3xl font-medium text-[#eef0f5]">
                      {item.headline}
                    </h2>
                    <p className="mt-3 text-[#a3a9b8] text-sm sm:text-base leading-relaxed">
                      {item.summary}
                    </p>
                    <div className="mt-6">
                      <Link
                        to="/contact?intent=demo"
                        className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-medium text-[#eef0f5] hover:text-[#34b27b] transition-colors duration-150"
                      >
                        Discuss a {item.industry} workflow
                        <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>

                  <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="rounded-xl bg-[#0d1017] border border-[#eef0f5]/8 p-5 sm:p-6">
                      <h3 className="text-sm font-medium text-[#eef0f5]">Use cases</h3>
                      <ul className="mt-4 space-y-2.5">
                        {item.useCases.map((uc) => (
                          <li
                            key={uc}
                            className="flex items-start gap-2.5 text-sm text-[#a3a9b8]"
                          >
                            <Check
                              className="w-4 h-4 text-[#34b27b] shrink-0 mt-0.5"
                              strokeWidth={1.5}
                              aria-hidden="true"
                            />
                            <span>{uc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-xl bg-[#151923] border border-[#eef0f5]/8 p-5 sm:p-6">
                      <h3 className="text-sm font-medium text-[#eef0f5] flex items-center gap-2">
                        <Layers className="w-4 h-4 text-[#a3a9b8]" strokeWidth={1.5} aria-hidden="true" />
                        Automation stack
                      </h3>
                      <ul className="mt-4 space-y-2.5">
                        {item.automationExamples.map((ex) => (
                          <li
                            key={ex}
                            className="text-sm text-[#eef0f5] bg-[#090b10] border border-[#eef0f5]/8 rounded-lg px-3.5 py-2.5"
                          >
                            {ex}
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

      <CTA />
    </>
  );
}
