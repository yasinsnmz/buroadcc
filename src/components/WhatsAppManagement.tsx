import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { MessageCircle, Save } from 'lucide-react';

interface WhatsAppSettings {
  phoneNumber: string;
  buttonText: string;
  bgColor: string;
  textColor: string;
  hoverBgColor: string;
  hoverTextColor: string;
}

export default function WhatsAppManagement() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [formData, setFormData] = useState<WhatsAppSettings>({
    phoneNumber: '+905335821111',
    buttonText: 'WhatsApp ile İletişim',
    bgColor: '#b8956a',
    textColor: '#1e3a5f',
    hoverBgColor: '#1e3a5f',
    hoverTextColor: '#b8956a',
  });

  useEffect(() => {
    loadContent();
  }, []);

  const loadContent = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('site_content')
      .select('content')
      .eq('section', 'whatsapp')
      .maybeSingle();

    if (!error && data) {
      setFormData(data.content as WhatsAppSettings);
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
        .eq('section', 'whatsapp');

      if (error) throw error;

      setMessage('WhatsApp ayarları başarıyla güncellendi');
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
          <MessageCircle className="w-6 h-6" />
          WhatsApp Butonu Yönetimi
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
            Telefon Numarası
          </label>
          <input
            type="tel"
            value={formData.phoneNumber}
            onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
            className="w-full px-4 py-2 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] focus:border-transparent outline-none"
            placeholder="+90 533 582 11 11"
          />
          <p className="text-xs text-[#3d5f87] mt-1">
            Örnek: +905335821111
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
            Buton Metni
          </label>
          <input
            type="text"
            value={formData.buttonText}
            onChange={(e) => setFormData({ ...formData, buttonText: e.target.value })}
            className="w-full px-4 py-2 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] focus:border-transparent outline-none"
            placeholder="WhatsApp ile İletişim"
          />
        </div>

        <div className="border-t border-[#e0e0e0] pt-4">
          <h4 className="font-semibold text-[#1e3a5f] mb-4">Renk Ayarları</h4>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
                Arka Plan Rengi
              </label>
              <div className="flex gap-2">
                <input
                  type="color"
                  value={formData.bgColor}
                  onChange={(e) => setFormData({ ...formData, bgColor: e.target.value })}
                  className="w-12 h-10 rounded border border-[#b8956a] cursor-pointer"
                />
                <input
                  type="text"
                  value={formData.bgColor}
                  onChange={(e) => setFormData({ ...formData, bgColor: e.target.value })}
                  className="flex-1 px-4 py-2 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] focus:border-transparent outline-none"
                  placeholder="#b8956a"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
                Yazı Rengi
              </label>
              <div className="flex gap-2">
                <input
                  type="color"
                  value={formData.textColor}
                  onChange={(e) => setFormData({ ...formData, textColor: e.target.value })}
                  className="w-12 h-10 rounded border border-[#b8956a] cursor-pointer"
                />
                <input
                  type="text"
                  value={formData.textColor}
                  onChange={(e) => setFormData({ ...formData, textColor: e.target.value })}
                  className="flex-1 px-4 py-2 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] focus:border-transparent outline-none"
                  placeholder="#1e3a5f"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
                Hover Arka Plan Rengi
              </label>
              <div className="flex gap-2">
                <input
                  type="color"
                  value={formData.hoverBgColor}
                  onChange={(e) => setFormData({ ...formData, hoverBgColor: e.target.value })}
                  className="w-12 h-10 rounded border border-[#b8956a] cursor-pointer"
                />
                <input
                  type="text"
                  value={formData.hoverBgColor}
                  onChange={(e) => setFormData({ ...formData, hoverBgColor: e.target.value })}
                  className="flex-1 px-4 py-2 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] focus:border-transparent outline-none"
                  placeholder="#1e3a5f"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
                Hover Yazı Rengi
              </label>
              <div className="flex gap-2">
                <input
                  type="color"
                  value={formData.hoverTextColor}
                  onChange={(e) => setFormData({ ...formData, hoverTextColor: e.target.value })}
                  className="w-12 h-10 rounded border border-[#b8956a] cursor-pointer"
                />
                <input
                  type="text"
                  value={formData.hoverTextColor}
                  onChange={(e) => setFormData({ ...formData, hoverTextColor: e.target.value })}
                  className="flex-1 px-4 py-2 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] focus:border-transparent outline-none"
                  placeholder="#b8956a"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 p-4 bg-[#f8f9fa] rounded-lg">
          <p className="text-sm font-medium text-[#1e3a5f] mb-2">Buton Önizleme:</p>
          <div className="flex justify-center">
            <button
              className="flex items-center gap-3 px-6 py-4 rounded-full shadow-lg transition-all duration-300"
              style={{
                backgroundColor: formData.bgColor,
                color: formData.textColor,
              }}
            >
              <MessageCircle className="w-6 h-6" />
              <span className="font-semibold text-sm">{formData.buttonText}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
