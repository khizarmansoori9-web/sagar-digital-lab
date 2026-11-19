import { useMemo, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowRight, Search, SlidersHorizontal, FileText } from 'lucide-react';
import PageHero from '@/components/PageHero';
import { useServices } from '@/lib/hooks';
import { ServiceIcon } from '@/components/ServiceIcon';
import { SAMPLE_LABEL } from '@/lib/uiConstants';

const CATEGORIES = [
  { key: 'all', label: 'All Services' },
  { key: 'certificate', label: 'Certificates' },
  { key: 'recruitment', label: 'Recruitment Applications' },
  { key: 'examination', label: 'Examination Applications' },
  { key: 'printing', label: 'Printing & Scanning' },
  { key: 'online', label: 'Online Government Services' },
];

export default function Services() {
  const { cat } = useParams();
  const { services, usingSample } = useServices();
  const [query, setQuery] = useState('');
  const [activeCat, setActiveCat] = useState(cat ?? 'all');

  // sync if URL changes
  useMemo(() => setActiveCat(cat ?? 'all'), [cat]);

  const filtered = services.filter((s) => {
    const matchCat = activeCat === 'all' || s.category === activeCat;
    const q = query.trim().toLowerCase();
    const matchQ = !q || s.title.toLowerCase().includes(q) || s.short_description.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  return (
    <>
      <PageHero
        title="Our Services"
        subtitle="Browse all services we offer at Sagar Digital Lab. Each service includes eligibility, required documents and step-by-step instructions. Tap any service to make an enquiry."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Services' }]}
      />

      <section className="py-12 sm:py-16">
        <div className="container-x">
          {usingSample && <SAMPLE_LABEL />}

          {/* Search + filter */}
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full max-w-md">
              <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-400" />
              <input
                type="search"
                placeholder="Search services…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="input pl-10"
                aria-label="Search services"
              />
            </div>
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
              <SlidersHorizontal className="hidden h-4 w-4 shrink-0 text-navy-400 sm:block" />
              {CATEGORIES.map((c) => (
                <button
                  key={c.key}
                  onClick={() => setActiveCat(c.key)}
                  className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition ${
                    activeCat === c.key
                      ? 'bg-navy-800 text-white'
                      : 'bg-white text-navy-600 ring-1 ring-navy-200 hover:bg-navy-50'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          {/* Grid */}
          {filtered.length === 0 ? (
            <div className="mt-16 text-center">
              <FileText className="mx-auto h-12 w-12 text-navy-300" />
              <p className="mt-4 text-lg font-semibold text-navy-700">No services found</p>
              <p className="mt-1 text-sm text-navy-500">Try a different search or category.</p>
            </div>
          ) : (
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((s, i) => (
                <Link
                  key={s.id}
                  to={`/services/${s.slug}`}
                  className="card card-hover group animate-fade-up p-6"
                  style={{ animationDelay: `${i * 50}ms` }}
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-50 text-navy-700 transition group-hover:bg-navy-700 group-hover:text-white">
                    <ServiceIcon name={s.icon_key} className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 font-serif text-xl font-semibold text-navy-900">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-600">{s.short_description}</p>
                  <div className="mt-4 flex items-center gap-2 text-sm">
                    {s.required_documents.length > 0 && (
                      <span className="badge bg-navy-50 text-navy-600">{s.required_documents.length} docs required</span>
                    )}
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-700 transition group-hover:text-gold-600">
                    View details <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
