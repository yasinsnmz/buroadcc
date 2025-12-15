/*
  # Update Footer Legal Links

  1. Purpose
    - Update footer legal links to use proper page URLs
    - Change from hash links to actual page routes

  2. Changes
    - Gizlilik Politikası: /gizlilik-politikasi
    - KVKK Aydınlatma Metni: /kvkk-aydinlatma-metni
    - Çerez Politikası: /cerez-politikasi
    - Kullanım Koşulları: /kullanim-kosullari
*/

UPDATE site_content
SET content = jsonb_set(
  content,
  '{legalLinks}',
  jsonb_build_array(
    jsonb_build_object('label', 'Gizlilik Politikası', 'url', '/gizlilik-politikasi'),
    jsonb_build_object('label', 'KVKK Aydınlatma Metni', 'url', '/kvkk-aydinlatma-metni'),
    jsonb_build_object('label', 'Çerez Politikası', 'url', '/cerez-politikasi'),
    jsonb_build_object('label', 'Kullanım Koşulları', 'url', '/kullanim-kosullari')
  )
)
WHERE section = 'footer';
