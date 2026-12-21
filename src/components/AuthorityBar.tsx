import React from 'react';
import { Award, Compass, TrendingUp } from 'lucide-react';

export const AuthorityBar: React.FC = () => {
  return (
    <section className="bg-[#17175C] border-y border-white/10 py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 items-center justify-center text-center md:text-left">
          
          {/* Item 1: +150 otimizações e ajustes */}
          <div className="flex items-center justify-center md:justify-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#1D1D68] border border-white/10 flex items-center justify-center text-[#4F6BFF] shrink-0 shadow-inner">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight tabular-nums">
                +150
              </div>
              <div className="text-xs sm:text-sm font-medium text-[#B8B9D6]">
                empresas otimizadas
              </div>
            </div>
          </div>

          {/* Item 2: Especialista em Google Perfil da Empresa */}
          <div className="flex items-center justify-center md:justify-start gap-4 border-t md:border-t-0 md:border-l border-white/10 pt-4 md:pt-0 md:pl-8">
            <div className="w-12 h-12 rounded-xl bg-[#1D1D68] border border-white/10 flex items-center justify-center text-[#35D39A] shrink-0 shadow-inner">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <div className="text-base sm:text-lg font-bold text-white tracking-tight">
                Especialista
              </div>
              <div className="text-xs sm:text-sm font-medium text-[#B8B9D6]">
                em Google Perfil da Empresa
              </div>
            </div>
          </div>

          {/* Item 3: Estratégia focada em negócios locais */}
          <div className="flex items-center justify-center md:justify-start gap-4 border-t md:border-t-0 md:border-l border-white/10 pt-4 md:pt-0 md:pl-8">
            <div className="w-12 h-12 rounded-xl bg-[#1D1D68] border border-white/10 flex items-center justify-center text-[#7C8CFF] shrink-0 shadow-inner">
              <Compass className="w-6 h-6" />
            </div>
            <div>
              <div className="text-base sm:text-lg font-bold text-white tracking-tight">
                Estratégia focada
              </div>
              <div className="text-xs sm:text-sm font-medium text-[#B8B9D6]">
                em negócios locais
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
