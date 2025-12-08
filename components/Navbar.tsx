import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from './ui/Button';
import { useLanguage } from '../contexts/LanguageContext';

interface NavbarProps {
  onContactClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onContactClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { content, language, setLanguage } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleLanguage = () => {
    setLanguage(language === 'zh' ? 'en' : 'zh');
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-brand-dark/90 backdrop-blur-md border-b border-white/10' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center">
            <button className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <img src="/logo.svg" alt="Upwave AI" className="h-10" />
              <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#2563EB] via-[#7C3AED] to-[#F97316]">
                Upwave AI
              </span>
            </button>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <button onClick={() => scrollToSection('methodology')} className="text-gray-300 hover:text-white transition-colors cursor-pointer text-base font-medium">
              {content.navbar.methodology}
            </button>
            <button onClick={() => scrollToSection('process')} className="text-gray-300 hover:text-white transition-colors cursor-pointer text-base font-medium">
              {content.navbar.process}
            </button>
            
            {/* AI Demo - Coming Soon */}
            <div className="relative group flex items-center">
                <button 
                    disabled
                    className="text-gray-500 font-medium cursor-not-allowed flex items-center gap-1"
                >
                    {content.navbar.aiDemo}
                    <span className="text-[10px] bg-brand-primary/20 text-brand-primary border border-brand-primary/30 px-1.5 py-0.5 rounded ml-1">
                      {content.navbar.comingSoon}
                    </span>
                </button>
            </div>

            <button onClick={() => scrollToSection('services')} className="text-gray-300 hover:text-white transition-colors cursor-pointer text-base font-medium">
              {content.navbar.services}
            </button>

            {/* Language Switcher */}
            <button
              onClick={toggleLanguage}
              className="p-2 text-gray-300 hover:text-white hover:bg-white/10 rounded-full transition-all"
              title="Switch Language"
            >
              <svg className="w-5 h-5" viewBox="0 0 1024 1024" fill="currentColor">
                <path d="M893.44 919.04c-20.48 2.56-38.4-12.8-38.4-30.72v-148.48c0-38.4-25.6-38.4-35.84-38.4-25.6 0-43.52 17.92-46.08 43.52V883.2c0 20.48-17.92 38.4-40.96 38.4-20.48 0-35.84-17.92-38.4-38.4v-212.48c-2.56-20.48 12.8-35.84 33.28-38.4h5.12c15.36 0 28.16 7.68 35.84 20.48 17.92-12.8 40.96-20.48 64-20.48 61.44 0 99.84 38.4 99.84 102.4v148.48c0 10.24-2.56 20.48-10.24 28.16-7.68 2.56-17.92 7.68-28.16 7.68z m-268.8-10.24h-153.6c-48.64 0-71.68-20.48-71.68-69.12v-217.6c0-48.64 23.04-69.12 71.68-69.12h148.48c20.48 0 38.4 15.36 38.4 35.84 0 20.48-17.92 35.84-38.4 35.84h-138.24V691.2h120.32c17.92-2.56 35.84 12.8 38.4 30.72v5.12c0 17.92-12.8 35.84-33.28 35.84h-125.44V834.56h145.92c20.48 0 35.84 12.8 38.4 33.28v5.12c2.56 17.92-12.8 35.84-30.72 38.4-5.12-2.56-7.68-2.56-10.24-2.56zM299.52 478.72c-20.48 2.56-38.4-10.24-40.96-30.72v-97.28H158.72c-53.76 0-76.8-23.04-76.8-76.8V166.4c0-51.2 23.04-74.24 76.8-74.24H256V56.32c-2.56-20.48 12.8-35.84 33.28-38.4h7.68c35.84 0 40.96 20.48 40.96 38.4v35.84h99.84c53.76 0 76.8 23.04 76.8 74.24v107.52c0 51.2-23.04 76.8-76.8 76.8h-99.84v89.6c2.56 20.48-12.8 38.4-33.28 38.4h-5.12z m-128-309.76c-7.68 0-7.68 0-7.68 7.68v89.6c0 7.68 0 7.68 7.68 7.68H256V168.96H171.52z m166.4 104.96h87.04c7.68 0 7.68 0 7.68-7.68V176.64c0-7.68 0-7.68-7.68-7.68h-87.04v104.96zM512 1024C227.84 1024 0 793.6 0 509.44c0-40.96 5.12-79.36 15.36-117.76 5.12-20.48 28.16-35.84 48.64-30.72 23.04 5.12 35.84 28.16 30.72 48.64-56.32 230.4 87.04 463.36 317.44 519.68 33.28 7.68 66.56 12.8 99.84 12.8 23.04 0 40.96 17.92 40.96 40.96 0 23.04-17.92 40.96-40.96 40.96z m455.68-353.28c-23.04 0-40.96-17.92-40.96-40.96v-10.24C985.6 389.12 844.8 153.6 614.4 94.72c-33.28-7.68-69.12-12.8-104.96-12.8-23.04 0-40.96-17.92-40.96-40.96 2.56-23.04 20.48-40.96 43.52-40.96 284.16 0 512 230.4 512 514.56 0 40.96-5.12 84.48-15.36 125.44-5.12 17.92-20.48 30.72-40.96 30.72z m0 0" />
              </svg>
            </button>

            <Button variant="primary" size="sm" onClick={() => { setIsMobileMenuOpen(false); onContactClick(); }}>
              {content.navbar.contact}
            </Button>
          </div>

          <div className="md:hidden flex items-center gap-4">
            <button
              onClick={toggleLanguage}
              className="p-2 text-gray-300 hover:text-white hover:bg-white/10 rounded-full transition-all"
            >
              <svg className="w-5 h-5" viewBox="0 0 1024 1024" fill="currentColor">
                <path d="M893.44 919.04c-20.48 2.56-38.4-12.8-38.4-30.72v-148.48c0-38.4-25.6-38.4-35.84-38.4-25.6 0-43.52 17.92-46.08 43.52V883.2c0 20.48-17.92 38.4-40.96 38.4-20.48 0-35.84-17.92-38.4-38.4v-212.48c-2.56-20.48 12.8-35.84 33.28-38.4h5.12c15.36 0 28.16 7.68 35.84 20.48 17.92-12.8 40.96-20.48 64-20.48 61.44 0 99.84 38.4 99.84 102.4v148.48c0 10.24-2.56 20.48-10.24 28.16-7.68 2.56-17.92 7.68-28.16 7.68z m-268.8-10.24h-153.6c-48.64 0-71.68-20.48-71.68-69.12v-217.6c0-48.64 23.04-69.12 71.68-69.12h148.48c20.48 0 38.4 15.36 38.4 35.84 0 20.48-17.92 35.84-38.4 35.84h-138.24V691.2h120.32c17.92-2.56 35.84 12.8 38.4 30.72v5.12c0 17.92-12.8 35.84-33.28 35.84h-125.44V834.56h145.92c20.48 0 35.84 12.8 38.4 33.28v5.12c2.56 17.92-12.8 35.84-30.72 38.4-5.12-2.56-7.68-2.56-10.24-2.56zM299.52 478.72c-20.48 2.56-38.4-10.24-40.96-30.72v-97.28H158.72c-53.76 0-76.8-23.04-76.8-76.8V166.4c0-51.2 23.04-74.24 76.8-74.24H256V56.32c-2.56-20.48 12.8-35.84 33.28-38.4h7.68c35.84 0 40.96 20.48 40.96 38.4v35.84h99.84c53.76 0 76.8 23.04 76.8 74.24v107.52c0 51.2-23.04 76.8-76.8 76.8h-99.84v89.6c2.56 20.48-12.8 38.4-33.28 38.4h-5.12z m-128-309.76c-7.68 0-7.68 0-7.68 7.68v89.6c0 7.68 0 7.68 7.68 7.68H256V168.96H171.52z m166.4 104.96h87.04c7.68 0 7.68 0 7.68-7.68V176.64c0-7.68 0-7.68-7.68-7.68h-87.04v104.96zM512 1024C227.84 1024 0 793.6 0 509.44c0-40.96 5.12-79.36 15.36-117.76 5.12-20.48 28.16-35.84 48.64-30.72 23.04 5.12 35.84 28.16 30.72 48.64-56.32 230.4 87.04 463.36 317.44 519.68 33.28 7.68 66.56 12.8 99.84 12.8 23.04 0 40.96 17.92 40.96 40.96 0 23.04-17.92 40.96-40.96 40.96z m455.68-353.28c-23.04 0-40.96-17.92-40.96-40.96v-10.24C985.6 389.12 844.8 153.6 614.4 94.72c-33.28-7.68-69.12-12.8-104.96-12.8-23.04 0-40.96-17.92-40.96-40.96 2.56-23.04 20.48-40.96 43.52-40.96 284.16 0 512 230.4 512 514.56 0 40.96-5.12 84.48-15.36 125.44-5.12 17.92-20.48 30.72-40.96 30.72z m0 0" />
              </svg>
            </button>
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-white">
              {isMobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-brand-dark border-b border-white/10">
          <div className="px-4 pt-2 pb-6 space-y-2">
            <button onClick={() => scrollToSection('methodology')} className="block w-full text-left px-3 py-2 text-gray-300 cursor-pointer">
              {content.navbar.methodology}
            </button>
            <button onClick={() => scrollToSection('process')} className="block w-full text-left px-3 py-2 text-gray-300 cursor-pointer">
              {content.navbar.process}
            </button>
            
            <div className="px-3 py-2 flex items-center justify-between text-gray-500">
                <span>{content.navbar.aiDemo}</span>
                <span className="text-[10px] bg-brand-primary/20 text-brand-primary border border-brand-primary/30 px-1.5 py-0.5 rounded">
                  {content.navbar.comingSoon}
                </span>
            </div>

            <button onClick={() => scrollToSection('services')} className="block w-full text-left px-3 py-2 text-gray-300 cursor-pointer">
              {content.navbar.services}
            </button>
            <div className="pt-4">
              <Button className="w-full" onClick={() => { setIsMobileMenuOpen(false); onContactClick(); }}>
                {content.navbar.contact}
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};
