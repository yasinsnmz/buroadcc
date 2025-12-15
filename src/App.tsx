import { useState } from 'react';
import { AuthProvider } from './contexts/AuthContext';
import Navbar from './components/Navbar';
import HeroBanner from './components/HeroBanner';
import ImageSlider from './components/ImageSlider';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Team from './components/Team';
import LegalResources from './components/LegalResources';
import Contact from './components/Contact';
import References from './components/References';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import AdminPanel from './components/AdminPanel';
import AdminRoute from './components/AdminRoute';
import LegalPage from './components/LegalPage';

function App() {
  const [activeSection, setActiveSection] = useState('home');

  const path = window.location.pathname;
  const isAdminPath = path === '/admin';

  const legalPages = [
    '/gizlilik-politikasi',
    '/kvkk-aydinlatma-metni',
    '/cerez-politikasi',
    '/kullanim-kosullari'
  ];

  const isLegalPage = legalPages.includes(path);

  if (isAdminPath) {
    return (
      <AuthProvider>
        <AdminRoute>
          <AdminPanel />
        </AdminRoute>
      </AuthProvider>
    );
  }

  if (isLegalPage) {
    const slug = path.substring(1);
    return (
      <AuthProvider>
        <LegalPage slug={slug} />
      </AuthProvider>
    );
  }

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <AuthProvider>
      <div className="min-h-screen bg-[#f5f5f5]">
        <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />
        <HeroBanner onMenuClick={scrollToSection} activeSection={activeSection} />
        <ImageSlider />
        <About />
        <Services />
        <Team />
        <LegalResources />
       <Contact />
<References />
<Footer />
        <WhatsAppButton />
      </div>
    </AuthProvider>
  );
}

export default App;
