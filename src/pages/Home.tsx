import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ShieldCheck,
  Clock,
  FileCheck2,
  Megaphone,
  Phone,
  MapPin,
  MessageCircle,
  Star,
  CheckCircle2,
  AlertCircle,
  Info,
} from 'lucide-react';
import { useServices, useAnnouncements, useNotifications } from '@/lib/hooks';
import { BUSINESS, telLink, mapsLink, waLink } from '@/lib/business';
import { ServiceIcon } from '@/components/ServiceIcon';
import EnquiryButton from '@/components/EnquiryButton';

const CATEGORY_LABELS: Record<string, string> = {
  certificate: 'Certificates',
  recruitment: 'Recruitment',
  examination: 'Examinations',
  printing: 'Printing',
  online: 'Online Services',
};

const FEATURES = [
  {
    icon: Clock,
    title: 'Fast Turnaround',
    text: 'Most applications are submitted the same day you walk in.',
  },
  {
    icon: ShieldCheck,
    title: 'Secure & Confidential',
    text: 'Your documents and details are handled with complete privacy.',
  },
  {
    icon: FileCheck2,
    title: 'Accurate Filing',
    text: 'We double-check every form before submission to avoid rejection.',
  },
];

export default function Home() {
  const { services } = useServices();
  const { items: announcements } = useAnnouncements();
  const { items: notifications } = useNotifications();

  const featured = services.slice(0, 6);
  const activeNotifications = notifications.filter((n) => n.status === 'active').slice(0, 4);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-900 text-white">
        <div className="absolute inset-0 bg-grid opacity-30" aria-hidden="true" />
        <div className="absolute -right-32 top-0 h-96 w-96 rounded-full bg-gold-400/10 blur-3xl" aria-hidden="true" />
        <div className="absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-navy-500/20 blur-3xl" aria-hidden="true" />

        <div className="container-x relative grid gap-12 py-16 lg:grid-cols-2 lg:py-24">
          <div className="flex flex-col justify-center">
            <span className="eyebrow text-gold-400">
              <span className="h-px w-6 bg-gold-400" />
              {BUSINESS.area}
            </span>
            <h1 className="mt-4 text-balance font-serif text-4xl font-semibold leading-[1.1] sm:text-5xl lg:text-[3.25rem]">
              Digital &amp; Government services,
              <span className="block text-gold-300">made simple in Tumkur.</span>
            </h1>
            <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-navy-200">
              From birth, caste, income &amp; residence certificates to KPSC, FDA, SDA
              and Group&nbsp;C recruitment applications — we handle the paperwork so you
              don’t have to. Printing, scanning and online services too.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/services" className="btn-gold">
                View All Services
                <ArrowRight className="h-4 w-4" />
              </Link>
              <EnquiryButton services={services} label="Make Enquiry" className="btn-outline border-white/30 bg-white/5 text-white hover:bg-white/10" />
              <a href={telLink()} className="btn-ghost text-white hover:bg-white/10">
                <Phone className="h-4 w-4" />
                Call
              </a>
            </div>

            <dl className="mt-12 grid grid-cols-3 gap-4 border-t border-white/10 pt-8">
              {[
                { v: '11+', l: 'Services offered' },
                { v: 'Since 2015', l: 'Serving Tumkur' },
                { v: '6 days', l: 'Open a week' },
              ].map((s) => (
                <div key={s.l}>
                  <dt className="font-serif text-2xl font-semibold text-gold-300">{s.v}</dt>
                  <dd className="mt-1 text-xs text-navy-300">{s.l}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right visual card */}
          <div className="relative hidden lg:block">
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-navy-700/40 to-gold-400/10 backdrop-blur-sm" />
            <div className="relative flex h-full flex-col justify-center gap-4 rounded-3xl border border-white/10 bg-white/5 p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-400/20 ring-1 ring-gold-400/40">
                  <FileCheck2 className="h-6 w-6 text-gold-300" />
                </span>
                <div>
                  <p className="font-serif text-lg font-semibold">What we do</p>
                  <p className="text-sm text-navy-300">All under one roof</p>
                </div>
              </div>
              <ul className="space-y-3">
                {['Certificate applications & corrections', 'KPSC, FDA, SDA, Group C forms', 'Government examination applications', 'Printing, scanning, photocopying', 'Online government services'].map((t) => (
                  <li key={t} className="flex items-start gap-3 text-sm text-navy-100">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                    {t}
                  </li>
                ))}
              </ul>
              <div className="mt-2 rounded-2xl bg-navy-900/60 p-4 ring-1 ring-white/10">
                <p className="text-xs font-semibold uppercase tracking-wider text-gold-300">Visit us</p>
                <p className="mt-1.5 text-sm text-navy-100">{BUSINESS.address}</p>
                <a href={mapsLink()} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-300 hover:text-gold-200">
                  <MapPin className="h-3.5 w-3.5" /> Get directions
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Announcement ticker */}
        {!announcements.length ? null : (
          <div className="relative border-t border-white/10 bg-navy-950/50">
            <div className="container-x flex items-center gap-3 py-3">
              <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-gold-400/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-gold-300">
                <Megaphone className="h-3.5 w-3.5" /> Updates
              </span>
              <div className="overflow-hidden">
                <div className="flex animate-marquee gap-12 whitespace-nowrap text-sm text-navy-200">
                  {[...announcements, ...announcements].map((a, i) => (
                    <span key={i} className="inline-flex items-center gap-2">
                      {a.type === 'urgent' ? <AlertCircle className="h-3.5 w-3.5 text-gold-400" /> : a.type === 'success' ? <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" /> : <Info className="h-3.5 w-3.5 text-navy-300" />}
                      {a.message}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Features strip */}
      <section className="border-b border-navy-100 bg-white">
        <div className="container-x grid gap-6 py-8 sm:grid-cols-3">
          {FEATURES.map((f) => (
            <div key={f.title} className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-50 text-navy-700">
                <f.icon className="h-5 w-5" />
              </span>
              <div>
                <p className="font-semibold text-navy-900">{f.title}</p>
                <p className="mt-0.5 text-sm text-navy-600">{f.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Services preview */}
      <section className="py-16 sm:py-20">
        <div className="container-x">
          <div className="flex flex-col items-end justify-between gap-4 sm:flex-row">
            <div>
              <span className="eyebrow">
                <span className="h-px w-6 bg-gold-500" /> What we offer
              </span>
              <h2 className="section-title mt-3">Services for every need</h2>
              <p className="mt-3 max-w-xl text-navy-600">
                Browse our services by category. Each one shows eligibility, required
                documents and step-by-step instructions.
              </p>
            </div>
            <Link to="/services" className="btn-outline">
              All services <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((s, i) => (
              <Link
                key={s.id}
                to={`/services/${s.slug}`}
                className="card card-hover group animate-fade-up p-6"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-50 text-navy-700 transition group-hover:bg-navy-700 group-hover:text-white">
                    <ServiceIcon name={s.icon_key} className="h-6 w-6" />
                  </span>
                  <span className="badge bg-gold-50 text-gold-700">{CATEGORY_LABELS[s.category] ?? s.category}</span>
                </div>
                <h3 className="mt-5 font-serif text-xl font-semibold text-navy-900">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-600">{s.short_description}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-700 transition group-hover:text-gold-600">
                  View details <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Notifications band */}
      {activeNotifications.length > 0 && (
        <section className="bg-navy-50 py-16 sm:py-20">
          <div className="container-x">
            <div className="flex flex-col items-end justify-between gap-4 sm:flex-row">
              <div>
                <span className="eyebrow">
                  <span className="h-px w-6 bg-gold-500" /> Stay informed
                </span>
                <h2 className="section-title mt-3">Latest job notifications</h2>
                <p className="mt-3 max-w-xl text-navy-600">
                  We track active recruitment notifications and help you apply before the
                  deadline. Confirm fees and dates at the lab.
                </p>
              </div>
              <Link to="/notifications" className="btn-outline">
                All notifications <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {activeNotifications.map((n) => (
                <div key={n.id} className="card flex flex-col p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="badge bg-emerald-50 text-emerald-700">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Active
                      </span>
                      <h3 className="mt-3 font-serif text-lg font-semibold text-navy-900">{n.title}</h3>
                      <p className="mt-1 text-sm text-navy-600">{n.organization}</p>
                    </div>
                    {n.category && <span className="badge shrink-0 bg-navy-50 text-navy-700">{n.category}</span>}
                  </div>
                  <p className="mt-3 line-clamp-2 text-sm text-navy-600">{n.description}</p>
                  <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-navy-100 pt-4 text-sm">
                    {n.last_date ? (
                      <span className="font-semibold text-red-600">Last date: {new Date(n.last_date).toLocaleDateString('en-IN')}</span>
                    ) : (
                      <span className="text-navy-500">Confirm last date at the lab</span>
                    )}
                    <Link to="/notifications" className="ml-auto font-semibold text-navy-700 hover:text-gold-600">
                      Details <ArrowRight className="inline h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* About teaser */}
      <section className="py-16 sm:py-20">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="relative">
            <div className="absolute -left-4 -top-4 h-24 w-24 rounded-2xl bg-gold-100" aria-hidden="true" />
            <div className="absolute -bottom-4 -right-4 h-24 w-24 rounded-2xl bg-navy-100" aria-hidden="true" />
            <div className="relative rounded-3xl bg-navy-900 p-8 text-white shadow-navy">
              <div className="bg-dots absolute inset-0 rounded-3xl opacity-20" aria-hidden="true" />
              <div className="relative">
                <Star className="h-8 w-8 text-gold-400" />
                <p className="mt-5 font-serif text-2xl font-medium leading-relaxed">
                  “We make government services approachable. Walk in with your documents,
                  walk out with your application done — accurately and on time.”
                </p>
                <div className="mt-6 border-t border-white/10 pt-5">
                  <p className="font-semibold">Sagar Digital Lab Team</p>
                  <p className="text-sm text-navy-300">{BUSINESS.area}</p>
                </div>
              </div>
            </div>
          </div>
          <div>
            <span className="eyebrow"><span className="h-px w-6 bg-gold-500" /> About us</span>
            <h2 className="section-title mt-3">Your neighbourhood digital service centre</h2>
            <p className="mt-4 text-navy-600">
              Since {BUSINESS.established}, Sagar Digital Lab has helped thousands of
              Tumkur residents get certificates, apply for government jobs and exams, and
              handle day-to-day online tasks — all with friendly, reliable service.
            </p>
            <ul className="mt-6 space-y-3">
              {['Experienced with Karnataka government portals', 'Clear guidance on required documents', 'Same-day submission for most services', 'Printing, scanning & photocopying on-site'].map((t) => (
                <li key={t} className="flex items-start gap-3 text-navy-700">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold-500" />
                  {t}
                </li>
              ))}
            </ul>
            <Link to="/about" className="btn-primary mt-8">
              Read our story <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA / contact band */}
      <section className="bg-navy-900 py-16 text-white sm:py-20">
        <div className="container-x grid gap-8 lg:grid-cols-3 lg:items-center">
          <div className="lg:col-span-2">
            <h2 className="font-serif text-3xl font-semibold sm:text-4xl">Ready to get started?</h2>
            <p className="mt-3 max-w-2xl text-navy-200">
              Visit us in Tumkur or send an enquiry. We’ll guide you on the documents you
              need and get your application moving.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <a href={telLink()} className="btn-gold w-full">
              <Phone className="h-4 w-4" /> Call {BUSINESS.phone}
            </a>
            <a href={waLink(`Hello ${BUSINESS.name}, I'd like to enquire about a service.`)} target="_blank" rel="noopener noreferrer" className="btn-outline w-full border-white/30 bg-white/5 text-white hover:bg-white/10">
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
