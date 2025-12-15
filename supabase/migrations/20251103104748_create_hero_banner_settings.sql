/*
  # Create Hero Banner Settings

  1. Purpose
    - Stores hero banner configuration for the website header
    - Allows admin to customize banner image, menu items, and styling

  2. New Content Section
    - Adds 'hero_banner' section to site_content table if not exists
    - Contains banner image URL, menu items, and overlay settings

  3. Initial Data
    - Background image: Law office themed image
    - Menu items: Anasayfa, Hakkımızda, Ekibimiz, Çalışma Alanları, Kariyer, İletişim
    - Overlay color: Navy blue with transparency
    - Colors: Navy (#1e3a5f) and cream (#b8956a) theme
*/

-- Insert hero banner configuration
INSERT INTO site_content (section, content)
VALUES (
  'hero_banner',
  jsonb_build_object(
    'backgroundImage', 'https://www.duvargiydir.com/media/catalog/product/b/o/boff0058-ofis-duvar-kagidi-dekorasyon-hukuk-burosu.jpg',
    'overlayColor', 'rgba(30, 58, 95, 0.75)',
    'menuItems', jsonb_build_array(
      jsonb_build_object('id', 'home', 'label', 'Anasayfa'),
      jsonb_build_object('id', 'about', 'label', 'Hakkımızda'),
      jsonb_build_object('id', 'team', 'label', 'Ekibimiz'),
      jsonb_build_object('id', 'services', 'label', 'Çalışma Alanları'),
      jsonb_build_object('id', 'career', 'label', 'Kariyer'),
      jsonb_build_object('id', 'contact', 'label', 'İletişim')
    ),
    'primaryColor', '#1e3a5f',
    'accentColor', '#b8956a',
    'textColor', '#ffffff',
    'height', '600px',
    'mobileHeight', '400px'
  )
)
ON CONFLICT (section) 
DO UPDATE SET 
  content = EXCLUDED.content;
