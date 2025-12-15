import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { BookOpen, FileText, Scale, Calendar, User, Building2, ChevronRight } from 'lucide-react';

interface Article {
  id: string;
  title: string;
  summary: string;
  content: string;
  author: string;
  published_date: string;
  image_url?: string;
}

interface Petition {
  id: string;
  title: string;
  summary: string;
  content: string;
  category: string;
}

interface Precedent {
  id: string;
  title: string;
  summary: string;
  content: string;
  court: string;
  decision_number: string;
  decision_date: string;
}

type Category = 'articles' | 'petitions' | 'precedents';

export default function LegalResources() {
  const [activeCategory, setActiveCategory] = useState<Category>('articles');
  const [articles, setArticles] = useState<Article[]>([]);
  const [petitions, setPetitions] = useState<Petition[]>([]);
  const [precedents, setPrecedents] = useState<Precedent[]>([]);
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAllContent();
  }, []);

  const loadAllContent = async () => {
    setLoading(true);

    const [articlesData, petitionsData, precedentsData] = await Promise.all([
      supabase.from('legal_articles').select('*').order('display_order'),
      supabase.from('legal_petitions').select('*').order('display_order'),
      supabase.from('legal_precedents').select('*').order('display_order'),
    ]);

    if (articlesData.data) setArticles(articlesData.data);
    if (petitionsData.data) setPetitions(petitionsData.data);
    if (precedentsData.data) setPrecedents(precedentsData.data);

    setLoading(false);
  };

  const categories = [
    { id: 'articles' as Category, label: 'Makaleler', icon: BookOpen, count: articles.length },
    { id: 'petitions' as Category, label: 'Dilekçeler', icon: FileText, count: petitions.length },
    { id: 'precedents' as Category, label: 'Emsal Kararlar', icon: Scale, count: precedents.length },
  ];

  const getCurrentItems = () => {
    switch (activeCategory) {
      case 'articles': return articles;
      case 'petitions': return petitions;
      case 'precedents': return precedents;
    }
  };

  const handleItemClick = (item: any) => {
    setSelectedItem(item);
  };

  const handleBackToList = () => {
    setSelectedItem(null);
  };

  if (loading) {
    return (
      <section id="blog" className="py-20 bg-[#f8f9fa]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-[#1e3a5f]">Yükleniyor...</div>
        </div>
      </section>
    );
  }

  return (
    <section id="blog" className="py-20 bg-[#f8f9fa]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#1e3a5f] mb-4">Hukuki Kaynak</h2>
          <div className="w-24 h-1 bg-[#b8956a] mx-auto mb-4"></div>
          <p className="text-[#3d5f87] text-lg max-w-2xl mx-auto">
            Hukuki bilgilerinizi artırmak için makaleler, dilekçe örnekleri ve emsal kararlar
          </p>
        </div>

        {!selectedItem ? (
          <>
            <div className="flex justify-center mb-12 flex-wrap gap-4">
              {categories.map((category) => {
                const Icon = category.icon;
                return (
                  <button
                    key={category.id}
                    onClick={() => setActiveCategory(category.id)}
                    className={`flex items-center gap-3 px-6 py-4 rounded-lg transition-all duration-300 ${
                      activeCategory === category.id
                        ? 'bg-[#b8956a] text-[#1e3a5f] shadow-lg scale-105'
                        : 'bg-white text-[#3d5f87] hover:bg-[#f5f5f5] shadow'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-semibold">{category.label}</span>
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      activeCategory === category.id
                        ? 'bg-[#1e3a5f] text-white'
                        : 'bg-[#f5f5f5] text-[#3d5f87]'
                    }`}>
                      {category.count}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {getCurrentItems().map((item) => (
                <div
                  key={item.id}
                  onClick={() => handleItemClick(item)}
                  className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer group"
                >
                  {activeCategory === 'articles' && item.image_url && (
                    <div className="h-48 overflow-hidden">
                      <img
                        src={item.image_url}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                  )}

                  <div className="p-6">
                    <h3 className="text-xl font-bold text-[#1e3a5f] mb-3 group-hover:text-[#b8956a] transition-colors">
                      {item.title}
                    </h3>

                    <p className="text-[#3d5f87] mb-4 line-clamp-3">
                      {item.summary}
                    </p>

                    <div className="flex items-center justify-between text-sm text-[#3d5f87]">
                      {activeCategory === 'articles' && (
                        <div className="flex items-center gap-4">
                          {item.author && (
                            <span className="flex items-center gap-1">
                              <User className="w-4 h-4" />
                              {item.author}
                            </span>
                          )}
                          {item.published_date && (
                            <span className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              {new Date(item.published_date).toLocaleDateString('tr-TR')}
                            </span>
                          )}
                        </div>
                      )}

                      {activeCategory === 'petitions' && item.category && (
                        <span className="px-3 py-1 bg-[#f5f5f5] rounded-full text-xs">
                          {item.category}
                        </span>
                      )}

                      {activeCategory === 'precedents' && (
                        <div className="flex items-center gap-2">
                          <Building2 className="w-4 h-4" />
                          <span className="text-xs">{item.court}</span>
                        </div>
                      )}

                      <ChevronRight className="w-5 h-5 text-[#b8956a] group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {getCurrentItems().length === 0 && (
              <div className="text-center py-12 bg-white rounded-lg shadow">
                <p className="text-[#3d5f87]">Bu kategoride henüz içerik bulunmamaktadır.</p>
              </div>
            )}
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

              <h1 className="text-3xl font-bold text-[#1e3a5f] mb-6">
                {selectedItem.title}
              </h1>

              <div className="flex flex-wrap items-center gap-4 mb-6 text-sm text-[#3d5f87] border-b border-[#e0e0e0] pb-4">
                {activeCategory === 'articles' && (
                  <>
                    {selectedItem.author && (
                      <span className="flex items-center gap-2">
                        <User className="w-4 h-4" />
                        {selectedItem.author}
                      </span>
                    )}
                    {selectedItem.published_date && (
                      <span className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        {new Date(selectedItem.published_date).toLocaleDateString('tr-TR')}
                      </span>
                    )}
                  </>
                )}

                {activeCategory === 'petitions' && selectedItem.category && (
                  <span className="px-3 py-1 bg-[#f5f5f5] rounded-full">
                    {selectedItem.category}
                  </span>
                )}

                {activeCategory === 'precedents' && (
                  <>
                    <span className="flex items-center gap-2">
                      <Building2 className="w-4 h-4" />
                      {selectedItem.court}
                    </span>
                    {selectedItem.decision_number && (
                      <span className="px-3 py-1 bg-[#f5f5f5] rounded-full">
                        {selectedItem.decision_number}
                      </span>
                    )}
                    {selectedItem.decision_date && (
                      <span className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        {new Date(selectedItem.decision_date).toLocaleDateString('tr-TR')}
                      </span>
                    )}
                  </>
                )}
              </div>

              {selectedItem.image_url && activeCategory === 'articles' && (
                <img
                  src={selectedItem.image_url}
                  alt={selectedItem.title}
                  className="w-full h-96 object-cover rounded-lg mb-6"
                />
              )}

              <div className="prose max-w-none">
                <div className="text-[#3d5f87] leading-relaxed whitespace-pre-wrap">
                  {selectedItem.content}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
