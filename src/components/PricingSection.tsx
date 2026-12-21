import React from 'react';
import { Check, ArrowRight, ShieldCheck } from 'lucide-react';
import { openWhatsApp, WHATSAPP_MESSAGES } from '../data/config';

export const PricingSection: React.FC = () => {
  return (
    <section id="investimento" className="py-20 md:py-28 bg-[#11114E] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#1D1D68] border border-white/10 text-xs font-semibold text-[#7C8CFF]">
            Investimento Transparente
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Uma otimização completa. <span className="text-[#4F6BFF]">Um pagamento só.</span>
          </h2>
          <p className="text-base sm:text-lg text-[#B8B9D6] leading-relaxed">
            Sem mensalidade e sem contrato amarrado. Estruture seu perfil com quem já fez mais de 150 otimizações e ajustes no Google Meu Negócio.
          </p>
        </div>

        <div className="max-w-xl mx-auto">
          <div className="bg-[#1D1D68] border border-[#4F6BFF]/50 rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-8 shadow-2xl relative ring-1 ring-[#4F6BFF]/30 overflow-hidden hover:border-[#4F6BFF] transition-all duration-200">
            <div className="absolute top-0 right-0 w-36 h-36 bg-[#4F6BFF]/10 rounded-full blur-2xl pointer-events-none" />
            <div className="space-y-6 relative z-10">
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#35D39A] bg-[#35D39A]/15 border border-[#35D39A]/30 px-3 py-1 rounded-md">
                    OTIMIZAÇÃO COMPLETA
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-black text-white mt-3">
                    Google Perfil da Empresa
                  </h3>
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex items-baseline gap-1">
                  <span className="text-sm font-semibold text-[#B8B9D6]">R$</span>
                  <span className="text-4xl sm:text-5xl font-black text-white tracking-tight tabular-nums">489</span>
                  <span className="text-xs text-[#35D39A] font-semibold ml-1">à vista, com desconto</span>
                </div>
                <div className="text-sm text-[#B8B9D6] font-semibold">
                  ou 10x de R$ 60,53 no cartão <span className="text-white/50 font-normal">(total de R$ 605,26)</span>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-[#B8B9D6]">
                Ideal para estruturar e otimizar todo o perfil com rigor profissional, incluindo ajuda nas fotos e no SEO local da organização do perfil.
              </p>

              <ul className="space-y-3 pt-2">
                {[
                  'Diagnóstico completo do perfil',
                  'Categoria principal e secundárias',
                  'Informações, horários e canais de contato',
                  'Descrição estratégica com SEO local',
                  'Serviços cadastrados e organizados',
                  'Organização e orientação das fotos',
                  'Avaliações: auditoria e padrão de respostas',
                  'Relatório do que foi ajustado',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-xs sm:text-sm text-white font-medium">
                    <Check className="w-4 h-4 text-[#35D39A] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-white/10 space-y-3 relative z-10">
              <button
                onClick={() => openWhatsApp(WHATSAPP_MESSAGES.otimizacao)}
                className="w-full flex items-center justify-center gap-2 py-4 px-6 text-sm font-bold text-white bg-[#4F6BFF] hover:bg-[#617AFF] rounded-xl transition-all duration-200 cursor-pointer shadow-lg shadow-[#4F6BFF]/25 active:scale-[0.99] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>QUERO OTIMIZAR MEU PERFIL</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <div className="text-center text-[11px] text-[#B8B9D6]">
                Atendimento direto via WhatsApp, sem intermediários
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center text-xs text-[#B8B9D6] flex items-center justify-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[#35D39A]" />
          <span>Acesso via convite de gerenciador do Google &bull; Não requer envio de senhas pessoais</span>
        </div>
      </div>
    </section>
  );
};
