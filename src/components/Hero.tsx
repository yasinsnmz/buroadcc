import { useEffect, useState } from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface HeroContent {
  title: string;
  titleHighlight: string;
  description: string;
  buttonPrimary: string;
  buttonSecondary: string;
  phone: string;
}

export default function Hero() {
  const [content, setContent] = useState<HeroContent>({
    title: 'Hukuki Sorunlarınıza',
    titleHighlight: 'Güvenilir Çözüm Ortağınız',
    description: 'Yılların deneyimi ve uzmanlığıyla, hukuki haklarınızı korumak ve en iyi sonucu elde etmek için yanınızdayım.',
    buttonPrimary: 'Ücretsiz Danışma',
    buttonSecondary: 'Hemen Ara',
    phone: '+905001234567'
  });

  useEffect(() => {
    loadContent();
  }, []);

  const loadContent = async () => {
    const { data } = await supabase
      .from('site_content')
      .select('content')
      .eq('section', 'hero')
      .maybeSingle();

    if (data?.content) {
      setContent(data.content as HeroContent);
    }
  };
  return (
    <section id="home" className="pt-16 min-h-screen flex items-center bg-gradient-to-br from-[#1e3a5f] to-[#2c4d73] relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" viewBox="0 0 1200 800" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g opacity="0.4">
            <path d="M150 200 L150 400 M140 200 L160 200 M100 300 L200 300 M120 250 L180 250 M120 350 L180 350"
                  stroke="#b8956a" strokeWidth="3" strokeLinecap="round"/>
            <circle cx="150" cy="180" r="25" stroke="#b8956a" strokeWidth="3" fill="none"/>
            <path d="M130 180 L170 180 M150 160 L150 200" stroke="#b8956a" strokeWidth="2"/>

            <rect x="800" y="150" width="200" height="300" stroke="#b8956a" strokeWidth="3" fill="none" opacity="0.6"/>
            <path d="M820 200 L980 200 M820 250 L980 250 M820 300 L980 300 M820 350 L980 350 M820 400 L980 400"
                  stroke="#b8956a" strokeWidth="2" opacity="0.4"/>

            <path d="M500 450 L500 250 M450 300 L550 300" stroke="#b8956a" strokeWidth="4" strokeLinecap="round" opacity="0.5"/>
            <path d="M480 280 L520 280 M480 320 L520 320" stroke="#b8956a" strokeWidth="3" opacity="0.4"/>
            <circle cx="500" cy="230" r="20" fill="#b8956a" opacity="0.3"/>

            <path d="M300 550 L250 600 L350 600 Z" stroke="#b8956a" strokeWidth="3" fill="none" opacity="0.5"/>
            <path d="M270 580 L330 580 M285 590 L315 590" stroke="#b8956a" strokeWidth="2" opacity="0.4"/>

            <rect x="700" y="500" width="150" height="200" rx="5" stroke="#b8956a" strokeWidth="3" fill="none" opacity="0.4"/>
            <path d="M720 530 L860 530 M720 560 L860 560 M720 590 L860 590 M720 620 L860 620 M720 650 L860 650"
                  stroke="#b8956a" strokeWidth="2" opacity="0.3"/>

            <circle cx="950" cy="600" r="40" stroke="#b8956a" strokeWidth="3" fill="none" opacity="0.4"/>
            <path d="M930 580 L970 620 M930 620 L970 580" stroke="#b8956a" strokeWidth="3" strokeLinecap="round" opacity="0.5"/>
          </g>
        </svg>
      </div>

      <div className="absolute inset-0 bg-gradient-to-br from-[#1e3a5f]/80 to-[#2c4d73]/80"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="text-center">
          <div className="mb-8 opacity-0 animate-fadeIn">
            <div className="inline-block p-4 bg-[#b8956a] rounded-full mb-6">
              <svg className="w-16 h-16 text-[#1e3a5f]" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2L3 7l9 5 9-5-9-5zM3 17l9 5 9-5M3 12l9 5 9-5"/>
              </svg>
            </div>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold text-[#f5f5f5] mb-6 opacity-0 animate-fadeIn animation-delay-200">
            {content.title}
            <br />
            <span className="text-[#b8956a]">{content.titleHighlight}</span>
          </h1>

          <p className="text-xl text-[#d4cec0] mb-12 max-w-3xl mx-auto opacity-0 animate-fadeIn animation-delay-400">
            {content.description}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center opacity-0 animate-fadeIn animation-delay-600">
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-8 py-4 bg-[#b8956a] text-[#1e3a5f] font-semibold rounded-lg hover:bg-[#caa67d] transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              {content.buttonPrimary}
            </a>
            <a
              href={`tel:${content.phone}`}
              className="inline-flex items-center justify-center px-8 py-4 bg-transparent border-2 border-[#b8956a] text-[#b8956a] font-semibold rounded-lg hover:bg-[#b8956a] hover:text-[#1e3a5f] transition-all duration-300 transform hover:scale-105"
            >
              <Phone className="w-5 h-5 mr-2" />
              {content.buttonSecondary}
            </a>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.8s ease-out forwards;
        }

        .animation-delay-200 {
          animation-delay: 0.2s;
        }

        .animation-delay-400 {
          animation-delay: 0.4s;
        }

        .animation-delay-600 {
          animation-delay: 0.6s;
        }
      `}</style>
    </section>
  );
}
