/*
  # Create Footer Settings

  1. Purpose
    - Stores footer configuration for the website
    - Allows admin to customize footer content, links, and social media

  2. Content Structure
    - Company title and description
    - Quick links section with customizable links
    - Legal links section
    - Social media links
    - Copyright text

  3. Features
    - Easy to add/remove links
    - Organized in sections
    - Supports social media icons
*/

-- Insert footer configuration
INSERT INTO site_content (section, content)
VALUES (
  'footer',
  jsonb_build_object(
    'companyTitle', 'Av. Adınız Soyadınız',
    'companyDescription', 'Hukuki haklarınızı korumak ve adalete ulaşmanız için yanınızdayız. Profesyonel ve güvenilir hukuk hizmeti.',
    'quickLinks', jsonb_build_array(
      jsonb_build_object('label', 'Ana Sayfa', 'url', '#home'),
      jsonb_build_object('label', 'Hakkımda', 'url', '#about'),
      jsonb_build_object('label', 'Hizmetler', 'url', '#services'),
      jsonb_build_object('label', 'Makaleler', 'url', '#blog'),
      jsonb_build_object('label', 'İletişim', 'url', '#contact')
    ),
    'legalLinks', jsonb_build_array(
      jsonb_build_object('label', 'Gizlilik Politikası', 'url', '#privacy'),
      jsonb_build_object('label', 'KVKK Aydınlatma Metni', 'url', '#kvkk'),
      jsonb_build_object('label', 'Çerez Politikası', 'url', '#cookies'),
      jsonb_build_object('label', 'Kullanım Koşulları', 'url', '#terms')
    ),
    'socialLinks', jsonb_build_array(
      jsonb_build_object('platform', 'facebook', 'url', 'https://facebook.com'),
      jsonb_build_object('platform', 'twitter', 'url', 'https://twitter.com'),
      jsonb_build_object('platform', 'linkedin', 'url', 'https://linkedin.com'),
      jsonb_build_object('platform', 'instagram', 'url', 'https://instagram.com')
    ),
    'copyrightText', '© 2025 Av. Adınız Soyadınız. Tüm hakları saklıdır.'
  )
)
ON CONFLICT (section) 
DO UPDATE SET 
  content = EXCLUDED.content;
