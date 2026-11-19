import {
  Baby,
  ScrollText,
  Wallet,
  Home,
  ScanLine,
  Briefcase,
  FileText,
  Users,
  ClipboardCheck,
  Printer,
  Globe,
  type LucideIcon,
} from 'lucide-react';

const MAP: Record<string, LucideIcon> = {
  Baby,
  ScrollText,
  Wallet,
  Home,
  ScanLine,
  Briefcase,
  FileText,
  Users,
  ClipboardCheck,
  Printer,
  Globe,
};

export function ServiceIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Icon = MAP[name] ?? FileText;
  return <Icon className={className} aria-hidden="true" />;
}

export const SERVICE_ICON_OPTIONS = Object.keys(MAP);
