/*
  # Update Footer Legal Links

  1. Purpose
    - Updates footer legal links to use proper section anchors
    - Links will point to legal resource sections that can be managed

  2. Changes
    - Updates legal links URLs to use #legal-privacy, #legal-kvkk, etc.
*/

UPDATE site_content
SET content = jsonb_set(
  content,
  '{legalLinks}',
  jsonb_build_array(
    jsonb_build_object('label', 'Gizlilik Politikası', 'url', '#legal-privacy'),
    jsonb_build_object('label', 'KVKK Aydınlatma Metni', 'url', '#legal-kvkk'),
    jsonb_build_object('label', 'Çerez Politikası', 'url', '#legal-cookies'),
    jsonb_build_object('label', 'Kullanım Koşulları', 'url', '#legal-terms')
  )
)
WHERE section = 'footer';
