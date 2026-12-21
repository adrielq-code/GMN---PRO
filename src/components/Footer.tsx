import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { openWhatsApp, WHATSAPP_MESSAGES } from '../data/config';

export const Footer: React.FC = () => {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#11114E] border-t border-white/10 pt-16 pb-24 md:pb-16 text-[#B8B9D6] text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-10 border-b border-white/10">
          {/* Brand */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#4F6BFF] to-[#1D1D68] flex items-center justify-center font-bold text-white text-base shadow-sm border border-white/15">
                G
              </div>
              <span className="text-xl font-extrabold tracking-tight text-white">
                GMB<span className="text-[#4F6BFF]">·</span>PRO
              </span>
            </div>
            <p className="text-xs text-[#B8B9D6]">
              Especialista em Google Perfil da Empresa
            </p>
          </div>

          {/* Quick Navigation Links */}
          <nav className="flex flex-wrap items-center gap-6 text-xs font-medium">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Início
            </button>
            <button
              onClick={() => scrollTo('#como-funciona')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Como funciona
            </button>
            <button
              onClick={() => scrollTo('#o-que-fazemos')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              O que fazemos
            </button>
            <button
              onClick={() => scrollTo('#investimento')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Investimento
            </button>
            <button
              onClick={() => scrollTo('#faq')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              FAQ
            </button>
            <button
              onClick={() => openWhatsApp(WHATSAPP_MESSAGES.header)}
              className="text-[#4F6BFF] hover:text-[#617AFF] font-semibold flex items-center gap-1 cursor-pointer"
            >
              <span>WhatsApp</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
            <a
              href="https://instagram.com/adrielqueirozmarketing"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              @adrielqueirozmarketing
            </a>
          </nav>
        </div>

        {/* Legal and Disclaimer */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left text-[#B8B9D6]/80 text-[11px]">
          <div>
            &copy; 2026 GMB·PRO. Todos os direitos reservados.
          </div>
          <div>
            Google e Google Perfil da Empresa são marcas registradas da Google LLC. A GMB·PRO é uma consultoria independente especializada.
          </div>
        </div>

      </div>
    </footer>
  );
};
