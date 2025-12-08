import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Pyramid } from './components/Pyramid';
import { Comparison } from './components/Comparison';
import { Process } from './components/Process';
import { Pricing } from './components/Pricing';
import { GeminiDemo } from './components/GeminiDemo';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';
import { ParallaxBackground } from './components/ui/ParallaxBackground';
import { ContactModal } from './components/ContactModal';
import { LanguageProvider } from './contexts/LanguageContext';

function AppContent() {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  const openContact = () => setIsContactModalOpen(true);
  const closeContact = () => setIsContactModalOpen(false);

  return (
    <div className="min-h-screen bg-brand-dark text-white selection:bg-brand-primary selection:text-white relative">
      <ParallaxBackground />
      <Navbar onContactClick={openContact} />
      <main className="relative z-10">
        <Hero onContactClick={openContact} />
        <Pyramid />
        <Comparison />
        <Process />
        <GeminiDemo onContactClick={openContact} />
        <Pricing onContactClick={openContact} />
        <FAQ />
      </main>
      <Footer />
      <ContactModal isOpen={isContactModalOpen} onClose={closeContact} />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}
