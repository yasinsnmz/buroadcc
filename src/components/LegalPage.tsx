import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import Navbar from './Navbar';
import Footer from './Footer';
import WhatsAppButton from './WhatsAppButton';

interface LegalPageProps {
  slug: string;
}

interface LegalContent {
  title: string;
  subtitle: string;
  content: string;
  last_updated: string;
}

export default function LegalPage({ slug }: LegalPageProps) {
  const [content, setContent] = useState<LegalContent | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    loadContent();
  }, [slug]);

  const loadContent = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('legal_pages')
      .select('title, subtitle, content, last_updated')
      .eq('page_slug', slug)
      .maybeSingle();

    if (!error && data) {
      setContent(data);
    }
    setLoading(false);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('tr-TR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-[#f5f5f5]">
      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />

      <div className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {loading ? (
            <div className="text-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#b8956a] mx-auto"></div>
              <p className="mt-4 text-[#3d5f87]">Yükleniyor...</p>
            </div>
          ) : content ? (
            <div className="bg-white rounded-lg shadow-lg p-8 md:p-12">
              <h1 className="text-3xl md:text-4xl font-bold text-[#1e3a5f] mb-2">
                {content.title}
              </h1>

              {content.subtitle && (
                <p className="text-lg text-[#b8956a] mb-4">
                  {content.subtitle}
                </p>
              )}

              <p className="text-sm text-[#3d5f87] mb-8">
                Son Güncelleme: {formatDate(content.last_updated)}
              </p>

              <div
                className="prose prose-lg max-w-none whitespace-pre-wrap"
                style={{
                  color: '#2c4d73',
                  lineHeight: '1.8',
                }}
              >
                {content.content}
              </div>

              <style>{`
                .prose h2 {
                  color: #1e3a5f;
                  font-size: 24px;
                  font-weight: 600;
                  margin-top: 32px;
                  margin-bottom: 16px;
                }
                .prose h3 {
                  color: #1e3a5f;
                  font-size: 20px;
                  font-weight: 600;
                  margin-top: 24px;
                  margin-bottom: 12px;
                }
                .prose p {
                  margin-bottom: 16px;
                  color: #2c4d73;
                }
                .prose ul, .prose ol {
                  margin-left: 24px;
                  margin-bottom: 16px;
                }
                .prose li {
                  margin-bottom: 8px;
                  color: #2c4d73;
                }
                .prose a {
                  color: #b8956a;
                  text-decoration: underline;
                }
                .prose a:hover {
                  color: #caa67d;
                }
                .prose strong {
                  color: #1e3a5f;
                  font-weight: 600;
                }
              `}</style>
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow-lg p-8 md:p-12 text-center">
              <p className="text-xl text-[#3d5f87] mb-4">
                Bu sayfa henüz düzenlenmemiş.
              </p>
              <p className="text-[#3d5f87]">
                Lütfen admin panelinden içerik ekleyin.
              </p>
            </div>
          )}

          <div className="mt-8 text-center">
            <a
              href="/"
              className="inline-flex items-center justify-center px-6 py-3 bg-[#b8956a] text-[#1e3a5f] font-semibold rounded-lg hover:bg-[#caa67d] transition-colors"
            >
              Ana Sayfaya Dön
            </a>
          </div>
        </div>
      </div>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
