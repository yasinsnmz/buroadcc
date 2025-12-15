import { ReactNode, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import AdminLogin from './AdminLogin';
import AdminRegister from './AdminRegister';

interface AdminRouteProps {
  children: ReactNode;
}

export default function AdminRoute({ children }: AdminRouteProps) {
  const { user, isAdmin, loading } = useAuth();
  const [showRegister, setShowRegister] = useState(false);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f8f9fa] flex items-center justify-center">
        <div className="text-[#1e3a5f] text-xl">Yükleniyor...</div>
      </div>
    );
  }

  if (!user || !isAdmin) {
    if (showRegister) {
      return <AdminRegister onShowLogin={() => setShowRegister(false)} />;
    }
    return <AdminLogin onShowRegister={() => setShowRegister(true)} />;
  }

  return <>{children}</>;
}
