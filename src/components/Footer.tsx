import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { Scale, Facebook, Twitter, Linkedin, Instagram, Youtube } from 'lucide-react';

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

export default function Footer() {
  const [content, setContent] = useState<FooterContent>({
    companyTitle: 'Av. Adınız Soyadınız',
    companyDescription: 'Hukuki haklarınızı korumak ve adalete ulaşmanız için yanınızdayız.',
    quickLinks: [],
    legalLinks: [],
    socialLinks: [],
    copyrightText: '© 2025 Av. Adınız Soyadınız. Tüm hakları saklıdır.',
  });

  useEffect(() => {
    loadContent();
  }, []);

  const loadContent = async () => {
    const { data } = await supabase
      .from('site_content')
      .select('content')
      .eq('section', 'footer')
      .maybeSingle();

    if (data?.content) {
      setContent(data.content as FooterContent);
    }
  };

  const getSocialIcon = (platform: string) => {
    switch (platform.toLowerCase()) {
      case 'facebook':
        return <Facebook className="w-5 h-5" />;
      case 'twitter':
        return <Twitter className="w-5 h-5" />;
      case 'linkedin':
        return <Linkedin className="w-5 h-5" />;
      case 'instagram':
        return <Instagram className="w-5 h-5" />;
      case 'youtube':
        return <Youtube className="w-5 h-5" />;
      default:
        return <Facebook className="w-5 h-5" />;
    }
  };

  return (
    <footer className="bg-[#1e3a5f] text-[#f5f5f5]">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-8 sm:py-10 md:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
          <div className="sm:col-span-2">
            <div className="flex items-center space-x-2 mb-3 sm:mb-4">
              <Scale className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-[#b8956a]" />
              <span className="text-lg sm:text-xl font-semibold">{content.companyTitle}</span>
            </div>
            <p className="text-sm sm:text-base text-[#d4cec0] mb-3 sm:mb-4 max-w-md">
              {content.companyDescription}
            </p>
            {content.socialLinks.length > 0 && (
              <div className="flex space-x-3 sm:space-x-4">
                {content.socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 sm:w-10 sm:h-10 bg-[#2c4d73] rounded-full flex items-center justify-center hover:bg-[#b8956a] transition-colors duration-300"
                    aria-label={social.platform}
                  >
                    {getSocialIcon(social.platform)}
                  </a>
                ))}
              </div>
            )}
          </div>

          {content.quickLinks.length > 0 && (
            <div>
              <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4 text-[#b8956a]">Hızlı Bağlantılar</h3>
              <ul className="space-y-2">
                {content.quickLinks.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.url}
                      className="text-[#d4cec0] hover:text-[#b8956a] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {content.legalLinks.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold mb-4 text-[#b8956a]">Yasal</h3>
              <ul className="space-y-2">
                {content.legalLinks.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.url}
                      className="text-[#d4cec0] hover:text-[#b8956a] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="border-t border-[#2c4d73] mt-8 pt-8">
          <p className="text-[#d4cec0] text-sm text-center">
            {content.copyrightText}
          </p>
        </div>
      </div>
    </footer>
  );
}
