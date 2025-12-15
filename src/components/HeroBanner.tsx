import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

interface MenuItem {
  id: string;
  label: string;
}

interface HeroBannerData {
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

interface HeroBannerProps {
  onMenuClick: (sectionId: string) => void;
  activeSection: string;
}

export default function HeroBanner({ onMenuClick, activeSection }: HeroBannerProps) {
  const [bannerData, setBannerData] = useState<HeroBannerData>({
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
    loadBannerData();
  }, []);

  const loadBannerData = async () => {
    const { data, error } = await supabase
      .from('site_content')
      .select('content')
      .eq('section', 'hero_banner')
      .maybeSingle();

    if (!error && data) {
      setBannerData(data.content as HeroBannerData);
    }
  };

  return (
    <div
      className="relative w-full overflow-hidden"
      style={{
        height: window.innerWidth < 768 ? bannerData.mobileHeight : bannerData.height,
      }}
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${bannerData.backgroundImage})`,
          backgroundAttachment: window.innerWidth >= 1024 ? 'fixed' : 'scroll',
        }}
      />

      <div
        className="absolute inset-0"
        style={{
          background: bannerData.overlayColor,
        }}
      />

      <div className="relative h-full flex flex-col">
        <nav className="w-full py-3 sm:py-4 md:py-6 px-3 sm:px-4 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <ul className="flex flex-wrap justify-center gap-3 sm:gap-4 md:gap-6 lg:gap-8 xl:gap-12">
              {bannerData.menuItems.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => onMenuClick(item.id)}
                    className={`text-xs sm:text-sm md:text-base font-medium transition-all duration-300 hover:scale-105 whitespace-nowrap px-2 py-1 ${
                      activeSection === item.id
                        ? `text-[${bannerData.accentColor}] border-b-2`
                        : `text-[${bannerData.textColor}] hover:text-[${bannerData.accentColor}]`
                    }`}
                    style={{
                      color: activeSection === item.id ? bannerData.accentColor : bannerData.textColor,
                      borderColor: activeSection === item.id ? bannerData.accentColor : 'transparent',
                    }}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        <div className="flex-1 flex items-center justify-center px-3 sm:px-4 md:px-6">
          <div className="text-center max-w-5xl mx-auto">
            <div className="mb-4 sm:mb-6 md:mb-8">
              {bannerData.showLogo !== false && (
                <div className="flex justify-center mb-4 sm:mb-6">
                  <div
                    className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-32 lg:h-32 rounded-full flex items-center justify-center"
                    style={{
                      backgroundColor: bannerData.accentColor,
                      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
                    }}
                  >
                    <svg
                      className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 lg:w-16 lg:h-16"
                      style={{ color: bannerData.primaryColor }}
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2L4 7v10c0 5.55 3.84 10.74 8 12 4.16-1.26 8-6.45 8-12V7l-8-5zm0 18c-3.31-1.19-6-5.53-6-9.33V8.5l6-3.6 6 3.6v2.17c0 3.8-2.69 8.14-6 9.33z"/>
                      <path d="M10 12l-2-2-1.41 1.41L10 14.83l6.59-6.59L15.17 7l-5.17 5z"/>
                    </svg>
                  </div>
                </div>
              )}

              {bannerData.showTitle !== false && (
                <h1
                  className="text-xl sm:text-2xl md:text-3xl lg:text-5xl xl:text-6xl font-bold mb-2 sm:mb-3 md:mb-4 leading-tight px-2"
                  style={{ color: bannerData.textColor }}
                >
                  {bannerData.title || 'Gökçe Hukuk Danışmanlık'}
                </h1>
              )}

              {bannerData.showSubtitle !== false && (
                <p
                  className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl font-light tracking-wide px-2"
                  style={{ color: bannerData.accentColor }}
                >
                  {bannerData.subtitle || 'Profesyonel Hukuki Danışmanlık Hizmetleri'}
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="pb-8">
          <div
            className="h-1 mx-auto"
            style={{
              width: '200px',
              background: `linear-gradient(to right, transparent, ${bannerData.accentColor}, transparent)`,
            }}
          />
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .relative.w-full.overflow-hidden {
            height: ${bannerData.mobileHeight} !important;
          }
          .absolute.inset-0.bg-cover {
            background-attachment: scroll !important;
          }
        }
      `}</style>
    </div>
  );
}
