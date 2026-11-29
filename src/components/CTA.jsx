import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { FadeIn } from './MotionPrimitives';

export default function CTA({
  headline = 'Ready to automate your business enquiries?',
  description = 'Book a free demo to see how WhatsApp chatbots, appointment scheduling, and Google Sheets CRM can fit your daily workflow.',
}) {
  return (
    <section className="py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="surface-card rounded-2xl p-8 sm:p-12 lg:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-medium text-[#eef0f5] tracking-tight">
                {headline}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#a3a9b8] leading-relaxed">
                {description}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <Link
                to="/contact?intent=demo"
                className="btn-primary inline-flex items-center justify-center gap-2 px-5 min-h-[46px] rounded-lg text-sm font-medium"
              >
                Book a Free Demo
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="btn-secondary inline-flex items-center justify-center px-5 min-h-[46px] rounded-lg text-sm font-medium"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
