import { Link } from 'react-router-dom';
import { Cpu, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { services } from '../data/services';

const currentYear = new Date().getFullYear();

export default function Footer() {
  const { email, phoneDisplay, whatsappNumber } = siteConfig.contact;

  return (
    <footer className="border-t border-slate-800/80 bg-[#040711]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg btn-primary-gradient flex items-center justify-center">
                <Cpu className="w-5 h-5 text-white" aria-hidden="true" />
              </div>
              <span className="font-display font-bold text-lg text-white">
                {siteConfig.agencyName}
              </span>
            </Link>
            <p className="mt-4 text-sm text-slate-400 leading-relaxed max-w-xs">
              {siteConfig.description}
            </p>
          </div>

          {/* Pages */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { to: '/', label: 'Home' },
                { to: '/solutions', label: 'Solutions' },
                { to: '/projects', label: 'Projects' },
                { to: '/pricing', label: 'Pricing' },
                { to: '/about', label: 'About' },
                { to: '/contact', label: 'Contact' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {services.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services#${service.id}`}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
              Get Started
            </h3>
            <p className="mt-4 text-sm text-slate-400 leading-relaxed">
              Ready to automate customer enquiries, bookings, or orders?
            </p>
            <div className="mt-4 space-y-2 text-sm">
              {email && (
                <p className="text-slate-300">
                  Email:{' '}
                  <a
                    href={`mailto:${email}`}
                    className="text-violet-400 hover:text-violet-300"
                  >
                    {email}
                  </a>
                </p>
              )}
              {phoneDisplay && (
                <p className="text-slate-300">Phone: {phoneDisplay}</p>
              )}
              {whatsappNumber && (
                <a
                  href={`https://wa.me/${whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-violet-400 hover:text-violet-300 font-medium"
                >
                  Chat on WhatsApp
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
            <Link
              to="/contact?intent=demo"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-violet-300 transition-colors"
            >
              Book a Free Demo
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800/70 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {currentYear} {siteConfig.agencyName}. All rights reserved.
          </p>
          <p>Practical AI automation for local businesses.</p>
        </div>
      </div>
    </footer>
  );
}
