import { Link } from 'react-router-dom';
import { BUSINESS } from '@/lib/business';

export default function Logo({
  variant = 'dark',
  className = '',
}: {
  variant?: 'dark' | 'light';
  className?: string;
}) {
  const textColor = variant === 'light' ? 'text-white' : 'text-navy-900';
  const subColor = variant === 'light' ? 'text-gold-300' : 'text-gold-600';
  return (
    <Link to="/" className={`flex items-center gap-3 ${className}`} aria-label={`${BUSINESS.name} home`}>
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-800 ring-1 ring-gold-400/40">
        <svg viewBox="0 0 64 64" className="h-7 w-7" fill="none" aria-hidden="true">
          <path
            d="M32 14 L46 22 V34 C46 42 40 48 32 51 C24 48 18 42 18 34 V22 Z"
            stroke="#d9a73c"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path
            d="M26 33 l4 4 l8-9"
            stroke="#f5ebcf"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="leading-tight">
        <span className={`block font-serif text-lg font-semibold ${textColor}`}>
          Sagar Digital Lab
        </span>
        <span className={`block text-[11px] font-semibold uppercase tracking-[0.14em] ${subColor}`}>
          {BUSINESS.tagline}
        </span>
      </span>
    </Link>
  );
}
