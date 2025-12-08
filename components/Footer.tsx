import React from 'react';
import { Mail, MapPin } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export const Footer = () => {
  const { content, language } = useLanguage();
  const footer = content.footer;

  return (
    <footer id="contact" className="relative z-10 bg-brand-surface border-t border-white/10 pt-16 pb-8 md:pt-20 md:pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12 mb-12 md:mb-16">

          <div className="col-span-1 md:col-span-1">
            <h3 className="text-2xl font-bold text-white mb-4">Upwave AI</h3>
            <p className="text-gray-400 font-medium mb-2">{footer.companyName}</p>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              {footer.description}
            </p>
            <div className="flex space-x-4">
              <a href="mailto:zxxzj30@gmail.com" className="w-8 h-8 bg-white/5 rounded-full flex items-center justify-center text-gray-400 hover:bg-brand-primary hover:text-white transition-colors cursor-pointer">
                <Mail size={16} />
              </a>
              <div className="w-8 h-8 bg-white/5 rounded-full flex items-center justify-center text-gray-400 hover:bg-brand-primary hover:text-white transition-colors cursor-pointer">
                <MapPin size={16} />
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 md:mb-6">{footer.contactTitle}</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li>zxxzj30@gmail.com</li>
            </ul>
          </div>

          <div className="flex flex-col md:items-end">
            <h4 className="text-lg font-semibold text-white mb-4">{footer.wechatTitle}</h4>
            <div className="bg-white p-2 rounded-lg inline-block shadow-xl w-fit">
              <img src="https://youke1.picui.cn/s1/2025/11/27/69280a8c875a4.png" alt="Contact WeChat" className="w-32 h-32" />
            </div>
            <p className="text-gray-400 mt-3 text-xs">{footer.wechatDesc}</p>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 md:gap-0">
          <div className="flex flex-col md:flex-row items-center gap-2 md:gap-6">
            <p className="text-gray-500 text-xs md:text-sm text-center md:text-left">{footer.rights}</p>
            {language === 'zh' && (
              <a
                href="https://beian.mps.gov.cn/#/query/webSearch?code=33018302001910"
                rel="noreferrer"
                target="_blank"
                className="flex items-center gap-1 text-gray-500 hover:text-white text-xs md:text-sm transition-colors"
              >
                <img src="https://beian.mps.gov.cn/web/assets/logo01.6189a29f.png" alt="备案图标" className="w-4 h-4" />
                <span>浙公网安备33018302001910号</span>
              </a>
            )}
          </div>
          <div className="flex space-x-6">
            <a href="#" className="text-gray-500 hover:text-white text-xs md:text-sm">{footer.privacy}</a>
            <a href="#" className="text-gray-500 hover:text-white text-xs md:text-sm">{footer.terms}</a>
          </div>
        </div>
      </div>
    </footer>
  );
};