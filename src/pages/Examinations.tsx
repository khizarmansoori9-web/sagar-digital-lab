import { CalendarDays, Building2, ExternalLink, Inbox, GraduationCap } from 'lucide-react';
import PageHero from '@/components/PageHero';
import { useExams, useServices } from '@/lib/hooks';
import EnquiryButton from '@/components/EnquiryButton';
import { SAMPLE_LABEL } from '@/lib/uiConstants';

export default function Examinations() {
  const { items, usingSample } = useExams();
  const { services } = useServices();

  return (
    <>
      <PageHero
        title="Examinations"
        subtitle="Government examinations we can help you apply for. We submit your application online, guide fee payment and provide acknowledgement. Confirm exam dates and windows from the official notification."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Examinations' }]}
      />

      <section className="py-12 sm:py-16">
        <div className="container-x">
          {usingSample && <SAMPLE_LABEL className="mb-8" />}

          {items.length === 0 ? (
            <div className="mt-10 text-center">
              <Inbox className="mx-auto h-12 w-12 text-navy-300" />
              <p className="mt-4 text-lg font-semibold text-navy-700">No examinations listed yet</p>
              <p className="mt-1 text-sm text-navy-500">Contact us to find out about upcoming exams.</p>
            </div>
          ) : (
            <div className="grid gap-5 md:grid-cols-2">
              {items.map((e, i) => (
                <div key={e.id} className="card card-hover animate-fade-up p-6" style={{ animationDelay: `${i * 60}ms` }}>
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-50 text-navy-700">
                      <GraduationCap className="h-5 w-5" />
                    </span>
                    {e.attachment_url && (
                      <a href={e.attachment_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-700 hover:text-gold-600">
                        <ExternalLink className="h-4 w-4" /> Attachment
                      </a>
                    )}
                  </div>
                  <h3 className="mt-4 font-serif text-lg font-semibold text-navy-900">{e.title}</h3>
                  <p className="mt-1.5 flex items-center gap-2 text-sm text-navy-600">
                    <Building2 className="h-4 w-4 text-navy-400" /> {e.organization}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-navy-700">{e.description}</p>

                  <div className="mt-4 space-y-2 border-t border-navy-100 pt-4 text-sm">
                    <p className="flex items-center gap-2">
                      <CalendarDays className="h-4 w-4 text-navy-400" />
                      {e.exam_date ? (
                        <span className="font-semibold text-navy-800">Exam date: {new Date(e.exam_date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</span>
                      ) : (
                        <span className="text-navy-500">Exam date: confirm at the lab</span>
                      )}
                    </p>
                    <p className="flex items-center gap-2">
                      <CalendarDays className="h-4 w-4 text-navy-400" />
                      <span className="text-navy-700">
                        Application window: {e.application_window ?? 'Confirm at the lab'}
                      </span>
                    </p>
                  </div>

                  <div className="mt-5">
                    <EnquiryButton services={services} label="Enquire about this exam" className="btn-primary w-full" />
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="mt-12 rounded-2xl bg-navy-50 p-6 text-sm text-navy-700">
            <p>
              <strong>Note:</strong> Exam dates and application windows shown here are
              updated by our team from official notifications. We never invent deadlines —
              always verify from the official source before applying.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
