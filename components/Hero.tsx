import React, { useRef } from 'react';
import { ArrowRight, QrCode, CheckCircle2 } from 'lucide-react';
import { Button } from './ui/Button';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';

interface HeroProps {
  onContactClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onContactClick }) => {
  const containerRef = useRef(null);
  const { content } = useLanguage();
  const heroContent = content.hero;
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const yText = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const yBg = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const opacityText = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      
      <motion.div
        style={{ y: yBg }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-brand-dark/80 z-10" />
        <img
          src="/background.png"
          alt="Background"
          className="w-full h-[120%] object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-brand-dark z-10" />
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-20">
        <motion.div style={{ y: yText, opacity: opacityText }}>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-8 hover:bg-white/10 transition-colors cursor-default"
            >
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-accent"></span>
              </span>
              <span className="text-sm font-medium text-gray-300">{heroContent.badge}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="text-5xl md:text-8xl font-bold tracking-tight mb-8 leading-tight drop-shadow-2xl"
            >
              {heroContent.titleStart} <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2563EB] via-[#7C3AED] to-[#F97316] animate-gradient-x">
                {heroContent.titleHighlight}
              </span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
              className="mt-6 text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto leading-relaxed drop-shadow-md"
            >
              {heroContent.subtitle}
            </motion.p>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="mt-10 text-lg md:text-xl text-gray-300 max-w-4xl mx-auto leading-loose font-light tracking-wide px-4"
            >
              {heroContent.description}
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex flex-wrap justify-center gap-4 mt-12 mb-16"
            >
              {heroContent.tags.map((tag, idx) => (
                <div key={idx} className="flex items-center justify-center gap-2 text-gray-300 bg-black/30 py-2 px-6 rounded-full border border-white/10 hover:border-brand-primary/50 transition-colors backdrop-blur-md">
                  <CheckCircle2 className="w-5 h-5 text-brand-primary" />
                  <span className="font-medium">{tag}</span>
                </div>
              ))}
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="flex flex-col sm:flex-row gap-6 justify-center items-center"
            >
              <Button
                size="lg"
                className="shadow-[0_0_30px_-5px_rgba(37,99,235,0.6)] hover:shadow-[0_0_50px_-10px_rgba(249,115,22,0.8)] transition-all scale-100 hover:scale-105 animate-pulse-glow"
                onClick={onContactClick}
              >
                <QrCode className="mr-2 w-5 h-5" />
                {heroContent.ctaPrimary}
              </Button>
              
              <div className="relative group">
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="backdrop-blur-md border-white/20 bg-black/20 text-gray-400 cursor-not-allowed hover:bg-black/20"
                  disabled
                >
                  {heroContent.ctaSecondary} <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <div className="absolute -top-3 -right-3 bg-brand-accent text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-lg border border-white/20">
                  Coming Soon
                </div>
              </div>
            </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
