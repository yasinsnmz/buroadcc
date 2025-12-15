import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

interface NavbarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

export default function Navbar({ activeSection, setActiveSection }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [logoData, setLogoData] = useState({
    logoUrl: '/asdas-removebg-preview.png',
    logoText1: 'GÖKÇE HUKUK',
    logoText2: 'DANIŞMANLIK BÜROSU',
  });

  useEffect(() => {
    loadLogo();
  }, []);

  const loadLogo = async () => {
    const { data, error } = await supabase
      .from('site_content')
      .select('content')
      .eq('section', 'logo')
      .maybeSingle();

    if (!error && data) {
      setLogoData(data.content);
    }
  };


  const menuItems = [
    { id: 'home', label: 'Ana Sayfa' },
    { id: 'about', label: 'Hakkımızda' },
    { id: 'services', label: 'Hizmetler' },
    { id: 'team', label: 'Kadromuz' },
    { id: 'blog', label: 'Hukuki Kaynak' },
    { id: 'contact', label: 'İletişim' },
  ];

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    setIsMenuOpen(false);

    if (id === 'home') {
      window.location.pathname = '/';
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 bg-[#1e3a5f] text-[#f5f5f5] shadow-lg z-50">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          <button
            onClick={() => scrollToSection('home')}
            className="flex items-center gap-2 sm:gap-3 min-w-0 flex-shrink hover:opacity-80 transition-opacity duration-300 cursor-pointer"
            style={{ background: 'none', border: 'none', padding: 0 }}
          >
            <img
              src={logoData.logoUrl}
              alt="Logo"
              className="h-12 sm:h-16 md:h-20 w-auto object-contain flex-shrink-0"
            />
            <div className="flex flex-col min-w-0">
              <span className="text-sm sm:text-base md:text-lg lg:text-xl font-bold text-[#f5f5f5] leading-tight truncate">
                {logoData.logoText1}
              </span>
              <span className="text-xs sm:text-sm text-[#b8956a] font-medium tracking-wide truncate">
                {logoData.logoText2}
              </span>
            </div>
          </button>

          <div className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`hover:text-[#b8956a] transition-colors duration-300 font-medium text-sm xl:text-base whitespace-nowrap ${
                  activeSection === item.id ? 'text-[#b8956a]' : ''
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <button
            className="lg:hidden p-2 hover:bg-[#2c4d73] rounded-md transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="lg:hidden bg-[#1e3a5f] border-t border-[#2c4d73]">
          <div className="px-3 sm:px-4 pt-2 pb-3 space-y-1 max-h-[calc(100vh-4rem)] overflow-y-auto">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`block w-full text-left px-4 py-3 rounded-md hover:bg-[#2c4d73] transition-colors duration-300 font-medium ${
                  activeSection === item.id ? 'text-[#b8956a] bg-[#2c4d73]' : ''
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
