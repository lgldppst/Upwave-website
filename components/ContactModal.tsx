import React from 'react';
import { X, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const { content } = useLanguage();
  const modal = content.modal;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-md cursor-pointer"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="relative bg-white rounded-3xl p-8 w-full max-w-sm shadow-2xl z-10 overflow-hidden"
          >
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors text-gray-500"
            >
              <X size={20} />
            </button>

            <div className="text-center">
              <div className="w-16 h-16 bg-brand-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <MessageCircle className="w-8 h-8 text-brand-primary" />
              </div>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-2">{modal.title}</h3>
              <p className="text-gray-500 text-sm mb-8">
                {modal.subtitle}<br/>
                <span className="font-semibold text-brand-primary">{modal.highlight}</span>
              </p>

              <div className="bg-gray-50 p-4 rounded-2xl border-2 border-dashed border-gray-200 mb-6 inline-block">
                <img 
                  src="https://youke1.picui.cn/s1/2025/11/27/69280a8c875a4.png" 
                  alt="WeChat QR Code" 
                  className="w-48 h-48 object-cover rounded-lg"
                />
              </div>

            </div>
            
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-primary to-brand-secondary"></div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
