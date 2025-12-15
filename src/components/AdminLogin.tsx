import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { LogIn, ArrowLeft } from 'lucide-react';

interface AdminLoginProps {
  onShowRegister?: () => void;
}

export default function AdminLogin({ onShowRegister }: AdminLoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { signIn } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const { error: signInError } = await signIn(email, password);

    if (signInError) {
      setError('Giriş başarısız. Email veya şifrenizi kontrol edin.');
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
            <LogIn className="w-8 h-8 text-[#1e3a5f]" />
          </div>
          <h2 className="text-3xl font-bold text-[#1e3a5f]">Admin Girişi</h2>
          <p className="text-[#3d5f87] mt-2">İçerik yönetim paneline erişin</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-[#1e3a5f] mb-2">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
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
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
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

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#b8956a] text-[#1e3a5f] font-semibold py-3 px-4 rounded-lg hover:bg-[#caa67d] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Giriş yapılıyor...' : 'Giriş Yap'}
          </button>
        </form>

        <div>
          <p>
           
            <button>
           
            
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
