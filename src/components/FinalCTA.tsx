import React from 'react';
import { ArrowRight, MessageSquare, CheckCircle2 } from 'lucide-react';
import { openWhatsApp, WHATSAPP_MESSAGES } from '../data/config';

export const FinalCTA: React.FC = () => {
  return (
    <section className="py-24 md:py-32 bg-[#11114E] relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-[#4F6BFF]/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1D1D68] border border-[#4F6BFF]/40 text-xs font-semibold text-[#7C8CFF] shadow-sm">
          <span className="w-2 h-2 rounded-full bg-[#35D39A] animate-pulse" />
          <span>Pronto para o Próximo Nível</span>
        </div>

        {/* Title & Complement */}
        <div className="space-y-4 max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight">
            Sua empresa já está no Google.
          </h2>
          <p className="text-lg sm:text-2xl text-[#B8B9D6] font-medium leading-snug">
            A questão é: ela está sendo encontrada e aproveitando todo o potencial do seu perfil?
          </p>
        </div>

        {/* CTAs */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4 max-w-xl mx-auto">
          <button
            onClick={() => openWhatsApp(WHATSAPP_MESSAGES.finalCta)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-5 text-base font-bold text-white bg-[#4F6BFF] hover:bg-[#617AFF] rounded-2xl shadow-xl shadow-[#4F6BFF]/30 hover:shadow-[#4F6BFF]/50 transition-all duration-200 cursor-pointer active:scale-[0.99] focus:outline-none focus-visible:ring-2 focus-visible:ring-white whitespace-nowrap"
          >
            <span>QUERO MELHORAR MEU PERFIL</span>
            <ArrowRight className="w-5 h-5" />
          </button>

          <button
            onClick={() => openWhatsApp(WHATSAPP_MESSAGES.header)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-5 text-base font-semibold text-white bg-[#1D1D68] hover:bg-[#242477] border border-white/15 rounded-2xl transition-all duration-200 cursor-pointer active:scale-[0.99] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F6BFF] whitespace-nowrap"
          >
            <MessageSquare className="w-4 h-4 text-[#7C8CFF]" />
            <span>FALAR COM UM ESPECIALISTA</span>
          </button>
        </div>

        {/* Complementary helper text */}
        <div className="pt-2 text-xs sm:text-sm text-[#B8B9D6] flex items-center justify-center gap-2">
          <span>Clique e fale diretamente pelo WhatsApp.</span>
        </div>

        <div className="pt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-[#B8B9D6]">
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-[#35D39A]" />
            Sem compromisso
          </span>
          <span className="text-white/20">·</span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-[#35D39A]" />
            Resposta rápida
          </span>
          <span className="text-white/20">·</span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-[#35D39A]" />
            Atendimento direto com especialista
          </span>
        </div>

      </div>
    </section>
  );
};
