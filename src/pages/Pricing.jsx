import { Link } from 'react-router-dom';
import { Check, ArrowRight, Info } from 'lucide-react';
import PageHead from '../components/PageHead';
import CTA from '../components/CTA';
import { FadeIn, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';
import { pricingConfig } from '../data/pricing';

export default function Pricing() {
  return (
    <>
      <PageHead
        title="Pricing"
        description="Introductory AI automation packages for local businesses: Starter, Growth, and Premium."
      />

      <section className="pt-16 pb-12 sm:pt-20 sm:pb-16 bg-subtle-grid border-b border-slate-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="max-w-3xl">
              <span className="inline-block px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/25 text-xs font-semibold text-violet-300">
                {pricingConfig.introductoryLabel}
              </span>
              <h1 className="mt-4 text-4xl sm:text-5xl font-extrabold text-white">
                Simple, Transparent Packages
              </h1>
              <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed">
                Choose a starting package tailored to your business size and automation goals.
                All listed prices are introductory offers.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <StaggerGrid className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {pricingConfig.packages.map((pkg) => (
              <StaggerItem key={pkg.id}>
                <div
                  className={`rounded-3xl p-7 sm:p-8 flex flex-col h-full ${
                    pkg.highlighted
                      ? 'bg-gradient-to-b from-slate-900/95 to-[#0b1124] border-2 border-violet-500/60 shadow-xl shadow-violet-950/20'
                      : 'glass-panel'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <h2 className="text-2xl font-bold text-white">{pkg.name}</h2>
                    <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-slate-800 text-violet-300 border border-slate-700">
                      {pkg.badge}
                    </span>
                  </div>

                  <div className="mt-6 flex items-baseline gap-2">
                    <span className="text-4xl font-extrabold text-white">
                      {pkg.price}
                    </span>
                    <span className="text-xs text-slate-400">{pkg.billingCycle}</span>
                  </div>
                  <p className="mt-1 text-xs text-slate-400">{pkg.monthlySupport}</p>

                  <p className="mt-4 text-sm text-slate-300 leading-relaxed">
                    {pkg.description}
                  </p>

                  <ul className="mt-6 pt-6 border-t border-slate-800/80 space-y-3 flex-1">
                    {pkg.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-sm text-slate-300"
                      >
                        <Check
                          className="w-4 h-4 text-blue-400 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    to={pkg.ctaText === 'Contact Us' ? '/contact' : '/contact?intent=demo'}
                    className={`mt-8 w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold transition-colors ${
                      pkg.highlighted
                        ? 'btn-primary-gradient text-white'
                        : 'bg-slate-900 border border-slate-700 text-slate-100 hover:border-violet-500/50 hover:bg-slate-800'
                    }`}
                  >
                    {pkg.ctaText}
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <FadeIn delay={0.1}>
            <div className="mt-10 rounded-2xl bg-slate-900/70 border border-slate-800 p-6 flex items-start gap-3.5 max-w-4xl mx-auto">
              <Info className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
              <div className="text-sm text-slate-300 leading-relaxed">
                <p className="font-semibold text-white">Billing & Third-Party Usage Note</p>
                <p className="mt-1 text-slate-400">{pricingConfig.currencyNote}</p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <CTA />
    </>
  );
}

