import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, FileText, ClipboardList, ListChecks, MessageCircle, Phone } from 'lucide-react';
import PageHero from '@/components/PageHero';
import { useServices } from '@/lib/hooks';
import { ServiceIcon } from '@/components/ServiceIcon';
import EnquiryButton from '@/components/EnquiryButton';
import { BUSINESS, telLink } from '@/lib/business';

const CATEGORY_LABELS: Record<string, string> = {
  certificate: 'Certificates',
  recruitment: 'Recruitment Applications',
  examination: 'Examination Applications',
  printing: 'Printing & Scanning',
  online: 'Online Government Services',
};

export default function ServiceDetail() {
  const { slug } = useParams();
  const { services, usingSample } = useServices();
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    // If services still loading and not found, show a gentle not-found rather than redirect instantly.
    return (
      <div className="container-x py-24 text-center">
        <FileText className="mx-auto h-12 w-12 text-navy-300" />
        <h1 className="mt-4 font-serif text-2xl font-semibold text-navy-900">Service not found</h1>
        <p className="mt-2 text-navy-600">This service may have been removed or is not yet published.</p>
        <Link to="/services" className="btn-primary mt-6"><ArrowLeft className="h-4 w-4" /> Back to all services</Link>
      </div>
    );
  }

  const related = services.filter((s) => s.category === service.category && s.id !== service.id).slice(0, 3);

  return (
    <>
      <PageHero
        title={service.title}
        subtitle={service.short_description}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Services', to: '/services' },
          { label: service.title },
        ]}
      >
        <div className="flex flex-wrap items-center gap-3">
          <span className="badge bg-gold-400/20 text-gold-300">{CATEGORY_LABELS[service.category] ?? service.category}</span>
          <EnquiryButton services={services} presetService={service} label="Enquire about this service" className="btn-gold" />
          <a href={telLink()} className="btn-outline border-white/30 bg-white/5 text-white hover:bg-white/10">
            <Phone className="h-4 w-4" /> Call
          </a>
        </div>
      </PageHero>

      <section className="py-12 sm:py-16">
        <div className="container-x grid gap-10 lg:grid-cols-3">
          {/* Main */}
          <div className="lg:col-span-2">
            {usingSample && (
              <p className="mb-6 rounded-xl bg-gold-50 px-4 py-3 text-sm text-gold-800 ring-1 ring-gold-200">
                This is sample content. The admin can edit it from the dashboard.
              </p>
            )}

            <div className="card p-6 sm:p-8">
              <div className="flex items-center gap-4">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-navy-700 text-white">
                  <ServiceIcon name={service.icon_key} className="h-7 w-7" />
                </span>
                <h2 className="font-serif text-2xl font-semibold text-navy-900">{service.title}</h2>
              </div>
              <p className="mt-5 leading-relaxed text-navy-700">{service.description}</p>
            </div>

            {/* Eligibility */}
            <div className="card mt-6 p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <ClipboardList className="h-5 w-5 text-gold-600" />
                <h3 className="font-serif text-xl font-semibold text-navy-900">Eligibility</h3>
              </div>
              <p className="mt-4 leading-relaxed text-navy-700">{service.eligibility}</p>
            </div>

            {/* Required documents */}
            <div className="card mt-6 p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <ListChecks className="h-5 w-5 text-gold-600" />
                <h3 className="font-serif text-xl font-semibold text-navy-900">Required Documents</h3>
              </div>
              {service.required_documents.length === 0 ? (
                <p className="mt-4 text-navy-600">No specific documents required — walk in and we’ll guide you.</p>
              ) : (
                <ul className="mt-4 space-y-3">
                  {service.required_documents.map((d, i) => (
                    <li key={i} className="flex items-start gap-3 text-navy-700">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy-50 text-xs font-bold text-navy-700">{i + 1}</span>
                      {d}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Instructions */}
            <div className="card mt-6 p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <FileText className="h-5 w-5 text-gold-600" />
                <h3 className="font-serif text-xl font-semibold text-navy-900">Instructions</h3>
              </div>
              <p className="mt-4 leading-relaxed text-navy-700">{service.instructions}</p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <EnquiryButton services={services} presetService={service} label="Make Enquiry" className="btn-gold" />
              <Link to="/services" className="btn-outline"><ArrowLeft className="h-4 w-4" /> All services</Link>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            <div className="card sticky top-24 p-6">
              <h3 className="font-serif text-lg font-semibold text-navy-900">Quick enquiry</h3>
              <p className="mt-2 text-sm text-navy-600">
                Have a question about {service.title}? Send an enquiry and we’ll call you back.
              </p>
              <EnquiryButton services={services} presetService={service} label="Enquire now" className="btn-primary mt-4 w-full" />
              <a href={telLink()} className="btn-outline mt-3 w-full"><Phone className="h-4 w-4" /> {BUSINESS.phone}</a>

              <div className="mt-6 border-t border-navy-100 pt-5 text-sm">
                <p className="font-semibold text-navy-900">Visit us</p>
                <p className="mt-1 text-navy-600">{BUSINESS.address}</p>
                <p className="mt-2 font-semibold text-navy-900">Hours</p>
                {BUSINESS.hours.map((h) => (
                  <p key={h.day} className="text-navy-600">{h.day}: {h.time}</p>
                ))}
              </div>
            </div>

            {related.length > 0 && (
              <div className="card p-6">
                <h3 className="font-serif text-lg font-semibold text-navy-900">Related services</h3>
                <ul className="mt-4 space-y-3">
                  {related.map((r) => (
                    <li key={r.id}>
                      <Link to={`/services/${r.slug}`} className="group flex items-center gap-3 text-sm">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-navy-50 text-navy-700 transition group-hover:bg-navy-700 group-hover:text-white">
                          <ServiceIcon name={r.icon_key} className="h-4 w-4" />
                        </span>
                        <span className="font-semibold text-navy-700 group-hover:text-gold-600">{r.title}</span>
                        <ArrowRight className="ml-auto h-4 w-4 text-navy-300 transition group-hover:translate-x-1 group-hover:text-gold-500" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </section>
    </>
  );
}
