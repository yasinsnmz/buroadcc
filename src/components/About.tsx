import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { Target, Eye, CheckCircle, Scale } from 'lucide-react';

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

export default function About() {
  const [content, setContent] = useState<AboutContent>({
    introTitle: 'Hakkımızda',
    introParagraph1: '',
    introParagraph2: '',
    approachTitle: 'Hukuki Yaklaşımımız',
    approachIntro: '',
    approachPoints: [],
    approachOutro: '',
    servicesTitle: 'Hizmet Alanlarımız',
    servicesIntro: '',
    servicesList: [],
    servicesOutro: '',
    missionTitle: 'Misyonumuz',
    missionText: '',
    visionTitle: 'Vizyonumuz',
    visionText: '',
  });

  useEffect(() => {
    loadContent();
  }, []);

  const loadContent = async () => {
    const { data } = await supabase
      .from('site_content')
      .select('content')
      .eq('section', 'about')
      .maybeSingle();

    if (data?.content) {
      setContent(data.content as AboutContent);
    }
  };

  return (
    <section id="about" className="py-12 sm:py-16 md:py-20 bg-[#f5f5f5]">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#1e3a5f] mb-3 sm:mb-4 px-2">
            {content.introTitle}
          </h2>
          <div className="w-16 sm:w-20 md:w-24 h-1 bg-[#b8956a] mx-auto"></div>
        </div>

        <div className="space-y-8 sm:space-y-12 md:space-y-16">
          <div className="bg-white rounded-lg sm:rounded-xl shadow-lg p-4 sm:p-6 md:p-8 lg:p-12">
            <p className="text-sm sm:text-base md:text-lg text-[#3d5f87] leading-relaxed mb-4 sm:mb-6">
              {content.introParagraph1}
            </p>
            <p className="text-sm sm:text-base md:text-lg text-[#3d5f87] leading-relaxed">
              {content.introParagraph2}
            </p>
          </div>

          <div className="bg-white rounded-lg sm:rounded-xl shadow-lg p-4 sm:p-6 md:p-8 lg:p-12">
            <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
              <Scale className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-[#b8956a] flex-shrink-0" />
              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#1e3a5f]">
                {content.approachTitle}
              </h3>
            </div>
            <p className="text-sm sm:text-base md:text-lg text-[#3d5f87] leading-relaxed mb-4 sm:mb-6">
              {content.approachIntro}
            </p>
            <div className="grid sm:grid-cols-2 gap-3 sm:gap-4 my-6 sm:my-8">
              {content.approachPoints.map((point, index) => (
                <div
                  key={index}
                  className="flex items-start sm:items-center gap-2 sm:gap-3 bg-[#f8f9fa] p-3 sm:p-4 rounded-lg"
                >
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-[#b8956a] flex-shrink-0 mt-0.5 sm:mt-0" />
                  <span className="text-sm sm:text-base text-[#1e3a5f] font-medium">{point}</span>
                </div>
              ))}
            </div>
            <p className="text-sm sm:text-base md:text-lg text-[#3d5f87] leading-relaxed">
              {content.approachOutro}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6 sm:gap-8">
            <div className="bg-gradient-to-br from-[#1e3a5f] to-[#2c4d73] rounded-lg sm:rounded-xl shadow-xl p-6 sm:p-8 md:p-10 text-white">
              <div className="flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-[#b8956a] rounded-full mb-4 sm:mb-6">
                <Target className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-[#1e3a5f]" />
              </div>
              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-3 sm:mb-4">
                {content.missionTitle}
              </h3>
              <p className="text-sm sm:text-base text-[#f5f5f5] leading-relaxed">
                {content.missionText}
              </p>
            </div>

            <div className="bg-gradient-to-br from-[#b8956a] to-[#caa67d] rounded-lg sm:rounded-xl shadow-xl p-6 sm:p-8 md:p-10 text-white">
              <div className="flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-[#1e3a5f] rounded-full mb-4 sm:mb-6">
                <Eye className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-[#b8956a]" />
              </div>
              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-3 sm:mb-4 text-[#1e3a5f]">
                {content.visionTitle}
              </h3>
              <p className="text-sm sm:text-base text-[#1e3a5f] leading-relaxed">
                {content.visionText}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
