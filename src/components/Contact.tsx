import { MapPin, Phone, Mail, MessageCircle, Clock, Send } from 'lucide-react';
import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import emailjs from '@emailjs/browser';

interface ContactContent {
  title: string;
  subtitle: string;
  description: string;
  phone: string;
  email: string;
  address: string;
  whatsappNumber: string;
  whatsappDisplay: string;
  workingHours: string;
  mapEmbedUrl: string;
  formTitle: string;
}

// EmailJS'yi başlat
emailjs.init('WrxKteZBxqUUHQI--');

export default function Contact() {
  const [content, setContent] = useState<ContactContent>({
    title: 'İletişim',
    subtitle: 'Hukuki Danışmanlık İçin Bize Ulaşın',
    description: 'Sorularınız için bize ulaşın, size en kısa sürede dönüş yapalım.',
    phone: '+90 (500) 123 45 67',
    email: 'info@avukat.com',
    address: 'Örnek Mahallesi, Hukuk Sokak No:123, İstanbul',
    whatsappNumber: '+905001234567',
    whatsappDisplay: '+90 (500) 123 45 67',
    workingHours: 'Pazartesi - Cuma: 09:00 - 18:00<br />Cumartesi: 10:00 - 14:00',
    mapEmbedUrl: '',
    formTitle: 'Mesaj Gönderin'
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    loadContent();
  }, []);

  const loadContent = async () => {
    const { data } = await supabase
      .from('site_content')
      .select('content')
      .eq('section', 'contact')
      .maybeSingle();

    if (data?.content) {
      setContent(data.content as ContactContent);
    }
  };

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const response = await emailjs.send(
        'service_bun2zuw', // Service ID
        'template_sbu4g4g', // Template ID
        {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          message: formData.message,
          to_email: content.email,
        }
      );

      if (response.status === 200) {
        setMessage('✓ Mesajınız başarıyla gönderildi! Kısa sürede sizinle iletişime geçeceğiz.');
        setFormData({ name: '', email: '', phone: '', message: '' });
        
        // 5 saniye sonra mesajı temizle
        setTimeout(() => setMessage(''), 5000);
      }
    } catch (error) {
      console.error('Email gönderme hatası:', error);
      setMessage('Hata: Mesaj gönderilemedi. Lütfen daha sonra tekrar deneyin.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="py-12 sm:py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#1e3a5f] mb-3 sm:mb-4 px-2">{content.title}</h2>
          <div className="w-16 sm:w-20 md:w-24 h-1 bg-[#b8956a] mx-auto mb-3 sm:mb-4"></div>
          <p className="text-[#3d5f87] text-sm sm:text-base md:text-lg max-w-2xl mx-auto px-3">
            {content.description}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 sm:gap-8 md:gap-12">
          <div className="space-y-6 sm:space-y-8">
            <div className="bg-[#f5f5f5] p-4 sm:p-6 rounded-lg">
              <h3 className="text-xl sm:text-2xl font-semibold text-[#1e3a5f] mb-4 sm:mb-6">İletişim Bilgileri</h3>

              <div className="space-y-3 sm:space-y-4">
                <div className="flex items-start space-x-3 sm:space-x-4">
                  <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-[#b8956a] rounded-lg flex-shrink-0">
                    <MapPin className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-sm sm:text-base font-semibold text-[#1e3a5f] mb-1">Adres</h4>
                    <p className="text-xs sm:text-sm md:text-base text-[#3d5f87]">
                      {content.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 sm:space-x-4">
                  <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-[#b8956a] rounded-lg flex-shrink-0">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#1e3a5f] mb-1">Telefon</h4>
                    <a href={`tel:${content.phone.replace(/[^0-9+]/g, '')}`} className="text-[#3d5f87] hover:text-[#b8956a] transition-colors">
                      {content.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3 sm:space-x-4">
                  <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-[#b8956a] rounded-lg flex-shrink-0">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#1e3a5f] mb-1">E-posta</h4>
                    <a href={`mailto:${content.email}`} className="text-[#3d5f87] hover:text-[#b8956a] transition-colors">
                      {content.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3 sm:space-x-4">
                  <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-[#b8956a] rounded-lg flex-shrink-0">
                    <MessageCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#1e3a5f] mb-1">WhatsApp</h4>
                    <a
                      href={`https://wa.me/${content.whatsappNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#3d5f87] hover:text-[#b8956a] transition-colors"
                    >
                      {content.whatsappDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3 sm:space-x-4">
                  <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-[#b8956a] rounded-lg flex-shrink-0">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#1e3a5f] mb-1">Çalışma Saatleri</h4>
                    <p
                      className="text-[#3d5f87]"
                      dangerouslySetInnerHTML={{ __html: content.workingHours }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {content.mapEmbedUrl && (
              <div className="bg-[#f5f5f5] p-6 rounded-lg h-64">
                <iframe
                  src={content.mapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  className="rounded-lg"
                ></iframe>
              </div>
            )}
          </div>

          <div className="bg-[#f5f5f5] p-8 rounded-lg">
            <h3 className="text-2xl font-semibold text-[#1e3a5f] mb-6">{content.formTitle}</h3>

            {message && (
              <div className={`mb-4 p-3 rounded-lg text-sm ${
                message.includes('başarıyla') 
                  ? 'bg-green-100 text-green-700 border border-green-300' 
                  : 'bg-red-100 text-red-700 border border-red-300'
              }`}>
                {message}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-[#1e3a5f] font-medium mb-2">
                  Ad Soyad *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white border border-[#b8956a] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b8956a] transition-all"
                  placeholder="Adınız ve soyadınız"
                  disabled={loading}
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-[#1e3a5f] font-medium mb-2">
                  E-posta *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white border border-[#b8956a] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b8956a] transition-all"
                  placeholder="E-posta adresiniz"
                  disabled={loading}
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-[#1e3a5f] font-medium mb-2">
                  Telefon
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white border border-[#b8956a] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b8956a] transition-all"
                  placeholder="Telefon numaranız"
                  disabled={loading}
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-[#1e3a5f] font-medium mb-2">
                  Mesajınız *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white border border-[#b8956a] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b8956a] transition-all resize-none"
                  placeholder="Mesajınızı buraya yazın..."
                  disabled={loading}
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center px-8 py-4 bg-[#1e3a5f] text-[#f5f5f5] font-semibold rounded-lg hover:bg-[#2c4d73] transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="w-5 h-5 mr-2" />
                {loading ? 'Gönderiliyor...' : 'Gönder'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}