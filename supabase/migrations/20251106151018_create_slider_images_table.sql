/*
  # Create Slider Images Table

  1. Purpose
    - Stores slider images for the hero section
    - Allows admin to manage slider images with ordering

  2. New Tables
    - `slider_images`
      - `id` (uuid, primary key)
      - `image_url` (text, image URL or path)
      - `display_order` (integer, for sorting)
      - `is_active` (boolean, to show/hide images)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

  3. Security
    - Enable RLS on `slider_images` table
    - Add policies for authenticated admins to manage
    - Add policy for public read access to active images
*/

CREATE TABLE IF NOT EXISTS slider_images (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  image_url text NOT NULL,
  display_order integer NOT NULL DEFAULT 0,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE slider_images ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can view active slider images"
  ON slider_images FOR SELECT
  TO anon, authenticated
  USING (is_active = true);

CREATE POLICY "Authenticated users can insert slider images"
  ON slider_images FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update slider images"
  ON slider_images FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete slider images"
  ON slider_images FOR DELETE
  TO authenticated
  USING (true);

INSERT INTO slider_images (image_url, display_order, is_active) VALUES
  ('https://images.pexels.com/photos/8111831/pexels-photo-8111831.jpeg?auto=compress&cs=tinysrgb&w=1920', 1, true),
  ('https://images.pexels.com/photos/5668473/pexels-photo-5668473.jpeg?auto=compress&cs=tinysrgb&w=1920', 2, true),
  ('https://images.pexels.com/photos/8111850/pexels-photo-8111850.jpeg?auto=compress&cs=tinysrgb&w=1920', 3, true);
