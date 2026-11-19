import { useEffect, useState } from 'react';
import { X, Send, MessageCircle, CheckCircle2 } from 'lucide-react';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { BUSINESS, waLink } from '@/lib/business';
import type { ServiceItem } from '@/lib/types';

export default function EnquiryModal({
  open,
  onClose,
  services,
  presetService,
}: {
  open: boolean;
  onClose: () => void;
  services: ServiceItem[];
  presetService?: ServiceItem | null;
}) {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [serviceTitle, setServiceTitle] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (open) {
      setStatus('idle');
      setErrorMsg('');
      setServiceTitle(presetService?.title ?? '');
      setMessage(presetService ? `I'd like to enquire about ${presetService.title}.` : '');
    }
  }, [open, presetService]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  if (!open) return null;

  const mobileValid = /^[6-9]\d{9}$/.test(mobile.replace(/\s/g, ''));

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !mobileValid) return;
    setStatus('submitting');
    setErrorMsg('');

    if (isSupabaseConfigured) {
      const matched = services.find((s) => s.title === serviceTitle);
      const { error } = await supabase.from('enquiries').insert({
        customer_name: name.trim(),
        mobile: mobile.trim(),
        service_id: matched?.id ?? null,
        service_title: serviceTitle || null,
        message: message.trim(),
        status: 'new',
      });
      if (error) {
        setStatus('error');
        setErrorMsg(error.message);
        return;
      }
    }
    setStatus('success');
  }

  function handleWhatsApp() {
    if (!mobileValid) return;
    const text = `Hello ${BUSINESS.name},%0A%0AName: ${encodeURIComponent(name)}%0AMobile: ${encodeURIComponent(mobile)}%0AService: ${encodeURIComponent(serviceTitle || 'General enquiry')}%0AMessage: ${encodeURIComponent(message)}`;
    window.open(`https://wa.me/${BUSINESS.whatsapp}?text=${text}`, '_blank', 'noopener,noreferrer');
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-navy-950/60 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg animate-scale-in rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-navy-50 text-navy-600 transition hover:bg-navy-100"
          aria-label="Close enquiry form"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="max-h-[88vh] overflow-y-auto p-6 sm:p-8">
          {status === 'success' ? (
            <div className="py-6 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
                <CheckCircle2 className="h-9 w-9 text-emerald-600" />
              </div>
              <h3 className="mt-5 font-serif text-2xl font-semibold text-navy-900">
                Enquiry Sent
              </h3>
              <p className="mx-auto mt-2 max-w-sm text-sm text-navy-600">
                Thank you, {name.split(' ')[0]}. We’ve received your enquiry and will
                contact you on {mobile} shortly. You can also reach us directly on WhatsApp.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
                <a
                  href={waLink(`Hello ${BUSINESS.name}, I just submitted an enquiry — Name: ${name}, Mobile: ${mobile}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold"
                >
                  <MessageCircle className="h-4 w-4" />
                  Send on WhatsApp too
                </a>
                <button type="button" onClick={onClose} className="btn-outline">
                  Close
                </button>
              </div>
            </div>
          ) : (
            <>
              <h2 className="font-serif text-2xl font-semibold text-navy-900">
                Send an Enquiry
              </h2>
              <p className="mt-1.5 text-sm text-navy-600">
                Fill in your details and we’ll get back to you. Prefer chatting? Use the
                WhatsApp button after entering your details.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label htmlFor="enq-name" className="label">Your Name *</label>
                  <input
                    id="enq-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="input"
                    placeholder="e.g. Ramesh Kumar"
                  />
                </div>
                <div>
                  <label htmlFor="enq-mobile" className="label">Mobile Number *</label>
                  <input
                    id="enq-mobile"
                    type="tel"
                    required
                    inputMode="numeric"
                    maxLength={10}
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value.replace(/\D/g, ''))}
                    className="input"
                    placeholder="10-digit mobile number"
                  />
                  {mobile.length > 0 && !mobileValid && (
                    <p className="mt-1 text-xs text-red-600">
                      Enter a valid 10-digit Indian mobile number.
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor="enq-service" className="label">Service</label>
                  <select
                    id="enq-service"
                    value={serviceTitle}
                    onChange={(e) => setServiceTitle(e.target.value)}
                    className="input"
                  >
                    <option value="">General enquiry</option>
                    {services.map((s) => (
                      <option key={s.id} value={s.title}>{s.title}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="enq-msg" className="label">Message</label>
                  <textarea
                    id="enq-msg"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="input resize-none"
                    placeholder="Tell us what you need…"
                  />
                </div>

                {status === 'error' && (
                  <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
                    {errorMsg || 'Something went wrong. Please try WhatsApp instead.'}
                  </p>
                )}

                <div className="flex flex-col gap-3 pt-1 sm:flex-row">
                  <button
                    type="submit"
                    disabled={!name.trim() || !mobileValid || status === 'submitting'}
                    className="btn-primary flex-1"
                  >
                    <Send className="h-4 w-4" />
                    {status === 'submitting' ? 'Sending…' : 'Submit Enquiry'}
                  </button>
                  <button
                    type="button"
                    onClick={handleWhatsApp}
                    disabled={!name.trim() || !mobileValid}
                    className="btn-gold flex-1"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
