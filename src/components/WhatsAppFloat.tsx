import { MessageCircle } from 'lucide-react';
import { waLink, WHATSAPP_DEFAULT } from '@/lib/business';

export default function WhatsAppFloat() {
  return (
    <a
      href={waLink(WHATSAPP_DEFAULT)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-900/30 transition-all hover:scale-105 hover:bg-[#1ebe57] active:scale-95 sm:bottom-6 sm:right-6"
    >
      <span className="relative flex h-5 w-5">
        <span className="absolute inline-flex h-full w-full rounded-full bg-white/40 animate-pulse-ring" />
        <MessageCircle className="relative h-5 w-5" />
      </span>
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}
