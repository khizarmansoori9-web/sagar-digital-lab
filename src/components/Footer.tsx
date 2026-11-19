import { Link } from 'react-router-dom';
import { Phone, MapPin, Clock, ShieldCheck } from 'lucide-react';
import Logo from './Logo';
import { BUSINESS, telLink, mapsLink, waLink } from '@/lib/business';

const SERVICE_LINKS = [
  { to: '/services', label: 'All Services' },
  { to: '/services/cat/certificate', label: 'Certificates' },
  { to: '/services/cat/recruitment', label: 'Recruitment Applications' },
  { to: '/services/cat/examination', label: 'Examination Applications' },
];

const QUICK_LINKS = [
  { to: '/notifications', label: 'Job Notifications' },
  { to: '/examinations', label: 'Examinations' },
  { to: '/documents', label: 'Required Documents' },
  { to: '/contact', label: 'Contact Us' },
  { to: '/admin', label: 'Admin Login' },
];

export default function Footer() {
  return (
    <footer className="mt-auto bg-navy-900 text-navy-100">
      <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo variant="light" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-navy-200">
            Trusted digital and government service centre in Tumkur. Certificates,
            recruitment applications, exam applications, printing &amp; more — done
            accurately and on time.
          </p>
          <div className="mt-4 flex items-center gap-2 text-sm text-gold-300">
            <ShieldCheck className="h-4 w-4" />
            <span>Secure &amp; confidential service since {BUSINESS.established}</span>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-gold-300">Services</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {SERVICE_LINKS.map((s) => (
              <li key={s.to}>
                <Link to={s.to} className="text-navy-200 transition hover:text-white">
                  {s.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-gold-300">Quick Links</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {QUICK_LINKS.map((s) => (
              <li key={s.to}>
                <Link to={s.to} className="text-navy-200 transition hover:text-white">
                  {s.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-gold-300">Reach Us</h3>
          <ul className="mt-4 space-y-3.5 text-sm">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
              <a href={mapsLink()} target="_blank" rel="noopener noreferrer" className="text-navy-200 hover:text-white">
                {BUSINESS.address}
              </a>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
              <a href={telLink()} className="text-navy-200 hover:text-white">
                +91 {BUSINESS.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
              <span className="text-navy-200">
                {BUSINESS.hours.map((h) => (
                  <span key={h.day} className="block">
                    {h.day}: {h.time}
                  </span>
                ))}
              </span>
            </li>
          </ul>
          <a
            href={waLink(`Hello ${BUSINESS.name}, I have an enquiry.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold mt-5 w-full"
          >
            WhatsApp Enquiry
          </a>
        </div>
      </div>

      <div className="border-t border-navy-700/60">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-5 text-xs text-navy-300 sm:flex-row">
          <p>© {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.</p>
          <p>
            {BUSINESS.area} · Made for the residents of Tumkur
          </p>
        </div>
      </div>
    </footer>
  );
}
