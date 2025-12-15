import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { FileText, Save, Trash2, Plus } from 'lucide-react';

interface LegalPage {
  id: string;
  page_slug: string;
  title: string;
  subtitle: string;
  content: string;
  last_updated: string;
}

export default function LegalPagesManagement() {
  const [pages, setPages] = useState<LegalPage[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [expandedPage, setExpandedPage] = useState<string | null>(null);
  const [newPageSlug, setNewPageSlug] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  useEffect(() => {
    loadPages();
  }, []);

  const loadPages = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('legal_pages')
      .select('*')
      .order('page_slug');

    if (!error && data) {
      setPages(data);
    }
    setLoading(false);
  };

  const handleSave = async (page: LegalPage) => {
    setSaving(true);
    setMessage('');

    try {
      const { error } = await supabase
        .from('legal_pages')
        .update({
          title: page.title,
          subtitle: page.subtitle,
          content: page.content,
          last_updated: new Date().toISOString()
        })
        .eq('id', page.id);

      if (error) throw error;

      setMessage('Sayfa başarıyla kaydedildi');
      loadPages();
      setTimeout(() => setMessage(''), 3000);
    } catch (error: any) {
      setMessage('Hata: ' + error.message);
    }

    setSaving(false);
  };

  const handleDelete = async (id: string, slug: string) => {
    if (!confirm(`"${slug}" sayfasını silmek istediğinizden emin misiniz?`)) {
      return;
    }

    try {
      const { error } = await supabase
        .from('legal_pages')
        .delete()
        .eq('id', id);

      if (error) throw error;

      setMessage('Sayfa başarıyla silindi');
      loadPages();
      setTimeout(() => setMessage(''), 3000);
    } catch (error: any) {
      setMessage('Hata: ' + error.message);
    }
  };

  const handleAddPage = async () => {
    if (!newPageSlug.trim()) {
      setMessage('Hata: Sayfa slug boş olamaz');
      return;
    }

    const slug = newPageSlug.toLowerCase().trim().replace(/\s+/g, '-');

    try {
      const { error } = await supabase
        .from('legal_pages')
        .insert({
          page_slug: slug,
          title: 'Yeni Sayfa',
          subtitle: 'Alt başlık',
          content: 'Sayfa içeriği buraya gelecek...'
        });

      if (error) throw error;

      setMessage('Sayfa başarıyla eklendi');
      setNewPageSlug('');
      setShowAddModal(false);
      loadPages();
      setTimeout(() => setMessage(''), 3000);
    } catch (error: any) {
      setMessage('Hata: ' + error.message);
    }
  };

  const updatePage = (id: string, field: keyof LegalPage, value: string) => {
    setPages(pages.map(page =>
      page.id === id ? { ...page, [field]: value } : page
    ));
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('tr-TR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return <div className="text-center py-8">Yükleniyor...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-2xl font-bold text-[#1e3a5f] flex items-center gap-2">
          <FileText className="w-6 h-6" />
          Yasal Sayfalar Yönetimi
        </h3>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-[#b8956a] text-[#1e3a5f] rounded-lg hover:bg-[#caa67d] transition-colors font-semibold"
        >
          <Plus className="w-5 h-5" />
          Yeni Sayfa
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

      <div className="space-y-4">
        {pages.map((page) => (
          <div key={page.id} className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div
              className="p-4 bg-[#f5f5f5] flex items-center justify-between cursor-pointer hover:bg-[#e0e0e0] transition-colors"
              onClick={() => setExpandedPage(expandedPage === page.id ? null : page.id)}
            >
              <div className="flex items-center gap-3">
                <FileText className="w-5 h-5 text-[#1e3a5f]" />
                <div>
                  <h4 className="font-semibold text-[#1e3a5f]">{page.title}</h4>
                  <p className="text-sm text-[#3d5f87]">/{page.page_slug}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    window.open(`/${page.page_slug}`, '_blank');
                  }}
                  className="px-3 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200 transition-colors text-sm"
                >
                  Önizle
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete(page.id, page.page_slug);
                  }}
                  className="p-2 bg-red-100 text-red-600 rounded hover:bg-red-200 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {expandedPage === page.id && (
              <div className="p-6 space-y-4 border-t border-[#e0e0e0]">
                <div>
                  <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
                    Başlık
                  </label>
                  <input
                    type="text"
                    value={page.title}
                    onChange={(e) => updatePage(page.id, 'title', e.target.value)}
                    className="w-full px-4 py-2 border border-[#e0e0e0] rounded-lg focus:ring-2 focus:ring-[#b8956a] focus:border-transparent"
                    placeholder="Sayfa başlığı"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
                    Alt Başlık
                  </label>
                  <input
                    type="text"
                    value={page.subtitle}
                    onChange={(e) => updatePage(page.id, 'subtitle', e.target.value)}
                    className="w-full px-4 py-2 border border-[#e0e0e0] rounded-lg focus:ring-2 focus:ring-[#b8956a] focus:border-transparent"
                    placeholder="Alt başlık (opsiyonel)"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
                    İçerik
                  </label>
                  <textarea
                    value={page.content}
                    onChange={(e) => updatePage(page.id, 'content', e.target.value)}
                    className="w-full px-4 py-3 min-h-[300px] border border-[#e0e0e0] rounded-lg focus:ring-2 focus:ring-[#b8956a] focus:border-transparent"
                    placeholder="Sayfa içeriğini buraya yazın..."
                  />
                </div>

                {page.last_updated && (
                  <div className="text-sm text-[#3d5f87]">
                    Son güncelleme: {formatDate(page.last_updated)}
                  </div>
                )}

                <div className="flex justify-end">
                  <button
                    onClick={() => handleSave(page)}
                    disabled={saving}
                    className="flex items-center gap-2 px-6 py-3 bg-[#b8956a] text-[#1e3a5f] rounded-lg hover:bg-[#caa67d] transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Save className="w-5 h-5" />
                    {saving ? 'Kaydediliyor...' : 'Kaydet'}
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
            <h4 className="text-xl font-bold text-[#1e3a5f] mb-4">Yeni Sayfa Ekle</h4>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
                  Sayfa Slug (URL)
                </label>
                <input
                  type="text"
                  value={newPageSlug}
                  onChange={(e) => setNewPageSlug(e.target.value)}
                  className="w-full px-4 py-2 border border-[#e0e0e0] rounded-lg focus:ring-2 focus:ring-[#b8956a] focus:border-transparent"
                  placeholder="örnek: yeni-politika"
                />
                <p className="text-xs text-[#3d5f87] mt-1">
                  URL: /{newPageSlug.toLowerCase().trim().replace(/\s+/g, '-')}
                </p>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => {
                  setShowAddModal(false);
                  setNewPageSlug('');
                }}
                className="flex-1 px-4 py-2 bg-[#f5f5f5] text-[#1e3a5f] rounded-lg hover:bg-[#e0e0e0] transition-colors font-medium"
              >
                İptal
              </button>
              <button
                onClick={handleAddPage}
                className="flex-1 px-4 py-2 bg-[#b8956a] text-[#1e3a5f] rounded-lg hover:bg-[#caa67d] transition-colors font-semibold"
              >
                Ekle
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h4 className="text-sm font-semibold text-blue-900 mb-2">İpuçları</h4>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• Başlık: Sayfanın ana başlığı (örn: "Gizlilik Politikası")</li>
          <li>• Alt Başlık: Kısa açıklama veya özet (opsiyonel)</li>
          <li>• İçerik: Sayfa metnini düz metin olarak yazın</li>
          <li>• Sayfa ekledikten sonra footer linklerini güncellemeyi unutmayın</li>
        </ul>
      </div>
    </div>
  );
}
