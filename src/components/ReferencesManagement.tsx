import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { Plus, Trash2, Edit2, Save, X } from 'lucide-react';

interface Reference {
  id: string;
  name: string;
  logo_url: string;
  website?: string;
  display_order: number;
}

export default function ReferencesManagement() {
  const [references, setReferences] = useState<Reference[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingData, setEditingData] = useState<Reference | null>(null);
  const [newReference, setNewReference] = useState<Partial<Reference>>({
    name: '',
    logo_url: '',
    website: '',
    display_order: 0,
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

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

  const handleAddReference = async () => {
    if (!newReference.name || !newReference.logo_url) {
      setMessage('Lütfen ad ve logo URL\'sini doldurunuz');
      return;
    }

    try {
      const { error } = await supabase
        .from('references')
        .insert([
          {
            name: newReference.name,
            logo_url: newReference.logo_url,
            website: newReference.website || null,
            display_order: references.length + 1,
          },
        ]);

      if (error) throw error;

      setMessage('✓ Referans eklendi');
      setNewReference({ name: '', logo_url: '', website: '', display_order: 0 });
      loadReferences();
    } catch (err: any) {
      setMessage('Hata: ' + err.message);
    }
  };

  const handleEdit = (ref: Reference) => {
    setEditingId(ref.id);
    setEditingData({ ...ref });
  };

  const handleSaveEdit = async () => {
    if (!editingData) return;

    try {
      const { error } = await supabase
        .from('references')
        .update({
          name: editingData.name,
          logo_url: editingData.logo_url,
          website: editingData.website || null,
          display_order: editingData.display_order,
        })
        .eq('id', editingData.id);

      if (error) throw error;

      setMessage('✓ Referans güncellendi');
      setEditingId(null);
      setEditingData(null);
      loadReferences();
    } catch (err: any) {
      setMessage('Hata: ' + err.message);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Silmek istediğinizden emin misiniz?')) return;

    try {
      const { error } = await supabase
        .from('references')
        .delete()
        .eq('id', id);

      if (error) throw error;

      setMessage('✓ Referans silindi');
      loadReferences();
    } catch (err: any) {
      setMessage('Hata: ' + err.message);
    }
  };

  if (loading) {
    return <div className="p-4 text-center">Yükleniyor...</div>;
  }

  return (
    <div className="space-y-6">
      {message && (
        <div className="p-3 bg-blue-100 text-blue-700 rounded-lg text-sm">
          {message}
        </div>
      )}

      {/* Yeni Referans Ekle */}
      <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
        <h3 className="text-lg font-semibold mb-4 text-gray-800">Yeni Referans Ekle</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Şirket Adı *
            </label>
            <input
              type="text"
              value={newReference.name || ''}
              onChange={(e) =>
                setNewReference({ ...newReference, name: e.target.value })
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              placeholder="Şirket adı"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Logo URL (PNG) *
            </label>
            <input
              type="text"
              value={newReference.logo_url || ''}
              onChange={(e) =>
                setNewReference({ ...newReference, logo_url: e.target.value })
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              placeholder="https://example.com/logo.png"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Website (İsteğe Bağlı)
            </label>
            <input
              type="text"
              value={newReference.website || ''}
              onChange={(e) =>
                setNewReference({ ...newReference, website: e.target.value })
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              placeholder="https://example.com"
            />
          </div>

          <button
            onClick={handleAddReference}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            <Plus className="w-4 h-4" />
            Referans Ekle
          </button>
        </div>
      </div>

      {/* Referanslar Listesi */}
      <div className="space-y-3">
        <h3 className="text-lg font-semibold text-gray-800">Mevcut Referanslar</h3>
        {references.length === 0 ? (
          <p className="text-gray-500 text-center py-8">Henüz referans eklenmemiş</p>
        ) : (
          <div className="space-y-3">
            {references.map((ref) => (
              <div
                key={ref.id}
                className="bg-white p-4 rounded-lg border border-gray-200 flex items-center justify-between gap-4"
              >
                {editingId === ref.id && editingData ? (
                  <div className="flex-1 space-y-3">
                    <input
                      type="text"
                      value={editingData.name}
                      onChange={(e) =>
                        setEditingData({ ...editingData, name: e.target.value })
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded"
                      placeholder="Şirket adı"
                    />
                    <input
                      type="text"
                      value={editingData.logo_url}
                      onChange={(e) =>
                        setEditingData({ ...editingData, logo_url: e.target.value })
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded"
                      placeholder="Logo URL"
                    />
                    <input
                      type="text"
                      value={editingData.website || ''}
                      onChange={(e) =>
                        setEditingData({ ...editingData, website: e.target.value })
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded"
                      placeholder="Website URL"
                    />
                    <div className="flex gap-2">
                      <button
                        onClick={handleSaveEdit}
                        className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-green-600 text-white rounded hover:bg-green-700"
                      >
                        <Save className="w-4 h-4" />
                        Kaydet
                      </button>
                      <button
                        onClick={() => {
                          setEditingId(null);
                          setEditingData(null);
                        }}
                        className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-gray-400 text-white rounded hover:bg-gray-500"
                      >
                        <X className="w-4 h-4" />
                        İptal
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-800">{ref.name}</h4>
                      <p className="text-sm text-gray-600 break-all">{ref.logo_url}</p>
                      {ref.website && (
                        <p className="text-sm text-blue-600">{ref.website}</p>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(ref)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(ref.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}