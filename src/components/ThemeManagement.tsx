import { useState, useEffect } from 'react';
import { useTheme, ThemeColors } from '../contexts/ThemeContext';
import { Save, RotateCcw, Palette } from 'lucide-react';

const colorPresets = [
  { name: 'Lacivert & Altın', colors: { primary: '#1e3a5f', secondary: '#b8956a' } },
  { name: 'Klasik Mavi', colors: { primary: '#1e40af', secondary: '#3b82f6' } },
  { name: 'Yeşil & Turuncu', colors: { primary: '#065f46', secondary: '#f59e0b' } },
  { name: 'Bordo & Bej', colors: { primary: '#7c2d12', secondary: '#d4a574' } },
  { name: 'Gri & Kırmızı', colors: { primary: '#374151', secondary: '#dc2626' } },
  { name: 'Koyu Yeşil & Sarı', colors: { primary: '#14532d', secondary: '#eab308' } },
];

interface ColorInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
}

function ColorInput({ label, value, onChange }: ColorInputProps) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-medium text-gray-700">{label}</label>
      <div className="flex gap-3 items-center">
        <input
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-16 h-10 rounded border-2 border-gray-300 cursor-pointer"
        />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          placeholder="#000000"
        />
      </div>
    </div>
  );
}

export default function ThemeManagement() {
  const { theme, updateTheme, resetTheme, isLoading } = useTheme();
  const [localTheme, setLocalTheme] = useState<ThemeColors>(theme);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!isLoading) {
      setLocalTheme(theme);
    }
  }, [theme, isLoading]);

  const handleColorChange = (category: keyof ThemeColors, key: string, value: string) => {
    setLocalTheme((prev) => ({
      ...prev,
      [category]: {
        ...prev[category],
        [key]: value,
      },
    }));
  };

  const applyPreset = (preset: typeof colorPresets[0]) => {
    setLocalTheme((prev) => ({
      ...prev,
      text: {
        ...prev.text,
        heading: preset.colors.primary,
        subheading: preset.colors.primary,
        link: preset.colors.secondary,
        linkHover: preset.colors.secondary,
      },
      background: {
        ...prev.background,
        hero: preset.colors.primary,
        footer: preset.colors.primary,
      },
      button: {
        ...prev.button,
        primary: preset.colors.secondary,
        primaryHover: preset.colors.primary,
        secondary: preset.colors.primary,
        secondaryHover: preset.colors.secondary,
        outline: preset.colors.secondary,
        outlineHover: preset.colors.primary,
      },
      navigation: {
        ...prev.navigation,
        background: preset.colors.primary,
        textHover: preset.colors.secondary,
        active: preset.colors.secondary,
      },
      ui: {
        ...prev.ui,
        inputFocus: preset.colors.secondary,
      },
    }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    setMessage('');
    try {
      await updateTheme(localTheme);
      setMessage('Tema başarıyla kaydedildi!');
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('Hata: Tema kaydedilemedi');
      console.error(error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleReset = async () => {
    if (confirm('Tüm renk ayarlarını varsayılan değerlere sıfırlamak istediğinizden emin misiniz?')) {
      setIsSaving(true);
      try {
        await resetTheme();
        setMessage('Tema varsayılan ayarlara sıfırlandı!');
        setTimeout(() => setMessage(''), 3000);
      } catch (error) {
        setMessage('Hata: Tema sıfırlanamadı');
        console.error(error);
      } finally {
        setIsSaving(false);
      }
    }
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-8 text-center">
        <p className="text-gray-600">Tema ayarları yükleniyor...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Palette className="w-8 h-8 text-gray-700" />
          <h2 className="text-3xl font-bold text-gray-800">
            Tema ve Renk Yönetimi
          </h2>
        </div>
        <div className="flex gap-3">
          <button
            onClick={handleReset}
            disabled={isSaving}
            className="flex items-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors disabled:opacity-50"
          >
            <RotateCcw className="w-4 h-4" />
            Sıfırla
          </button>
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            {isSaving ? 'Kaydediliyor...' : 'Kaydet'}
          </button>
        </div>
      </div>

      {message && (
        <div className={`p-4 rounded-lg ${message.includes('Hata') ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
          {message}
        </div>
      )}

      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-xl font-semibold mb-4 text-gray-800">
          Hazır Renk Paletleri
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {colorPresets.map((preset) => (
            <button
              key={preset.name}
              onClick={() => applyPreset(preset)}
              className="p-4 border-2 border-gray-300 rounded-lg hover:border-blue-500 transition-colors"
            >
              <div className="flex gap-2 mb-2">
                <div
                  className="w-8 h-8 rounded"
                  style={{ backgroundColor: preset.colors.primary }}
                />
                <div
                  className="w-8 h-8 rounded"
                  style={{ backgroundColor: preset.colors.secondary }}
                />
              </div>
              <p className="text-sm font-medium text-gray-700">{preset.name}</p>
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-xl font-semibold mb-6 text-gray-800">
          Metin Renkleri
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <ColorInput
            label="Ana Başlık"
            value={localTheme.text.heading}
            onChange={(v) => handleColorChange('text', 'heading', v)}
          />
          <ColorInput
            label="Alt Başlık"
            value={localTheme.text.subheading}
            onChange={(v) => handleColorChange('text', 'subheading', v)}
          />
          <ColorInput
            label="Paragraf"
            value={localTheme.text.paragraph}
            onChange={(v) => handleColorChange('text', 'paragraph', v)}
          />
          <ColorInput
            label="Açık Metin"
            value={localTheme.text.light}
            onChange={(v) => handleColorChange('text', 'light', v)}
          />
          <ColorInput
            label="Gri Metin"
            value={localTheme.text.gray}
            onChange={(v) => handleColorChange('text', 'gray', v)}
          />
          <ColorInput
            label="Link"
            value={localTheme.text.link}
            onChange={(v) => handleColorChange('text', 'link', v)}
          />
          <ColorInput
            label="Link Hover"
            value={localTheme.text.linkHover}
            onChange={(v) => handleColorChange('text', 'linkHover', v)}
          />
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-xl font-semibold mb-6 text-gray-800">
          Arka Plan Renkleri
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <ColorInput
            label="Sayfa Arka Planı"
            value={localTheme.background.page}
            onChange={(v) => handleColorChange('background', 'page', v)}
          />
          <ColorInput
            label="Section Arka Planı"
            value={localTheme.background.section}
            onChange={(v) => handleColorChange('background', 'section', v)}
          />
          <ColorInput
            label="Alternatif Section"
            value={localTheme.background.sectionAlt}
            onChange={(v) => handleColorChange('background', 'sectionAlt', v)}
          />
          <ColorInput
            label="Hero Arka Planı"
            value={localTheme.background.hero}
            onChange={(v) => handleColorChange('background', 'hero', v)}
          />
          <ColorInput
            label="Footer Arka Planı"
            value={localTheme.background.footer}
            onChange={(v) => handleColorChange('background', 'footer', v)}
          />
          <ColorInput
            label="Kart Arka Planı"
            value={localTheme.background.card}
            onChange={(v) => handleColorChange('background', 'card', v)}
          />
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-xl font-semibold mb-6 text-gray-800">
          Buton Renkleri
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <ColorInput
            label="Birincil Buton"
            value={localTheme.button.primary}
            onChange={(v) => handleColorChange('button', 'primary', v)}
          />
          <ColorInput
            label="Birincil Hover"
            value={localTheme.button.primaryHover}
            onChange={(v) => handleColorChange('button', 'primaryHover', v)}
          />
          <ColorInput
            label="Birincil Metin"
            value={localTheme.button.primaryText}
            onChange={(v) => handleColorChange('button', 'primaryText', v)}
          />
          <ColorInput
            label="İkincil Buton"
            value={localTheme.button.secondary}
            onChange={(v) => handleColorChange('button', 'secondary', v)}
          />
          <ColorInput
            label="İkincil Hover"
            value={localTheme.button.secondaryHover}
            onChange={(v) => handleColorChange('button', 'secondaryHover', v)}
          />
          <ColorInput
            label="İkincil Metin"
            value={localTheme.button.secondaryText}
            onChange={(v) => handleColorChange('button', 'secondaryText', v)}
          />
          <ColorInput
            label="Outline Buton"
            value={localTheme.button.outline}
            onChange={(v) => handleColorChange('button', 'outline', v)}
          />
          <ColorInput
            label="Outline Hover"
            value={localTheme.button.outlineHover}
            onChange={(v) => handleColorChange('button', 'outlineHover', v)}
          />
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-xl font-semibold mb-6 text-gray-800">
          Navigasyon Renkleri
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <ColorInput
            label="Navigasyon Arka Planı"
            value={localTheme.navigation.background}
            onChange={(v) => handleColorChange('navigation', 'background', v)}
          />
          <ColorInput
            label="Navigasyon Metin"
            value={localTheme.navigation.text}
            onChange={(v) => handleColorChange('navigation', 'text', v)}
          />
          <ColorInput
            label="Metin Hover"
            value={localTheme.navigation.textHover}
            onChange={(v) => handleColorChange('navigation', 'textHover', v)}
          />
          <ColorInput
            label="Aktif Link"
            value={localTheme.navigation.active}
            onChange={(v) => handleColorChange('navigation', 'active', v)}
          />
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-xl font-semibold mb-6 text-gray-800">
          UI Element Renkleri
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <ColorInput
            label="Border"
            value={localTheme.ui.border}
            onChange={(v) => handleColorChange('ui', 'border', v)}
          />
          <ColorInput
            label="Koyu Border"
            value={localTheme.ui.borderDark}
            onChange={(v) => handleColorChange('ui', 'borderDark', v)}
          />
          <ColorInput
            label="Input Arka Plan"
            value={localTheme.ui.input}
            onChange={(v) => handleColorChange('ui', 'input', v)}
          />
          <ColorInput
            label="Input Border"
            value={localTheme.ui.inputBorder}
            onChange={(v) => handleColorChange('ui', 'inputBorder', v)}
          />
          <ColorInput
            label="Input Focus"
            value={localTheme.ui.inputFocus}
            onChange={(v) => handleColorChange('ui', 'inputFocus', v)}
          />
        </div>
      </div>
    </div>
  );
}
