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

      <section className="pt-14 pb-12 sm:pt-20 sm:pb-16 border-b border-[#eef0f5]/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="max-w-3xl">
              <p className="text-sm font-medium text-[#34b27b]">
                {pricingConfig.introductoryLabel}
              </p>
              <h1 className="mt-2.5 text-3xl sm:text-5xl font-medium text-[#eef0f5]">
                Simple, transparent packages
              </h1>
              <p className="mt-4 text-base sm:text-lg text-[#a3a9b8] leading-relaxed">
                Choose a starting package tailored to your business size and automation
                goals. All listed prices are introductory offers.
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
                  className={`rounded-2xl p-6 sm:p-8 flex flex-col h-full ${
                    pkg.highlighted
                      ? 'bg-[#151923] border border-[#34b27b]/45'
                      : 'surface-card'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <h2 className="text-2xl font-medium text-[#eef0f5]">{pkg.name}</h2>
                    {pkg.highlighted ? (
                      <span className="font-mono text-xs text-[#34b27b]">
                        Most popular
                      </span>
                    ) : (
                      <span className="font-mono text-xs text-[#7a8296]">
                        Introductory
                      </span>
                    )}
                  </div>

                  <div className="mt-6 flex items-baseline gap-2">
                    <span className="text-3xl sm:text-4xl font-medium text-[#eef0f5] tabular-nums">
                      {pkg.price}
                    </span>
                    <span className="text-xs text-[#7a8296]">{pkg.billingCycle}</span>
                  </div>
                  <p className="mt-1 text-xs text-[#7a8296]">{pkg.monthlySupport}</p>

                  <p className="mt-4 text-sm text-[#a3a9b8] leading-relaxed">
                    {pkg.description}
                  </p>

                  <ul className="mt-6 pt-6 border-t border-[#eef0f5]/8 space-y-3 flex-1">
                    {pkg.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-sm text-[#eef0f5]"
                      >
                        <Check
                          className="w-4 h-4 text-[#7a8296] shrink-0 mt-0.5"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    to={pkg.ctaText === 'Contact Us' ? '/contact' : '/contact?intent=demo'}
                    className={`mt-8 w-full inline-flex items-center justify-center gap-2 px-5 min-h-[46px] rounded-lg text-sm font-medium ${
                      pkg.highlighted ? 'btn-primary' : 'btn-secondary'
                    }`}
                  >
                    {pkg.ctaText}
                    <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                  </Link>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <FadeIn delay={0.08}>
            <div className="mt-10 surface-card rounded-xl p-5 sm:p-6 flex items-start gap-3.5 max-w-4xl">
              <Info className="w-5 h-5 text-[#a3a9b8] shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
              <div className="text-sm text-[#a3a9b8] leading-relaxed">
                <p className="font-medium text-[#eef0f5]">
                  Billing and third-party usage note
                </p>
                <p className="mt-1">{pricingConfig.currencyNote}</p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <CTA />
    </>
  );
}
