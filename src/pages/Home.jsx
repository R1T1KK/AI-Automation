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
      'WhatsApp AI Chatbots reply instantly 24/7, answer FAQs, and capture customer details.',
  },
  {
    problem: 'Endless phone calls and manual appointment scheduling',
    solution:
      'Appointment Automation lets customers check open slots and confirm bookings automatically.',
  },
  {
    problem: 'Scattered chat orders and manual data entry errors',
    solution:
      'Order Management captures structured items and logs every order automatically.',
  },
  {
    problem: 'Lost leads buried in chat history or paper notebooks',
    solution:
      'Google Sheets CRM syncs every enquiry, booking, and follow-up status in real time.',
  },
];

const benefits = [
  {
    title: '24/7 Customer Assistance',
    description:
      'Respond to customer questions at any hour so enquiries never go unanswered outside business hours.',
    icon: Clock,
  },
  {
    title: 'Automated Bookings',
    description:
      'Let customers check availability and confirm appointments without back-and-forth phone calls.',
    icon: CalendarCheck2,
  },
  {
    title: 'Smart Customer Management',
    description:
      'Keep every enquiry, booking, and order organized in a clean, searchable customer record.',
    icon: Database,
  },
  {
    title: 'Reduced Manual Work',
    description:
      'Eliminate repetitive message replies and manual data entry so your team can focus on service delivery.',
    icon: Zap,
  },
];

const steps = [
  {
    number: '01',
    title: 'Understand Your Business',
    description:
      'We review your services, customer enquiries, booking rules, and daily workflow bottlenecks.',
  },
  {
    number: '02',
    title: 'Design Your Automation',
    description:
      'We map out the conversation flows, booking logic, and Google Sheets CRM structure tailored to your operations.',
  },
  {
    number: '03',
    title: 'Build Your System',
    description:
      'We configure and test your WhatsApp AI chatbot, booking workflows, and automated data logging.',
  },
  {
    number: '04',
    title: 'Launch & Support',
    description:
      'We deploy your automation live and provide technical support and refinements as customer needs evolve.',
  },
];

