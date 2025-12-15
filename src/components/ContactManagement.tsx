import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { Mail, Save } from 'lucide-react';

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

export default function ContactManagement() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [formData, setFormData] = useState<ContactContent>({
    title: '',
    subtitle: '',
    description: '',
    phone: '',
    email: '',
    address: '',
    whatsappNumber: '',
    whatsappDisplay: '',
    workingHours: '',
    mapEmbedUrl: '',
    formTitle: '',
  });

  useEffect(() => {
    loadContent();
  }, []);

  const loadContent = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('site_content')
      .select('content')
      .eq('section', 'contact')
      .maybeSingle();

    if (!error && data) {
      setFormData(data.content as ContactContent);
    }
    setLoading(false);
  };

  const handleSave = async () => {
    setSaving(true);
    setMessage('');

    try {
      const { error } = await supabase
        .from('site_content')
        .update({ content: formData })
        .eq('section', 'contact');

      if (error) throw error;

      setMessage('İletişim bilgileri başarıyla güncellendi');
      setTimeout(() => setMessage(''), 3000);
    } catch (error: any) {
      setMessage('Hata: ' + error.message);
    }

    setSaving(false);
  };

  if (loading) {
    return <div className="text-center py-8">Yükleniyor...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-2xl font-bold text-[#1e3a5f] flex items-center gap-2">
          <Mail className="w-6 h-6" />
          İletişim Yönetimi
        </h3>
        <button
          onClick={handleSave}
          disabled={saving}
          className="flex items-center gap-2 px-4 py-2 bg-[#b8956a] text-[#1e3a5f] rounded-lg hover:bg-[#caa67d] transition-colors font-semibold disabled:opacity-50"
        >
          <Save className="w-4 h-4" />
          {saving ? 'Kaydediliyor...' : 'Kaydet'}
        </button>
      </div>

      {message && (
        <div className={`p-4 rounded-lg ${
          message.includes('Hata')
            ? 'bg-red-50 border border-red-200 text-red-700'
            : 'bg-green-50 border border-green-200 text-green-700'
        }`}>
          {message}
        </div>
      )}

      <div className="bg-white rounded-lg shadow-lg p-6 space-y-6">
        <div className="border-b border-[#e0e0e0] pb-4">
          <h4 className="text-lg font-semibold text-[#1e3a5f] mb-4">Sayfa Başlıkları</h4>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
                Ana Başlık
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-4 py-2 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] focus:border-transparent outline-none"
                placeholder="İletişim"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
                Alt Başlık
              </label>
              <input
                type="text"
                value={formData.subtitle}
                onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                className="w-full px-4 py-2 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] focus:border-transparent outline-none"
                placeholder="Hukuki Danışmanlık İçin Bize Ulaşın"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
                Açıklama
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={2}
                className="w-full px-4 py-2 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] focus:border-transparent outline-none resize-none"
                placeholder="Sorularınız için bize ulaşın..."
              />
            </div>
          </div>
        </div>

        <div className="border-b border-[#e0e0e0] pb-4">
          <h4 className="text-lg font-semibold text-[#1e3a5f] mb-4">İletişim Bilgileri</h4>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
                Telefon
              </label>
              <input
                type="text"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-2 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] focus:border-transparent outline-none"
                placeholder="+90 (500) 123 45 67"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
                E-posta
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-2 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] focus:border-transparent outline-none"
                placeholder="info@avukat.com"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
                Adres
              </label>
              <textarea
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                rows={2}
                className="w-full px-4 py-2 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] focus:border-transparent outline-none resize-none"
                placeholder="Örnek Mahallesi, Hukuk Sokak No:123, İstanbul"
              />
            </div>
          </div>
        </div>

        <div className="border-b border-[#e0e0e0] pb-4">
          <h4 className="text-lg font-semibold text-[#1e3a5f] mb-4">WhatsApp Bilgileri</h4>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
                WhatsApp Numarası (Uluslararası Format)
              </label>
              <input
                type="text"
                value={formData.whatsappNumber}
                onChange={(e) => setFormData({ ...formData, whatsappNumber: e.target.value })}
                className="w-full px-4 py-2 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] focus:border-transparent outline-none"
                placeholder="+905001234567"
              />
              <p className="text-xs text-[#3d5f87] mt-1">
                Ülke kodu ile başlamalı, boşluk ve parantez olmadan (örn: +905001234567)
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
                WhatsApp Görünen Numara
              </label>
              <input
                type="text"
                value={formData.whatsappDisplay}
                onChange={(e) => setFormData({ ...formData, whatsappDisplay: e.target.value })}
                className="w-full px-4 py-2 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] focus:border-transparent outline-none"
                placeholder="+90 (500) 123 45 67"
              />
              <p className="text-xs text-[#3d5f87] mt-1">
                Ekranda görünecek format
              </p>
            </div>
          </div>
        </div>

        <div className="border-b border-[#e0e0e0] pb-4">
          <h4 className="text-lg font-semibold text-[#1e3a5f] mb-4">Çalışma Saatleri</h4>

          <div>
            <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
              Çalışma Saatleri (HTML formatında)
            </label>
            <textarea
              value={formData.workingHours}
              onChange={(e) => setFormData({ ...formData, workingHours: e.target.value })}
              rows={3}
              className="w-full px-4 py-2 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] focus:border-transparent outline-none resize-none"
              placeholder="Pazartesi - Cuma: 09:00 - 18:00<br />Cumartesi: 10:00 - 14:00"
            />
            <p className="text-xs text-[#3d5f87] mt-1">
              Satır atlamak için &lt;br /&gt; kullanın
            </p>
          </div>
        </div>

        <div className="border-b border-[#e0e0e0] pb-4">
          <h4 className="text-lg font-semibold text-[#1e3a5f] mb-4">Harita</h4>

          <div>
            <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
              Google Maps Embed URL
            </label>
            <textarea
              value={formData.mapEmbedUrl}
              onChange={(e) => setFormData({ ...formData, mapEmbedUrl: e.target.value })}
              rows={3}
              className="w-full px-4 py-2 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] focus:border-transparent outline-none resize-none"
              placeholder="https://www.google.com/maps/embed?pb=..."
            />
            <p className="text-xs text-[#3d5f87] mt-1">
              Google Maps'te konumunuzu bulun, "Paylaş" &gt; "Haritayı göm" &gt; URL'yi buraya yapıştırın
            </p>
          </div>
        </div>

        <div>
          <h4 className="text-lg font-semibold text-[#1e3a5f] mb-4">İletişim Formu</h4>

          <div>
            <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
              Form Başlığı
            </label>
            <input
              type="text"
              value={formData.formTitle}
              onChange={(e) => setFormData({ ...formData, formTitle: e.target.value })}
              className="w-full px-4 py-2 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] focus:border-transparent outline-none"
              placeholder="Mesaj Gönderin"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
