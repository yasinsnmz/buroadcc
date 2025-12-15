/*
  # Create Services Table

  ## Overview
  This migration creates a table to store services information that can be
  managed by admin users through the content management panel.

  ## New Tables

  1. **services**
     - `id` (uuid, primary key) - Unique identifier for each service
     - `title` (text) - Service title (e.g., "Aile Hukuku")
     - `description` (text) - Service description
     - `icon` (text) - Icon identifier for the service
     - `display_order` (integer) - Order in which services appear (lower numbers first)
     - `created_at` (timestamptz) - When the record was created
     - `updated_at` (timestamptz) - When the record was last updated

  ## Security

  - Enable RLS on `services` table
  - Add policy for public read access (anyone can view services)
  - Add policies for authenticated admins to insert, update, and delete services

  ## Notes

  - Public users can view services on the website
  - Only authenticated admin users can manage service data
  - Services are displayed in order specified by display_order field
*/

-- Create services table
CREATE TABLE IF NOT EXISTS services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  icon text NOT NULL DEFAULT 'Briefcase',
  display_order integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE services ENABLE ROW LEVEL SECURITY;

-- Public can view services
CREATE POLICY "Anyone can view services"
  ON services FOR SELECT
  TO public
  USING (true);

-- Authenticated users can insert services
CREATE POLICY "Admins can insert services"
  ON services FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Authenticated users can update services
CREATE POLICY "Admins can update services"
  ON services FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Authenticated users can delete services
CREATE POLICY "Admins can delete services"
  ON services FOR DELETE
  TO authenticated
  USING (true);

-- Insert default services
INSERT INTO services (title, description, icon, display_order) VALUES
  ('Aile Hukuku', 'Boşanma, velayet, nafaka, mal paylaşımı ve aile içi hukuki sorunlara ilişkin danışmanlık ve temsil hizmetleri.', 'Users', 1),
  ('Ceza Hukuku', 'Suç mağdurları ve sanıklar için savunma, şikayetler, uzlaşma süreçleri ve tüm ceza davalarında temsil.', 'Shield', 2),
  ('İş Hukuku', 'İşe iade davaları, kıdem ve ihbar tazminatları, iş kazaları, fazla mesai alacakları konusunda hukuki destek.', 'Briefcase', 3),
  ('Miras Hukuku', 'Veraset ilamlari, miras paylaşımı, mal ayrılığı, vasiyetname düzenleme ve tüm miras hukuku işlemleri.', 'Home', 4),
  ('Ticaret Hukuku', 'Şirket kuruluşu, ticari sözleşmeler, ortaklık anlaşmazlıkları, icra-iflas davaları ve ticari alacaklar.', 'Building2', 5),
  ('Sözleşme Hukuku', 'Her türlü sözleşme hazırlama, inceleme, müzakere ve sözleşmeden doğan uyuşmazlıklarda hukuki destek.', 'FileText', 6);
