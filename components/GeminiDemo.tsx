import React, { useState } from 'react';
import { Sparkles, Loader2, Target } from 'lucide-react';
import { Button } from './ui/Button';
import { useLanguage } from '../contexts/LanguageContext';

interface GeminiDemoProps {
    onContactClick: () => void;
}

export const GeminiDemo: React.FC<GeminiDemoProps> = ({ onContactClick }) => {
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(false);
  const { content } = useLanguage();
  const demoContent = content.demo;

  const handleAnalysisClick = () => {
    window.open('https://upwaveai.com/agent/', '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="demo" className="py-20 bg-brand-surface relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold mb-4">{demoContent.title}</h2>
                <p className="text-gray-400">{demoContent.subtitle}</p>
            </div>

            <div className="bg-brand-dark/50 border border-white/10 rounded-2xl p-6 md:p-10 backdrop-blur-xl shadow-2xl">
                <div className="flex flex-col md:flex-row gap-4 mb-8">
                    <input 
                        type="text" 
                        placeholder={demoContent.placeholder}
                        className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-brand-primary outline-none transition-all"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleAnalysisClick()}
                    />
                    <Button onClick={handleAnalysisClick} className="min-w-[160px]">
                        {loading ? <><Loader2 className="animate-spin mr-2" /> {demoContent.buttonLoading}</> : <><Sparkles className="mr-2" /> {demoContent.button}</>}
                    </Button>
                </div>
                
                <div className="animate-fade-in-up bg-gradient-to-br from-brand-primary/5 to-brand-secondary/5 border border-white/5 rounded-xl p-6">
                    <div className="flex items-start gap-4">
                        <div className="bg-brand-primary/20 p-2 rounded-lg">
                            <Target className="text-brand-primary w-6 h-6" />
                        </div>
                        <div className="prose prose-invert max-w-none">
                            <h3 className="text-lg font-semibold text-white mb-2">{demoContent.resultTitle}</h3>
                            <p className="text-gray-300 leading-relaxed">
                                {demoContent.resultDesc}
                            </p>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    </section>
  );
};