export default function Home() {
  const [openFaq, setOpenFaq] = useState(0);
  const featuredProject = projects[0];

  return (
    <>
      <PageHead
        title="Home"
        description="AI-powered automation systems for local businesses. Automate customer communication, bookings, orders, and customer support."
      />

      {/* 1. Hero Section */}
      <Hero />

      {/* Problems & Solutions Section */}
      <section className="py-16 sm:py-20 border-t border-slate-800/60 bg-[#070b18]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-violet-400">
                Common Bottlenecks
              </p>
              <h2 className="mt-2.5 text-3xl sm:text-4xl font-bold text-white">
                Manual Operations Slow Down Growth
              </h2>
              <p className="mt-3 text-slate-400 text-base">
                See how practical AI automation replaces repetitive daily tasks with reliable
                workflows.
              </p>
            </div>
          </FadeIn>

          <StaggerGrid className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5">
            {problemSolutions.map((item) => (
              <StaggerItem key={item.problem}>
                <div className="glass-panel rounded-2xl p-6 h-full flex flex-col justify-between gap-4">
                  <div>
                    <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-rose-300 bg-rose-500/10 border border-rose-500/20 px-2.5 py-1 rounded-md">
                      The Problem
                    </span>
                    <p className="mt-2.5 text-base font-semibold text-white">
                      {item.problem}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-slate-800/80">
                    <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-md">
                      Our Automation
                    </span>
                    <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                      {item.solution}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 2. Benefits Section */}
      <section className="py-16 sm:py-20 border-t border-slate-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-violet-400">
                Why Automate
              </p>
              <h2 className="mt-2.5 text-3xl sm:text-4xl font-bold text-white">
                Built for Real-World Local Operations
              </h2>
            </div>
          </FadeIn>

          <StaggerGrid className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {benefits.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.title}>
                  <div className="glass-panel rounded-2xl p-6 h-full">
                    <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-base font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* 3. Services Section */}
      <section className="py-20 sm:py-24 border-t border-slate-800/60 bg-[#070b18]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-widest text-violet-400">
                  Core Services
                </p>
                <h2 className="mt-2.5 text-3xl sm:text-4xl font-bold text-white">
                  Practical AI Systems That Work Together
                </h2>
                <p className="mt-3 text-slate-400 text-base">
                  Focused automation modules designed to handle customer enquiries, scheduling,
                  orders, and record keeping.
                </p>
              </div>
              <Link
                to="/services"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-400 hover:text-violet-300 shrink-0"
              >
                View all service details
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </FadeIn>

          <StaggerGrid className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <StaggerItem key={service.id}>
                <ServiceCard service={service} />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Live Interactive AI Automation Demo */}
      <LiveDemoSection />

      {/* 4. Industry Solutions */}
      <section className="py-20 sm:py-24 border-t border-slate-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-widest text-violet-400">
                  Industry Solutions
                </p>
                <h2 className="mt-2.5 text-3xl sm:text-4xl font-bold text-white">
                  Tailored for Local Businesses
                </h2>
                <p className="mt-3 text-slate-400 text-base">
                  Whether you manage table bookings, patient visits, salon chairs, retail
                  orders, or field technicians, we adapt automation to your daily workflow.
                </p>
              </div>
              <Link
                to="/solutions"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-400 hover:text-violet-300 shrink-0"
              >
                Explore industry use cases
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </FadeIn>

          <StaggerGrid className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {solutions.map((item) => (
              <StaggerItem key={item.id}>
                <Link
                  to={`/solutions#${item.id}`}
                  className="glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col h-full group"
                >
                  <div className="w-10 h-10 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400 group-hover:bg-violet-500/20 transition-colors">
                    <IconMapper name={item.iconName} className="w-5 h-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-white">
                    {item.industry}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-400 leading-relaxed flex-1">
                    {item.headline}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-violet-400 group-hover:text-violet-300">
                    See examples
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 5. Featured Project */}
      {featuredProject && (
        <section className="py-20 sm:py-24 border-t border-slate-800/60 bg-[#070b18]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn>
              <div className="glass-panel rounded-3xl p-7 sm:p-10 lg:p-12 border border-slate-700/60">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                  <div className="lg:col-span-7">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/25 text-xs font-semibold text-violet-300">
                      Featured Project • {featuredProject.category}
                    </div>
                    <h2 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
                      {featuredProject.title}
                    </h2>
                    <p className="mt-4 text-slate-300 text-base leading-relaxed">
                      {featuredProject.description}
                    </p>

                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {featuredProject.features.map((feat) => (
                        <div
                          key={feat}
                          className="flex items-center gap-2.5 text-sm text-slate-200 bg-slate-900/60 border border-slate-800 rounded-xl px-4 py-3"
                        >
                          <Check className="w-4 h-4 text-blue-400 shrink-0" aria-hidden="true" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-4">
                      <Link
                        to="/projects"
                        className="btn-primary-gradient inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white"
                      >
                        View Case Study
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                      {featuredProject.liveUrl ? (
                        <a
                          href={featuredProject.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-5 py-3 rounded-xl text-sm font-semibold text-slate-200 bg-slate-900 border border-slate-700 hover:border-violet-500/50 transition-colors"
                        >
                          Visit Live Project
                          <ExternalLink className="w-4 h-4" aria-hidden="true" />
                        </a>
                      ) : (
                        <span className="text-xs text-slate-400 px-3 py-2 rounded-lg bg-slate-900/70 border border-slate-800">
                          Live project URL available upon request
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Screenshot Placeholders */}
                  <div className="lg:col-span-5 space-y-4">
                    {featuredProject.screenshots.map((shot) => (
                      <div
                        key={shot.label}
                        className="rounded-2xl bg-slate-900/80 border border-dashed border-slate-700/80 p-6 flex flex-col items-center justify-center text-center min-h-[150px]"
                      >
                        <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-slate-400">
                          <ImageIcon className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <p className="mt-3 text-sm font-semibold text-slate-200">
                          {shot.label}
                        </p>
                        <p className="mt-1 text-xs text-slate-400 max-w-xs">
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

      {/* 6. How It Works */}
      <section className="py-20 sm:py-24 border-t border-slate-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-xs font-semibold uppercase tracking-widest text-violet-400">
                Our Process
              </p>
              <h2 className="mt-2.5 text-3xl sm:text-4xl font-bold text-white">
                How It Works
              </h2>
              <p className="mt-3 text-slate-400 text-base">
                A clear, structured four-step process from discovery to live automation.
              </p>
            </div>
          </FadeIn>

          <StaggerGrid className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step) => (
              <StaggerItem key={step.number}>
                <div className="glass-panel rounded-2xl p-6 h-full flex flex-col">
                  <span className="text-xs font-mono font-bold text-violet-400 bg-violet-500/10 border border-violet-500/20 px-2.5 py-1 rounded-md self-start">
                    Step {step.number}
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 7. Pricing Preview */}
      <section className="py-20 sm:py-24 border-t border-slate-800/60 bg-[#070b18]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center max-w-2xl mx-auto">
              <span className="inline-block px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/25 text-xs font-semibold text-violet-300">
                {pricingConfig.introductoryLabel}
              </span>
              <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-white">
                Transparent Introductory Packages
              </h2>
              <p className="mt-3 text-slate-400 text-base">
                Start with the automation modules you need today and scale as your business grows.
              </p>
            </div>
          </FadeIn>

          <StaggerGrid className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {pricingConfig.packages.map((pkg) => (
              <StaggerItem key={pkg.id}>
                <div
                  className={`rounded-2xl p-7 flex flex-col h-full ${
                    pkg.highlighted
                      ? 'bg-gradient-to-b from-slate-900/95 to-[#0b1124] border-2 border-violet-500/60 shadow-xl shadow-violet-950/20'
                      : 'glass-panel'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-xl font-bold text-white">{pkg.name}</h3>
                    <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-slate-800 text-violet-300 border border-slate-700">
                      {pkg.badge}
                    </span>
                  </div>

                  <div className="mt-5 flex items-baseline gap-2">
                    <span className="text-3xl sm:text-4xl font-extrabold text-white">
                      {pkg.price}
                    </span>
                    <span className="text-xs text-slate-400">{pkg.billingCycle}</span>
                  </div>

                  <p className="mt-3 text-sm text-slate-400 leading-relaxed">
                    {pkg.description}
                  </p>

                  <ul className="mt-6 space-y-3 flex-1">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm text-slate-300">
                        <Check className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    to={pkg.ctaText === 'Contact Us' ? '/contact' : '/contact?intent=demo'}
                    className={`mt-8 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition-colors ${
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

          <p className="mt-6 text-center text-xs text-slate-400 max-w-2xl mx-auto">
            {pricingConfig.currencyNote}{' '}
            <Link to="/pricing" className="text-violet-400 hover:text-violet-300 underline">
              See full pricing details
            </Link>
          </p>
        </div>
      </section>

      {/* 8. FAQ */}
      <section className="py-20 sm:py-24 border-t border-slate-800/60">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center">
              <p className="text-xs font-semibold uppercase tracking-widest text-violet-400">
                FAQ
              </p>
              <h2 className="mt-2.5 text-3xl sm:text-4xl font-bold text-white">
                Common Questions
              </h2>
            </div>
          </FadeIn>

          <div className="mt-10 space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.question}
                  className="glass-panel rounded-2xl overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
                    aria-expanded={isOpen}
                  >
                    <span className="text-sm sm:text-base font-semibold text-white">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-violet-400' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-slate-300 leading-relaxed border-t border-slate-800/60 pt-4">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. Final CTA */}
      <CTA />
    </>
  );
}

