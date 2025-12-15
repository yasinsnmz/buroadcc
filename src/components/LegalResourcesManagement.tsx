import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { BookOpen, FileText, Scale, Plus, Edit2, Trash2, Save, X } from 'lucide-react';

type ResourceType = 'articles' | 'petitions' | 'precedents';

interface Article {
  id?: string;
  title: string;
  summary: string;
  content: string;
  author: string;
  published_date: string;
  image_url: string;
  display_order: number;
}

interface Petition {
  id?: string;
  title: string;
  summary: string;
  content: string;
  category: string;
  display_order: number;
}

interface Precedent {
  id?: string;
  title: string;
  summary: string;
  content: string;
  court: string;
  decision_number: string;
  decision_date: string;
  display_order: number;
}

export default function LegalResourcesManagement() {
  const [activeType, setActiveType] = useState<ResourceType>('articles');
  const [articles, setArticles] = useState<Article[]>([]);
  const [petitions, setPetitions] = useState<Petition[]>([]);
  const [precedents, setPrecedents] = useState<Precedent[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [message, setMessage] = useState('');
  const [formData, setFormData] = useState<any>({});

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

  const getTableName = () => {
    switch (activeType) {
      case 'articles': return 'legal_articles';
      case 'petitions': return 'legal_petitions';
      case 'precedents': return 'legal_precedents';
    }
  };

  const getCurrentItems = () => {
    switch (activeType) {
      case 'articles': return articles;
      case 'petitions': return petitions;
      case 'precedents': return precedents;
    }
  };

  const getEmptyForm = (): any => {
    const count = getCurrentItems().length;
    switch (activeType) {
      case 'articles':
        return {
          title: '',
          summary: '',
          content: '',
          author: '',
          published_date: new Date().toISOString().split('T')[0],
          image_url: '',
          display_order: count + 1,
        };
      case 'petitions':
        return {
          title: '',
          summary: '',
          content: '',
          category: '',
          display_order: count + 1,
        };
      case 'precedents':
        return {
          title: '',
          summary: '',
          content: '',
          court: '',
          decision_number: '',
          decision_date: new Date().toISOString().split('T')[0],
          display_order: count + 1,
        };
    }
  };

  const handleAdd = () => {
    setIsAdding(true);
    setEditingId(null);
    setFormData(getEmptyForm());
  };

  const handleEdit = (item: any) => {
    setEditingId(item.id);
    setIsAdding(false);
    setFormData({ ...item });
  };

  const handleCancel = () => {
    setEditingId(null);
    setIsAdding(false);
    setFormData({});
  };

  const handleSave = async () => {
    setMessage('');

    if (!formData.title || !formData.summary) {
      setMessage('Başlık ve özet alanları zorunludur');
      return;
    }

    try {
      const tableName = getTableName();

      if (isAdding) {
        const { error } = await supabase.from(tableName).insert([formData]);
        if (error) throw error;
        setMessage('İçerik başarıyla eklendi');
      } else if (editingId) {
        const { error } = await supabase
          .from(tableName)
          .update(formData)
          .eq('id', editingId);
        if (error) throw error;
        setMessage('İçerik başarıyla güncellendi');
      }

      await loadAllContent();
      handleCancel();
      setTimeout(() => setMessage(''), 3000);
    } catch (error: any) {
      setMessage('Hata: ' + error.message);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Bu içeriği silmek istediğinizden emin misiniz?')) {
      return;
    }

    try {
      const tableName = getTableName();
      const { error } = await supabase.from(tableName).delete().eq('id', id);
      if (error) throw error;
      setMessage('İçerik başarıyla silindi');
      await loadAllContent();
      setTimeout(() => setMessage(''), 3000);
    } catch (error: any) {
      setMessage('Hata: ' + error.message);
    }
  };

  const resourceTypes = [
    { id: 'articles' as ResourceType, label: 'Makaleler', icon: BookOpen },
    { id: 'petitions' as ResourceType, label: 'Dilekçeler', icon: FileText },
    { id: 'precedents' as ResourceType, label: 'Emsal Kararlar', icon: Scale },
  ];

  if (loading) {
    return <div className="text-center py-8">Yükleniyor...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-2xl font-bold text-[#1e3a5f]">Hukuki Kaynak Yönetimi</h3>
      </div>

      <div className="flex gap-3 mb-6">
        {resourceTypes.map((type) => {
          const Icon = type.icon;
          return (
            <button
              key={type.id}
              onClick={() => {
                setActiveType(type.id);
                handleCancel();
              }}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                activeType === type.id
                  ? 'bg-[#b8956a] text-[#1e3a5f] font-semibold'
                  : 'bg-white text-[#3d5f87] hover:bg-[#f5f5f5]'
              }`}
            >
              <Icon className="w-5 h-5" />
              {type.label}
            </button>
          );
        })}
      </div>

      <div className="flex justify-end">
        <button
          onClick={handleAdd}
          className="flex items-center gap-2 px-4 py-2 bg-[#b8956a] text-[#1e3a5f] rounded-lg hover:bg-[#caa67d] transition-colors font-semibold"
        >
          <Plus className="w-4 h-4" />
          Yeni Ekle
        </button>
      </div>

      {message && (
        <div className={`p-4 rounded-lg ${
          message.includes('Hata')
            ? 'bg-red-50 border border-red-200 text-red-700'
            : 'bg-green-50 border border-green-200 text-green-700'
        }`}>
          {message}
        </div>
      )}

      {(isAdding || editingId) && (
        <div className="bg-white rounded-lg shadow-lg p-6 space-y-4">
          <h4 className="text-xl font-semibold text-[#1e3a5f]">
            {isAdding ? 'Yeni İçerik Ekle' : 'İçeriği Düzenle'}
          </h4>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-[#1e3a5f] mb-2">Başlık *</label>
              <input
                type="text"
                value={formData.title || ''}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-4 py-2 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#1e3a5f] mb-2">Özet *</label>
              <textarea
                value={formData.summary || ''}
                onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
                rows={2}
                className="w-full px-4 py-2 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] outline-none resize-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#1e3a5f] mb-2">İçerik</label>
              <textarea
                value={formData.content || ''}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                rows={10}
                className="w-full px-4 py-2 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] outline-none resize-none font-mono text-sm"
              />
            </div>

            {activeType === 'articles' && (
              <>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-[#1e3a5f] mb-2">Yazar</label>
                    <input
                      type="text"
                      value={formData.author || ''}
                      onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                      className="w-full px-4 py-2 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#1e3a5f] mb-2">Tarih</label>
                    <input
                      type="date"
                      value={formData.published_date || ''}
                      onChange={(e) => setFormData({ ...formData, published_date: e.target.value })}
                      className="w-full px-4 py-2 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#1e3a5f] mb-2">Resim URL</label>
                  <input
                    type="url"
                    value={formData.image_url || ''}
                    onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                    className="w-full px-4 py-2 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] outline-none"
                  />
                </div>
              </>
            )}

            {activeType === 'petitions' && (
              <div>
                <label className="block text-sm font-medium text-[#1e3a5f] mb-2">Kategori</label>
                <input
                  type="text"
                  value={formData.category || ''}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-4 py-2 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] outline-none"
                  placeholder="Dava Dilekçesi, İtiraz, vb."
                />
              </div>
            )}

            {activeType === 'precedents' && (
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#1e3a5f] mb-2">Mahkeme</label>
                  <input
                    type="text"
                    value={formData.court || ''}
                    onChange={(e) => setFormData({ ...formData, court: e.target.value })}
                    className="w-full px-4 py-2 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] outline-none"
                    placeholder="Yargıtay, Danıştay"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#1e3a5f] mb-2">Karar No</label>
                  <input
                    type="text"
                    value={formData.decision_number || ''}
                    onChange={(e) => setFormData({ ...formData, decision_number: e.target.value })}
                    className="w-full px-4 py-2 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#1e3a5f] mb-2">Karar Tarihi</label>
                  <input
                    type="date"
                    value={formData.decision_date || ''}
                    onChange={(e) => setFormData({ ...formData, decision_date: e.target.value })}
                    className="w-full px-4 py-2 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] outline-none"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-[#1e3a5f] mb-2">Sıralama</label>
              <input
                type="number"
                value={formData.display_order || 0}
                onChange={(e) => setFormData({ ...formData, display_order: parseInt(e.target.value) })}
                className="w-full px-4 py-2 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] outline-none"
                min="1"
              />
            </div>
          </div>

          <div className="flex gap-3 justify-end">
            <button
              onClick={handleCancel}
              className="flex items-center gap-2 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-semibold"
            >
              <X className="w-4 h-4" />
              İptal
            </button>
            <button
              onClick={handleSave}
              className="flex items-center gap-2 px-4 py-2 bg-[#b8956a] text-[#1e3a5f] rounded-lg hover:bg-[#caa67d] transition-colors font-semibold"
            >
              <Save className="w-4 h-4" />
              Kaydet
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4">
        {getCurrentItems().map((item: any) => (
          <div key={item.id} className="bg-white rounded-lg shadow p-6">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h4 className="text-lg font-bold text-[#1e3a5f] mb-2">{item.title}</h4>
                <p className="text-sm text-[#3d5f87] mb-2 line-clamp-2">{item.summary}</p>
                <div className="flex flex-wrap gap-2 text-xs text-[#3d5f87]">
                  {activeType === 'articles' && item.author && <span>👤 {item.author}</span>}
                  {activeType === 'articles' && item.published_date && (
                    <span>📅 {new Date(item.published_date).toLocaleDateString('tr-TR')}</span>
                  )}
                  {activeType === 'petitions' && item.category && <span>📁 {item.category}</span>}
                  {activeType === 'precedents' && item.court && <span>⚖️ {item.court}</span>}
                  {activeType === 'precedents' && item.decision_number && <span>📄 {item.decision_number}</span>}
                  <span>🔢 Sıra: {item.display_order}</span>
                </div>
              </div>
              <div className="flex gap-2 ml-4">
                <button
                  onClick={() => handleEdit(item)}
                  className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(item.id)}
                  className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {getCurrentItems().length === 0 && (
        <div className="text-center py-12 bg-white rounded-lg shadow">
          <p className="text-gray-500">Henüz içerik eklenmemiş</p>
        </div>
      )}
    </div>
  );
}
