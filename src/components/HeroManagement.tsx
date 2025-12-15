import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { Home, Save } from 'lucide-react';

interface HeroContent {
  title: string;
  titleHighlight: string;
  description: string;
  buttonPrimary: string;
  buttonSecondary: string;
  phone: string;
}

export default function HeroManagement() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [formData, setFormData] = useState<HeroContent>({
    title: '',
    titleHighlight: '',
    description: '',
    buttonPrimary: '',
    buttonSecondary: '',
    phone: '',
  });

  useEffect(() => {
    loadContent();
  }, []);

  const loadContent = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('site_content')
      .select('content')
      .eq('section', 'hero')
      .maybeSingle();

    if (!error && data) {
      setFormData(data.content as HeroContent);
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
        .eq('section', 'hero');

      if (error) throw error;

      setMessage('Ana sayfa içeriği başarıyla güncellendi');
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
          <Home className="w-6 h-6" />
          Ana Sayfa Yönetimi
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

      <div className="bg-white rounded-lg shadow-lg p-6 space-y-4">
        <div>
          <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
            Başlık (1. Satır)
          </label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="w-full px-4 py-2 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] focus:border-transparent outline-none"
            placeholder="Hukuki Sorunlarınıza"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
            Başlık Vurgusu (2. Satır)
          </label>
          <input
            type="text"
            value={formData.titleHighlight}
            onChange={(e) => setFormData({ ...formData, titleHighlight: e.target.value })}
            className="w-full px-4 py-2 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] focus:border-transparent outline-none"
            placeholder="Güvenilir Çözüm Ortağınız"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
            Açıklama
          </label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            rows={3}
            className="w-full px-4 py-2 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] focus:border-transparent outline-none resize-none"
            placeholder="Yılların deneyimi ve uzmanlığıyla..."
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
              Birinci Buton Metni
            </label>
            <input
              type="text"
              value={formData.buttonPrimary}
              onChange={(e) => setFormData({ ...formData, buttonPrimary: e.target.value })}
              className="w-full px-4 py-2 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] focus:border-transparent outline-none"
              placeholder="Ücretsiz Danışma"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
              İkinci Buton Metni
            </label>
            <input
              type="text"
              value={formData.buttonSecondary}
              onChange={(e) => setFormData({ ...formData, buttonSecondary: e.target.value })}
              className="w-full px-4 py-2 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] focus:border-transparent outline-none"
              placeholder="Hemen Ara"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
            Telefon Numarası
          </label>
          <input
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="w-full px-4 py-2 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] focus:border-transparent outline-none"
            placeholder="+905001234567"
          />
        </div>
      </div>
    </div>
  );
}
