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

      <section className="pt-16 pb-12 sm:pt-20 sm:pb-16 bg-subtle-grid border-b border-slate-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-violet-400">
                Industry Solutions
              </p>
              <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold text-white">
                How AI Automation Helps Your Industry
              </h1>
              <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed">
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
                className="scroll-mt-24 glass-panel rounded-3xl p-7 sm:p-10 border border-slate-800/80"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-5">
                    <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 text-xs font-semibold">
                      <IconMapper name={item.iconName} className="w-4 h-4" />
                      {item.industry}
                    </div>
                    <h2 className="mt-4 text-2xl sm:text-3xl font-bold text-white">
                      {item.headline}
                    </h2>
                    <p className="mt-3 text-slate-300 text-sm sm:text-base leading-relaxed">
                      {item.summary}
                    </p>
                    <div className="mt-6">
                      <Link
                        to="/contact?intent=demo"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-400 hover:text-violet-300"
                      >
                        Discuss a {item.industry} workflow
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>

                  <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="rounded-2xl bg-slate-900/70 border border-slate-800 p-6">
                      <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-200">
                        Use Cases
                      </h3>
                      <ul className="mt-4 space-y-3">
                        {item.useCases.map((uc) => (
                          <li
                            key={uc}
                            className="flex items-start gap-2.5 text-sm text-slate-300"
                          >
                            <Check
                              className="w-4 h-4 text-blue-400 shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{uc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-2xl bg-slate-900/70 border border-slate-800 p-6">
                      <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-200 flex items-center gap-2">
                        <Layers className="w-4 h-4 text-violet-400" aria-hidden="true" />
                        Automation Stack
                      </h3>
                      <ul className="mt-4 space-y-3">
                        {item.automationExamples.map((ex) => (
                          <li
                            key={ex}
                            className="text-sm text-slate-300 bg-slate-950/60 border border-slate-800/80 rounded-xl px-4 py-3"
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

