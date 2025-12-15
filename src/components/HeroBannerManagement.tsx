import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { Image, Save, Plus, Trash2, Upload } from 'lucide-react';

interface MenuItem {
  id: string;
  label: string;
}

interface HeroBannerContent {
  backgroundImage: string;
  overlayColor: string;
  menuItems: MenuItem[];
  primaryColor: string;
  accentColor: string;
  textColor: string;
  height: string;
  mobileHeight: string;
  showLogo?: boolean;
  showTitle?: boolean;
  showSubtitle?: boolean;
  title?: string;
  subtitle?: string;
}

export default function HeroBannerManagement() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState('');
  const [formData, setFormData] = useState<HeroBannerContent>({
    backgroundImage: 'https://www.duvargiydir.com/media/catalog/product/b/o/boff0058-ofis-duvar-kagidi-dekorasyon-hukuk-burosu.jpg',
    overlayColor: 'rgba(30, 58, 95, 0.75)',
    menuItems: [
      { id: 'home', label: 'Ana Sayfa' },
      { id: 'about', label: 'Hakkımızda' },
      { id: 'services', label: 'Hizmetler' },
      { id: 'team', label: 'Kadromuz' },
      { id: 'blog', label: 'Hukuki Kaynak' },
      { id: 'contact', label: 'İletişim' },
    ],
    primaryColor: '#1e3a5f',
    accentColor: '#b8956a',
    textColor: '#ffffff',
    height: '600px',
    mobileHeight: '400px',
    showLogo: true,
    showTitle: true,
    showSubtitle: true,
    title: 'Gökçe Hukuk Danışmanlık',
    subtitle: 'Profesyonel Hukuki Danışmanlık Hizmetleri',
  });

  useEffect(() => {
    loadContent();
  }, []);

  const loadContent = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('site_content')
      .select('content')
      .eq('section', 'hero_banner')
      .maybeSingle();

    if (!error && data) {
      setFormData(data.content as HeroBannerContent);
    }
    setLoading(false);
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setMessage('Hata: Lütfen sadece resim dosyası yükleyin');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setMessage('Hata: Dosya boyutu 5MB\'dan küçük olmalıdır');
      return;
    }

    setUploading(true);
    setMessage('Görsel yükleniyor...');

    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `hero-banner-${Date.now()}.${fileExt}`;
      const filePath = `${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('logos')
        .upload(filePath, file, {
          cacheControl: '3600',
          upsert: false
        });

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('logos')
        .getPublicUrl(filePath);

      setFormData({ ...formData, backgroundImage: publicUrl });
      setMessage('Görsel başarıyla yüklendi! Şimdi "Kaydet" butonuna tıklayın.');
    } catch (error: any) {
      setMessage('Hata: ' + error.message);
    }

    setUploading(false);
  };

  const handleSave = async () => {
    setSaving(true);
    setMessage('');

    try {
      const { error } = await supabase
        .from('site_content')
        .update({ content: formData })
        .eq('section', 'hero_banner');

      if (error) throw error;

      setMessage('Hero banner başarıyla güncellendi');
      setTimeout(() => setMessage(''), 3000);
    } catch (error: any) {
      setMessage('Hata: ' + error.message);
    }

    setSaving(false);
  };

  const addMenuItem = () => {
    setFormData({
      ...formData,
      menuItems: [...formData.menuItems, { id: '', label: '' }],
    });
  };

  const removeMenuItem = (index: number) => {
    const newItems = formData.menuItems.filter((_, i) => i !== index);
    setFormData({ ...formData, menuItems: newItems });
  };

  const updateMenuItem = (index: number, field: 'id' | 'label', value: string) => {
    const newItems = [...formData.menuItems];
    newItems[index][field] = value;
    setFormData({ ...formData, menuItems: newItems });
  };

  if (loading) {
    return <div className="text-center py-8">Yükleniyor...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-2xl font-bold text-[#1e3a5f] flex items-center gap-2">
          <Image className="w-6 h-6" />
          Hero Banner Yönetimi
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
        <div>
          <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
            Arka Plan Görseli Yükle
          </label>
          <div className="flex items-center gap-4 mb-4">
            <label className="flex-1 cursor-pointer">
              <div className="flex items-center justify-center gap-2 px-4 py-3 border-2 border-dashed border-[#b8956a] rounded-lg hover:bg-[#f8f9fa] transition-colors">
                <Upload className="w-5 h-5 text-[#b8956a]" />
                <span className="text-[#1e3a5f] font-medium">
                  {uploading ? 'Yükleniyor...' : 'Görsel Seç'}
                </span>
              </div>
              <input
                type="file"
                accept="image/png,image/jpeg,image/jpg,image/webp"
                onChange={handleFileUpload}
                disabled={uploading}
                className="hidden"
              />
            </label>
          </div>
          <p className="text-xs text-[#3d5f87] mb-4">
            Desteklenen formatlar: PNG, JPG, JPEG, WebP (Max 5MB)
          </p>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#b8956a] opacity-30"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-[#3d5f87]">veya</span>
            </div>
          </div>

          <div className="mt-4">
            <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
              Görsel URL (Harici bağlantı)
            </label>
            <input
              type="text"
              value={formData.backgroundImage}
              onChange={(e) => setFormData({ ...formData, backgroundImage: e.target.value })}
              className="w-full px-4 py-2 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] focus:border-transparent outline-none"
              placeholder="https://example.com/image.jpg"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
              Masaüstü Yükseklik
            </label>
            <input
              type="text"
              value={formData.height}
              onChange={(e) => setFormData({ ...formData, height: e.target.value })}
              className="w-full px-4 py-2 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] focus:border-transparent outline-none"
              placeholder="600px"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
              Mobil Yükseklik
            </label>
            <input
              type="text"
              value={formData.mobileHeight}
              onChange={(e) => setFormData({ ...formData, mobileHeight: e.target.value })}
              className="w-full px-4 py-2 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] focus:border-transparent outline-none"
              placeholder="400px"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
              Ana Renk
            </label>
            <input
              type="color"
              value={formData.primaryColor}
              onChange={(e) => setFormData({ ...formData, primaryColor: e.target.value })}
              className="w-full h-10 rounded-lg border border-[#b8956a] cursor-pointer"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
              Vurgu Rengi
            </label>
            <input
              type="color"
              value={formData.accentColor}
              onChange={(e) => setFormData({ ...formData, accentColor: e.target.value })}
              className="w-full h-10 rounded-lg border border-[#b8956a] cursor-pointer"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
              Yazı Rengi
            </label>
            <input
              type="color"
              value={formData.textColor}
              onChange={(e) => setFormData({ ...formData, textColor: e.target.value })}
              className="w-full h-10 rounded-lg border border-[#b8956a] cursor-pointer"
            />
          </div>
        </div>

        <div className="border-t border-[#e0e0e0] pt-6 mt-6">
          <h4 className="text-lg font-semibold text-[#1e3a5f] mb-4">Logo ve Metin Görünürlüğü</h4>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-[#1e3a5f]">
                Logo Göster
              </label>
              <button
                onClick={() => setFormData({ ...formData, showLogo: !formData.showLogo })}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  formData.showLogo !== false ? 'bg-[#b8956a]' : 'bg-gray-300'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    formData.showLogo !== false ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-[#1e3a5f]">
                Başlık Göster
              </label>
              <button
                onClick={() => setFormData({ ...formData, showTitle: !formData.showTitle })}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  formData.showTitle !== false ? 'bg-[#b8956a]' : 'bg-gray-300'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    formData.showTitle !== false ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            {formData.showTitle !== false && (
              <div>
                <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
                  Başlık Metni
                </label>
                <input
                  type="text"
                  value={formData.title || ''}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-4 py-2 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] focus:border-transparent outline-none"
                  placeholder="Gökçe Hukuk Danışmanlık"
                />
              </div>
            )}

            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-[#1e3a5f]">
                Alt Başlık Göster
              </label>
              <button
                onClick={() => setFormData({ ...formData, showSubtitle: !formData.showSubtitle })}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  formData.showSubtitle !== false ? 'bg-[#b8956a]' : 'bg-gray-300'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    formData.showSubtitle !== false ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            {formData.showSubtitle !== false && (
              <div>
                <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
                  Alt Başlık Metni
                </label>
                <input
                  type="text"
                  value={formData.subtitle || ''}
                  onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                  className="w-full px-4 py-2 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] focus:border-transparent outline-none"
                  placeholder="Profesyonel Hukuki Danışmanlık Hizmetleri"
                />
              </div>
            )}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
            Overlay Rengi (RGBA)
          </label>
          <input
            type="text"
            value={formData.overlayColor}
            onChange={(e) => setFormData({ ...formData, overlayColor: e.target.value })}
            className="w-full px-4 py-2 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] focus:border-transparent outline-none"
            placeholder="rgba(30, 58, 95, 0.75)"
          />
          <p className="text-xs text-[#3d5f87] mt-1">
            Örnek: rgba(30, 58, 95, 0.75) - Son değer saydamlık (0-1)
          </p>
        </div>

        <div>
          <div className="flex items-center justify-between mb-4">
            <label className="block text-sm font-medium text-[#1e3a5f]">
              Menü Öğeleri
            </label>
            <button
              onClick={addMenuItem}
              className="flex items-center gap-1 px-3 py-1 bg-[#b8956a] text-[#1e3a5f] rounded-lg hover:bg-[#caa67d] transition-colors text-sm font-medium"
            >
              <Plus className="w-4 h-4" />
              Ekle
            </button>
          </div>

          <div className="space-y-3">
            {formData.menuItems.map((item, index) => (
              <div key={index} className="flex gap-2 items-start">
                <input
                  type="text"
                  value={item.id}
                  onChange={(e) => updateMenuItem(index, 'id', e.target.value)}
                  className="flex-1 px-3 py-2 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] focus:border-transparent outline-none text-sm"
                  placeholder="ID (örn: home)"
                />
                <input
                  type="text"
                  value={item.label}
                  onChange={(e) => updateMenuItem(index, 'label', e.target.value)}
                  className="flex-1 px-3 py-2 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] focus:border-transparent outline-none text-sm"
                  placeholder="Etiket (örn: Anasayfa)"
                />
                <button
                  onClick={() => removeMenuItem(index)}
                  className="px-3 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 p-4 bg-[#f8f9fa] rounded-lg">
          <p className="text-sm font-medium text-[#1e3a5f] mb-2">Önizleme:</p>
          <div
            className="relative h-40 rounded-lg overflow-hidden"
            style={{
              backgroundImage: `url(${formData.backgroundImage})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            <div
              className="absolute inset-0"
              style={{ background: formData.overlayColor }}
            />
            <div className="relative h-full flex items-center justify-center">
              <p className="text-2xl font-bold" style={{ color: formData.textColor }}>
                Gökçe Hukuk Danışmanlık
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
