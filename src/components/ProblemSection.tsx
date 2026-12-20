import React from 'react';
import { X, Check, AlertCircle, ShieldCheck } from 'lucide-react';

export const ProblemSection: React.FC = () => {
  return (
    <section id="como-funciona" className="py-20 md:py-28 bg-[#11114E] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#1D1D68] border border-white/10 text-xs font-semibold text-[#7C8CFF]">
            Diagnóstico do Cenário Atual
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Seu cliente já está procurando.{' '}
            <span className="text-[#4F6BFF]">A questão é: ele encontra você?</span>
          </h2>
          <p className="text-base sm:text-lg text-[#B8B9D6] leading-relaxed">
            Quando alguém pesquisa no Google por um produto ou serviço local, o algoritmo apresenta as empresas mais
            relevantes e completas para aquela busca.
          </p>
          <p className="text-sm sm:text-base text-[#B8B9D6]/90 leading-relaxed">
            Seu negócio pode até já possuir um Perfil da Empresa cadastrado. Mas ter apenas o cadastro básico não significa
            que ele esteja bem estruturado, atualizado ou preparado para converter cliques em contatos reais.
          </p>
        </div>

        {/* 2 Comparative Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          
          {/* Card 1: Perfil sem estratégia */}
          <div className="bg-[#17175C] border border-[#FF5C70]/30 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl relative overflow-hidden group hover:border-[#FF5C70]/50 transition-colors">
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div className="space-y-1">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#FF5C70]">Cenário Comum</span>
                <h3 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
                  <span>Perfil sem estratégia</span>
                </h3>
              </div>
              <div className="w-10 h-10 rounded-xl bg-[#FF5C70]/10 border border-[#FF5C70]/20 flex items-center justify-center text-[#FF5C70]">
                <AlertCircle className="w-5 h-5" />
              </div>
            </div>

            <p className="text-sm text-[#B8B9D6]">
              Perde posições para concorrentes, passa insegurança para novos clientes e deixa dinheiro na mesa todos os dias.
            </p>

            <ul className="space-y-3.5 pt-2">
              {[
                'Informações incompletas',
                'Categoria mal definida',
                'Poucas informações relevantes',
                'Fotos desatualizadas',
                'Pouca estratégia de avaliações',
                'Recursos pouco aproveitados',
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-[#B8B9D6]">
                  <div className="w-5 h-5 rounded-full bg-[#FF5C70]/15 text-[#FF5C70] flex items-center justify-center shrink-0">
                    <X className="w-3.5 h-3.5" />
                  </div>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4 border-t border-white/10">
              <div className="text-xs text-[#FF5C70] font-medium flex items-center gap-1.5">
                <span>Resultado:</span>
                <span className="text-white/80">Baixa visibilidade e clientes indo para concorrentes</span>
              </div>
            </div>
          </div>

          {/* Card 2: Perfil otimizado */}
          <div className="bg-[#1D1D68] border border-[#35D39A]/40 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl relative overflow-hidden group hover:border-[#35D39A]/70 transition-colors ring-1 ring-[#35D39A]/20">
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div className="space-y-1">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#35D39A]">Padrão GMB·PRO</span>
                <h3 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
                  <span>Perfil otimizado</span>
                </h3>
              </div>
              <div className="w-10 h-10 rounded-xl bg-[#35D39A]/10 border border-[#35D39A]/30 flex items-center justify-center text-[#35D39A]">
                <ShieldCheck className="w-5 h-5" />
              </div>
            </div>

            <p className="text-sm text-[#B8B9D6]">
              Ativo digital estruturado para ser encontrado na hora exata em que o cliente toma a decisão de compra.
            </p>

            <ul className="space-y-3.5 pt-2">
              {[
                'Estrutura completa',
                'Categorias estratégicas',
                'Serviços organizados',
                'Informações atualizadas',
                'Conteúdo visual adequado',
                'Estratégia de avaliações',
                'Monitoramento de desempenho',
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-white font-medium">
                  <div className="w-5 h-5 rounded-full bg-[#35D39A]/20 text-[#35D39A] flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                  </div>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4 border-t border-white/10">
              <div className="text-xs text-[#35D39A] font-medium flex items-center gap-1.5">
                <span>Resultado:</span>
                <span className="text-white">Mais chamadas qualificadas, rotas e oportunidades reais</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
