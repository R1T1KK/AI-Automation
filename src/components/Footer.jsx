import { Link } from 'react-router-dom';
import { MessageSquareText, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { services } from '../data/services';

const currentYear = new Date().getFullYear();

export default function Footer() {
  const { email, phoneDisplay, whatsappNumber } = siteConfig.contact;

  return (
    <footer className="border-t border-[#eef0f5]/8 bg-[#07080d]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#191e2a] border border-[#eef0f5]/10 flex items-center justify-center text-[#34b27b]">
                <MessageSquareText className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              </div>
              <span className="font-display font-semibold text-base text-[#eef0f5]">
                {siteConfig.agencyName}
              </span>
            </Link>
            <p className="mt-4 text-sm text-[#a3a9b8] leading-relaxed max-w-xs">
              WhatsApp automation, booking workflows, and Google Sheets CRM for local businesses.
            </p>
          </div>

          {/* Pages */}
          <div>
            <h3 className="text-sm font-medium text-[#eef0f5]">Company</h3>
            <ul className="mt-3 space-y-2 text-sm">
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
                    className="inline-flex items-center min-h-[32px] text-[#a3a9b8] hover:text-[#eef0f5] transition-colors duration-150"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-medium text-[#eef0f5]">Services</h3>
            <ul className="mt-3 space-y-2 text-sm">
              {services.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services#${service.id}`}
                    className="inline-flex items-center min-h-[32px] text-[#a3a9b8] hover:text-[#eef0f5] transition-colors duration-150"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-medium text-[#eef0f5]">Get started</h3>
            <p className="mt-3 text-sm text-[#a3a9b8] leading-relaxed">
              Ready to automate customer enquiries, bookings, or orders?
            </p>
            <div className="mt-4 space-y-2 text-sm">
              {email && (
                <p className="text-[#a3a9b8]">
                  Email:{' '}
                  <a
                    href={`mailto:${email}`}
                    className="text-[#eef0f5] hover:underline"
                  >
                    {email}
                  </a>
                </p>
              )}
              {phoneDisplay && (
                <p className="text-[#a3a9b8]">Phone: {phoneDisplay}</p>
              )}
              {whatsappNumber && (
                <a
                  href={`https://wa.me/${whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 min-h-[36px] text-[#34b27b] hover:underline font-medium"
                >
                  Chat on WhatsApp
                  <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                </a>
              )}
            </div>
            <Link
              to="/contact?intent=demo"
              className="mt-4 inline-flex items-center gap-1.5 min-h-[36px] text-sm font-medium text-[#eef0f5] hover:text-[#34b27b] transition-colors duration-150"
            >
              Book a Free Demo
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[#eef0f5]/8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#7a8296]">
          <p>
            © {currentYear} {siteConfig.agencyName}. All rights reserved.
          </p>
          <p>Practical WhatsApp and CRM automation for local businesses</p>
        </div>
      </div>
    </footer>
  );
}
