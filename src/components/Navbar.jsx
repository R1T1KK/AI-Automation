import { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, MessageSquareText } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/solutions', label: 'Solutions' },
  { to: '/projects', label: 'Projects' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-150 ${
        scrolled
          ? 'bg-[#090b10]/95 backdrop-blur-md border-b border-[#eef0f5]/8'
          : 'bg-[#090b10] border-b border-[#eef0f5]/6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Flat Wordmark + Mark */}
          <Link
            to="/"
            className="flex items-center gap-2.5 min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#34b27b] rounded-lg px-1"
          >
            <div className="w-8 h-8 rounded-lg bg-[#191e2a] border border-[#eef0f5]/10 flex items-center justify-center text-[#34b27b]">
              <MessageSquareText className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            </div>
            <span className="font-display font-semibold text-base tracking-tight text-[#eef0f5]">
              {siteConfig.agencyName}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-lg text-sm font-normal transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#34b27b] ${
                    isActive
                      ? 'text-[#eef0f5] bg-[#191e2a] font-medium'
                      : 'text-[#a3a9b8] hover:text-[#eef0f5] hover:bg-[#11141c]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Primary CTA */}
          <div className="hidden lg:flex items-center">
            <Link
              to="/contact?intent=demo"
              className="btn-primary inline-flex items-center justify-center px-4 h-9 rounded-lg text-sm font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-[#34b27b]"
            >
              Book a Free Demo
            </Link>
          </div>

          {/* Mobile Menu Button (44x44px touch target) */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#a3a9b8] hover:text-[#eef0f5] hover:bg-[#11141c] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#34b27b]"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? (
              <X className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#eef0f5]/8 bg-[#090b10]">
          <nav className="px-4 py-4 space-y-1" aria-label="Mobile navigation">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center min-h-[44px] px-3 rounded-lg text-sm transition-colors duration-150 ${
                    isActive
                      ? 'text-[#eef0f5] bg-[#191e2a] font-medium'
                      : 'text-[#a3a9b8] hover:text-[#eef0f5] hover:bg-[#11141c]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="pt-3 mt-3 border-t border-[#eef0f5]/8">
              <Link
                to="/contact?intent=demo"
                onClick={() => setMobileOpen(false)}
                className="btn-primary w-full inline-flex items-center justify-center min-h-[44px] px-4 rounded-lg text-sm font-medium"
              >
                Book a Free Demo
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
