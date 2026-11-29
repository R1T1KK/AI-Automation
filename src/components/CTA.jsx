import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { FadeIn } from './MotionPrimitives';

export default function CTA({
  headline = 'Ready to Automate Your Business?',
  description = 'See how AI chatbots, automated bookings, and smart CRM workflows can save your team hours every week.',
}) {
  return (
    <section className="py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="relative overflow-hidden rounded-3xl glass-panel p-8 sm:p-12 lg:p-16 text-center border border-slate-700/60">
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-br from-violet-600/15 via-transparent to-blue-600/15"
              aria-hidden="true"
            />
            <div className="relative max-w-2xl mx-auto">
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                {headline}
              </h2>
              <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
                {description}
              </p>
              <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4">
                <Link
                  to="/contact?intent=demo"
                  className="btn-primary-gradient inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm sm:text-base font-semibold text-white"
                >
                  Book a Free Demo
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm sm:text-base font-semibold text-slate-100 bg-slate-900/80 border border-slate-700/80 hover:border-violet-500/50 hover:bg-slate-800/80 transition-colors"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

