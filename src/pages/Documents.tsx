import { Link } from 'react-router-dom';
import { FileText, ArrowRight, Info, ClipboardCheck } from 'lucide-react';
import PageHero from '@/components/PageHero';
import { useServices } from '@/lib/hooks';
import { ServiceIcon } from '@/components/ServiceIcon';
import EnquiryButton from '@/components/EnquiryButton';

export default function Documents() {
  const { services, usingSample } = useServices();
  const withDocs = services.filter((s) => s.required_documents.length > 0);

  return (
    <>
      <PageHero
        title="Required Documents"
        subtitle="A quick reference for the documents you’ll need for each service. Bring originals plus one set of self-attested photocopies. When in doubt, call us before you visit."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Required Documents' }]}
      />

      <section className="py-12 sm:py-16">
        <div className="container-x">
          {usingSample && (
            <div className="mb-8 flex items-start gap-2.5 rounded-xl bg-gold-50 px-4 py-3 text-sm text-gold-800 ring-1 ring-gold-200">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
              <p>Sample document lists are shown. The admin can update these per service from the dashboard.</p>
            </div>
          )}

          {/* General advice */}
          <div className="card mb-10 p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <ClipboardCheck className="h-5 w-5 text-gold-600" />
              <h2 className="font-serif text-xl font-semibold text-navy-900">Always bring these basics</h2>
            </div>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {['Aadhaar card (applicant & parents if applicable)', 'Address proof (ration card / bill)', 'Recent passport-size photograph', 'Educational certificates (as relevant)', 'Caste / income certificate (if claiming reservation)', 'A pen and a set of photocopies'].map((d) => (
                <li key={d} className="flex items-start gap-2.5 text-sm text-navy-700">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" />
                  {d}
                </li>
              ))}
            </ul>
          </div>

          {/* Per-service document lists */}
          <div className="grid gap-5 md:grid-cols-2">
            {withDocs.map((s, i) => (
              <div key={s.id} className="card card-hover animate-fade-up p-6" style={{ animationDelay: `${i * 50}ms` }}>
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-50 text-navy-700">
                    <ServiceIcon name={s.icon_key} className="h-5 w-5" />
                  </span>
                  <h3 className="font-serif text-lg font-semibold text-navy-900">{s.title}</h3>
                </div>
                <ul className="mt-4 space-y-2.5">
                  {s.required_documents.map((d, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-navy-700">
                      <FileText className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" />
                      {d}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex items-center justify-between border-t border-navy-100 pt-4">
                  <Link to={`/services/${s.slug}`} className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-700 hover:text-gold-600">
                    Full details <ArrowRight className="h-4 w-4" />
                  </Link>
                  <EnquiryButton services={services} presetService={s} label="Enquire" className="btn-ghost text-gold-600 hover:bg-gold-50" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
