import React, { useState } from 'react';
import { Sparkles, Loader2, Target } from 'lucide-react';
import { Button } from './ui/Button';

interface GeminiDemoProps {
    onContactClick: () => void;
}

export const GeminiDemo: React.FC<GeminiDemoProps> = ({ onContactClick }) => {
  const [category, setCategory] = useState('');
  // Loading state kept for visual consistency if needed, but not used in new flow
  const [loading, setLoading] = useState(false);

  const handleAnalysisClick = () => {
    // Instead of calling API/Simulation, we open the contact modal for lead generation
    onContactClick();
  };

  return (
    <section id="demo" className="py-20 bg-brand-surface relative overflow-hidden">
        {/* Decorative Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold mb-4">体验我们的 AI 逻辑</h2>
                <p className="text-gray-400">输入您的产品类目，立即获取简单的 AI 达人选品策略预览。</p>
            </div>

            <div className="bg-brand-dark/50 border border-white/10 rounded-2xl p-6 md:p-10 backdrop-blur-xl shadow-2xl">
                <div className="flex flex-col md:flex-row gap-4 mb-8">
                    <input 
                        type="text" 
                        placeholder="输入产品类目 (例如: 美白牙贴, 宠物零食, 瑜伽裤)"
                        className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-brand-primary outline-none transition-all"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleAnalysisClick()}
                    />
                    <Button onClick={handleAnalysisClick} className="min-w-[160px]">
                        {loading ? <><Loader2 className="animate-spin mr-2" /> 分析中...</> : <><Sparkles className="mr-2" /> AI 分析</>}
                    </Button>
                </div>
                
                {/* Static Preview / Instruction instead of dynamic result since we are gating the feature */}
                <div className="animate-fade-in-up bg-gradient-to-br from-brand-primary/5 to-brand-secondary/5 border border-white/5 rounded-xl p-6">
                    <div className="flex items-start gap-4">
                        <div className="bg-brand-primary/20 p-2 rounded-lg">
                            <Target className="text-brand-primary w-6 h-6" />
                        </div>
                        <div className="prose prose-invert max-w-none">
                            <h3 className="text-lg font-semibold text-white mb-2">只需一步，获取定制策略</h3>
                            <p className="text-gray-300 leading-relaxed">
                                由于咨询请求量过大，我们将通过企业微信为您提供更深入的 1对1 选品策略报告。点击“AI 分析”或“联系我们”即可添加专家顾问。
                            </p>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    </section>
  );
};