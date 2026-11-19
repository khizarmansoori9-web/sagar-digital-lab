import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone, ChevronDown } from 'lucide-react';
import Logo from './Logo';
import { BUSINESS, telLink } from '@/lib/business';

const NAV = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Services' },
  { to: '/notifications', label: 'Job Notifications' },
  { to: '/examinations', label: 'Examinations' },
  { to: '/documents', label: 'Required Documents' },
  { to: '/contact', label: 'Contact Us' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const loc = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [loc.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      {/* Top utility bar */}
      <div className="hidden bg-navy-900 text-navy-100 lg:block">
        <div className="container-x flex h-9 items-center justify-between text-xs">
          <span className="font-medium">
            {BUSINESS.address}
          </span>
          <div className="flex items-center gap-5">
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Open today · {BUSINESS.hours[0].time}
            </span>
            <a href={telLink()} className="flex items-center gap-1.5 font-semibold text-gold-300 hover:text-gold-200">
              <Phone className="h-3.5 w-3.5" />
              {BUSINESS.phone}
            </a>
          </div>
        </div>
      </div>

      <header
        className={`sticky top-0 z-40 bg-cream/95 backdrop-blur transition-shadow ${
          scrolled ? 'shadow-md' : 'shadow-sm'
        }`}
      >
        <div className="container-x flex h-16 items-center justify-between gap-4">
          <Logo />

          <nav className="hidden items-center gap-1 xl:flex" aria-label="Primary">
            {NAV.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                end={n.to === '/'}
                className={({ isActive }) =>
                  `relative rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'text-navy-900'
                      : 'text-navy-600 hover:text-navy-900'
                  }`
                }
              >
                {({ isActive }) => (
                  <span className="relative">
                    {n.label}
                    {isActive && (
                      <span className="absolute -bottom-1.5 left-0 right-0 h-0.5 rounded-full bg-gold-400" />
                    )}
                  </span>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a href={telLink()} className="btn-primary hidden sm:inline-flex">
              <Phone className="h-4 w-4" />
              Call Now
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-navy-200 bg-white text-navy-700 xl:hidden"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="fixed inset-0 top-[calc(2.25rem+4rem)] z-30 animate-fade-in bg-cream xl:hidden">
            <nav className="container-x flex flex-col gap-1 py-6" aria-label="Mobile">
              {NAV.map((n, i) => (
                <NavLink
                  key={n.to}
                  to={n.to}
                  end={n.to === '/'}
                  style={{ animationDelay: `${i * 40}ms` }}
                  className={({ isActive }) =>
                    `animate-slide-down rounded-xl px-4 py-3.5 text-base font-semibold transition ${
                      isActive
                        ? 'bg-navy-800 text-white'
                        : 'text-navy-700 hover:bg-navy-100'
                    }`
                  }
                >
                  {n.label}
                </NavLink>
              ))}
              <a
                href={telLink()}
                className="btn-gold mt-3 w-full"
              >
                <Phone className="h-4 w-4" />
                Call {BUSINESS.phone}
              </a>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
