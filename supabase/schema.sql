-- ICDCS Official Website - Supabase PostgreSQL Schema
-- Run this in your Supabase SQL Editor to initialize all tables, indexes, and RLS policies.

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Admin Users (linked to Supabase Auth)
CREATE TABLE IF NOT EXISTS admin_users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('super_admin', 'content_admin', 'membership_admin')),
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Membership Applications
CREATE TABLE IF NOT EXISTS membership_applications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  reference_number TEXT UNIQUE NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'under_review', 'approved', 'rejected')),
  -- Step 1: Personal
  full_name TEXT NOT NULL,
  date_of_birth DATE NOT NULL,
  gender TEXT,
  nationality TEXT NOT NULL DEFAULT 'Sri Lankan',
  nic_passport TEXT,
  contact_number TEXT NOT NULL,
  email TEXT NOT NULL,
  -- Step 2: Address
  residential_address TEXT NOT NULL,
  province TEXT NOT NULL,
  district TEXT NOT NULL,
  ds_division TEXT NOT NULL,
  gn_division TEXT,
  postal_code TEXT,
  -- Step 3: Professional
  occupation TEXT NOT NULL,
  organization_name TEXT,
  industry_field TEXT NOT NULL,
  educational_qualifications TEXT,
  work_experience TEXT,
  relevant_skills TEXT,
  areas_of_interest TEXT[] DEFAULT '{}',
  -- Step 4: Membership
  membership_category TEXT NOT NULL,
  reason_for_joining TEXT NOT NULL,
  additional_info TEXT,
  -- Step 5: Supporting Documents (stored in private Supabase Storage bucket)
  document_paths TEXT[] DEFAULT '{}',
  -- Step 6: Declaration
  consent_accuracy BOOLEAN NOT NULL DEFAULT FALSE,
  consent_privacy BOOLEAN NOT NULL DEFAULT FALSE,
  consent_terms BOOLEAN NOT NULL DEFAULT FALSE,
  consent_contact BOOLEAN NOT NULL DEFAULT FALSE,
  -- Admin
  admin_notes TEXT,
  reviewed_by UUID REFERENCES admin_users(id),
  reviewed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Membership Records (Approved Members)
CREATE TABLE IF NOT EXISTS membership_records (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  application_id UUID REFERENCES membership_applications(id) ON DELETE SET NULL,
  member_code TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  contact_number TEXT NOT NULL,
  membership_category TEXT NOT NULL,
  province TEXT NOT NULL,
  district TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'suspended', 'inactive')),
  joined_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Projects & Initiatives
