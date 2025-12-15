/*
  # Create Theme Settings Table

  1. New Tables
    - `theme_settings`
      - `id` (uuid, primary key)
      - `name` (text) - Theme setting name/category
      - `colors` (jsonb) - Color configuration object
      - `updated_at` (timestamptz) - Last update timestamp
      - `created_at` (timestamptz) - Creation timestamp
  
  2. Theme Color Structure
    - Text colors: headings, paragraphs, links, subheadings
    - Background colors: page background, section backgrounds, hero, footer
    - Button colors: primary, secondary, hover states
    - Menu/Navigation colors
    - UI elements: borders, cards, overlays
  
  3. Security
    - Enable RLS on `theme_settings` table
    - Add policy for public read access
    - Add policy for authenticated admin insert/update
  
  4. Initial Data
    - Insert default theme with logo colors (navy blue and gold palette)
*/

CREATE TABLE IF NOT EXISTS theme_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL UNIQUE,
  colors jsonb NOT NULL,
  updated_at timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE theme_settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view theme settings"
  ON theme_settings
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Authenticated users can insert theme settings"
  ON theme_settings
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update theme settings"
  ON theme_settings
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete theme settings"
  ON theme_settings
  FOR DELETE
  TO authenticated
  USING (true);

-- Insert default theme with current logo colors
INSERT INTO theme_settings (name, colors) VALUES (
  'default',
  '{
    "text": {
      "heading": "#1e3a5f",
      "subheading": "#2c4d73",
      "paragraph": "#4a5568",
      "light": "#ffffff",
      "gray": "#6b7280",
      "link": "#b8956a",
      "linkHover": "#a68559"
    },
    "background": {
      "page": "#ffffff",
      "section": "#f9fafb",
      "sectionAlt": "#f3f4f6",
      "hero": "#1e3a5f",
      "footer": "#1e3a5f",
      "card": "#ffffff",
      "overlay": "rgba(30, 58, 95, 0.9)"
    },
    "button": {
      "primary": "#b8956a",
      "primaryHover": "#a68559",
      "primaryText": "#ffffff",
      "secondary": "#2c4d73",
      "secondaryHover": "#1e3a5f",
      "secondaryText": "#ffffff",
      "outline": "#b8956a",
      "outlineHover": "#a68559"
    },
    "navigation": {
      "background": "#1e3a5f",
      "text": "#ffffff",
      "textHover": "#b8956a",
      "active": "#b8956a",
      "border": "rgba(255, 255, 255, 0.1)"
    },
    "ui": {
      "border": "#e5e7eb",
      "borderDark": "#d1d5db",
      "cardShadow": "rgba(0, 0, 0, 0.1)",
      "input": "#f9fafb",
      "inputBorder": "#d1d5db",
      "inputFocus": "#b8956a"
    }
  }'::jsonb
) ON CONFLICT (name) DO UPDATE SET 
  colors = EXCLUDED.colors,
  updated_at = now();
