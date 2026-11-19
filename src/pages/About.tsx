import { Link } from 'react-router-dom';
import { ArrowRight, Target, Eye, HeartHandshake, MapPin, Phone, Clock, Award, Users, ShieldCheck } from 'lucide-react';
import PageHero from '@/components/PageHero';
import { BUSINESS, telLink, mapsLink } from '@/lib/business';
import EnquiryButton from '@/components/EnquiryButton';
import { useServices } from '@/lib/hooks';

const VALUES = [
  { icon: ShieldCheck, title: 'Integrity', text: 'We handle your documents and data with complete confidentiality and honesty.' },
  { icon: Award, title: 'Accuracy', text: 'Every form is double-checked before submission to minimise rejections.' },
  { icon: HeartHandshake, title: 'Helpfulness', text: 'We explain the process in simple terms and guide you at every step.' },
  { icon: Users, title: 'Community First', text: 'Proudly serving the residents of Tumkur and nearby villages.' },
];

const TIMELINE = [
  { year: '2015', text: 'Sagar Digital Lab opens its doors in Upparahalli, Tumkur.' },
  { year: '2018', text: 'Expanded to cover recruitment applications for KPSC and Group C posts.' },
  { year: '2021', text: 'Added certificate digitisation and a wider range of online government services.' },
  { year: 'Today', text: 'A trusted one-stop centre for digital and government services in Tumkur.' },
];

export default function About() {
  const { services } = useServices();
  return (
    <>
      <PageHero
        title="About Sagar Digital Lab"
        subtitle="A trusted digital and government service centre in Tumkur, helping residents navigate certificates, recruitment applications, examinations and everyday online tasks since 2015."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'About Us' }]}
      />

      {/* Story */}
      <section className="py-16 sm:py-20">
        <div className="container-x grid gap-12 lg:grid-cols-5 lg:items-center">
          <div className="lg:col-span-3">
            <span className="eyebrow"><span className="h-px w-6 bg-gold-500" /> Our story</span>
            <h2 className="section-title mt-3">Serving Tumkur with reliable digital services</h2>
            <div className="mt-5 space-y-4 text-navy-700">
              <p>
                Sagar Digital Lab was founded in {BUSINESS.established} with a simple goal:
                make government and digital services accessible to everyone in Tumkur and
                the surrounding areas. For many residents, navigating online portals and
                paperwork can be confusing and time-consuming — we remove that stress.
              </p>
              <p>
                Whether it’s a birth certificate, a KPSC recruitment application, a
                government exam form, or simply getting a document scanned and printed,
                our team handles it accurately and efficiently. We stay up to date with
                the relevant Karnataka portals so your applications are filed right the
                first time.
              </p>
              <p>
                We believe in clear communication: we tell you exactly which documents to
                bring, what the process involves, and what to expect. No guesswork, no
                false promises — just dependable service.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/services" className="btn-primary">Explore services <ArrowRight className="h-4 w-4" /></Link>
              <EnquiryButton services={services} />
            </div>
          </div>

          {/* Mission / Vision */}
          <div className="space-y-5 lg:col-span-2">
            <div className="card p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-50 text-navy-700"><Target className="h-5 w-5" /></span>
              <h3 className="mt-4 font-serif text-lg font-semibold text-navy-900">Our Mission</h3>
              <p className="mt-2 text-sm text-navy-600">
                To provide accurate, affordable and friendly digital and government
                services to every resident of Tumkur.
              </p>
            </div>
            <div className="card p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold-50 text-gold-700"><Eye className="h-5 w-5" /></span>
              <h3 className="mt-4 font-serif text-lg font-semibold text-navy-900">Our Vision</h3>
              <p className="mt-2 text-sm text-navy-600">
                To be the most trusted neighbourhood service centre, where no one is left
                struggling with online government procedures.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-navy-50 py-16 sm:py-20">
        <div className="container-x">
          <span className="eyebrow"><span className="h-px w-6 bg-gold-500" /> Our journey</span>
          <h2 className="section-title mt-3">A decade of trusted service</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TIMELINE.map((t, i) => (
              <div key={t.year} className="card animate-fade-up p-6" style={{ animationDelay: `${i * 80}ms` }}>
                <p className="font-serif text-2xl font-semibold text-gold-600">{t.year}</p>
                <p className="mt-3 text-sm leading-relaxed text-navy-600">{t.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 sm:py-20">
        <div className="container-x">
          <span className="eyebrow"><span className="h-px w-6 bg-gold-500" /> What we stand for</span>
          <h2 className="section-title mt-3">Our values</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v) => (
              <div key={v.title} className="card card-hover p-6 text-center">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-navy-50 text-navy-700">
                  <v.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 font-serif text-lg font-semibold text-navy-900">{v.title}</h3>
                <p className="mt-2 text-sm text-navy-600">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visit */}
      <section className="bg-navy-900 py-16 text-white sm:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="font-serif text-3xl font-semibold sm:text-4xl">Visit our lab</h2>
            <p className="mt-3 text-navy-200">
              We’re located in Upparahalli, Tumkur. Walk in during our opening hours — no
              appointment needed for most services.
            </p>
            <div className="mt-8 space-y-5">
              <div className="flex gap-4">
                <MapPin className="h-5 w-5 shrink-0 text-gold-400" />
                <div>
                  <p className="font-semibold">Address</p>
                  <p className="text-sm text-navy-200">{BUSINESS.address}</p>
                  <a href={mapsLink()} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex text-sm font-semibold text-gold-300 hover:text-gold-200">Get directions →</a>
                </div>
              </div>
              <div className="flex gap-4">
                <Phone className="h-5 w-5 shrink-0 text-gold-400" />
                <div>
                  <p className="font-semibold">Phone / WhatsApp</p>
                  <a href={telLink()} className="text-sm text-navy-200 hover:text-white">+91 {BUSINESS.phone}</a>
                </div>
              </div>
              <div className="flex gap-4">
                <Clock className="h-5 w-5 shrink-0 text-gold-400" />
                <div>
                  <p className="font-semibold">Opening hours</p>
                  {BUSINESS.hours.map((h) => (
                    <p key={h.day} className="text-sm text-navy-200">{h.day}: {h.time}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="overflow-hidden rounded-3xl ring-1 ring-white/10">
            <iframe
              title="Map to Sagar Digital Lab"
              src={`https://www.google.com/maps?q=${encodeURIComponent(BUSINESS.address)}&output=embed`}
              width="100%"
              height="360"
              loading="lazy"
              style={{ border: 0, filter: 'grayscale(0.2) contrast(1.1)' }}
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
