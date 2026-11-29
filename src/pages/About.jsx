import { Target, Compass, Cpu, Wrench } from 'lucide-react';
import PageHead from '../components/PageHead';
import CTA from '../components/CTA';
import { FadeIn, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';
import { siteConfig } from '../data/siteConfig';

const pillars = [
  {
    title: 'Our Mission',
    description:
      'To make practical AI automation accessible and reliable for local businesses—helping owners save time, respond faster to customers, and keep operations organized.',
    icon: Target,
  },
  {
    title: 'Our Approach',
    description:
      'We start by understanding how your business already handles enquiries, bookings, and orders, then design automation that fits your team without forcing complex software.',
    icon: Compass,
  },
  {
    title: 'Practical AI Solutions',
    description:
      'Instead of unnecessary complexity, we focus on proven workflows: WhatsApp AI chatbots, appointment scheduling, order capture, and clean Google Sheets CRM tracking.',
    icon: Cpu,
  },
  {
    title: 'Built for Small Businesses',
    description:
      'Restaurants, clinics, salons, retail shops, and AC service teams need systems that work reliably every day and are easy for staff to manage.',
    icon: Wrench,
  },
];

export default function About() {
  return (
    <>
      <PageHead
        title="About"
        description={`Learn about ${siteConfig.agencyName}—a technology-driven AI automation service provider helping local businesses adopt practical automation.`}
      />

      <section className="pt-16 pb-12 sm:pt-20 sm:pb-16 bg-subtle-grid border-b border-slate-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-violet-400">
                About Us
              </p>
              <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold text-white">
                Technology-Driven Automation for Everyday Businesses
              </h1>
              <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed">
                {siteConfig.agencyName} is an AI automation service provider focused on helping
                small and medium businesses adopt practical, reliable automation systems.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <StaggerItem key={pillar.title}>
                  <div className="glass-panel rounded-2xl p-7 sm:p-8 h-full">
                    <div className="w-11 h-11 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h2 className="mt-5 text-xl font-bold text-white">{pillar.title}</h2>
                    <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      <CTA />
    </>
  );
}

