import { Calendar, ArrowRight } from 'lucide-react';

const articles = [
  {
    title: 'Boşanma Davalarında Dikkat Edilmesi Gerekenler',
    excerpt: 'Boşanma süreci hukuki ve duygusal olarak zorlu bir süreçtir. Bu yazımızda boşanma davalarında nelere dikkat etmeniz gerektiğini detaylı olarak açıklıyoruz.',
    date: '15 Ekim 2024',
    category: 'Aile Hukuku',
  },
  {
    title: 'İş Yerinde Yaşanan Hukuki Sorunlar ve Çözümleri',
    excerpt: 'İşçi ve işveren arasında yaşanan anlaşmazlıklar, hakların korunması ve iş hukuku kapsamında bilinmesi gerekenler.',
    date: '8 Ekim 2024',
    category: 'İş Hukuku',
  },
  {
    title: 'Miras Hukukunda Sık Sorulan Sorular',
    excerpt: 'Miras paylaşımı, veraset ilamı alma, saklı pay hakları ve miras hukuku ile ilgili en çok merak edilen konular.',
    date: '1 Ekim 2024',
    category: 'Miras Hukuku',
  },
  {
    title: 'Ceza Davalarında Savunma Hakkı',
    excerpt: 'Ceza davalarında sanık hakları, savunma stratejileri ve hukuki süreçte bilinmesi gereken önemli noktalar.',
    date: '24 Eylül 2024',
    category: 'Ceza Hukuku',
  },
  {
    title: 'Ticari Sözleşmelerde Yapılan Yaygın Hatalar',
    excerpt: 'İş dünyasında sıkça karşılaşılan sözleşme hataları ve bunların nasıl önlenebileceği hakkında öneriler.',
    date: '18 Eylül 2024',
    category: 'Ticaret Hukuku',
  },
  {
    title: 'Kişisel Verilerin Korunması ve KVKK',
    excerpt: 'Günümüzde giderek önem kazanan kişisel verilerin korunması hakkında bilmeniz gerekenler ve yasal haklar.',
    date: '10 Eylül 2024',
    category: 'Genel Hukuk',
  },
];

export default function Blog() {
  return (
    <section id="blog" className="py-20 bg-[#f5f5f5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#1e3a5f] mb-4">Makaleler ve Bilgilendirmeler</h2>
          <div className="w-24 h-1 bg-[#b8956a] mx-auto mb-4"></div>
          <p className="text-[#3d5f87] text-lg max-w-2xl mx-auto">
            Hukuki konularda bilgilendirilmeniz için hazırladığımız makaleler
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article, index) => (
            <article
              key={index}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="inline-block px-3 py-1 text-xs font-semibold text-[#1e3a5f] bg-[#b8956a] rounded-full">
                    {article.category}
                  </span>
                  <div className="flex items-center text-[#3d5f87] text-sm">
                    <Calendar className="w-4 h-4 mr-1" />
                    {article.date}
                  </div>
                </div>

                <h3 className="text-xl font-semibold text-[#1e3a5f] mb-3 group-hover:text-[#b8956a] transition-colors duration-300">
                  {article.title}
                </h3>

                <p className="text-[#3d5f87] mb-4 line-clamp-3">
                  {article.excerpt}
                </p>

                <button className="inline-flex items-center text-[#b8956a] font-semibold hover:text-[#1e3a5f] transition-colors duration-300">
                  Devamını Oku
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform duration-300" />
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <button className="px-8 py-3 bg-[#1e3a5f] text-[#f5f5f5] font-semibold rounded-lg hover:bg-[#2c4d73] transition-colors duration-300">
            Tüm Makaleleri Görüntüle
          </button>
        </div>
      </div>
    </section>
  );
}
