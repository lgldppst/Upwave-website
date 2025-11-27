
import React, { useState } from 'react';
import { SERVICE_CATEGORIES } from '../constants';
import { Check, Star, Zap, Crown, Sparkles, Layers } from 'lucide-react';
import { Button } from './ui/Button';
import { motion, AnimatePresence } from 'framer-motion';

type CategoryKey = 'standard' | 'modules' | 'core';

interface PricingProps {
  onContactClick: () => void;
}

export const Pricing: React.FC<PricingProps> = ({ onContactClick }) => {
  const [activeTab, setActiveTab] = useState<CategoryKey>('core');

  const categories = [
    { id: 'core', label: '全案咨询 (推荐)', icon: Crown },
    { id: 'modules', label: '专项模块', icon: Zap },
    { id: 'standard', label: '标准产品', icon: Star },
  ];

  const renderFeatureText = (text: string, isCore: boolean) => {
    // Split text by Chinese colon to bold the key part
    const parts = text.split('：');
    if (parts.length > 1) {
      return (
        <span className="text-gray-300 text-sm md:text-base leading-relaxed">
          <strong className={`font-bold ${isCore ? 'text-white text-lg' : 'text-white'}`}>{parts[0]}：</strong>
          <span className={`${isCore ? 'text-gray-400' : 'text-gray-300'}`}>{parts.slice(1).join('：')}</span>
        </span>
      );
    }
    return <span className="text-gray-300 text-sm md:text-base">{text}</span>;
  };

  const renderSubtitle = (text: string) => {
      const parts = text.split('||');
      return (
          <>
            {parts[0]}
            {parts[1] && <><br className="hidden md:block" /><span className="block mt-2">{parts[1]}</span></>}
          </>
      )
  }

  return (
    <section id="services" className="py-24 bg-brand-dark relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-primary/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">匹配您增长阶段的合作模式</h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
            我们深知不同阶段的品牌与卖家面临的挑战各异。无论您是需要一次性的策略诊断，还是长期的增长陪跑，我们都提供灵活且可定制的解决方案。
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id as CategoryKey)}
                className={`flex items-center px-6 py-3 rounded-full text-sm md:text-base font-semibold transition-all duration-300 ${
                  isActive
                    ? 'bg-gradient-to-r from-brand-primary to-brand-secondary text-white shadow-lg shadow-brand-primary/25 scale-105'
                    : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/5'
                }`}
              >
                <Icon className={`w-4 h-4 md:w-5 md:h-5 mr-2 ${isActive ? 'text-white' : 'text-gray-500'}`} />
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Content Area */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="text-center mb-10">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">{SERVICE_CATEGORIES[activeTab].title}</h3>
              <p className="text-brand-primary font-medium text-lg max-w-4xl mx-auto leading-relaxed">
                  {renderSubtitle(SERVICE_CATEGORIES[activeTab].subtitle)}
              </p>
            </div>

            <div className={`grid grid-cols-1 ${activeTab === 'core' ? 'lg:grid-cols-1 max-w-6xl mx-auto' : activeTab === 'modules' ? 'lg:grid-cols-3' : 'lg:grid-cols-2 max-w-5xl mx-auto'} gap-8`}>
              {SERVICE_CATEGORIES[activeTab].items.map((item, index) => (
                <div 
                  key={index}
                  className={`relative flex flex-col rounded-3xl transition-all duration-300 border backdrop-blur-sm overflow-hidden ${
                    item.recommended || activeTab === 'core'
                      ? 'bg-gradient-to-b from-brand-surface/90 to-brand-dark/90 border-brand-primary/30 shadow-2xl shadow-brand-primary/10' 
                      : 'bg-white/5 border-white/10 hover:border-white/20 p-8'
                  }`}
                >
                  {/* Special Layout for Core Service - Split View */}
                   {activeTab === 'core' ? (
                       <div className="flex flex-col lg:flex-row h-full">
                           {/* Decoration */}
                           <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-brand-primary via-white to-brand-secondary z-20"></div>
                           <div className="absolute top-0 right-0 p-6 z-10">
                               <Crown className="text-yellow-500 w-10 h-10 opacity-20" />
                           </div>

                           {/* Left Column: Core Value */}
                           <div className="flex-1 p-8 md:p-10 border-b lg:border-b-0 lg:border-r border-white/10 flex flex-col">
                                <h4 className="font-bold text-white mb-3 text-3xl">{item.name}</h4>
                                <p className="text-gray-400 leading-relaxed text-lg mb-8">{item.description}</p>
                                
                                {item.featuresTitle && (
                                    <h5 className="text-brand-primary font-bold text-lg mb-6 flex items-center">
                                    <Layers className="w-5 h-5 mr-2" />
                                    {item.featuresTitle}
                                    </h5>
                                )}
                                <div className="space-y-6 flex-grow">
                                    {item.features.map((feature, idx) => (
                                        <div key={idx} className="flex items-start">
                                            <Check className="w-6 h-6 mr-3 flex-shrink-0 mt-1 text-yellow-500" />
                                            {renderFeatureText(feature, true)}
                                        </div>
                                    ))}
                                </div>
                                <div className="mt-8">
                                    <Button 
                                        variant="primary"
                                        className="w-full text-lg py-4"
                                        onClick={onContactClick}
                                    >
                                        申请全案咨询合伙人名额
                                    </Button>
                                </div>
                           </div>

                           {/* Right Column: Partnership */}
                           {item.partnership && (
                               <div className="lg:w-[450px] bg-gradient-to-br from-yellow-900/10 to-black/50 p-8 md:p-10 flex flex-col justify-center relative group">
                                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
                                    
                                    <div className="relative z-10">
                                        <div className="inline-block px-3 py-1 rounded-full bg-yellow-500/20 border border-yellow-500/30 text-yellow-500 text-xs font-bold mb-4">
                                            LIMITED ACCESS
                                        </div>
                                        <h5 className="text-2xl font-bold text-yellow-500 mb-2">{item.partnership.title}</h5>
                                        <p className="text-yellow-200/80 text-sm mb-6">{item.partnership.subtitle}</p>
                                        
                                        <div className="space-y-6">
                                            {item.partnership.benefits.map((benefit, bIdx) => (
                                                <div key={bIdx} className="bg-black/40 rounded-xl p-5 border border-yellow-500/10 backdrop-blur-md">
                                                    <h6 className="text-yellow-100 font-bold text-base mb-2 flex items-center">
                                                        <Sparkles className="w-4 h-4 mr-2 text-yellow-500" />
                                                        {benefit.title}
                                                    </h6>
                                                    <p className="text-gray-400 text-sm leading-relaxed">{benefit.desc}</p>
                                                </div>
                                            ))}
                                        </div>
                                        
                                        <p className="text-gray-500 text-xs mt-6 italic opacity-70">
                                            * 仅限各细分赛道首位签约合作伙伴
                                        </p>
                                    </div>
                               </div>
                           )}
                       </div>
                   ) : (
                       /* Standard Layout for other tabs */
                       <div className="p-8 md:p-10 h-full flex flex-col">
                            <div className="mb-6">
                                <h4 className="font-bold text-white mb-3 text-xl">{item.name}</h4>
                                {item.price && (
                                    <div className="text-3xl font-bold text-brand-secondary mb-2">{item.price}</div>
                                )}
                                <p className="text-gray-400 leading-relaxed text-sm min-h-[40px]">{item.description}</p>
                            </div>

                            {item.badge && (
                                <div className="mb-6 p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg text-yellow-500 text-sm font-semibold flex items-center justify-center">
                                    {item.badge}
                                </div>
                            )}

                            <div className="space-y-5 mb-8 flex-grow">
                                {item.features.map((feature, idx) => (
                                    <div key={idx} className="flex items-start">
                                        <Check className="w-6 h-6 mr-3 flex-shrink-0 mt-1 text-brand-primary" />
                                        {renderFeatureText(feature, false)}
                                    </div>
                                ))}
                            </div>

                            <div className="mt-auto pt-4">
                                <Button 
                                    variant="outline"
                                    className="w-full text-lg py-4"
                                    onClick={onContactClick}
                                >
                                    {activeTab === 'standard' ? '立即购买' : '预约咨询'}
                                </Button>
                            </div>
                       </div>
                   )}
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
