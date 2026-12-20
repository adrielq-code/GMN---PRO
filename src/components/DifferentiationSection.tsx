import React from 'react';
import { Target, Shuffle, CheckCircle, ArrowRight } from 'lucide-react';

export const DifferentiationSection: React.FC = () => {
  return (
    <section className="py-20 md:py-28 bg-[#11114E] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#1D1D68] border border-white/10 text-xs font-semibold text-[#7C8CFF]">
            Comparativo de Escopo
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Por que trabalhar com um <span className="text-[#4F6BFF]">especialista</span>?
          </h2>
          <p className="text-base sm:text-lg text-[#B8B9D6] leading-relaxed">
            Entenda como a especialização profunda se traduz em mais atenção aos detalhes e qualidade técnica
            na presença da sua empresa.
          </p>
        </div>

        {/* Comparison Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          
          {/* Card 1: Serviço Genérico */}
          <div className="bg-[#17175C] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-6 shadow-lg flex flex-col justify-between">
            <div className="space-y-5">
              <div className="flex items-center gap-3 pb-4 border-b border-white/10">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#B8B9D6]">
                  <Shuffle className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#B8B9D6]">Escopo Amplo</span>
                  <h3 className="text-xl font-bold text-white">Serviço Genérico</h3>
                </div>
              </div>

              <div className="space-y-4 text-sm text-[#B8B9D6]">
                <div className="p-3.5 rounded-xl bg-white/5 space-y-1">
                  <div className="font-semibold text-white">Marketing Amplo</div>
                  <div className="text-xs">Tentativa de atender múltiplos formatos e redes simultaneamente.</div>
                </div>

                <div className="p-3.5 rounded-xl bg-white/5 space-y-1">
                  <div className="font-semibold text-white">Vários Canais</div>
                  <div className="text-xs">Atenção dispersa entre redes sociais, e-mail marketing, design e anúncios.</div>
                </div>

                <div className="p-3.5 rounded-xl bg-white/5 space-y-1">
                  <div className="font-semibold text-white">Várias Prioridades</div>
                  <div className="text-xs">O Perfil da Empresa costuma ser tratado apenas como um cadastro secundário.</div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 text-xs text-[#B8B9D6]">
              Atendimento abrangente, porém com menor profundidade técnica em SEO local.
            </div>
          </div>

          {/* Card 2: GMB·PRO */}
          <div className="bg-[#1D1D68] border border-[#4F6BFF]/40 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl flex flex-col justify-between ring-1 ring-[#4F6BFF]/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#4F6BFF]/10 rounded-full blur-2xl pointer-events-none" />

            <div className="space-y-5 relative z-10">
              <div className="flex items-center gap-3 pb-4 border-b border-white/10">
                <div className="w-10 h-10 rounded-xl bg-[#4F6BFF]/20 border border-[#4F6BFF]/40 flex items-center justify-center text-[#7C8CFF]">
                  <Target className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#35D39A]">Solução Sob Medida</span>
                  <h3 className="text-xl font-bold text-white">GMB·PRO</h3>
                </div>
              </div>

              <div className="space-y-4 text-sm text-white/90">
                <div className="p-3.5 rounded-xl bg-[#11114E] border border-white/10 space-y-1">
                  <div className="font-semibold text-white flex items-center gap-1.5">
                    <CheckCircle className="w-3.5 h-3.5 text-[#35D39A]" />
                    Foco Específico no Google Perfil da Empresa
                  </div>
                  <div className="text-xs text-[#B8B9D6]">Dedicamos 100% da nossa energia neste canal de alta intenção de compra.</div>
                </div>

                <div className="p-3.5 rounded-xl bg-[#11114E] border border-white/10 space-y-1">
                  <div className="font-semibold text-white flex items-center gap-1.5">
                    <CheckCircle className="w-3.5 h-3.5 text-[#35D39A]" />
                    Análise Detalhada
                  </div>
                  <div className="text-xs text-[#B8B9D6]">Mapeamento cirúrgico de categorias, termos de pesquisa e atributos técnicos.</div>
                </div>

                <div className="p-3.5 rounded-xl bg-[#11114E] border border-white/10 space-y-1">
                  <div className="font-semibold text-white flex items-center gap-1.5">
                    <CheckCircle className="w-3.5 h-3.5 text-[#35D39A]" />
                    Processo Estruturado & Acompanhamento
                  </div>
                  <div className="text-xs text-[#B8B9D6]">Etapas claras com início, meio e evolução baseada em relatórios oficiais.</div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 text-xs font-semibold text-[#35D39A] relative z-10 flex items-center gap-1.5">
              <span>Máxima profundidade e qualidade na presença local da sua empresa.</span>
            </div>
          </div>

        </div>

        {/* Core Message Callout */}
        <div className="mt-12 max-w-3xl mx-auto p-6 rounded-2xl bg-[#17175C] border border-white/10 text-center shadow-lg">
          <p className="text-base sm:text-lg font-bold text-white">
            "Quando o objetivo é melhorar uma área específica, a especialização permite aprofundar o trabalho."
          </p>
        </div>

      </div>
    </section>
  );
};
