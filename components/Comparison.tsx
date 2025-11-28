import React from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';

export const Comparison = () => {
  const { content } = useLanguage();
  const comparison = content.comparison;

  return (
    <section className="py-24 bg-brand-surface/50 border-t border-white/5 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">{comparison.title}</h2>
          <p className="text-xl text-brand-primary font-semibold mb-6">{comparison.subtitle}</p>
          
          <div className="max-w-4xl mx-auto">
             <div className="inline-block p-1 rounded-xl bg-gradient-to-r from-brand-primary/50 to-brand-secondary/50">
                <div className="bg-brand-dark rounded-lg px-6 py-4 border border-brand-primary/20 shadow-lg shadow-brand-primary/10">
                    <p className="text-lg md:text-xl text-white font-medium flex items-center justify-center gap-2">
                        <CheckCircle2 className="w-6 h-6 text-green-400 flex-shrink-0" />
                        <span>{comparison.highlightBox}</span>
                    </p>
                </div>
             </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Left Column: Traditional SaaS */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-8 lg:p-12 relative bg-brand-dark/80 rounded-3xl border border-white/5 backdrop-blur-sm transform hover:scale-[1.02] transition-transform duration-500"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-gray-700 to-gray-600"></div>
            <h3 className="text-2xl font-bold text-gray-300 mb-8 flex items-center">
              <XCircle className="w-6 h-6 mr-3" />
              {comparison.saasTitle}
            </h3>
            <div className="space-y-8">
              {comparison.items.map((item, idx) => (
                <div key={idx} className="group border-l-2 border-white/10 pl-4 hover:border-white/30 transition-colors">
                  <h4 className="text-sm text-gray-400 uppercase tracking-wider font-semibold mb-2">{item.feature}</h4>
                  <p className="text-gray-200 text-lg font-medium">{item.saas}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Growth AI */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-8 lg:p-12 bg-gradient-to-br from-brand-primary/10 via-brand-surface to-brand-secondary/5 relative rounded-3xl border border-brand-primary/20 backdrop-blur-md shadow-2xl shadow-brand-primary/10 transform hover:scale-[1.02] transition-transform duration-500"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-primary to-brand-secondary"></div>
            <h3 className="text-2xl font-bold text-white mb-8 flex items-center">
              <CheckCircle2 className="w-6 h-6 mr-3 text-brand-primary" />
              {comparison.consultingTitle}
            </h3>
            <div className="space-y-8">
              {comparison.items.map((item, idx) => (
                <div key={idx} className="group border-l-2 border-brand-primary/30 pl-4 hover:border-brand-primary transition-colors">
                  <h4 className="text-sm text-brand-primary uppercase tracking-wider font-semibold mb-2">{item.feature}</h4>
                  <p className="text-white text-lg font-medium">{item.consulting}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
