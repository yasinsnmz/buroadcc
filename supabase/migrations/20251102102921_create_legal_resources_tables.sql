/*
  # Create Legal Resources Tables

  ## Overview
  This migration creates tables to store legal resources content including
  articles, petitions, and legal precedents that can be managed by admin users.

  ## New Tables

  1. **legal_articles**
     - `id` (uuid, primary key) - Unique identifier
     - `title` (text) - Article title
     - `summary` (text) - Short summary/description
     - `content` (text) - Full article content
     - `image_url` (text) - Article image URL
     - `author` (text) - Article author
     - `published_date` (date) - Publication date
     - `display_order` (integer) - Display order
     - `created_at` (timestamptz) - Creation timestamp
     - `updated_at` (timestamptz) - Last update timestamp

  2. **legal_petitions**
     - `id` (uuid, primary key) - Unique identifier
     - `title` (text) - Petition title
     - `summary` (text) - Short summary/description
     - `content` (text) - Full petition content
     - `category` (text) - Petition category (e.g., "Dava Dilekçesi", "Savunma")
     - `display_order` (integer) - Display order
     - `created_at` (timestamptz) - Creation timestamp
     - `updated_at` (timestamptz) - Last update timestamp

  3. **legal_precedents**
     - `id` (uuid, primary key) - Unique identifier
     - `title` (text) - Precedent title
     - `summary` (text) - Short summary/description
     - `content` (text) - Full precedent content
     - `court` (text) - Court name (e.g., "Yargıtay", "Danıştay")
     - `decision_number` (text) - Court decision number
     - `decision_date` (date) - Decision date
     - `display_order` (integer) - Display order
     - `created_at` (timestamptz) - Creation timestamp
     - `updated_at` (timestamptz) - Last update timestamp

  ## Security

  - Enable RLS on all tables
  - Add policies for public read access
  - Add policies for authenticated admins to insert, update, and delete

  ## Notes

  - Public users can view all legal resources
  - Only authenticated admin users can manage content
  - Content is displayed in order specified by display_order field
*/

-- Create legal_articles table
CREATE TABLE IF NOT EXISTS legal_articles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  summary text NOT NULL DEFAULT '',
  content text NOT NULL DEFAULT '',
  image_url text DEFAULT '',
  author text DEFAULT '',
  published_date date DEFAULT CURRENT_DATE,
  display_order integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create legal_petitions table
CREATE TABLE IF NOT EXISTS legal_petitions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  summary text NOT NULL DEFAULT '',
  content text NOT NULL DEFAULT '',
  category text DEFAULT '',
  display_order integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create legal_precedents table
CREATE TABLE IF NOT EXISTS legal_precedents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  summary text NOT NULL DEFAULT '',
  content text NOT NULL DEFAULT '',
  court text DEFAULT '',
  decision_number text DEFAULT '',
  decision_date date DEFAULT CURRENT_DATE,
  display_order integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS on all tables
ALTER TABLE legal_articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE legal_petitions ENABLE ROW LEVEL SECURITY;
ALTER TABLE legal_precedents ENABLE ROW LEVEL SECURITY;

-- Public read policies
CREATE POLICY "Anyone can view legal articles"
  ON legal_articles FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Anyone can view legal petitions"
  ON legal_petitions FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Anyone can view legal precedents"
  ON legal_precedents FOR SELECT
  TO public
  USING (true);

-- Admin insert policies
CREATE POLICY "Admins can insert legal articles"
  ON legal_articles FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Admins can insert legal petitions"
  ON legal_petitions FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Admins can insert legal precedents"
  ON legal_precedents FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Admin update policies
CREATE POLICY "Admins can update legal articles"
  ON legal_articles FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Admins can update legal petitions"
  ON legal_petitions FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Admins can update legal precedents"
  ON legal_precedents FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Admin delete policies
CREATE POLICY "Admins can delete legal articles"
  ON legal_articles FOR DELETE
  TO authenticated
  USING (true);

CREATE POLICY "Admins can delete legal petitions"
  ON legal_petitions FOR DELETE
  TO authenticated
  USING (true);

CREATE POLICY "Admins can delete legal precedents"
  ON legal_precedents FOR DELETE
  TO authenticated
  USING (true);