CREATE TABLE IF NOT EXISTS projects (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug TEXT UNIQUE NOT NULL,
  category TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'upcoming' CHECK (status IN ('upcoming', 'ongoing', 'completed')),
  title_en TEXT NOT NULL,
  title_si TEXT,
  title_ta TEXT,
  summary_en TEXT NOT NULL,
  summary_si TEXT,
  summary_ta TEXT,
  description_en TEXT NOT NULL,
  description_si TEXT,
  description_ta TEXT,
  image_url TEXT,
  gallery_urls TEXT[] DEFAULT '{}',
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  is_published BOOLEAN NOT NULL DEFAULT FALSE,
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. News Articles & Announcements
CREATE TABLE IF NOT EXISTS news_articles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug TEXT UNIQUE NOT NULL,
  category TEXT NOT NULL DEFAULT 'announcement',
  title_en TEXT NOT NULL,
  title_si TEXT,
  title_ta TEXT,
  excerpt_en TEXT NOT NULL,
  excerpt_si TEXT,
  excerpt_ta TEXT,
  content_en TEXT NOT NULL,
  content_si TEXT,
  content_ta TEXT,
  featured_image TEXT,
  is_published BOOLEAN NOT NULL DEFAULT FALSE,
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. Events
CREATE TABLE IF NOT EXISTS events (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug TEXT UNIQUE NOT NULL,
  title_en TEXT NOT NULL,
  title_si TEXT,
  title_ta TEXT,
  description_en TEXT NOT NULL,
  description_si TEXT,
  description_ta TEXT,
  event_date TIMESTAMPTZ NOT NULL,
  location TEXT,
  is_published BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. Gallery Items
CREATE TABLE IF NOT EXISTS gallery_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title_en TEXT NOT NULL,
  title_si TEXT,
  title_ta TEXT,
  category TEXT NOT NULL DEFAULT 'events',
  media_type TEXT NOT NULL DEFAULT 'image' CHECK (media_type IN ('image', 'video')),
  media_url TEXT NOT NULL,
  thumbnail_url TEXT,
  caption_en TEXT,
  is_published BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 8. Contact Messages
CREATE TABLE IF NOT EXISTS contact_messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  contact_number TEXT,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'unread' CHECK (status IN ('unread', 'read', 'replied', 'archived')),
  ip_hash TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 9. Website Content (Editable CMS blocks)
CREATE TABLE IF NOT EXISTS website_content (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  section_key TEXT UNIQUE NOT NULL,
  content_en JSONB NOT NULL DEFAULT '{}',
  content_si JSONB NOT NULL DEFAULT '{}',
  content_ta JSONB NOT NULL DEFAULT '{}',
  is_verified BOOLEAN NOT NULL DEFAULT FALSE,
  updated_by UUID REFERENCES admin_users(id),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 10. Translation Content Overrides
CREATE TABLE IF NOT EXISTS translation_overrides (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  locale TEXT NOT NULL CHECK (locale IN ('en', 'si', 'ta')),
  translation_key TEXT NOT NULL,
  value TEXT NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(locale, translation_key)
);

-- 11. Administrative Activity Logs
CREATE TABLE IF NOT EXISTS admin_activity_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  admin_id UUID REFERENCES admin_users(id) ON DELETE SET NULL,
  action TEXT NOT NULL,
  target_table TEXT NOT NULL,
  target_id TEXT,
  details JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_membership_apps_status ON membership_applications(status);
CREATE INDEX IF NOT EXISTS idx_membership_apps_created ON membership_applications(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_projects_published ON projects(is_published, status);
CREATE INDEX IF NOT EXISTS idx_news_published ON news_articles(is_published, published_at DESC);
CREATE INDEX IF NOT EXISTS idx_contact_status ON contact_messages(status, created_at DESC);

-- Enable Row Level Security (RLS)
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE membership_applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE membership_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE news_articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE website_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE translation_overrides ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_activity_logs ENABLE ROW LEVEL SECURITY;

-- Public read policies for published content only
CREATE POLICY "Public can view published projects" ON projects FOR SELECT USING (is_published = TRUE);
CREATE POLICY "Public can view published news" ON news_articles FOR SELECT USING (is_published = TRUE);
CREATE POLICY "Public can view published events" ON events FOR SELECT USING (is_published = TRUE);
CREATE POLICY "Public can view published gallery" ON gallery_items FOR SELECT USING (is_published = TRUE);
CREATE POLICY "Public can view website content" ON website_content FOR SELECT USING (TRUE);
CREATE POLICY "Public can view translations" ON translation_overrides FOR SELECT USING (TRUE);

-- Public insert policies for membership applications and contact messages (no public SELECT)
CREATE POLICY "Public can submit membership application" ON membership_applications FOR INSERT WITH CHECK (TRUE);
CREATE POLICY "Public can submit contact message" ON contact_messages FOR INSERT WITH CHECK (TRUE);

-- Admin full access policies (verified via admin_users table)
CREATE POLICY "Admins can manage applications" ON membership_applications FOR ALL
  USING (EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid() AND is_active = TRUE));
CREATE POLICY "Admins can manage records" ON membership_records FOR ALL
  USING (EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid() AND is_active = TRUE));
CREATE POLICY "Admins can manage projects" ON projects FOR ALL
  USING (EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid() AND is_active = TRUE));
CREATE POLICY "Admins can manage news" ON news_articles FOR ALL
  USING (EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid() AND is_active = TRUE));
CREATE POLICY "Admins can manage events" ON events FOR ALL
  USING (EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid() AND is_active = TRUE));
CREATE POLICY "Admins can manage gallery" ON gallery_items FOR ALL
  USING (EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid() AND is_active = TRUE));
CREATE POLICY "Admins can manage contact messages" ON contact_messages FOR ALL
  USING (EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid() AND is_active = TRUE));
CREATE POLICY "Admins can manage website content" ON website_content FOR ALL
  USING (EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid() AND is_active = TRUE));
CREATE POLICY "Admins can view logs" ON admin_activity_logs FOR SELECT
  USING (EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid() AND is_active = TRUE));

-- 12. Board of Directors & Governing Body
CREATE TABLE IF NOT EXISTS directors (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  role TEXT NOT NULL,
  department TEXT,
  category TEXT NOT NULL DEFAULT 'board' CHECK (category IN ('board', 'governing')),
  bio TEXT,
  qualifications TEXT,
  email TEXT,
  phone TEXT,
  term TEXT,
  image_url TEXT,
  display_order INT NOT NULL DEFAULT 1,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 13. Cooperative Banking Products
CREATE TABLE IF NOT EXISTS banking_products (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  category TEXT NOT NULL CHECK (category IN ('savings', 'loans', 'deposits', 'digital', 'funds')),
  title TEXT NOT NULL,
  subtitle TEXT,
  description TEXT,
  features TEXT[] DEFAULT '{}',
  eligibility TEXT,
  accent TEXT NOT NULL DEFAULT 'navy',
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE directors ENABLE ROW LEVEL SECURITY;
ALTER TABLE banking_products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can view active directors" ON directors FOR SELECT USING (is_active = TRUE);
CREATE POLICY "Public can view active banking products" ON banking_products FOR SELECT USING (is_active = TRUE);
CREATE POLICY "Admins can manage directors" ON directors FOR ALL
  USING (EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid() AND is_active = TRUE));
CREATE POLICY "Admins can manage banking products" ON banking_products FOR ALL
  USING (EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid() AND is_active = TRUE));
