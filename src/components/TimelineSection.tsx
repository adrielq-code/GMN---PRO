import React from 'react';
import { Calendar, Check, AlertCircle, ArrowRight } from 'lucide-react';

export const TimelineSection: React.FC = () => {
  return (
    <section className="py-20 md:py-28 bg-[#17175C] relative border-y border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#1D1D68] border border-white/10 text-xs font-semibold text-[#7C8CFF]">
            Expectativas & Prazos
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Como funciona a <span className="text-[#4F6BFF]">otimização</span>?
          </h2>
          <p className="text-base sm:text-lg text-[#B8B9D6] leading-relaxed">
            Uma otimização completa, com começo, meio e entrega. Veja o que é feito no seu perfil e o que você recebe ao final.
          </p>
        </div>

        {/* Timeline Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto items-stretch">
          
          {/* Timeline 1: 1 Mês */}
          <div className="bg-[#1D1D68] border border-white/15 rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-xl relative">
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-[#4F6BFF]/20 border border-[#4F6BFF]/30 flex items-center justify-center text-[#7C8CFF]">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#7C8CFF]">Etapa única</span>
                    <h3 className="text-2xl font-black text-white">OTIMIZAÇÃO COMPLETA</h3>
                  </div>
                </div>
                <span className="text-xs font-bold text-white bg-white/10 px-3 py-1 rounded-full">
                  Estruturar & Otimizar
                </span>
              </div>

              <p className="text-sm text-[#B8B9D6]">
                Período voltado para sanar pendências críticas, reorganizar o perfil e implantar todas as configurações
                recomendadas pelo Google.
              </p>

              <div className="space-y-2.5 pt-2">
                <div className="text-xs font-semibold text-white/90">Foco em:</div>
                {[
                  'Diagnóstico aprofundado do perfil',
                  'Correção de inconsistências cadastrais',
                  'Estruturação de categorias primária e secundárias',
                  'Informações de contato e área de cobertura',
                  'Catálogo de serviços detalhado',
                  'Otimização da descrição comercial',
                  'Configuração estratégica de atributos',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-xs sm:text-sm text-white/90">
                    <Check className="w-4 h-4 text-[#35D39A] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#11114E] border border-white/10 text-xs text-[#B8B9D6]">
              Entrega de perfil 100% estruturado e pronto para responder às buscas locais com relatório final.
            </div>
          </div>

          {/* Timeline 2: 3 Meses */}
          <div className="bg-[#1D1D68] border border-[#35D39A]/40 rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-xl relative ring-1 ring-[#35D39A]/20">
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-[#35D39A]/20 border border-[#35D39A]/30 flex items-center justify-center text-[#35D39A]">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#35D39A]">Entrega</span>
                    <h3 className="text-2xl font-black text-white">RELATÓRIO + ORIENTAÇÕES</h3>
                  </div>
                </div>
                <span className="text-xs font-bold text-[#35D39A] bg-[#35D39A]/15 border border-[#35D39A]/30 px-3 py-1 rounded-full">
                  Sem mensalidade
                </span>
              </div>

              <p className="text-sm text-[#B8B9D6]">
                Ao final, você recebe o perfil estruturado e as orientações para manter fotos, avaliações e informações sempre atualizadas.
              </p>

              <div className="space-y-2.5 pt-2">
                <div className="text-xs font-semibold text-[#35D39A]">Você recebe:</div>
                {[
                  'Relatório do que foi diagnosticado e ajustado',
                  'Orientação para pedir e responder avaliações',
                  'Guia rápido de fotos e postagens do perfil',
                  'Checklist para manter horários e informações corretos',
                  'Atendimento direto com o especialista no WhatsApp',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-xs sm:text-sm text-white">
                    <Check className="w-4 h-4 text-[#35D39A] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#11114E] border border-white/10 text-xs text-white/90">
              Pagamento único: R$ 489 à vista ou 10x de R$ 60,53 no cartão.
            </div>
          </div>

        </div>

        {/* Mandatory Ethical Notice (No fake ranking promises) */}
        <div className="mt-12 max-w-4xl mx-auto p-5 rounded-2xl bg-[#11114E] border border-white/15 text-xs text-[#B8B9D6] space-y-1.5 text-center">
          <div className="font-bold text-white flex items-center justify-center gap-1.5">
            <AlertCircle className="w-4 h-4 text-[#7C8CFF]" />
            <span>Objetivo do trabalho:</span>
          </div>
          <p className="text-white/90">
            Aumentar a qualidade, relevância e aproveitamento do perfil com uma estrutura completa e correta.
          </p>
          <p className="text-[#B8B9D6]">
            <strong>Observação de conformidade:</strong> O posicionamento no Google depende de diversos fatores do algoritmo
            (como distância física do usuário, histórico e concorrência local) e não pode ser garantido por nenhum profissional ou agência.
          </p>
        </div>

      </div>
    </section>
  );
};
