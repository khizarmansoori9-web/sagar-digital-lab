// Types shared across the app. Mirrors the database schema.

export type ServiceCategory =
  | 'certificate'
  | 'recruitment'
  | 'examination'
  | 'printing'
  | 'online';

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  category: ServiceCategory;
  short_description: string;
  description: string;
  eligibility: string;
  required_documents: string[];
  instructions: string;
  icon_key: string;
  is_active: boolean;
  display_order: number;
  created_at?: string;
}

export type NotificationStatus = 'active' | 'expired';

export interface JobNotification {
  id: string;
  title: string;
  organization: string;
  category: string;
  posts_count: number | null;
  last_date: string | null;
  status: NotificationStatus;
  attachment_url: string | null;
  description: string;
  is_published: boolean;
  published_at: string | null;
  created_at?: string;
}

export interface ExamInfo {
  id: string;
  title: string;
  organization: string;
  exam_date: string | null;
  application_window: string | null;
  description: string;
  attachment_url: string | null;
  is_published: boolean;
  created_at?: string;
}

export interface Announcement {
  id: string;
  message: string;
  type: 'info' | 'urgent' | 'success';
  is_active: boolean;
  created_at?: string;
}

export interface Enquiry {
  id: string;
  customer_name: string;
  mobile: string;
  service_id: string | null;
  service_title: string | null;
  message: string;
  status: 'new' | 'in_progress' | 'done';
  created_at: string;
}

export interface DocumentRequirement {
  id: string;
  service_title: string;
  documents: string[];
  notes: string;
}
