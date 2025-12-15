import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { Info, Save, Plus, Trash2 } from 'lucide-react';

interface AboutContent {
  introTitle: string;
  introParagraph1: string;
  introParagraph2: string;
  approachTitle: string;
  approachIntro: string;
  approachPoints: string[];
  approachOutro: string;
  servicesTitle: string;
  servicesIntro: string;
  servicesList: string[];
  servicesOutro: string;
  missionTitle: string;
  missionText: string;
  visionTitle: string;
  visionText: string;
}

export default function AboutManagement() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [formData, setFormData] = useState<AboutContent>({
    introTitle: '',
    introParagraph1: '',
    introParagraph2: '',
    approachTitle: '',
    approachIntro: '',
    approachPoints: [],
    approachOutro: '',
    servicesTitle: '',
    servicesIntro: '',
    servicesList: [],
    servicesOutro: '',
    missionTitle: '',
    missionText: '',
    visionTitle: '',
    visionText: '',
  });

  useEffect(() => {
    loadContent();
  }, []);

  const loadContent = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('site_content')
      .select('content')
      .eq('section', 'about')
      .maybeSingle();

    if (!error && data) {
      setFormData(data.content as AboutContent);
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
        .eq('section', 'about');

      if (error) throw error;

      setMessage('Hakkımızda içeriği başarıyla güncellendi');
      setTimeout(() => setMessage(''), 3000);
    } catch (error: any) {
      setMessage('Hata: ' + error.message);
    }

    setSaving(false);
  };

  const addApproachPoint = () => {
    setFormData({
      ...formData,
      approachPoints: [...formData.approachPoints, ''],
    });
  };

  const updateApproachPoint = (index: number, value: string) => {
    const newPoints = [...formData.approachPoints];
    newPoints[index] = value;
    setFormData({ ...formData, approachPoints: newPoints });
  };

  const removeApproachPoint = (index: number) => {
    const newPoints = formData.approachPoints.filter((_, i) => i !== index);
    setFormData({ ...formData, approachPoints: newPoints });
  };


  if (loading) {
    return <div className="text-center py-8">Yükleniyor...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-2xl font-bold text-[#1e3a5f] flex items-center gap-2">
          <Info className="w-6 h-6" />
          Hakkımızda Yönetimi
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
          <h4 className="text-lg font-semibold text-[#1e3a5f] mb-4">Giriş Bölümü</h4>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
                Başlık
              </label>
              <input
                type="text"
                value={formData.introTitle}
                onChange={(e) => setFormData({ ...formData, introTitle: e.target.value })}
                className="w-full px-4 py-2 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] focus:border-transparent outline-none"
                placeholder="Hakkımızda"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
                Giriş Paragrafı 1
              </label>
              <textarea
                value={formData.introParagraph1}
                onChange={(e) => setFormData({ ...formData, introParagraph1: e.target.value })}
                rows={4}
                className="w-full px-4 py-2 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] focus:border-transparent outline-none resize-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
                Giriş Paragrafı 2
              </label>
              <textarea
                value={formData.introParagraph2}
                onChange={(e) => setFormData({ ...formData, introParagraph2: e.target.value })}
                rows={4}
                className="w-full px-4 py-2 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] focus:border-transparent outline-none resize-none"
              />
            </div>
          </div>
        </div>

        <div className="border-b border-[#e0e0e0] pb-4">
          <h4 className="text-lg font-semibold text-[#1e3a5f] mb-4">Hukuki Yaklaşımımız</h4>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
                Başlık
              </label>
              <input
                type="text"
                value={formData.approachTitle}
                onChange={(e) => setFormData({ ...formData, approachTitle: e.target.value })}
                className="w-full px-4 py-2 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] focus:border-transparent outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
                Giriş Metni
              </label>
              <textarea
                value={formData.approachIntro}
                onChange={(e) => setFormData({ ...formData, approachIntro: e.target.value })}
                rows={3}
                className="w-full px-4 py-2 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] focus:border-transparent outline-none resize-none"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-medium text-[#1e3a5f]">
                  Yaklaşım Noktaları
                </label>
                <button
                  onClick={addApproachPoint}
                  className="flex items-center gap-1 px-3 py-1 bg-[#b8956a] text-[#1e3a5f] rounded-lg hover:bg-[#caa67d] transition-colors text-sm font-medium"
                >
                  <Plus className="w-4 h-4" />
                  Ekle
                </button>
              </div>
              <div className="space-y-2">
                {formData.approachPoints.map((point, index) => (
                  <div key={index} className="flex gap-2">
                    <input
                      type="text"
                      value={point}
                      onChange={(e) => updateApproachPoint(index, e.target.value)}
                      className="flex-1 px-4 py-2 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] focus:border-transparent outline-none"
                    />
                    <button
                      onClick={() => removeApproachPoint(index)}
                      className="px-3 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
                Kapanış Metni
              </label>
              <textarea
                value={formData.approachOutro}
                onChange={(e) => setFormData({ ...formData, approachOutro: e.target.value })}
                rows={3}
                className="w-full px-4 py-2 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] focus:border-transparent outline-none resize-none"
              />
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h4 className="text-lg font-semibold text-[#1e3a5f] mb-4">Misyonumuz</h4>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
                  Başlık
                </label>
                <input
                  type="text"
                  value={formData.missionTitle}
                  onChange={(e) => setFormData({ ...formData, missionTitle: e.target.value })}
                  className="w-full px-4 py-2 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] focus:border-transparent outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
                  İçerik
                </label>
                <textarea
                  value={formData.missionText}
                  onChange={(e) => setFormData({ ...formData, missionText: e.target.value })}
                  rows={6}
                  className="w-full px-4 py-2 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] focus:border-transparent outline-none resize-none"
                />
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-[#1e3a5f] mb-4">Vizyonumuz</h4>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
                  Başlık
                </label>
                <input
                  type="text"
                  value={formData.visionTitle}
                  onChange={(e) => setFormData({ ...formData, visionTitle: e.target.value })}
                  className="w-full px-4 py-2 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] focus:border-transparent outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
                  İçerik
                </label>
                <textarea
                  value={formData.visionText}
                  onChange={(e) => setFormData({ ...formData, visionText: e.target.value })}
                  rows={6}
                  className="w-full px-4 py-2 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] focus:border-transparent outline-none resize-none"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
