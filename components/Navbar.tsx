
import React, { useState, useEffect } from 'react';
import { Menu, X, Sparkles, Lock } from 'lucide-react';
import { Button } from './ui/Button';

interface NavbarProps {
  onContactClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onContactClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Helper function for smooth scrolling with offset
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80; // Height of the fixed header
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
              <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-primary to-brand-accent">
                Upwave AI
              </span>
            </button>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <button onClick={() => scrollToSection('methodology')} className="text-gray-300 hover:text-white transition-colors cursor-pointer text-base font-medium">方法论</button>
            <button onClick={() => scrollToSection('process')} className="text-gray-300 hover:text-white transition-colors cursor-pointer text-base font-medium">全案流程</button>
            
            {/* AI Demo - Coming Soon */}
            <div className="relative group flex items-center">
                <button 
                    disabled
                    className="text-gray-500 font-medium cursor-not-allowed flex items-center gap-1"
                >
                    AI 体验
                    <span className="text-[10px] bg-brand-primary/20 text-brand-primary border border-brand-primary/30 px-1.5 py-0.5 rounded ml-1">Coming Soon</span>
                </button>
            </div>

            <button onClick={() => scrollToSection('services')} className="text-gray-300 hover:text-white transition-colors cursor-pointer text-base font-medium">服务体系</button>
            <Button variant="primary" size="sm" onClick={() => { setIsMobileMenuOpen(false); onContactClick(); }}>
              联系我们
            </Button>
          </div>

          <div className="md:hidden">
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
            <button onClick={() => scrollToSection('methodology')} className="block w-full text-left px-3 py-2 text-gray-300 cursor-pointer">方法论</button>
            <button onClick={() => scrollToSection('process')} className="block w-full text-left px-3 py-2 text-gray-300 cursor-pointer">全案流程</button>
            
            <div className="px-3 py-2 flex items-center justify-between text-gray-500">
                <span>AI 体验</span>
                <span className="text-[10px] bg-brand-primary/20 text-brand-primary border border-brand-primary/30 px-1.5 py-0.5 rounded">Coming Soon</span>
            </div>

            <button onClick={() => scrollToSection('services')} className="block w-full text-left px-3 py-2 text-gray-300 cursor-pointer">服务体系</button>
            <div className="pt-4">
              <Button className="w-full" onClick={() => { setIsMobileMenuOpen(false); onContactClick(); }}>
                联系我们
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};
