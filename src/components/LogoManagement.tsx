import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { Image, Save, Upload } from 'lucide-react';

interface LogoContent {
  logoUrl: string;
  logoText1: string;
  logoText2: string;
}

export default function LogoManagement() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState('');
  const [formData, setFormData] = useState<LogoContent>({
    logoUrl: '/asdas-removebg-preview.png',
    logoText1: 'GÖKÇE HUKUK',
    logoText2: 'DANIŞMANLIK BÜROSU',
  });

  useEffect(() => {
    loadContent();
  }, []);

  const loadContent = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('site_content')
      .select('content')
      .eq('section', 'logo')
      .maybeSingle();

    if (!error && data) {
      setFormData(data.content as LogoContent);
    }
    setLoading(false);
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setMessage('Hata: Lütfen sadece resim dosyası yükleyin (PNG, JPG, JPEG, WebP)');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setMessage('Hata: Dosya boyutu 5MB\'dan küçük olmalıdır');
      return;
    }

    setUploading(true);
    setMessage('Logo yükleniyor...');

    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `logo-${Date.now()}.${fileExt}`;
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

      setFormData({ ...formData, logoUrl: publicUrl });
      setMessage('Logo başarıyla yüklendi! Şimdi "Kaydet" butonuna tıklayın.');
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
        .eq('section', 'logo');

      if (error) throw error;

      setMessage('Logo başarıyla güncellendi');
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
          <Image className="w-6 h-6" />
          Logo Yönetimi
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
            Logo Resmi Yükle (PNG önerilir - şeffaf arka plan için)
          </label>
          <div className="flex items-center gap-4">
            <label className="flex-1 cursor-pointer">
              <div className="flex items-center justify-center gap-2 px-4 py-3 border-2 border-dashed border-[#b8956a] rounded-lg hover:bg-[#f8f9fa] transition-colors">
                <Upload className="w-5 h-5 text-[#b8956a]" />
                <span className="text-[#1e3a5f] font-medium">
                  {uploading ? 'Yükleniyor...' : 'Dosya Seç'}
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
          <p className="text-xs text-[#3d5f87] mt-1">
            Desteklenen formatlar: PNG, JPG, JPEG, WebP (Max 5MB)
          </p>
        </div>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-[#b8956a] opacity-30"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-[#3d5f87]">veya</span>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
            Logo URL (Harici bağlantı)
          </label>
          <input
            type="text"
            value={formData.logoUrl}
            onChange={(e) => setFormData({ ...formData, logoUrl: e.target.value })}
            className="w-full px-4 py-2 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] focus:border-transparent outline-none"
            placeholder="https://example.com/logo.png"
          />
          <p className="text-xs text-[#3d5f87] mt-1">
            Harici bir URL kullanmak isterseniz buraya girin
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
            Logo Üst Yazı
          </label>
          <input
            type="text"
            value={formData.logoText1}
            onChange={(e) => setFormData({ ...formData, logoText1: e.target.value })}
            className="w-full px-4 py-2 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] focus:border-transparent outline-none"
            placeholder="Örn: GÖKÇE HUKUK"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
            Logo Alt Yazı
          </label>
          <input
            type="text"
            value={formData.logoText2}
            onChange={(e) => setFormData({ ...formData, logoText2: e.target.value })}
            className="w-full px-4 py-2 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] focus:border-transparent outline-none"
            placeholder="Örn: DANIŞMANLIK BÜROSU"
          />
        </div>

        {formData.logoUrl && (
          <div className="mt-4 p-4 bg-[#f8f9fa] rounded-lg">
            <p className="text-sm font-medium text-[#1e3a5f] mb-2">Logo Önizleme:</p>
            <div className="bg-[#1e3a5f] p-4 rounded-lg inline-flex items-center gap-3">
              <img
                src={formData.logoUrl}
                alt="Logo Önizleme"
                className="h-20 w-auto object-contain"
              />
              <div className="flex flex-col">
                <span className="text-xl font-bold text-[#f5f5f5] leading-tight">{formData.logoText1}</span>
                <span className="text-sm text-[#b8956a] font-medium tracking-wide">{formData.logoText2}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