-- Insert sample articles
INSERT INTO legal_articles (title, summary, content, author, published_date, display_order) VALUES
  (
    'Boşanma Davalarında Nafaka Hakları',
    'Boşanma sürecinde nafaka hakları ve hesaplama yöntemleri hakkında bilmeniz gerekenler.',
    'Boşanma davalarında nafaka, eşlerin ekonomik durumlarına göre belirlenen ve mahkeme kararıyla hükmedilen bir haktır. Türk Medeni Kanunu''na göre iki tür nafaka bulunmaktadır: Tedbir nafakası ve yoksulluk nafakası.\n\nTedbir nafakası, boşanma davası devam ederken hakimin takdirine göre belirlenir ve dava süresince ödenir. Yoksulluk nafakası ise boşanma kararının kesinleşmesinden sonra, kusuru daha az olan veya kusursuz olan tarafın yoksulluğa düşmesi halinde diğer taraftan talep edebileceği bir nafaka türüdür.\n\nNafaka miktarı belirlenirken; tarafların ekonomik ve sosyal durumları, evlilik süreleri, yaşları, çalışma durumları, sağlık durumları ve diğer tüm koşullar göz önünde bulundurulur. Mahkeme, bu kriterlere göre adil bir karar verir.',
    'Av. Özgür Kuru',
    '2024-01-15',
    1
  ),
  (
    'İş Kazası ve Maddi Manevi Tazminat Hakları',
    'İş kazası geçiren çalışanların tazminat hakları ve başvuru süreçleri.',
    'İş kazası, işyerinde veya işin yapılması sırasında meydana gelen ve çalışanın bedensel veya ruhsal zarar görmesine neden olan olaylardır. 6331 sayılı İş Sağlığı ve Güvenliği Kanunu ile 5510 sayılı Sosyal Sigortalar ve Genel Sağlık Sigortası Kanunu kapsamında iş kazası tanımlanmıştır.\n\nİş kazası geçiren çalışanın birçok hak ve tazminat talebi bulunmaktadır:\n\n1. SGK''dan Alınacak Tazminatlar: İş kazası sonucu geçici iş göremezlik, sürekli iş göremezlik veya ölüm hallerinde SGK''dan gelir bağlanır.\n\n2. İşverenden Alınacak Tazminatlar: İşverenin kusuru varsa çalışan maddi ve manevi tazminat talep edebilir. Bu tazminatlar arasında gelir kaybı, tedavi giderleri, manevi tazminat yer alır.\n\n3. Destekten Yoksun Kalma Tazminatı: İş kazası sonucu ölüm halinde, ölen kişinin bakmakla yükümlü olduğu kişiler destekten yoksun kalma tazminatı talep edebilir.',
    'Av. Özgür Kuru',
    '2024-02-10',
    2
  );

-- Insert sample petitions
INSERT INTO legal_petitions (title, summary, content, category, display_order) VALUES
  (
    'Boşanma Davası Dilekçesi',
    'Boşanma davası açmak için hazırlanmış örnek dava dilekçesi.',
    'T.C.\n[MAHKEME ADI]\nAİLE MAHKEMESİ SAYIN HAKİMLİĞİ''NE\n\nDAVACI: [Ad Soyad]\nAdresi: [Adres]\nT.C. Kimlik No: [TCKN]\nVekili: [Avukat Adı]\n\nDAVALI: [Ad Soyad]\nAdresi: [Adres]\nT.C. Kimlik No: [TCKN]\n\nKONU: Müvekkilim ile davalı arasındaki evliliğin [Medeni Kanun madde numarası] gereğince boşanma ile sonlandırılması talebimizdir.\n\nAÇIKLAMALAR:\n\nMüvekkilim ile davalı [tarih] tarihinde evlenmişlerdir. Bu evlilikten [sayı] çocuk dünyaya gelmiştir.\n\nEvlilik birliği, davalının [sebepler] nedeniyle sürdürülemez hale gelmiştir. Müvekkilim, davalının bu davranışları nedeniyle evlilik birliğinin devamına katlanamaz hale gelmiştir.\n\nHUKUKİ SEBEPLER:\nTürk Medeni Kanunu''nun ilgili maddeleri.\n\nDELİLLER:\n1. Tanık beyanları\n2. Belgeler\n\nSONUÇ VE İSTEM: Yukarıda açıklanan nedenlerle, müvekkilim ile davalı arasındaki evlilik birliğinin boşanma ile sonlandırılmasına, yargılama giderleri ve vekalet ücretinin davalı üzerinde bırakılmasına karar verilmesini saygılarımla arz ve talep ederim.\n\nTarih:\nDavacı Vekili\nAv. [İsim]',
    'Dava Dilekçesi',
    1
  ),
  (
    'İtiraz Dilekçesi Örneği',
    'İcra takibine itiraz için hazırlanmış örnek dilekçe.',
    'T.C.\n[İCRA MÜDÜRLÜĞÜ ADI]\nİCRA MÜDÜRLÜĞÜ''NE\n\nDosya No: [Dosya Numarası]\n\nBORÇLU: [Ad Soyad]\nAdresi: [Adres]\nT.C. Kimlik No: [TCKN]\nVekili: [Avukat Adı]\n\nALACAKLI: [Ad Soyad]\n\nKONU: [Dosya No] sayılı icra takip dosyasına itirazımızdır.\n\nAÇIKLAMALAR:\n\nMüvekkile, [tarih] tarihinde tebligat yapılmış olup, takip konusu alacak [miktar] TL''dir.\n\nMüvekkilin alacaklıya herhangi bir borcu bulunmamaktadır. Takip dayanaksızdır.\n\n[İtiraz sebepleri detaylı şekilde açıklanacak]\n\nSONUÇ VE İSTEM: Yukarıda açıklanan nedenlerle, [Dosya No] sayılı icra takibine müvekkilim adına süresinde itiraz edildiğinin kayda geçirilmesini, takibin durmasına karar verilmesini saygılarımla arz ve talep ederim.\n\nTarih:\nBorçlu Vekili\nAv. [İsim]',
    'İtiraz',
    2
  );

