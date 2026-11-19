import { Info } from 'lucide-react';

export function SAMPLE_LABEL({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-start gap-2.5 rounded-xl bg-gold-50 px-4 py-3 text-sm text-gold-800 ring-1 ring-gold-200 ${className}`}>
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
      <p>
        <strong>Sample content.</strong> These entries are placeholders to showcase the
        layout. The admin can add, edit and publish real services, notifications and
        announcements from the admin dashboard once the database is connected.
      </p>
    </div>
  );
}
