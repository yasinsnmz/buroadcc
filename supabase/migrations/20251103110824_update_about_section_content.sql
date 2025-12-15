/*
  # Update About Section Content

  1. Purpose
    - Updates the 'about' section in site_content table with comprehensive law office information
    - Structured content for admin panel editing

  2. Content Structure
    - Introduction paragraphs (2 paragraphs)
    - Legal approach section with bullet points
    - Service areas list
    - Mission statement
    - Vision statement

  3. Design Notes
    - Content organized for easy admin editing
    - Each section has separate fields
    - Supports rich text formatting needs
*/

-- Update about section with new structured content
UPDATE site_content
SET content = jsonb_build_object(
  'introTitle', 'Hakkımızda',
  'introParagraph1', 'Gökçe Hukuk ve Danışmanlık Bürosu, 2017 yılından bu yana Antalya''da faaliyet gösteren, bireysel ve kurumsal müvekkillerine kapsamlı hukuki danışmanlık ve avukatlık hizmetleri sunan profesyonel bir hukuk bürosudur. Büromuz, hukuki süreçlerin bilinçli, şeffaf ve etkin yönetilmesi gerektiği inancıyla hareket ederek, müvekkillerimizin hak ve menfaatlerini her koşulda en üst düzeyde korumayı ilke edinmiştir.',
  'introParagraph2', 'Antalya''da deneyimli ve alanında uzman bir ekip ile faaliyet gösteren büromuz, önleyici hukuk hizmeti anlayışını benimseyerek yalnızca uyuşmazlıkların çözümünde değil, uyuşmazlıkların önüne geçilmesinde de aktif rol almaktadır. Hukukun sürekli gelişen yapısını yakından takip ederek, güncel mevzuat ve yargı içtihatları doğrultusunda en doğru ve güçlü hukuki stratejileri üretmekteyiz.',
  'approachTitle', 'Hukuki Yaklaşımımız',
  'approachIntro', 'Gökçe Hukuk ve Danışmanlık Bürosu olarak, her müvekkilin hukuki sorununun kendine özgü olduğunun bilinciyle hareket ediyoruz. Bu nedenle müvekkillerimize:',
  'approachPoints', jsonb_build_array(
    'Şeffaf ve düzenli bilgilendirme',
    'Hızlı geri dönüş',
    'Stratejik çözüm planlaması',
    'Dürüst ve güven odaklı temsil'
  ),
  'approachOutro', 'Hedefimiz, hukuki güvenliği sağlamak, müvekkillerin karşılaşabileceği riskleri önceden analiz ederek sürdürülebilir ve uzun vadeli hukuki çözümler üretmektir.',
  'servicesTitle', 'Hizmet Alanlarımız',
  'servicesIntro', 'Antalya hukuk bürosu olarak geniş bir yelpazede hizmet sunmaktayız. Başlıca çalışma alanlarımız:',
  'servicesList', jsonb_build_array(
    'Ceza Hukuku ve Ağır Ceza Davaları',
    'Aile Hukuku ve Boşanma Davaları',
    'İş Hukuku ve Tazminat Davaları',
    'Miras ve Gayrimenkul Hukuku',
    'Ticaret ve Şirketler Hukuku',
    'İcra ve İflas Hukuku',
    'Tazminat Davaları',
    'Tüketici Hukuku',
    'Sigorta Hukuku'
  ),
  'servicesOutro', 'Her dava ve danışmanlık hizmetinde müvekkil odaklı çalışma prensibiyle hareket ederek, hukuk süreçlerinin her aşamasında güçlü ve etkin temsil sağlamaktayız.',
  'missionTitle', 'Misyonumuz',
  'missionText', 'Toplumda adalet duygusunun güçlenmesine katkı sağlamak; bireylerin ve şirketlerin haklarını özgürce kullanabildiği, hukuki güvenliğin etkin şekilde tesis edildiği bir ortam oluşturmaktır. Müvekkillerimizin ihtiyaçlarına göre özel çözümler üretmek ve her süreçte adaleti, hakkaniyeti ve mesleki etik kurallarını esas almak temel görevimizdir.',
  'visionTitle', 'Vizyonumuz',
  'visionText', 'Hukukun tüm alanlarında yenilikçi ve güvenilir hizmet anlayışını sürdüren, müvekkiller tarafından tercih edilen ve Antalya''nın önde gelen hukuk bürolarından biri olma hedefiyle çalışıyoruz. Teknolojik gelişmeleri takip eden, dijital hukuk altyapısını güçlendiren, modern ve uluslararası standartlarda avukatlık hizmeti sunmayı amaçlıyoruz.'
)
WHERE section = 'about';
