import { useState } from 'react';
import { Bell, Calendar, Building2, FileText, ExternalLink, Inbox } from 'lucide-react';
import PageHero from '@/components/PageHero';
import { useNotifications } from '@/lib/hooks';
import EnquiryButton from '@/components/EnquiryButton';
import { useServices } from '@/lib/hooks';
import { SAMPLE_LABEL } from '@/lib/uiConstants';

type Filter = 'all' | 'active' | 'expired';

export default function Notifications() {
  const { items, usingSample } = useNotifications();
  const { services } = useServices();
  const [filter, setFilter] = useState<Filter>('all');

  const list = items.filter((n) => filter === 'all' || n.status === filter);

  return (
    <>
      <PageHero
        title="Government Job Notifications"
        subtitle="Active recruitment notifications we’re currently helping with. We track deadlines and help you apply on time. Confirm fees, eligibility and dates from the official notification at the lab."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Job Notifications' }]}
      >
        <div className="flex flex-wrap gap-2">
          {(['all', 'active', 'expired'] as Filter[]).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-full px-4 py-2 text-sm font-semibold capitalize transition ${
                filter === f
                  ? 'bg-gold-400 text-navy-900'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </PageHero>

      <section className="py-12 sm:py-16">
        <div className="container-x">
          {usingSample && <SAMPLE_LABEL className="mb-8" />}

          {list.length === 0 ? (
            <div className="mt-10 text-center">
              <Inbox className="mx-auto h-12 w-12 text-navy-300" />
              <p className="mt-4 text-lg font-semibold text-navy-700">No notifications here</p>
              <p className="mt-1 text-sm text-navy-500">Check back soon or contact us for the latest openings.</p>
            </div>
          ) : (
            <div className="space-y-5">
              {list.map((n, i) => {
                const isExpired = n.status === 'expired';
                return (
                  <div
                    key={n.id}
                    className="card animate-fade-up overflow-hidden p-6 sm:p-7"
                    style={{ animationDelay: `${i * 60}ms` }}
                  >
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className={`badge ${isExpired ? 'bg-navy-100 text-navy-500' : 'bg-emerald-50 text-emerald-700'}`}>
                            <span className={`h-1.5 w-1.5 rounded-full ${isExpired ? 'bg-navy-400' : 'bg-emerald-500 animate-pulse'}`} />
                            {isExpired ? 'Expired' : 'Active'}
                          </span>
                          {n.category && <span className="badge bg-navy-50 text-navy-700">{n.category}</span>}
                          {n.posts_count != null && <span className="badge bg-gold-50 text-gold-700">{n.posts_count} posts</span>}
                        </div>
                        <h3 className="mt-3 font-serif text-xl font-semibold text-navy-900">{n.title}</h3>
                        <p className="mt-1.5 flex items-center gap-2 text-sm text-navy-600">
                          <Building2 className="h-4 w-4 text-navy-400" /> {n.organization}
                        </p>
                        <p className="mt-3 text-sm leading-relaxed text-navy-700">{n.description}</p>

                        <div className="mt-4 flex flex-wrap items-center gap-5 text-sm">
                          {n.last_date ? (
                            <span className="flex items-center gap-2 font-semibold text-red-600">
                              <Calendar className="h-4 w-4" /> Last date: {new Date(n.last_date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                            </span>
                          ) : (
                            <span className="flex items-center gap-2 text-navy-500">
                              <Calendar className="h-4 w-4" /> Confirm last date at the lab
                            </span>
                          )}
                          {n.attachment_url && (
                            <a href={n.attachment_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-semibold text-navy-700 hover:text-gold-600">
                              <ExternalLink className="h-4 w-4" /> View attachment
                            </a>
                          )}
                        </div>
                      </div>
                      <div className="shrink-0 sm:pl-4">
                        {!isExpired && <EnquiryButton services={services} label="Enquire / Apply" className="btn-primary w-full sm:w-auto" />}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <div className="mt-12 rounded-2xl bg-navy-50 p-6 text-sm text-navy-700">
            <p className="flex items-start gap-2.5">
              <Bell className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
              <span>
                <strong>Important:</strong> We do not invent government fees, official
                links or deadlines. Always confirm details from the official notification
                before applying. We help you fill and submit the application accurately.
              </span>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
