/*
  # Create Legal Pages Table

  1. Purpose
    - Stores legal page content (privacy policy, KVKK, cookies, terms)
    - Allows admin to edit legal pages with rich text content

  2. New Tables
    - `legal_pages`
      - `id` (uuid, primary key)
      - `page_slug` (text, unique identifier like 'gizlilik', 'kvkk')
      - `title` (text, page title)
      - `content` (text, HTML content)
      - `last_updated` (timestamptz)
      - `created_at` (timestamptz)

  3. Security
    - Enable RLS on `legal_pages` table
    - Add policy for public read access
    - Add policies for authenticated admins to manage

  4. Initial Data
    - Insert default content for 4 legal pages
*/

CREATE TABLE IF NOT EXISTS legal_pages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  page_slug text UNIQUE NOT NULL,
  title text NOT NULL,
  content text NOT NULL DEFAULT '',
  last_updated timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE legal_pages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can view legal pages"
  ON legal_pages FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert legal pages"
  ON legal_pages FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update legal pages"
  ON legal_pages FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete legal pages"
  ON legal_pages FOR DELETE
  TO authenticated
  USING (true);

INSERT INTO legal_pages (page_slug, title, content) VALUES
  (
    'gizlilik-politikasi',
    'Gizlilik Politikası',
    '<h2>Gizlilik Politikası</h2><p>Gökçe Hukuk Danışmanlık Bürosu olarak, müvekkillerimizin gizliliğini en üst düzeyde korumayı taahhüt ediyoruz. Bu gizlilik politikası, kişisel verilerinizin nasıl toplandığını, kullanıldığını ve korunduğunu açıklamaktadır.</p><h3>Kişisel Verilerin Toplanması</h3><p>Web sitemizi ziyaret ettiğinizde veya hizmetlerimizden yararlandığınızda, belirli kişisel bilgilerinizi toplayabiliriz. Bu bilgiler arasında adınız, e-posta adresiniz, telefon numaranız ve iletişim bilgileriniz yer alabilir.</p><h3>Verilerin Kullanımı</h3><p>Toplanan kişisel veriler yalnızca hukuki danışmanlık hizmetlerimizi sunmak, iletişim kurmak ve hizmet kalitemizi artırmak için kullanılır.</p>'
  ),
  (
    'kvkk-aydinlatma-metni',
    'KVKK Aydınlatma Metni',
    '<h2>Kişisel Verilerin Korunması Hakkında Aydınlatma Metni</h2><p>6698 sayılı Kişisel Verilerin Korunması Kanunu (''KVKK'') uyarınca, kişisel verilerinizin işlenmesine ilişkin olarak siz değerli müvekkillerimizi bilgilendirmek isteriz.</p><h3>Veri Sorumlusu</h3><p>Kişisel verileriniz, veri sorumlusu sıfatıyla Gökçe Hukuk Danışmanlık Bürosu tarafından aşağıda açıklanan kapsamda işlenebilecektir.</p><h3>Kişisel Verilerin İşlenme Amacı</h3><p>Kişisel verileriniz, hukuki danışmanlık hizmetlerinin sunulması, müvekkil ilişkilerinin yönetimi, iletişim faaliyetlerinin yürütülmesi ve yasal yükümlülüklerin yerine getirilmesi amaçlarıyla işlenmektedir.</p><h3>Haklarınız</h3><p>KVKK''nın 11. maddesi uyarınca, kişisel verilerinizle ilgili bilgi talep etme, düzeltme, silme ve işlenmesine itiraz etme haklarına sahipsiniz.</p>'
  ),
  (
    'cerez-politikasi',
    'Çerez Politikası',
    '<h2>Çerez Politikası</h2><p>Web sitemizde kullanıcı deneyimini iyileştirmek ve site performansını analiz etmek amacıyla çerezler kullanılmaktadır.</p><h3>Çerez Nedir?</h3><p>Çerezler, web sitelerinin kullanıcıların cihazlarında sakladığı küçük metin dosyalarıdır. Bu dosyalar, web sitesinin daha verimli çalışmasını sağlar ve kullanıcı deneyimini geliştirir.</p><h3>Kullanılan Çerez Türleri</h3><p>Sitemizde oturum çerezleri ve analitik çerezler kullanılmaktadır. Oturum çerezleri, ziyaretiniz boyunca site içinde gezinmenizi kolaylaştırır. Analitik çerezler ise site kullanımını analiz etmemize yardımcı olur.</p><h3>Çerez Kontrolü</h3><p>Tarayıcınızın ayarlarından çerezleri kabul etmeme veya silme seçeneklerini kullanabilirsiniz. Ancak bu durumda, web sitesinin bazı özellikleri düzgün çalışmayabilir.</p>'
  ),
  (
    'kullanim-kosullari',
    'Kullanım Koşulları',
    '<h2>Kullanım Koşulları</h2><p>Bu web sitesini kullanarak, aşağıdaki kullanım koşullarını kabul etmiş sayılırsınız.</p><h3>Genel Koşullar</h3><p>Web sitemizde yer alan tüm içerik, bilgi ve materyaller Gökçe Hukuk Danışmanlık Bürosu''nun mülkiyetindedir. İzinsiz kopyalama, çoğaltma veya dağıtım yasaktır.</p><h3>Hizmetlerin Kullanımı</h3><p>Web sitemiz üzerinden sunulan bilgiler genel nitelikte olup, kişiye özel hukuki danışmanlık yerine geçmez. Spesifik hukuki sorunlarınız için ofisimizle iletişime geçmeniz gerekmektedir.</p><h3>Sorumluluk Sınırlaması</h3><p>Web sitemizdeki bilgilerin doğruluğu ve güncelliği için azami özen gösterilmektedir, ancak bilgilerin kullanımından doğabilecek sonuçlardan sorumluluk kabul edilmemektedir.</p><h3>Değişiklikler</h3><p>Bu kullanım koşulları, önceden haber verilmeksizin güncellenebilir. Düzenli olarak kontrol etmenizi öneririz.</p>'
  );
