/*
  # Content Management System for Law Office Website

  ## Overview
  This migration creates the infrastructure for managing website content through an admin panel.

  ## New Tables
  
  ### `site_content`
  Stores all editable content for the website including hero section, about, services, etc.
  - `id` (uuid, primary key) - Unique identifier
  - `section` (text, unique, not null) - Section identifier (e.g., 'hero', 'about', 'services')
  - `content` (jsonb, not null) - JSON structure containing the content data
  - `updated_at` (timestamptz) - Last update timestamp
  - `updated_by` (uuid) - Reference to user who made the update

  ### `admin_users`
  Stores admin user information linked to Supabase auth
  - `id` (uuid, primary key) - Links to auth.users
  - `email` (text, not null) - Admin email
  - `full_name` (text) - Admin full name
  - `created_at` (timestamptz) - Account creation timestamp

  ## Security
  1. Enable RLS on all tables
  2. Admin users can read and update site_content
  3. Public users can only read site_content
  4. Only authenticated admin users can access admin_users table

  ## Initial Data
  Populates default content for all website sections
*/

-- Create admin_users table
CREATE TABLE IF NOT EXISTS admin_users (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text NOT NULL,
  full_name text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;

-- Create site_content table
CREATE TABLE IF NOT EXISTS site_content (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  section text UNIQUE NOT NULL,
  content jsonb NOT NULL,
  updated_at timestamptz DEFAULT now(),
  updated_by uuid REFERENCES admin_users(id)
);

ALTER TABLE site_content ENABLE ROW LEVEL SECURITY;

-- RLS Policies for admin_users
CREATE POLICY "Admins can view own profile"
  ON admin_users FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Admins can update own profile"
  ON admin_users FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- RLS Policies for site_content
CREATE POLICY "Anyone can view site content"
  ON site_content FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Admins can update site content"
  ON site_content FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE admin_users.id = auth.uid()
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE admin_users.id = auth.uid()
    )
  );

CREATE POLICY "Admins can insert site content"
  ON site_content FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE admin_users.id = auth.uid()
    )
  );

-- Insert default content for all sections
INSERT INTO site_content (section, content) VALUES
('hero', '{
  "title": "Hukuki Sorunlarınıza",
  "titleHighlight": "Güvenilir Çözüm Ortağınız",
  "description": "Yılların deneyimi ve uzmanlığıyla, hukuki haklarınızı korumak ve en iyi sonucu elde etmek için yanınızdayım.",
  "buttonPrimary": "Ücretsiz Danışma",
  "buttonSecondary": "Hemen Ara",
  "phone": "+905001234567"
}'::jsonb),
('about', '{
  "title": "Hakkımda",
  "subtitle": "Deneyim ve Güvenin Adresi",
  "description": "15 yılı aşkın deneyimimle, bireysel ve kurumsal müvekkillerime en yüksek kalitede hukuki hizmet sunmaktayım. Adalet, dürüstlük ve müvekkil memnuniyeti ilkelerimizin temelini oluşturmaktadır.",
  "stats": [
    {"value": "500+", "label": "Başarılı Dava"},
    {"value": "15+", "label": "Yıllık Tecrübe"},
    {"value": "98%", "label": "Müvekkil Memnuniyeti"}
  ]
}'::jsonb),
('contact', '{
  "title": "İletişim",
  "subtitle": "Hukuki Danışmanlık İçin Bize Ulaşın",
  "description": "Sorularınız için bize ulaşın, size en kısa sürede dönüş yapalım.",
  "phone": "+90 (500) 123 45 67",
  "email": "info@avukat.com",
  "address": "Örnek Mahallesi, Hukuk Sokak No:123, İstanbul",
  "formTitle": "Mesaj Gönderin"
}'::jsonb)
ON CONFLICT (section) DO NOTHING;

-- Create function to update timestamp
CREATE OR REPLACE FUNCTION update_site_content_timestamp()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  NEW.updated_by = auth.uid();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create trigger for auto-updating timestamp
DROP TRIGGER IF EXISTS update_site_content_timestamp_trigger ON site_content;
CREATE TRIGGER update_site_content_timestamp_trigger
  BEFORE UPDATE ON site_content
  FOR EACH ROW
  EXECUTE FUNCTION update_site_content_timestamp();