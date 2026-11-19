import { Phone, MapPin, Clock, MessageCircle, Send, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import PageHero from '@/components/PageHero';
import { BUSINESS, telLink, mapsLink, waLink } from '@/lib/business';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { useServices } from '@/lib/hooks';

export default function Contact() {
  const { services } = useServices();
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [serviceTitle, setServiceTitle] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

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
    setName(''); setMobile(''); setServiceTitle(''); setMessage('');
  }

  function handleWhatsApp() {
    const text = `Hello ${BUSINESS.name},%0A%0AName: ${encodeURIComponent(name)}%0AMobile: ${encodeURIComponent(mobile)}%0AService: ${encodeURIComponent(serviceTitle || 'General enquiry')}%0AMessage: ${encodeURIComponent(message)}`;
    window.open(`https://wa.me/${BUSINESS.whatsapp}?text=${text}`, '_blank', 'noopener,noreferrer');
  }

  return (
    <>
      <PageHero
        title="Contact Us"
        subtitle="Visit us in Tumkur, call, WhatsApp or send an enquiry using the form below. We’ll guide you on what to bring and get your service moving."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Contact Us' }]}
      />

      <section className="py-12 sm:py-16">
        <div className="container-x grid gap-10 lg:grid-cols-2">
          {/* Contact info */}
          <div className="space-y-5">
            <div className="card p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-50 text-navy-700"><MapPin className="h-5 w-5" /></span>
              <h3 className="mt-4 font-serif text-lg font-semibold text-navy-900">Address</h3>
              <p className="mt-2 text-navy-600">{BUSINESS.address}</p>
              <a href={mapsLink()} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex text-sm font-semibold text-gold-600 hover:text-gold-700">Get directions →</a>
            </div>

            <div className="card p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-50 text-navy-700"><Phone className="h-5 w-5" /></span>
              <h3 className="mt-4 font-serif text-lg font-semibold text-navy-900">Phone &amp; WhatsApp</h3>
              <a href={telLink()} className="mt-2 block text-navy-600 hover:text-navy-900">+91 {BUSINESS.phone}</a>
              <a href={waLink(`Hello ${BUSINESS.name}, I have an enquiry.`)} target="_blank" rel="noopener noreferrer" className="btn-gold mt-4 w-full">
                <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
              </a>
            </div>

            <div className="card p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-50 text-navy-700"><Clock className="h-5 w-5" /></span>
              <h3 className="mt-4 font-serif text-lg font-semibold text-navy-900">Opening Hours</h3>
              <ul className="mt-3 space-y-2 text-sm">
                {BUSINESS.hours.map((h) => (
                  <li key={h.day} className="flex justify-between border-b border-navy-50 pb-2 last:border-0">
                    <span className="text-navy-600">{h.day}</span>
                    <span className="font-semibold text-navy-800">{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="overflow-hidden rounded-2xl ring-1 ring-navy-100">
              <iframe
                title="Map to Sagar Digital Lab"
                src={`https://www.google.com/maps?q=${encodeURIComponent(BUSINESS.address)}&output=embed`}
                width="100%"
                height="240"
                loading="lazy"
                style={{ border: 0 }}
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Enquiry form */}
          <div className="card p-6 sm:p-8 lg:sticky lg:top-24">
            <h2 className="font-serif text-2xl font-semibold text-navy-900">Send an Enquiry</h2>
            <p className="mt-2 text-sm text-navy-600">Fill in your details and we’ll call you back. You can also send the same details on WhatsApp.</p>

            {status === 'success' ? (
              <div className="mt-6 rounded-2xl bg-emerald-50 p-6 text-center ring-1 ring-emerald-200">
                <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
                <h3 className="mt-4 font-serif text-xl font-semibold text-navy-900">Enquiry received</h3>
                <p className="mt-2 text-sm text-navy-600">We’ll contact you shortly. For urgent matters, please call or WhatsApp us.</p>
                <button onClick={() => setStatus('idle')} className="btn-outline mt-5">Send another</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label htmlFor="c-name" className="label">Your Name *</label>
                  <input id="c-name" type="text" required value={name} onChange={(e) => setName(e.target.value)} className="input" placeholder="e.g. Ramesh Kumar" />
                </div>
                <div>
                  <label htmlFor="c-mobile" className="label">Mobile Number *</label>
                  <input id="c-mobile" type="tel" required inputMode="numeric" maxLength={10} value={mobile} onChange={(e) => setMobile(e.target.value.replace(/\D/g, ''))} className="input" placeholder="10-digit mobile number" />
                  {mobile.length > 0 && !mobileValid && <p className="mt-1 text-xs text-red-600">Enter a valid 10-digit Indian mobile number.</p>}
                </div>
                <div>
                  <label htmlFor="c-service" className="label">Service</label>
                  <select id="c-service" value={serviceTitle} onChange={(e) => setServiceTitle(e.target.value)} className="input">
                    <option value="">General enquiry</option>
                    {services.map((s) => <option key={s.id} value={s.title}>{s.title}</option>)}
                  </select>
                </div>
                <div>
                  <label htmlFor="c-msg" className="label">Message</label>
                  <textarea id="c-msg" rows={4} value={message} onChange={(e) => setMessage(e.target.value)} className="input resize-none" placeholder="Tell us what you need…" />
                </div>

                {status === 'error' && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{errorMsg || 'Something went wrong. Please try WhatsApp instead.'}</p>}

                <div className="flex flex-col gap-3 sm:flex-row">
                  <button type="submit" disabled={!name.trim() || !mobileValid || status === 'submitting'} className="btn-primary flex-1">
                    <Send className="h-4 w-4" /> {status === 'submitting' ? 'Sending…' : 'Submit'}
                  </button>
                  <button type="button" onClick={handleWhatsApp} disabled={!name.trim() || !mobileValid} className="btn-gold flex-1">
                    <MessageCircle className="h-4 w-4" /> WhatsApp
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
