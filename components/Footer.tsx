
import React from 'react';
import { Mail, MapPin } from 'lucide-react';

export const Footer = () => {
  return (
    <footer id="contact" className="relative z-10 bg-brand-surface border-t border-white/10 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          
          <div className="col-span-1 md:col-span-1">
            <h3 className="text-2xl font-bold text-white mb-4">Upwave AI</h3>
            <p className="text-gray-400 font-medium mb-2">杭州升澜智能科技有限责任公司</p>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              我们不仅提供咨询，更构建可复制的增长基础设施。从数据洞察到执行落地，为您打造下一个 TikTok 爆品。
            </p>
            <div className="flex space-x-4">
                {/* Social Placeholders */}
                <a href="mailto:zxxzj30@gmail.com" className="w-8 h-8 bg-white/5 rounded-full flex items-center justify-center text-gray-400 hover:bg-brand-primary hover:text-white transition-colors cursor-pointer">
                    <Mail size={16} />
                </a>
                <div className="w-8 h-8 bg-white/5 rounded-full flex items-center justify-center text-gray-400 hover:bg-brand-primary hover:text-white transition-colors cursor-pointer">
                    <MapPin size={16} />
                </div>
            </div>
          </div>
          
          <div>
             <h4 className="text-white font-semibold mb-6">联系我们</h4>
             <ul className="space-y-4 text-sm text-gray-400">
                <li>商务合作: zxxzj30@gmail.com</li>
                <li>加入我们: zxxzj30@gmail.com</li>
             </ul>
          </div>

          <div className="flex flex-col md:items-end">
            <h4 className="text-lg font-semibold text-white mb-4">企业微信咨询</h4>
            <div className="bg-white p-2 rounded-lg inline-block shadow-xl">
               <img src="https://youke1.picui.cn/s1/2025/11/27/69280a8c875a4.png" alt="Contact WeChat" className="w-32 h-32" />
            </div>
            <p className="text-gray-400 mt-3 text-xs">扫码添加专家顾问</p>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm">© 2024 杭州升澜智能科技有限责任公司 All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-500 hover:text-white text-sm">隐私政策</a>
            <a href="#" className="text-gray-500 hover:text-white text-sm">服务条款</a>
          </div>
        </div>
      </div>
    </footer>
  );
};