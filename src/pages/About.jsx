import { Target, Compass, Cpu, Wrench } from 'lucide-react';
import PageHead from '../components/PageHead';
import CTA from '../components/CTA';
import { FadeIn } from '../components/MotionPrimitives';
import { siteConfig } from '../data/siteConfig';

const pillars = [
  {
    title: 'Our mission',
    description:
      'Make practical WhatsApp and booking automation accessible and reliable for local businesses—helping owners save time, reply faster, and keep operations organized.',
    icon: Target,
  },
  {
    title: 'Our approach',
    description:
      'We start by understanding how your business already handles enquiries, bookings, and orders, then design automation that fits your team without forcing complex software.',
    icon: Compass,
  },
  {
    title: 'Practical AI solutions',
    description:
      'Instead of unnecessary complexity, we focus on proven workflows: WhatsApp chatbots, appointment scheduling, order capture, and clean Google Sheets CRM tracking.',
    icon: Cpu,
  },
  {
    title: 'Built for small businesses',
    description:
      'Restaurants, clinics, salons, retail shops, and AC service teams need systems that work reliably every day and are straightforward for staff to manage.',
    icon: Wrench,
  },
];

export default function About() {
  return (
    <>
      <PageHead
        title="About"
        description={`Learn about ${siteConfig.agencyName}—a technology-driven automation service provider helping local businesses adopt practical workflows.`}
      />

      <section className="pt-14 pb-12 sm:pt-20 sm:pb-16 border-b border-[#eef0f5]/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="max-w-3xl">
              <p className="text-sm font-medium text-[#34b27b]">About us</p>
              <h1 className="mt-2.5 text-3xl sm:text-5xl font-medium text-[#eef0f5]">
                Practical automation for everyday businesses
              </h1>
              <p className="mt-4 text-base sm:text-lg text-[#a3a9b8] leading-relaxed">
                {siteConfig.agencyName} is a technology-driven automation service provider
                focused on helping small and medium businesses adopt reliable customer and
                booking workflows.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="surface-card rounded-2xl divide-y divide-[#eef0f5]/8 overflow-hidden">
              {pillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 p-6 sm:p-8"
                  >
                    <div className="md:col-span-4 flex items-center gap-3">
                      <Icon
                        className="w-[18px] h-[18px] text-[#a3a9b8] shrink-0"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      <h2 className="text-lg font-medium text-[#eef0f5]">
                        {pillar.title}
                      </h2>
                    </div>
                    <p className="md:col-span-8 text-sm sm:text-base text-[#a3a9b8] leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </FadeIn>
        </div>
      </section>

      <CTA />
    </>
  );
}