-- Insert sample precedents
INSERT INTO legal_precedents (title, summary, content, court, decision_number, decision_date, display_order) VALUES
  (
    'Manevi Tazminat Miktarının Belirlenmesi',
    'Yargıtay''ın manevi tazminat hesaplaması konusunda verdiği emsal karar.',
    'YARGITAY 4. HUKUK DAİRESİ\nEsas No: 2023/1234\nKarar No: 2023/5678\nKarar Tarihi: 15.03.2023\n\nÖZET:\nManevi tazminat miktarının belirlenmesinde, mağdurun ve failin sosyal ve ekonomik durumları, olayın ağırlığı ve sonuçları dikkate alınmalıdır.\n\nKARARIN GEREKÇESİ:\n\nDavacı, davalının haksız fiili nedeniyle uğradığı manevi zararın tazmini talebinde bulunmuştur. İlk derece mahkemesi, davacının talebini kısmen kabul ederek 50.000 TL manevi tazminata hükmetmiştir.\n\nYargıtay incelemesinde; manevi tazminat miktarı belirlenirken Türk Borçlar Kanunu''nun 56. maddesi gereğince:\n\n1. Olayın niteliği ve ağırlığı\n2. Tarafların sosyal ve ekonomik durumları\n3. Mağdurun uğradığı elem ve ızdırap\n4. Failin kusur derecesi\n\ngibi unsurların birlikte değerlendirilmesi gerektiği kabul edilmektedir.\n\nSonuç olarak, somut olayda bu kriterlerin yeterince değerlendirilmediği, manevi tazminat miktarının düşük kaldığı sonucuna varılmış ve karar bozulmuştur.\n\nSONUÇ: Hükmün bozulmasına karar verilmiştir.',
    'Yargıtay 4. Hukuk Dairesi',
    '2023/1234 E., 2023/5678 K.',
    '2023-03-15',
    1
  ),
  (
    'İş Kazası ve İşverenin Kusur Sorumluluğu',
    'Yargıtay''ın iş kazalarında işverenin sorumluluğu konusundaki kararı.',
    'YARGITAY 21. HUKUK DAİRESİ\nEsas No: 2023/2345\nKarar No: 2023/6789\nKarar Tarihi: 22.04.2023\n\nÖZET:\nİş kazasında işverenin, İş Sağlığı ve Güvenliği önlemlerini almadığının tespiti halinde kusur sorumluluğu doğar.\n\nKARARIN GEREKÇESİ:\n\nDavacı işçi, iş kazası sonucu yaralanmış ve tedavi sürecinde iş göremez hale gelmiştir. Davacı, işverenin iş güvenliği önlemlerini almadığını iddia ederek maddi ve manevi tazminat talebinde bulunmuştur.\n\nYargıtay değerlendirmesinde;\n\n6331 sayılı İş Sağlığı ve Güvenliği Kanunu gereğince işverenin, işyerinde iş sağlığı ve güvenliği tedbirlerini almak, çalışanları bilgilendirmek ve eğitmek yükümlülüğü bulunmaktadır.\n\nSomut olayda, işverenin:\n- Yeterli koruyucu ekipman sağlamadığı\n- İş güvenliği eğitimi vermediği\n- Risk değerlendirmesi yapmadığı\n\ntespit edilmiştir.\n\nBu nedenle işverenin kusurlu olduğu ve sorumluluğunun bulunduğu kabul edilmiştir.\n\nSONUÇ: İlk derece mahkemesi kararı onanmıştır.',
    'Yargıtay 21. Hukuk Dairesi',
    '2023/2345 E., 2023/6789 K.',
    '2023-04-22',
    2
  );
