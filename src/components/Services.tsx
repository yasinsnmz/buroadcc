import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import * as Icons from 'lucide-react';
import { ChevronRight } from 'lucide-react';

interface Service {
  id: string;
  title: string;
  description: string;
  content?: string;
  icon: string;
  display_order: number;
}

export default function Services() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  useEffect(() => {
    loadServices();
  }, []);

  const loadServices = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('services')
      .select('*')
      .order('display_order');

    if (!error && data) {
      setServices(data);
    }
    setLoading(false);
  };

  const getIcon = (iconName: string) => {
    const Icon = (Icons as any)[iconName] || Icons.Briefcase;
    return Icon;
  };

  const handleBackToList = () => {
    setSelectedService(null);
  };

  if (loading) {
    return (
      <section id="services" className="py-12 sm:py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="text-center text-[#1e3a5f]">Yükleniyor...</div>
        </div>
      </section>
    );
  }

  return (
    <section id="services" className="py-12 sm:py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        {!selectedService ? (
          <>
            <div className="text-center mb-8 sm:mb-12 md:mb-16">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#1e3a5f] mb-3 sm:mb-4 px-2">Hizmetlerimiz</h2>
              <div className="w-16 sm:w-20 md:w-24 h-1 bg-[#b8956a] mx-auto mb-3 sm:mb-4"></div>
              <p className="text-[#3d5f87] text-sm sm:text-base md:text-lg max-w-2xl mx-auto px-3">
                Geniş uzmanlık alanlarımızla her türlü hukuki ihtiyacınıza profesyonel çözümler sunuyoruz
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
              {services.map((service) => {
                const Icon = getIcon(service.icon);
                return (
                  <div
                    key={service.id}
                    onClick={() => setSelectedService(service)}
                    className="bg-[#f5f5f5] p-4 sm:p-6 md:p-8 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 sm:hover:-translate-y-2 group cursor-pointer"
                  >
                    <div className="flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-[#b8956a] rounded-lg mb-4 sm:mb-6 group-hover:bg-[#1e3a5f] transition-colors duration-300">
                      <Icon className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white" />
                    </div>
                  <div>
                    <h3 className="text-base sm:text-lg md:text-xl font-semibold text-[#1e3a5f] mb-2 sm:mb-3">
                      {service.title}
                    </h3>
                    <div className="flex items-center gap-2 mt-4 text-[#b8956a] group-hover:translate-x-1 transition-transform">
                      <span className="text-sm font-semibold">Detayları Gör</span>
                      <ChevronRight className="w-4 h-4" />
                    </div>
                  </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-16 text-center">
              <p className="text-[#3d5f87] mb-6">
                İhtiyacınız olan hizmeti bulamadınız mı? Bizimle iletişime geçin.
              </p>
              <a
                href="#contact"
                className="inline-block px-8 py-3 bg-[#1e3a5f] text-[#f5f5f5] font-semibold rounded-lg hover:bg-[#2c4d73] transition-colors duration-300"
              >
                İletişime Geç
              </a>
            </div>
          </>
        ) : (
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="p-8">
              <button
                onClick={handleBackToList}
                className="flex items-center gap-2 text-[#b8956a] hover:text-[#1e3a5f] mb-6 transition-colors"
              >
                <ChevronRight className="w-5 h-5 rotate-180" />
                Geri Dön
              </button>

              <div className="flex items-start gap-4 mb-6">
                <div className="flex items-center justify-center w-16 h-16 bg-[#b8956a] rounded-lg flex-shrink-0">
                  {(() => {
                    const Icon = getIcon(selectedService.icon);
                    return <Icon className="w-8 h-8 text-white" />;
                  })()}
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-[#1e3a5f]">
                    {selectedService.title}
                  </h1>
                </div>
              </div>

              <div className="h-px bg-[#e0e0e0] mb-6"></div>

              <div className="prose max-w-none">
                <div className="text-[#3d5f87] leading-relaxed whitespace-pre-wrap mb-8">
                  {selectedService.content || selectedService.description}
                </div>
              </div>

              <button
                onClick={() => {
                  handleBackToList();
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-block px-8 py-3 bg-[#1e3a5f] text-[#f5f5f5] font-semibold rounded-lg hover:bg-[#2c4d73] transition-colors duration-300 mt-8"
              >
                Hizmet Talep Et
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}