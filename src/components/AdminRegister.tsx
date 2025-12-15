import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { UserPlus, ArrowLeft } from 'lucide-react';

interface AdminRegisterProps {
  onShowLogin?: () => void;
}

export default function AdminRegister({ onShowLogin }: AdminRegisterProps) {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    fullName: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    if (formData.password !== formData.confirmPassword) {
      setError('Şifreler eşleşmiyor');
      setLoading(false);
      return;
    }

    if (formData.password.length < 6) {
      setError('Şifre en az 6 karakter olmalıdır');
      setLoading(false);
      return;
    }

    try {
      const { data: authData, error: signUpError } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
      });

      if (signUpError) throw signUpError;

      if (authData.user) {
        const { error: insertError } = await supabase
          .from('admin_users')
          .insert({
            id: authData.user.id,
            email: formData.email,
            full_name: formData.fullName,
          });

        if (insertError) throw insertError;

        setSuccess('Kayıt başarılı! Giriş yapabilirsiniz.');
        setFormData({
          email: '',
          password: '',
          confirmPassword: '',
          fullName: '',
        });

        setTimeout(() => {
          onShowLogin?.();
        }, 2000);
      }
    } catch (err: any) {
      setError(err.message || 'Kayıt başarısız oldu');
    }

    setLoading(false);
  };

  const handleBackToSite = () => {
    window.location.hash = '';
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1e3a5f] to-[#2c4d73] flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-[#f5f5f5] rounded-lg shadow-xl p-8 relative">
        <button
          onClick={handleBackToSite}
          className="absolute top-4 left-4 flex items-center gap-2 text-[#3d5f87] hover:text-[#1e3a5f] transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="text-sm font-medium">Geri</span>
        </button>

        <div className="text-center mb-8 mt-8">
          <div className="inline-block p-3 bg-[#b8956a] rounded-full mb-4">
            <UserPlus className="w-8 h-8 text-[#1e3a5f]" />
          </div>
          <h2 className="text-3xl font-bold text-[#1e3a5f]">Admin Kaydı</h2>
          <p className="text-[#3d5f87] mt-2">Yeni admin hesabı oluşturun</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="fullName" className="block text-sm font-medium text-[#1e3a5f] mb-2">
              Ad Soyad
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              value={formData.fullName}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] focus:border-transparent outline-none transition"
              placeholder="Adınız Soyadınız"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-[#1e3a5f] mb-2">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] focus:border-transparent outline-none transition"
              placeholder="admin@example.com"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-[#1e3a5f] mb-2">
              Şifre
            </label>
            <input
              id="password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] focus:border-transparent outline-none transition"
              placeholder="••••••••"
            />
          </div>

          <div>
            <label htmlFor="confirmPassword" className="block text-sm font-medium text-[#1e3a5f] mb-2">
              Şifre Tekrar
            </label>
            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-[#b8956a] rounded-lg focus:ring-2 focus:ring-[#b8956a] focus:border-transparent outline-none transition"
              placeholder="••••••••"
            />
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          {success && (
            <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg">
              {success}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#b8956a] text-[#1e3a5f] font-semibold py-3 px-4 rounded-lg hover:bg-[#caa67d] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Kayıt yapılıyor...' : 'Kayıt Ol'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-[#3d5f87]">
            Zaten hesabınız var mı?{' '}
            <button
              onClick={onShowLogin}
              className="text-[#b8956a] hover:text-[#caa67d] font-semibold transition-colors"
            >
              Giriş Yap
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
