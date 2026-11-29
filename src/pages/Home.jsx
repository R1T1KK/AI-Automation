import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Clock,
  CalendarCheck2,
  Database,
  Zap,
  ArrowRight,
  Check,
  ChevronDown,
  Image as ImageIcon,
  ExternalLink,
} from 'lucide-react';
import PageHead from '../components/PageHead';
import Hero from '../components/Hero';
import LiveDemoSection from '../components/LiveDemoSection';
import ServiceCard from '../components/ServiceCard';
import CTA from '../components/CTA';
import IconMapper from '../components/IconMapper';
import { FadeIn, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';
import { services } from '../data/services';
import { solutions } from '../data/solutions';
import { projects } from '../data/projects';
import { pricingConfig } from '../data/pricing';
import { faqs } from '../data/faq';

const problemSolutions = [
  {
    problem: 'Missed enquiries after hours or during peak rush',
    solution:
      'WhatsApp chatbots reply around the clock, answer common questions, and capture customer details.',
  },
  {
    problem: 'Endless phone calls and manual appointment scheduling',
    solution:
      'Appointment automation lets customers check open slots and confirm bookings without phone tag.',
  },
  {
    problem: 'Scattered chat orders and manual entry mistakes',
    solution:
      'Order management captures itemized details and logs every order automatically.',
  },
  {
    problem: 'Leads buried in chat history or paper notebooks',
    solution:
      'Google Sheets CRM records every enquiry, booking, and follow-up status in one place.',
  },
];

const benefits = [
  {
    title: '24/7 customer assistance',
    description:
      'Respond to customer questions at any hour so enquiries never go unanswered outside business hours.',
    icon: Clock,
  },
  {
    title: 'Automated bookings',
    description:
      'Let customers check availability and confirm appointments without back-and-forth phone calls.',
    icon: CalendarCheck2,
  },
  {
    title: 'Smart customer management',
    description:
      'Keep every enquiry, booking, and order organized in a clean, searchable customer record.',
    icon: Database,
  },
  {
    title: 'Reduced manual work',
    description:
      'Eliminate repetitive message replies and manual data entry so your team can focus on customers.',
    icon: Zap,
  },
];

const steps = [
  {
    number: '1',
    title: 'Understand your business',
    description:
      'We review your services, customer enquiries, booking rules, and daily workflow bottlenecks.',
  },
  {
    number: '2',
    title: 'Design your automation',
    description:
      'We map out the conversation flows, booking logic, and Google Sheets CRM structure for your team.',
  },
  {
    number: '3',
    title: 'Build your system',
    description:
      'We configure and test your WhatsApp chatbot, booking workflows, and automated data logging.',
  },
  {
    number: '4',
    title: 'Launch and support',
    description:
      'We deploy your automation live and provide technical support as customer needs evolve.',
  },
];

export default function Home() {
  const [openFaq, setOpenFaq] = useState(0);
  const featuredProject = projects[0];

  return (
    <>
      <PageHead
        title="Home"
        description="WhatsApp booking, customer automation, and Google Sheets CRM for local businesses."
      />

      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Problems & Solutions (Structured Comparison List) */}
      <section className="py-16 sm:py-24 border-t border-[#eef0f5]/8 bg-[#07080d]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#34b27b]">Common bottlenecks</p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-medium text-[#eef0f5]">
                Manual operations slow down local teams
              </h2>
              <p className="mt-3 text-[#a3a9b8] text-base leading-relaxed">
                Replace repetitive message handling and scattered notes with predictable
                workflows.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.05}>
            <div className="mt-10 surface-card rounded-2xl divide-y divide-[#eef0f5]/8 overflow-hidden">
              {problemSolutions.map((item) => (
                <div
                  key={item.problem}
                  className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 p-5 sm:p-6"
                >
                  <div>
                    <span className="text-xs font-medium text-[#7a8296]">
                      The problem
                    </span>
                    <p className="mt-1.5 text-base font-medium text-[#eef0f5]">
                      {item.problem}
                    </p>
                  </div>
                  <div className="md:border-l md:border-[#eef0f5]/8 md:pl-8">
                    <span className="text-xs font-medium text-[#34b27b]">
                      How we automate it
                    </span>
                    <p className="mt-1.5 text-sm text-[#a3a9b8] leading-relaxed">
                      {item.solution}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 3. Benefits (Clean 4-column Strip, Varied from Card Grid) */}
      <section className="py-16 sm:py-20 border-t border-[#eef0f5]/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#34b27b]">Why automate</p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-medium text-[#eef0f5]">
                Built for real-world local operations
              </h2>
            </div>
          </FadeIn>

          <StaggerGrid className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.title}>
                  <div className="pt-4 border-t border-[#eef0f5]/12">
                    <Icon
                      className="w-[18px] h-[18px] text-[#a3a9b8]"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <h3 className="mt-3 text-base font-medium text-[#eef0f5]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#a3a9b8] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* 4. Services Section */}
      <section className="py-16 sm:py-24 border-t border-[#eef0f5]/8 bg-[#07080d]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <p className="text-sm font-medium text-[#34b27b]">Core services</p>
                <h2 className="mt-2 text-3xl sm:text-4xl font-medium text-[#eef0f5]">
                  Practical automation modules that work together
                </h2>
                <p className="mt-3 text-[#a3a9b8] text-base">
                  Focused systems designed to handle customer enquiries, scheduling,
                  orders, and record keeping.
                </p>
              </div>
              <Link
                to="/services"
                className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-medium text-[#eef0f5] hover:text-[#34b27b] transition-colors duration-150 shrink-0"
              >
                View all service details
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>
          </FadeIn>

          <StaggerGrid className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <StaggerItem key={service.id}>
                <ServiceCard service={service} />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 5. Live Interactive AI Automation Demo */}
      <LiveDemoSection />

      {/* 6. Industry Solutions (Structured Directory List) */}
      <section className="py-16 sm:py-24 border-t border-[#eef0f5]/8 bg-[#07080d]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <p className="text-sm font-medium text-[#34b27b]">Industry solutions</p>
                <h2 className="mt-2 text-3xl sm:text-4xl font-medium text-[#eef0f5]">
                  Tailored for local businesses
                </h2>
                <p className="mt-3 text-[#a3a9b8] text-base">
                  Whether you manage table bookings, patient visits, salon chairs, retail
                  orders, or field technicians, we adapt workflows to how you operate.
                </p>
              </div>
              <Link
                to="/solutions"
                className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-medium text-[#eef0f5] hover:text-[#34b27b] transition-colors duration-150 shrink-0"
              >
                Explore industry use cases
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>
          </FadeIn>

          <FadeIn delay={0.05}>
            <div className="mt-10 surface-card rounded-2xl divide-y divide-[#eef0f5]/8 overflow-hidden">
              {solutions.map((item) => (
                <Link
                  key={item.id}
                  to={`/solutions#${item.id}`}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 sm:px-6 hover:bg-[#151923] transition-colors duration-150 group"
                >
                  <div className="flex items-start sm:items-center gap-4">
                    <div className="w-9 h-9 rounded-lg bg-[#191e2a] border border-[#eef0f5]/8 flex items-center justify-center text-[#a3a9b8] shrink-0">
                      <IconMapper name={item.iconName} className="w-[18px] h-[18px]" />
                    </div>
                    <div>
                      <h3 className="text-base font-medium text-[#eef0f5]">
                        {item.industry}
                      </h3>
                      <p className="text-sm text-[#a3a9b8] mt-0.5">{item.headline}</p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#a3a9b8] group-hover:text-[#eef0f5] shrink-0">
                    See examples
                    <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 7. Featured Project */}
      {featuredProject && (
        <section className="py-16 sm:py-24 border-t border-[#eef0f5]/8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn>
              <div className="surface-card rounded-2xl p-6 sm:p-10 lg:p-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                  <div className="lg:col-span-7">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-mono text-xs text-[#34b27b]">
                        Featured project · {featuredProject.category}
                      </span>
                    </div>
                    <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-medium text-[#eef0f5]">
                      {featuredProject.title}
                    </h2>
                    <p className="mt-4 text-[#a3a9b8] text-base leading-relaxed">
                      {featuredProject.description}
                    </p>

                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {featuredProject.features.map((feat) => (
                        <div
                          key={feat}
                          className="flex items-center gap-2.5 text-sm text-[#eef0f5] bg-[#0d1017] border border-[#eef0f5]/8 rounded-lg px-4 py-3"
                        >
                          <Check
                            className="w-4 h-4 text-[#34b27b] shrink-0"
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-3">
                      <Link
                        to="/projects"
                        className="btn-primary inline-flex items-center gap-2 px-5 min-h-[46px] rounded-lg text-sm font-medium"
                      >
                        View case study
                        <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                      </Link>
                      {featuredProject.liveUrl ? (
                        <a
                          href={featuredProject.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-secondary inline-flex items-center gap-1.5 px-5 min-h-[46px] rounded-lg text-sm font-medium"
                        >
                          Visit live project
                          <ExternalLink className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                        </a>
                      ) : (
                        <span className="font-mono text-xs text-[#7a8296] px-3.5 py-2.5 rounded-lg bg-[#0d1017] border border-[#eef0f5]/8">
                          Live URL available upon request
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Screenshot Placeholders */}
                  <div className="lg:col-span-5 space-y-4">
                    {featuredProject.screenshots.map((shot) => (
                      <div
                        key={shot.label}
                        className="rounded-xl bg-[#0d1017] border border-dashed border-[#eef0f5]/14 p-6 flex flex-col items-center justify-center text-center min-h-[150px]"
                      >
                        <div className="w-9 h-9 rounded-lg bg-[#151923] flex items-center justify-center text-[#7a8296]">
                          <ImageIcon className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                        </div>
                        <p className="mt-3 text-sm font-medium text-[#eef0f5]">
                          {shot.label}
                        </p>
                        <p className="mt-1 text-xs text-[#7a8296] max-w-xs">
                          {shot.caption}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </section>
      )}

      {/* 8. How It Works (Clean Horizontal Numbered Steps) */}
      <section className="py-16 sm:py-24 border-t border-[#eef0f5]/8 bg-[#07080d]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#34b27b]">Our process</p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-medium text-[#eef0f5]">
                How it works
              </h2>
              <p className="mt-3 text-[#a3a9b8] text-base">
                A clear four-step process from discovery to live automation.
              </p>
            </div>
          </FadeIn>

          <StaggerGrid className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step) => (
              <StaggerItem key={step.number}>
                <div className="pt-4 border-t border-[#eef0f5]/12">
                  <span className="font-mono text-xs text-[#34b27b] tabular-nums">
                    Step {step.number}
                  </span>
                  <h3 className="mt-2.5 text-lg font-medium text-[#eef0f5]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#a3a9b8] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 9. Pricing Preview */}
      <section className="py-16 sm:py-24 border-t border-[#eef0f5]/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#34b27b]">
                {pricingConfig.introductoryLabel}
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-medium text-[#eef0f5]">
                Transparent introductory packages
              </h2>
              <p className="mt-3 text-[#a3a9b8] text-base">
                Start with the automation modules you need today and add workflows as your
                business grows.
              </p>
            </div>
          </FadeIn>

          <StaggerGrid className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {pricingConfig.packages.map((pkg) => (
              <StaggerItem key={pkg.id}>
                <div
                  className={`rounded-2xl p-6 sm:p-7 flex flex-col h-full ${
                    pkg.highlighted
                      ? 'bg-[#151923] border border-[#34b27b]/45'
                      : 'surface-card'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-xl font-medium text-[#eef0f5]">{pkg.name}</h3>
                    {pkg.highlighted && (
                      <span className="font-mono text-xs text-[#34b27b]">
                        Most popular
                      </span>
                    )}
                  </div>

                  <div className="mt-5 flex items-baseline gap-2">
                    <span className="text-3xl font-medium text-[#eef0f5] tabular-nums">
                      {pkg.price}
                    </span>
                    <span className="text-xs text-[#7a8296]">{pkg.billingCycle}</span>
                  </div>

                  <p className="mt-3 text-sm text-[#a3a9b8] leading-relaxed">
                    {pkg.description}
                  </p>

                  <ul className="mt-6 space-y-2.5 flex-1">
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

          <p className="mt-6 text-xs text-[#7a8296] max-w-3xl leading-relaxed">
            {pricingConfig.currencyNote}{' '}
            <Link to="/pricing" className="text-[#eef0f5] hover:text-[#34b27b] underline">
              See full pricing details
            </Link>
          </p>
        </div>
      </section>

      {/* 10. FAQ */}
      <section className="py-16 sm:py-24 border-t border-[#eef0f5]/8 bg-[#07080d]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div>
              <p className="text-sm font-medium text-[#34b27b]">FAQ</p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-medium text-[#eef0f5]">
                Common questions
              </h2>
            </div>
          </FadeIn>

          <div className="mt-8 surface-card rounded-2xl divide-y divide-[#eef0f5]/8 overflow-hidden">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full px-6 py-4 min-h-[56px] text-left flex items-center justify-between gap-4 hover:bg-[#151923] transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#34b27b]"
                    aria-expanded={isOpen}
                  >
                    <span className="text-sm sm:text-base font-medium text-[#eef0f5]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#7a8296] shrink-0 transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-[#eef0f5]' : ''
                      }`}
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-[#a3a9b8] leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 11. Final CTA */}
      <CTA />
    </>
  );
}
