import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

interface Reference {
  id: string;
  name: string;
  logo_url: string;
  website?: string;
  display_order: number;
}

export default function References() {
  const [references, setReferences] = useState<Reference[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadReferences();
  }, []);

  const loadReferences = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('references')
        .select('*')
        .order('display_order');

      if (!error && data) {
        setReferences(data);
      }
    } catch (err) {
      console.error('Hata:', err);
    }
    setLoading(false);
  };

  if (loading || references.length === 0) {
    return null;
  }

  return (
    <section className="py-16 sm:py-20 bg-gradient-to-r from-[#f8f9fa] to-[#f5f5f5]">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1e3a5f] mb-3">Referanslar</h2>
          <div className="w-16 sm:w-20 h-1 bg-[#b8956a] mx-auto"></div>
          <p className="text-[#3d5f87] mt-4 text-sm sm:text-base">
            Birlikte çalıştığımız kurumlar ve kuruluşlar
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-10 md:gap-12 lg:gap-16">
          {references.map((reference) => (
            <div key={reference.id} className="group flex items-center justify-center">
              <img
                src={reference.logo_url}
                alt={reference.name}
                className="max-h-24 max-w-[150px] object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300 hover:scale-110 cursor-pointer"
                title={reference.name}
                onClick={() => {
                  if (reference.website) {
                    window.open(reference.website, '_blank');
                  }
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}