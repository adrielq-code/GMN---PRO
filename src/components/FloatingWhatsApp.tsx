import React, { useState, useEffect } from 'react';
import { MessageCircle, ArrowUpRight } from 'lucide-react';
import { openWhatsApp, WHATSAPP_MESSAGES } from '../data/config';

export const FloatingWhatsApp: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Appear after 150px scroll
      setIsVisible(window.scrollY > 150);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <>
      {/* Mobile Sticky Bottom Bar (Clean, compact, strictly adhering to <15% viewport height cap) */}
      <div className="fixed bottom-0 left-0 right-0 z-40 p-3 bg-[#11114E]/95 backdrop-blur-lg border-t border-white/10 sm:hidden animate-in slide-in-from-bottom duration-300">
        <button
          onClick={() => openWhatsApp(WHATSAPP_MESSAGES.hero)}
          className="w-full flex items-center justify-center gap-2.5 py-3.5 px-4 text-sm font-bold text-white bg-[#35D39A] hover:bg-[#2fc28d] active:scale-[0.98] rounded-xl shadow-lg shadow-[#35D39A]/20 transition-all cursor-pointer text-[#11114E]"
        >
          <MessageCircle className="w-5 h-5 fill-[#11114E] text-[#11114E]" />
          <span className="font-extrabold tracking-wide">FALAR NO WHATSAPP</span>
        </button>
      </div>

      {/* Desktop Floating Pill Button */}
      <div className="hidden sm:block fixed bottom-6 right-6 z-40 animate-in fade-in duration-300">
        <button
          onClick={() => openWhatsApp(WHATSAPP_MESSAGES.hero)}
          className="group flex items-center gap-3 px-5 py-3.5 rounded-full bg-[#35D39A] hover:bg-[#2fc28d] text-[#11114E] font-bold text-sm shadow-2xl shadow-[#35D39A]/30 hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          aria-label="Falar com especialista no WhatsApp"
        >
          <div className="relative">
            <MessageCircle className="w-5 h-5 fill-[#11114E] text-[#11114E]" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-white rounded-full animate-ping" />
          </div>
          <span className="font-extrabold tracking-tight">FALAR NO WHATSAPP</span>
          <ArrowUpRight className="w-4 h-4 opacity-75 group-hover:opacity-100 transition-opacity" />
        </button>
      </div>
    </>
  );
};
