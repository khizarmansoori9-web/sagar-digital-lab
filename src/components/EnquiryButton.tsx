import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import EnquiryModal from './EnquiryModal';
import type { ServiceItem } from '@/lib/types';

export default function EnquiryButton({
  services,
  presetService,
  label = 'Make Enquiry',
  className = 'btn-gold',
}: {
  services: ServiceItem[];
  presetService?: ServiceItem | null;
  label?: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className}>
        <MessageCircle className="h-4 w-4" />
        {label}
      </button>
      <EnquiryModal
        open={open}
        onClose={() => setOpen(false)}
        services={services}
        presetService={presetService ?? null}
      />
    </>
  );
}
