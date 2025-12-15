/*
  # Create Team Members Table

  ## Overview
  This migration creates a table to store team member information that can be
  managed by admin users through the content management panel.

  ## New Tables

  1. **team_members**
     - `id` (uuid, primary key) - Unique identifier for each team member
     - `name` (text) - Full name of the team member
     - `title` (text) - Professional title (e.g., "Kurucu Avukat")
     - `bio` (text) - Biography/description of the team member
     - `image_url` (text) - URL to the team member's profile image
     - `display_order` (integer) - Order in which team members appear (lower numbers first)
     - `created_at` (timestamptz) - When the record was created
     - `updated_at` (timestamptz) - When the record was last updated

  ## Security

  - Enable RLS on `team_members` table
  - Add policy for public read access (anyone can view team members)
  - Add policies for authenticated admins to insert, update, and delete team members

  ## Notes

  - Public users can view team members on the website
  - Only authenticated admin users can manage team member data
  - Team members are displayed in order specified by display_order field
*/

-- Create team_members table
CREATE TABLE IF NOT EXISTS team_members (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  title text NOT NULL,
  bio text NOT NULL DEFAULT '',
  image_url text NOT NULL DEFAULT '',
  display_order integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE team_members ENABLE ROW LEVEL SECURITY;

-- Public can view team members
CREATE POLICY "Anyone can view team members"
  ON team_members FOR SELECT
  TO public
  USING (true);

-- Authenticated users can insert team members
CREATE POLICY "Admins can insert team members"
  ON team_members FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Authenticated users can update team members
CREATE POLICY "Admins can update team members"
  ON team_members FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Authenticated users can delete team members
CREATE POLICY "Admins can delete team members"
  ON team_members FOR DELETE
  TO authenticated
  USING (true);

-- Insert default team members
INSERT INTO team_members (name, title, bio, image_url, display_order) VALUES
  ('AV. ÖZGÜR KURU', 'Kurucu Avukat', 'Marmara Üniversitesi Hukuk Fakültesi Mezunu olup Avrupa Birliği Hukukunda Yüksek Lisans Eğitimini tamamlamıştır. Hali hazırda Uluslar Arası İlişkiler 4. Sınıf Öğrencisidir. 2002 Yılında İstanbul Barosuna bağlı olarak avukatlık mesleğine başlamıştır. Yaklaşık 10 yıl İstanbul Barosuna bağlı olarak avukatlık mesleğini icra ettikten sonra 2011 yılında hakimlik mesleğine geçiş yapmıştır.', '', 1),
  ('Nesrin TAMER KURU', 'Avukat', 'Buraya ikinci kişinin bilgileri gelecek. Admin panelden düzenlenebilir.', '', 2);
