import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { Anchor, Save, Plus, Trash2 } from 'lucide-react';

interface Link {
  label: string;
  url: string;
}

interface SocialLink {
  platform: string;
  url: string;
}

interface FooterContent {
  companyTitle: string;
  companyDescription: string;
  quickLinks: Link[];
  legalLinks: Link[];
  socialLinks: SocialLink[];
  copyrightText: string;
}

export default function FooterManagement() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [formData, setFormData] = useState<FooterContent>({
    companyTitle: '',
    companyDescription: '',
    quickLinks: [],
    legalLinks: [],
    socialLinks: [],
    copyrightText: '',
  });

  useEffect(() => {
    loadContent();
  }, []);

  const loadContent = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('site_content')
      .select('content')
      .eq('section', 'footer')
      .maybeSingle();

    if (!error && data) {
      setFormData(data.content as FooterContent);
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
        .eq('section', 'footer');

      if (error) throw error;

      setMessage('Footer başarıyla güncellendi');
      setTimeout(() => setMessage(''), 3000);
    } catch (error: any) {
      setMessage('Hata: ' + error.message);
    }

    setSaving(false);
  };

  const addQuickLink = () => {
    setFormData({
      ...formData,
      quickLinks: [...formData.quickLinks, { label: '', url: '' }],
    });
  };

  const updateQuickLink = (index: number, field: 'label' | 'url', value: string) => {
    const newLinks = [...formData.quickLinks];
    newLinks[index][field] = value;
    setFormData({ ...formData, quickLinks: newLinks });
  };

  const removeQuickLink = (index: number) => {
    const newLinks = formData.quickLinks.filter((_, i) => i !== index);
    setFormData({ ...formData, quickLinks: newLinks });
  };

  const addLegalLink = () => {
    setFormData({
      ...formData,
      legalLinks: [...formData.legalLinks, { label: '', url: '' }],
    });
  };

  const updateLegalLink = (index: number, field: 'label' | 'url', value: string) => {
    const newLinks = [...formData.legalLinks];
    newLinks[index][field] = value;
    setFormData({ ...formData, legalLinks: newLinks });
  };

  const removeLegalLink = (index: number) => {
    const newLinks = formData.legalLinks.filter((_, i) => i !== index);
    setFormData({ ...formData, legalLinks: newLinks });
  };

  const addSocialLink = () => {
    setFormData({
      ...formData,
      socialLinks: [...formData.socialLinks, { platform: '', url: '' }],
    });
  };

  const updateSocialLink = (index: number, field: 'platform' | 'url', value: string) => {
    const newLinks = [...formData.socialLinks];
    newLinks[index][field] = value;
    setFormData({ ...formData, socialLinks: newLinks });
  };

  const removeSocialLink = (index: number) => {
    const newLinks = formData.socialLinks.filter((_, i) => i !== index);
    setFormData({ ...formData, socialLinks: newLinks });
  };

  if (loading) {
    return <div className="text-center py-8">Yükleniyor...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-2xl font-bold text-[#1e3a5f] flex items-center gap-2">
          <Anchor className="w-6 h-6" />
          Footer Yönetimi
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
          <h4 className="text-lg font-semibold text-[#1e3a5f] mb-4">Şirket Bilgileri</h4>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
                Şirket Başlığı
              </label>
              <input
                type="text"
                value={formData.companyTitle}
                onChange={(e) => setFormData({ ...formData, companyTitle: e.target.value })}
                className="w-full px-4 py-2 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] focus:border-transparent outline-none"
                placeholder="Av. Adınız Soyadınız"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
                Açıklama
              </label>
              <textarea
                value={formData.companyDescription}
                onChange={(e) => setFormData({ ...formData, companyDescription: e.target.value })}
                rows={3}
                className="w-full px-4 py-2 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] focus:border-transparent outline-none resize-none"
                placeholder="Hukuki haklarınızı korumak ve adalete ulaşmanız için..."
              />
            </div>
          </div>
        </div>

        <div className="border-b border-[#e0e0e0] pb-4">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-lg font-semibold text-[#1e3a5f]">Hızlı Bağlantılar</h4>
            <button
              onClick={addQuickLink}
              className="flex items-center gap-1 px-3 py-1 bg-[#b8956a] text-[#1e3a5f] rounded-lg hover:bg-[#caa67d] transition-colors text-sm font-medium"
            >
              <Plus className="w-4 h-4" />
              Ekle
            </button>
          </div>

          <div className="space-y-3">
            {formData.quickLinks.map((link, index) => (
              <div key={index} className="flex gap-2">
                <input
                  type="text"
                  value={link.label}
                  onChange={(e) => updateQuickLink(index, 'label', e.target.value)}
                  className="flex-1 px-3 py-2 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] focus:border-transparent outline-none text-sm"
                  placeholder="Etiket (örn: Ana Sayfa)"
                />
                <input
                  type="text"
                  value={link.url}
                  onChange={(e) => updateQuickLink(index, 'url', e.target.value)}
                  className="flex-1 px-3 py-2 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] focus:border-transparent outline-none text-sm"
                  placeholder="URL (örn: #home)"
                />
                <button
                  onClick={() => removeQuickLink(index)}
                  className="px-3 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="border-b border-[#e0e0e0] pb-4">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-lg font-semibold text-[#1e3a5f]">Yasal Bağlantılar</h4>
            <button
              onClick={addLegalLink}
              className="flex items-center gap-1 px-3 py-1 bg-[#b8956a] text-[#1e3a5f] rounded-lg hover:bg-[#caa67d] transition-colors text-sm font-medium"
            >
              <Plus className="w-4 h-4" />
              Ekle
            </button>
          </div>

          <div className="space-y-3">
            {formData.legalLinks.map((link, index) => (
              <div key={index} className="flex gap-2">
                <input
                  type="text"
                  value={link.label}
                  onChange={(e) => updateLegalLink(index, 'label', e.target.value)}
                  className="flex-1 px-3 py-2 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] focus:border-transparent outline-none text-sm"
                  placeholder="Etiket (örn: Gizlilik Politikası)"
                />
                <input
                  type="text"
                  value={link.url}
                  onChange={(e) => updateLegalLink(index, 'url', e.target.value)}
                  className="flex-1 px-3 py-2 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] focus:border-transparent outline-none text-sm"
                  placeholder="URL (örn: #privacy)"
                />
                <button
                  onClick={() => removeLegalLink(index)}
                  className="px-3 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="border-b border-[#e0e0e0] pb-4">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-lg font-semibold text-[#1e3a5f]">Sosyal Medya Bağlantıları</h4>
            <button
              onClick={addSocialLink}
              className="flex items-center gap-1 px-3 py-1 bg-[#b8956a] text-[#1e3a5f] rounded-lg hover:bg-[#caa67d] transition-colors text-sm font-medium"
            >
              <Plus className="w-4 h-4" />
              Ekle
            </button>
          </div>

          <div className="space-y-3">
            {formData.socialLinks.map((link, index) => (
              <div key={index} className="flex gap-2">
                <select
                  value={link.platform}
                  onChange={(e) => updateSocialLink(index, 'platform', e.target.value)}
                  className="flex-1 px-3 py-2 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] focus:border-transparent outline-none text-sm"
                >
                  <option value="">Platform Seçin</option>
                  <option value="facebook">Facebook</option>
                  <option value="twitter">Twitter</option>
                  <option value="linkedin">LinkedIn</option>
                  <option value="instagram">Instagram</option>
                  <option value="youtube">YouTube</option>
                </select>
                <input
                  type="url"
                  value={link.url}
                  onChange={(e) => updateSocialLink(index, 'url', e.target.value)}
                  className="flex-1 px-3 py-2 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] focus:border-transparent outline-none text-sm"
                  placeholder="URL (örn: https://facebook.com/...)"
                />
                <button
                  onClick={() => removeSocialLink(index)}
                  className="px-3 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
            Copyright Metni
          </label>
          <input
            type="text"
            value={formData.copyrightText}
            onChange={(e) => setFormData({ ...formData, copyrightText: e.target.value })}
            className="w-full px-4 py-2 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] focus:border-transparent outline-none"
            placeholder="© 2025 Av. Adınız Soyadınız. Tüm hakları saklıdır."
          />
        </div>
      </div>
    </div>
  );
}
