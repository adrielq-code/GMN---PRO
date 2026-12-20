import React from 'react';
import { Check, ArrowRight, ShieldCheck } from 'lucide-react';
import { openWhatsApp, WHATSAPP_MESSAGES } from '../data/config';

export const PricingSection: React.FC = () => {
  return (
    <section id="planos" className="py-20 md:py-28 bg-[#11114E] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#1D1D68] border border-white/10 text-xs font-semibold text-[#7C8CFF]">
            Investimento Transparente
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Escolha o período ideal para <span className="text-[#4F6BFF]">começar</span>
          </h2>
          <p className="text-base sm:text-lg text-[#B8B9D6] leading-relaxed">
            Sem mensalidades ocultas ou contratos amarrados. Estruture seu perfil com foco em qualidade e retorno.
          </p>
        </div>

        {/* 2 Premium Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto items-stretch">
          
          {/* Plano 1: 1 MÊS */}
          <div className="bg-[#17175C] border border-white/15 rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-8 shadow-xl hover:border-white/25 transition-all duration-200">
            <div className="space-y-6">
              
              {/* Card Header & Badge */}
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#7C8CFF] bg-[#1D1D68] px-3 py-1 rounded-md border border-white/10">
                    COMEÇO
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-black text-white mt-3">
                    1 MÊS
                  </h3>
                </div>
              </div>

              {/* Price display */}
              <div className="space-y-1">
                <div className="flex items-baseline gap-1">
                  <span className="text-sm font-semibold text-[#B8B9D6]">R$</span>
                  <span className="text-4xl sm:text-5xl font-black text-white tracking-tight tabular-nums">
                    490
                  </span>
                  <span className="text-xs text-[#B8B9D6] font-medium ml-1">à vista</span>
                </div>
                <div className="text-sm text-[#35D39A] font-semibold">
                  ou 12x de R$ 55
                </div>
              </div>

              <p className="text-xs sm:text-sm text-[#B8B9D6]">
                Ideal para estruturar e otimizar todo o perfil pela primeira vez com rigor profissional.
              </p>

              {/* Inclusions List */}
              <ul className="space-y-3 pt-2">
                {[
                  'Diagnóstico do perfil',
                  'Otimização da categoria',
                  'Otimização das informações',
                  'Descrição estratégica',
                  'Serviços',
                  'Horários',
                  'Fotos e elementos do perfil',
                  'Estratégia de otimização',
                  'Relatório ao final do período',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-xs sm:text-sm text-white/90">
                    <Check className="w-4 h-4 text-[#35D39A] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA Button */}
            <div className="pt-4 border-t border-white/10 space-y-3">
              <button
                onClick={() => openWhatsApp(WHATSAPP_MESSAGES.plano1)}
                className="w-full flex items-center justify-center gap-2 py-4 px-6 text-sm font-bold text-white bg-[#1D1D68] hover:bg-[#242477] border border-white/20 rounded-xl transition-all duration-200 cursor-pointer shadow-md active:scale-[0.99] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F6BFF]"
              >
                <span>QUERO COMEÇAR</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <div className="text-center text-[11px] text-[#B8B9D6]">
                Atendimento direto via WhatsApp sem intermediários
              </div>
            </div>
          </div>

          {/* Plano 2: 3 MESES */}
          <div className="bg-[#1D1D68] border border-[#4F6BFF]/50 rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-8 shadow-2xl relative ring-1 ring-[#4F6BFF]/30 overflow-hidden hover:border-[#4F6BFF] transition-all duration-200">
            <div className="absolute top-0 right-0 w-36 h-36 bg-[#4F6BFF]/10 rounded-full blur-2xl pointer-events-none" />

            <div className="space-y-6 relative z-10">
              
              {/* Card Header & Badge */}
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#35D39A] bg-[#35D39A]/15 border border-[#35D39A]/30 px-3 py-1 rounded-md">
                    ACOMPANHAMENTO
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-black text-white mt-3">
                    3 MESES
                  </h3>
                </div>
              </div>

              {/* Price display */}
              <div className="space-y-1">
                <div className="flex items-baseline gap-1">
                  <span className="text-sm font-semibold text-[#B8B9D6]">R$</span>
                  <span className="text-4xl sm:text-5xl font-black text-white tracking-tight tabular-nums">
                    1.200
                  </span>
                  <span className="text-xs text-[#B8B9D6] font-medium ml-1">à vista</span>
                </div>
                <div className="text-sm text-[#35D39A] font-semibold">
                  ou 12x de R$ 120
                </div>
              </div>

              <p className="text-xs sm:text-sm text-[#B8B9D6]">
                Para quem busca estrutura profunda e acompanhamento contínuo das métricas com novos refinamentos.
              </p>

              {/* Inclusions List */}
              <ul className="space-y-3 pt-2">
                {[
                  'Tudo do plano de 1 mês',
                  'Acompanhamento por 3 meses',
                  'Estratégia de avaliações',
                  'Ajustes contínuos',
                  'Conteúdo para o perfil',
                  'Monitoramento de desempenho',
                  'Novas otimizações',
                  'Relatórios periódicos',
                ].map((item, idx) => (
                  <li key={item} className="flex items-center gap-2.5 text-xs sm:text-sm text-white font-medium">
                    <Check className={`w-4 h-4 shrink-0 ${idx === 0 ? 'text-[#7C8CFF]' : 'text-[#35D39A]'}`} />
                    <span className={idx === 0 ? 'text-[#7C8CFF] font-bold' : 'text-white'}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA Button */}
            <div className="pt-4 border-t border-white/10 space-y-3 relative z-10">
              <button
                onClick={() => openWhatsApp(WHATSAPP_MESSAGES.plano3)}
                className="w-full flex items-center justify-center gap-2 py-4 px-6 text-sm font-bold text-white bg-[#4F6BFF] hover:bg-[#617AFF] rounded-xl transition-all duration-200 cursor-pointer shadow-lg shadow-[#4F6BFF]/25 active:scale-[0.99] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>QUERO ACOMPANHAR</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <div className="text-center text-[11px] text-[#B8B9D6]">
                Acompanhamento próximo e direcionado de especialista
              </div>
            </div>
          </div>

        </div>

        {/* Security Reassurance */}
        <div className="mt-12 text-center text-xs text-[#B8B9D6] flex items-center justify-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[#35D39A]" />
          <span>Acesso via convite de gerenciador do Google &bull; Não requer envio de senhas pessoais</span>
        </div>

      </div>
    </section>
  );
};
