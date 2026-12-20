import React from 'react';
import { Smartphone, Search, Target, ArrowRight } from 'lucide-react';

export const GoogleVsSocial: React.FC = () => {
  return (
    <section className="py-20 md:py-28 bg-[#17175C] relative border-y border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#1D1D68] border border-white/10 text-xs font-semibold text-[#7C8CFF]">
            Comportamento de Compra
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Existe uma diferença entre <span className="text-white/70">ser visto</span> e{' '}
            <span className="text-[#4F6BFF]">ser encontrado</span>.
          </h2>
          <p className="text-base sm:text-lg text-[#B8B9D6] leading-relaxed">
            Muitas empresas investem tempo tentando chamar a atenção de quem está apenas passando o tempo, enquanto
            ignoram quem já está com o cartão na mão procurando uma solução.
          </p>
        </div>

        {/* Visual Comparison Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          
          {/* Box 1: Redes Sociais */}
          <div className="bg-[#11114E] border border-white/10 rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-lg">
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#B8B9D6]">
                    <Smartphone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#B8B9D6]">Feed / Rolagem</span>
                    <h3 className="text-lg sm:text-xl font-bold text-white">Instagram / Facebook</h3>
                  </div>
                </div>
                <span className="text-xs text-[#B8B9D6]/80 bg-white/5 px-2.5 py-1 rounded-md">Interrupção</span>
              </div>

              <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-2">
                <div className="text-xs text-[#B8B9D6] font-medium">Estado mental do usuário:</div>
                <div className="text-sm italic text-white/90">
                  "Será que alguém vai se interessar pelo meu anúncio enquanto vê vídeos e fotos de amigos?"
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <div className="flex items-start gap-2.5 text-sm text-[#B8B9D6]">
                  <span className="text-[#FF5C70] mt-0.5">•</span>
                  <span>A pessoa está apenas navegando por distração e entretenimento.</span>
                </div>
                <div className="flex items-start gap-2.5 text-sm text-[#B8B9D6]">
                  <span className="text-[#FF5C70] mt-0.5">•</span>
                  <span>Você precisa interromper a atenção dela para tentar despertar interesse.</span>
                </div>
                <div className="flex items-start gap-2.5 text-sm text-[#B8B9D6]">
                  <span className="text-[#FF5C70] mt-0.5">•</span>
                  <span>Maior taxa de curiosos e menor intenção de compra imediata.</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 text-xs text-[#B8B9D6]">
              Foco em: Descoberta passiva e lembrança de marca
            </div>
          </div>

          {/* Box 2: Google */}
          <div className="bg-[#1D1D68] border border-[#4F6BFF]/40 rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-xl ring-1 ring-[#4F6BFF]/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#4F6BFF]/10 rounded-full blur-2xl pointer-events-none" />

            <div className="space-y-4 relative z-10">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#4F6BFF]/20 border border-[#4F6BFF]/40 flex items-center justify-center text-[#7C8CFF]">
                    <Search className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#35D39A]">Busca Ativa</span>
                    <h3 className="text-lg sm:text-xl font-bold text-white">Google Perfil da Empresa</h3>
                  </div>
                </div>
                <span className="text-xs font-semibold text-[#35D39A] bg-[#35D39A]/15 border border-[#35D39A]/30 px-2.5 py-1 rounded-md">
                  Intenção Real
                </span>
              </div>

              <div className="p-4 rounded-xl bg-[#11114E] border border-white/10 space-y-2">
                <div className="text-xs text-[#7C8CFF] font-medium">Estado mental do usuário:</div>
                <div className="text-sm font-semibold text-white">
                  "Preciso encontrar isso agora perto de mim para resolver meu problema."
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <div className="flex items-start gap-2.5 text-sm text-white/90">
                  <span className="text-[#35D39A] font-bold mt-0.5">✓</span>
                  <span>A pessoa já possui uma intenção clara de compra ou contratação.</span>
                </div>
                <div className="flex items-start gap-2.5 text-sm text-white/90">
                  <span className="text-[#35D39A] font-bold mt-0.5">✓</span>
                  <span>Ela pesquisa ativamente quando tem uma dor, urgência ou necessidade.</span>
                </div>
                <div className="flex items-start gap-2.5 text-sm text-white/90">
                  <span className="text-[#35D39A] font-bold mt-0.5">✓</span>
                  <span>Pronta para ligar, traçar rota, pedir orçamento ou visitar o local.</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 text-xs font-semibold text-[#35D39A] flex items-center gap-1.5 relative z-10">
              <Target className="w-4 h-4 text-[#35D39A]" />
              <span>Alta conversão: usuário em momento de decisão</span>
            </div>
          </div>

        </div>

        {/* Concluding takeaway bar */}
        <div className="mt-12 max-w-3xl mx-auto p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-[#1D1D68] via-[#242477] to-[#1D1D68] border border-white/15 text-center shadow-xl">
          <p className="text-lg sm:text-xl font-bold text-white tracking-tight flex items-center justify-center gap-2 flex-wrap">
            <span>O Google não cria necessidade:</span>
            <span className="text-[#35D39A] underline decoration-[#35D39A]/40 underline-offset-4">
              ele captura uma demanda que já existe.
            </span>
          </p>
          <p className="text-xs sm:text-sm text-[#B8B9D6] mt-2">
            Se a sua empresa não estiver bem posicionada, essa demanda é entregue de bandeja para o seu concorrente.
          </p>
        </div>

      </div>
    </section>
  );
};
