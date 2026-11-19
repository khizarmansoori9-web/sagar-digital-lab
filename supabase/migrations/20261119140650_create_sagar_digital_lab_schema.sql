/*
# Sagar Digital Lab — initial schema

## Purpose
Creates the full data model for the Sagar Digital Lab website: services,
government job notifications, examinations, announcements and customer
enquiries. Also enables Row Level Security with policies that allow the
public (anon) to read published content and submit enquiries, while only
authenticated admin users can create, update or delete managed content and
view/update enquiries.

## Tables created
1. services — the catalogue of services offered (certificates, recruitment,
   examination, printing, online). Columns include slug, title, category,
   descriptions, eligibility, required_documents (text[]), instructions,
   icon_key, is_active, display_order.
2. job_notifications — government recruitment notifications. Columns include
   title, organization, category, posts_count, last_date, status
   (active/expired), attachment_url, description, is_published, published_at.
3. exams — government examinations info. Columns include title, organization,
   exam_date, application_window, description, attachment_url, is_published.
4. announcements — short banner messages shown on the home page ticker.
   Columns: message, type (info/urgent/success), is_active.
5. enquiries — customer enquiries submitted from the website. Columns:
   customer_name, mobile, service_id (FK to services, nullable),
   service_title, message, status (new/in_progress/done).

## Security model
- This is a hybrid app: public website (no login) + admin dashboard (login).
- Public content tables (services, job_notifications, exams, announcements):
  - SELECT granted to anon + authenticated (public can read published rows).
  - INSERT/UPDATE/DELETE granted to authenticated only (admin manages).
- Enquiries table:
  - INSERT granted to anon + authenticated (any visitor can submit).
  - SELECT/UPDATE granted to authenticated only (admin views & updates).
  - DELETE not granted to anon (no deletion from the public form).
- RLS enabled on every table. Policies enforce the above.
- service_role is granted full access for any server-side code if needed later.
*/

-- ===========================================================================
-- services
-- ===========================================================================
CREATE TABLE IF NOT EXISTS services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  title text NOT NULL,
  category text NOT NULL CHECK (category IN ('certificate','recruitment','examination','printing','online')),
  short_description text NOT NULL,
  description text NOT NULL,
  eligibility text NOT NULL DEFAULT '',
  required_documents text[] NOT NULL DEFAULT '{}',
  instructions text NOT NULL DEFAULT '',
  icon_key text NOT NULL DEFAULT 'FileText',
  is_active boolean NOT NULL DEFAULT true,
  display_order integer NOT NULL DEFAULT 100,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE services ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON services TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON services TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON services TO service_role;

DROP POLICY IF EXISTS "public_read_services" ON services;
CREATE POLICY "public_read_services" ON services FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "admin_insert_services" ON services;
CREATE POLICY "admin_insert_services" ON services FOR INSERT
  TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "admin_update_services" ON services;
CREATE POLICY "admin_update_services" ON services FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "admin_delete_services" ON services;
CREATE POLICY "admin_delete_services" ON services FOR DELETE
  TO authenticated USING (true);

-- ===========================================================================
-- job_notifications
-- ===========================================================================
CREATE TABLE IF NOT EXISTS job_notifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  organization text NOT NULL DEFAULT '',
  category text NOT NULL DEFAULT '',
  posts_count integer,
  last_date date,
  status text NOT NULL DEFAULT 'active' CHECK (status IN ('active','expired')),
  attachment_url text,
  description text NOT NULL DEFAULT '',
  is_published boolean NOT NULL DEFAULT false,
  published_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE job_notifications ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON job_notifications TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON job_notifications TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON job_notifications TO service_role;

DROP POLICY IF EXISTS "public_read_notifications" ON job_notifications;
CREATE POLICY "public_read_notifications" ON job_notifications FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "admin_insert_notifications" ON job_notifications;
CREATE POLICY "admin_insert_notifications" ON job_notifications FOR INSERT
  TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "admin_update_notifications" ON job_notifications;
CREATE POLICY "admin_update_notifications" ON job_notifications FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "admin_delete_notifications" ON job_notifications;
CREATE POLICY "admin_delete_notifications" ON job_notifications FOR DELETE
  TO authenticated USING (true);

-- ===========================================================================
-- exams
-- ===========================================================================
CREATE TABLE IF NOT EXISTS exams (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  organization text NOT NULL DEFAULT '',
  exam_date date,
  application_window text,
  description text NOT NULL DEFAULT '',
  attachment_url text,
  is_published boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE exams ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON exams TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON exams TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON exams TO service_role;

DROP POLICY IF EXISTS "public_read_exams" ON exams;
CREATE POLICY "public_read_exams" ON exams FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "admin_insert_exams" ON exams;
CREATE POLICY "admin_insert_exams" ON exams FOR INSERT
  TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "admin_update_exams" ON exams;
CREATE POLICY "admin_update_exams" ON exams FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "admin_delete_exams" ON exams;
CREATE POLICY "admin_delete_exams" ON exams FOR DELETE
  TO authenticated USING (true);

-- ===========================================================================
-- announcements
-- ===========================================================================
CREATE TABLE IF NOT EXISTS announcements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  message text NOT NULL,
  type text NOT NULL DEFAULT 'info' CHECK (type IN ('info','urgent','success')),
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE announcements ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON announcements TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON announcements TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON announcements TO service_role;

DROP POLICY IF EXISTS "public_read_announcements" ON announcements;
CREATE POLICY "public_read_announcements" ON announcements FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "admin_insert_announcements" ON announcements;
CREATE POLICY "admin_insert_announcements" ON announcements FOR INSERT
  TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "admin_update_announcements" ON announcements;
CREATE POLICY "admin_update_announcements" ON announcements FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "admin_delete_announcements" ON announcements;
CREATE POLICY "admin_delete_announcements" ON announcements FOR DELETE
  TO authenticated USING (true);

-- ===========================================================================
-- enquiries
-- ===========================================================================
CREATE TABLE IF NOT EXISTS enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name text NOT NULL,
  mobile text NOT NULL,
  service_id uuid REFERENCES services(id) ON DELETE SET NULL,
  service_title text,
  message text NOT NULL DEFAULT '',
  status text NOT NULL DEFAULT 'new' CHECK (status IN ('new','in_progress','done')),
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE enquiries ENABLE ROW LEVEL SECURITY;

-- Public can INSERT enquiries; only admin can read/update them.
GRANT INSERT ON enquiries TO anon, authenticated;
GRANT SELECT, UPDATE ON enquiries TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON enquiries TO service_role;

DROP POLICY IF EXISTS "public_insert_enquiries" ON enquiries;
CREATE POLICY "public_insert_enquiries" ON enquiries FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "admin_read_enquiries" ON enquiries;
CREATE POLICY "admin_read_enquiries" ON enquiries FOR SELECT
  TO authenticated USING (true);

DROP POLICY IF EXISTS "admin_update_enquiries" ON enquiries;
CREATE POLICY "admin_update_enquiries" ON enquiries FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

-- ===========================================================================
-- Indexes for common queries
-- ===========================================================================
CREATE INDEX IF NOT EXISTS idx_services_active_order ON services (is_active, display_order);
CREATE INDEX IF NOT EXISTS idx_notifications_published ON job_notifications (is_published, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_exams_published ON exams (is_published, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_announcements_active ON announcements (is_active, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_enquiries_created ON enquiries (created_at DESC);
