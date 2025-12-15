import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { Image as ImageIcon, Plus, Trash2, Save, Eye, EyeOff, GripVertical } from 'lucide-react';

interface SliderImage {
  id: string;
  image_url: string;
  display_order: number;
  is_active: boolean;
}

export default function SliderManagement() {
  const [images, setImages] = useState<SliderImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newImageUrl, setNewImageUrl] = useState('');
  const [uploadProgress, setUploadProgress] = useState(0);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  useEffect(() => {
    loadImages();
  }, []);

  const loadImages = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('slider_images')
      .select('*')
      .order('display_order');

    if (!error && data) {
      setImages(data);
    }
    setLoading(false);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      setMessage('Dosya boyutu 5MB\'dan küçük olmalıdır');
      setTimeout(() => setMessage(''), 3000);
      return;
    }

    if (!file.type.match(/^image\/(jpeg|png|webp)$/)) {
      setMessage('Sadece JPEG, PNG ve WebP formatları desteklenmektedir');
      setTimeout(() => setMessage(''), 3000);
      return;
    }

    const reader = new FileReader();
    reader.onloadstart = () => setUploadProgress(0);
    reader.onprogress = (e) => {
      if (e.lengthComputable) {
        setUploadProgress((e.loaded / e.total) * 100);
      }
    };
    reader.onload = () => {
      setNewImageUrl(reader.result as string);
      setUploadProgress(100);
    };
    reader.readAsDataURL(file);
  };

  const handleAddImage = async () => {
    if (!newImageUrl) {
      setMessage('Lütfen bir görsel seçin');
      return;
    }

    setSaving(true);
    setMessage('');

    try {
      const maxOrder = images.length > 0 ? Math.max(...images.map(img => img.display_order)) : 0;

      const { error } = await supabase
        .from('slider_images')
        .insert({
          image_url: newImageUrl,
          display_order: maxOrder + 1,
          is_active: true
        });

      if (error) throw error;

      setMessage('Görsel başarıyla eklendi');
      setShowAddModal(false);
      setNewImageUrl('');
      setUploadProgress(0);
      loadImages();
      setTimeout(() => setMessage(''), 3000);
    } catch (error: any) {
      setMessage('Hata: ' + error.message);
    }

    setSaving(false);
  };

  const toggleActive = async (id: string, currentStatus: boolean) => {
    try {
      const { error } = await supabase
        .from('slider_images')
        .update({ is_active: !currentStatus })
        .eq('id', id);

      if (error) throw error;

      setImages(images.map(img =>
        img.id === id ? { ...img, is_active: !currentStatus } : img
      ));
      setMessage('Durum güncellendi');
      setTimeout(() => setMessage(''), 3000);
    } catch (error: any) {
      setMessage('Hata: ' + error.message);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const { error } = await supabase
        .from('slider_images')
        .delete()
        .eq('id', id);

      if (error) throw error;

      setMessage('Görsel başarıyla silindi');
      loadImages();
      setDeleteConfirm(null);
      setTimeout(() => setMessage(''), 3000);
    } catch (error: any) {
      setMessage('Hata: ' + error.message);
    }
  };

  const updateOrder = async (id: string, newOrder: number) => {
    try {
      const { error } = await supabase
        .from('slider_images')
        .update({ display_order: newOrder })
        .eq('id', id);

      if (error) throw error;

      loadImages();
    } catch (error: any) {
      setMessage('Hata: ' + error.message);
    }
  };

  const moveImage = (index: number, direction: 'up' | 'down') => {
    if (direction === 'up' && index === 0) return;
    if (direction === 'down' && index === images.length - 1) return;

    const newIndex = direction === 'up' ? index - 1 : index + 1;
    const currentImage = images[index];
    const swapImage = images[newIndex];

    updateOrder(currentImage.id, swapImage.display_order);
    updateOrder(swapImage.id, currentImage.display_order);
  };

  if (loading) {
    return <div className="text-center py-8">Yükleniyor...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-2xl font-bold text-[#1e3a5f] flex items-center gap-2">
          <ImageIcon className="w-6 h-6" />
          Ana Sayfa Slider Yönetimi
        </h3>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-6 py-3 bg-[#b8956a] text-[#1e3a5f] rounded-lg hover:bg-[#caa67d] transition-colors font-semibold shadow-lg"
        >
          <Plus className="w-5 h-5" />
          Yeni Görsel Ekle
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

      {images.length === 0 ? (
        <div className="bg-white rounded-lg shadow-lg p-12 text-center">
          <ImageIcon className="w-16 h-16 text-[#3d5f87] mx-auto mb-4 opacity-50" />
          <p className="text-[#3d5f87] text-lg">Henüz görsel eklenmemiş</p>
          <p className="text-[#3d5f87] text-sm mt-2">Yeni görsel eklemek için yukarıdaki butona tıklayın</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((image, index) => (
            <div key={image.id} className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="relative h-48 bg-[#f5f5f5]">
                <img
                  src={image.image_url}
                  alt={`Slider ${index + 1}`}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = 'https://images.pexels.com/photos/5668473/pexels-photo-5668473.jpeg?auto=compress&cs=tinysrgb&w=400';
                  }}
                />
                <div className="absolute top-2 right-2 bg-[#1e3a5f] text-white px-3 py-1 rounded-full text-sm font-medium">
                  Sıra: {image.display_order}
                </div>
              </div>

              <div className="p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <button
                    onClick={() => toggleActive(image.id, image.is_active)}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-lg transition-colors ${
                      image.is_active
                        ? 'bg-green-100 text-green-700 hover:bg-green-200'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {image.is_active ? (
                      <>
                        <Eye className="w-4 h-4" />
                        <span className="text-sm font-medium">Aktif</span>
                      </>
                    ) : (
                      <>
                        <EyeOff className="w-4 h-4" />
                        <span className="text-sm font-medium">Pasif</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => setDeleteConfirm(image.id)}
                    className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors"
                    title="Sil"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => moveImage(index, 'up')}
                    disabled={index === 0}
                    className="flex-1 px-3 py-2 bg-[#f5f5f5] text-[#1e3a5f] rounded-lg hover:bg-[#e0e0e0] transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm font-medium"
                  >
                    ↑ Yukarı
                  </button>
                  <button
                    onClick={() => moveImage(index, 'down')}
                    disabled={index === images.length - 1}
                    className="flex-1 px-3 py-2 bg-[#f5f5f5] text-[#1e3a5f] rounded-lg hover:bg-[#e0e0e0] transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm font-medium"
                  >
                    ↓ Aşağı
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-[#e0e0e0]">
              <h4 className="text-xl font-bold text-[#1e3a5f]">Yeni Görsel Ekle</h4>
            </div>

            <div className="p-6 space-y-6">
              <div>
                <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
                  Görsel Seç
                </label>
                <div className="border-2 border-dashed border-[#b8956a] rounded-lg p-8 text-center hover:border-[#caa67d] transition-colors">
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleImageUpload}
                    className="hidden"
                    id="imageUpload"
                  />
                  <label
                    htmlFor="imageUpload"
                    className="cursor-pointer flex flex-col items-center"
                  >
                    <ImageIcon className="w-12 h-12 text-[#b8956a] mb-3" />
                    <p className="text-[#1e3a5f] font-medium mb-1">
                      Görseli buraya sürükleyin veya tıklayın
                    </p>
                    <p className="text-[#3d5f87] text-sm">
                      JPEG, PNG veya WebP (Max 5MB)
                    </p>
                  </label>
                </div>

                {uploadProgress > 0 && uploadProgress < 100 && (
                  <div className="mt-3">
                    <div className="h-2 bg-[#f5f5f5] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#b8956a] transition-all duration-300"
                        style={{ width: `${uploadProgress}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>

              {newImageUrl && (
                <div>
                  <label className="block text-sm font-medium text-[#1e3a5f] mb-2">
                    Önizleme
                  </label>
                  <div className="relative h-64 bg-[#f5f5f5] rounded-lg overflow-hidden">
                    <img
                      src={newImageUrl}
                      alt="Preview"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              )}
            </div>

            <div className="p-6 border-t border-[#e0e0e0] flex gap-3 justify-end">
              <button
                onClick={() => {
                  setShowAddModal(false);
                  setNewImageUrl('');
                  setUploadProgress(0);
                }}
                className="px-6 py-2 bg-[#f5f5f5] text-[#1e3a5f] rounded-lg hover:bg-[#e0e0e0] transition-colors font-medium"
              >
                İptal
              </button>
              <button
                onClick={handleAddImage}
                disabled={!newImageUrl || saving}
                className="flex items-center gap-2 px-6 py-2 bg-[#b8956a] text-[#1e3a5f] rounded-lg hover:bg-[#caa67d] transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Save className="w-4 h-4" />
                {saving ? 'Kaydediliyor...' : 'Kaydet'}
              </button>
            </div>
          </div>
        </div>
      )}

      {deleteConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
            <h4 className="text-xl font-bold text-[#1e3a5f] mb-4">Görseli Sil</h4>
            <p className="text-[#3d5f87] mb-6">
              Bu görseli silmek istediğinizden emin misiniz? Bu işlem geri alınamaz.
            </p>
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setDeleteConfirm(null)}
                className="px-6 py-2 bg-[#f5f5f5] text-[#1e3a5f] rounded-lg hover:bg-[#e0e0e0] transition-colors font-medium"
              >
                İptal
              </button>
              <button
                onClick={() => handleDelete(deleteConfirm)}
                className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium"
              >
                Sil
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
