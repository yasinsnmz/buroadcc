import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { supabase, SiteContent } from '../lib/supabase';
import { LogOut, Save, Home, Info, Briefcase, Mail, Users, BookOpen, Image, MessageCircle, Layout, Anchor, FileText, Award } from 'lucide-react';
import HeroManagement from './HeroManagement';
import AboutManagement from './AboutManagement';
import ServicesManagement from './ServicesManagement';
import TeamManagement from './TeamManagement';
import LegalResourcesManagement from './LegalResourcesManagement';
import LogoManagement from './LogoManagement';
import WhatsAppManagement from './WhatsAppManagement';
import HeroBannerManagement from './HeroBannerManagement';
import FooterManagement from './FooterManagement';
import ContactManagement from './ContactManagement';
import SliderManagement from './SliderManagement';
import LegalPagesManagement from './LegalPagesManagement';
import ReferencesManagement from './ReferencesManagement';
type ContentSection = 'hero' | 'about' | 'services' | 'team' | 'legal' | 'logo' | 'whatsapp' | 'hero_banner' | 'footer' | 'contact' | 'slider' | 'legal_pages' | 'references';

const sectionIcons: Record<ContentSection, any> = {
  hero: Home,
  about: Info,
  services: Briefcase,
  team: Users,
  legal: BookOpen,
  logo: Image,
  whatsapp: MessageCircle,
  hero_banner: Layout,
  footer: Anchor,
  contact: Mail,
  slider: Image,
  legal_pages: FileText,
  references: Award,
};

const sectionNames: Record<ContentSection, string> = {
  hero: 'Ana Sayfa',
  about: 'Hakkımızda',
  services: 'Hizmetler',
  team: 'Kadromuz',
  legal: 'Hukuki Kaynak',
  logo: 'Logo',
  whatsapp: 'WhatsApp',
  hero_banner: 'Hero Banner',
  footer: 'Footer',
  contact: 'İletişim',
  slider: 'Ana Sayfa Slider',
  legal_pages: 'Yasal Sayfalar',
  references: 'Referanslar',
};

export default function AdminPanel() {
  const { signOut } = useAuth();
  const [contents, setContents] = useState<SiteContent[]>([]);
  const [selectedSection, setSelectedSection] = useState<ContentSection>('hero');
  const [editedContent, setEditedContent] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  const handleBackToSite = () => {
    window.location.hash = '';
    window.location.reload();
  };

  useEffect(() => {
    loadContent();
  }, []);

  useEffect(() => {
    const content = contents.find(c => c.section === selectedSection);
    if (content) {
      setEditedContent(JSON.stringify(content.content, null, 2));
    }
  }, [selectedSection, contents]);

  const loadContent = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('site_content')
      .select('*')
      .order('section');

    if (!error && data) {
      setContents(data);
    }
    setLoading(false);
  };

  const handleSave = async () => {
    setSaving(true);
    setMessage('');

    try {
      const parsedContent = JSON.parse(editedContent);

      const { error } = await supabase
        .from('site_content')
        .update({ content: parsedContent })
        .eq('section', selectedSection);

      if (error) throw error;

      setMessage('İçerik başarıyla kaydedildi!');
      await loadContent();

      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('Hata: Geçersiz JSON formatı veya kayıt hatası');
    }

    setSaving(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f8f9fa] flex items-center justify-center">
        <div className="text-[#1e3a5f] text-xl">Yükleniyor...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8f9fa]">
      <header className="bg-[#1e3a5f] text-[#f5f5f5] shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold">İçerik Yönetim Paneli</h1>
          <div className="flex items-center gap-3">
            <button
              onClick={handleBackToSite}
              className="flex items-center gap-2 px-4 py-2 bg-[#2c4d73] text-[#f5f5f5] rounded-lg hover:bg-[#6a5a4a] transition-colors font-semibold"
            >
              <Home className="w-4 h-4" />
              Siteye Dön
            </button>
            <button
              onClick={signOut}
              className="flex items-center gap-2 px-4 py-2 bg-[#b8956a] text-[#1e3a5f] rounded-lg hover:bg-[#caa67d] transition-colors font-semibold"
            >
              <LogOut className="w-4 h-4" />
              Çıkış Yap
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow p-4">
              <h2 className="text-lg font-semibold text-[#1e3a5f] mb-4">Bölümler</h2>
              <nav className="space-y-2">
                {(Object.keys(sectionNames) as ContentSection[]).map((section) => {
                  const Icon = sectionIcons[section];
                  return (
                    <button
                      key={section}
                      onClick={() => setSelectedSection(section)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                        selectedSection === section
                          ? 'bg-[#b8956a] text-[#1e3a5f] font-semibold'
                          : 'text-[#3d5f87] hover:bg-[#f5f5f5]'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      {sectionNames[section]}
                    </button>
                  );
                })}
              </nav>
            </div>
          </div>

          <div className="lg:col-span-3">
            {selectedSection === 'hero' && <HeroManagement />}
            {selectedSection === 'about' && <AboutManagement />}
            {selectedSection === 'services' && <ServicesManagement />}
            {selectedSection === 'team' && <TeamManagement />}
            {selectedSection === 'legal' && <LegalResourcesManagement />}
            {selectedSection === 'logo' && <LogoManagement />}
            {selectedSection === 'whatsapp' && <WhatsAppManagement />}
            {selectedSection === 'hero_banner' && <HeroBannerManagement />}
            {selectedSection === 'footer' && <FooterManagement />}
            {selectedSection === 'contact' && <ContactManagement />}
            {selectedSection === 'slider' && <SliderManagement />}
            {selectedSection === 'legal_pages' && <LegalPagesManagement />}
            {selectedSection === 'references' && <ReferencesManagement />}
            {selectedSection === 'old_contact' && (
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-[#1e3a5f]">
                    {sectionNames[selectedSection]} - İçerik Düzenle
                  </h2>
                  <button
                    onClick={handleSave}
                    disabled={saving}
                    className="flex items-center gap-2 px-6 py-3 bg-[#b8956a] text-[#1e3a5f] rounded-lg hover:bg-[#caa67d] transition-colors font-semibold disabled:opacity-50"
                  >
                    <Save className="w-5 h-5" />
                    {saving ? 'Kaydediliyor...' : 'Kaydet'}
                  </button>
                </div>

                {message && (
                  <div className={`mb-4 px-4 py-3 rounded-lg ${
                    message.includes('Hata')
                      ? 'bg-red-50 border border-red-200 text-red-700'
                      : 'bg-green-50 border border-green-200 text-green-700'
                  }`}>
                    {message}
                  </div>
                )}

                <div className="mb-4">
                  <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
                    JSON İçerik (Dikkatli düzenleyin)
                  </label>
                  <textarea
                    value={editedContent}
                    onChange={(e) => setEditedContent(e.target.value)}
                    className="w-full h-96 px-4 py-3 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] focus:border-transparent outline-none font-mono text-sm"
                    spellCheck={false}
                  />
                </div>

                <div className="bg-[#f8f9fa] p-4 rounded-lg">
                  <h3 className="font-semibold text-[#1e3a5f] mb-2">Kullanım İpuçları:</h3>
                  <ul className="text-sm text-[#3d5f87] space-y-1">
                    <li>• JSON formatını bozmadan düzenleyin</li>
                    <li>• Tırnak işaretlerini ve virgülleri koruyun</li>
                    <li>• Değişiklikten sonra "Kaydet" butonuna tıklayın</li>
                    <li>• Ana sayfayı yenileyerek değişiklikleri görün</li>
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
