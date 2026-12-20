import React from 'react';
import { Check, ShieldCheck, Focus, Layers, Sparkles } from 'lucide-react';

export const AuthoritySection: React.FC = () => {
  const focusAreas = [
    { title: 'Estrutura', desc: 'Conformidade rígida com os requisitos do algoritmo local.' },
    { title: 'Categorias', desc: 'Mapeamento minucioso da primária e das secundárias certas.' },
    { title: 'Serviços', desc: 'Detalhamento comercial com termos de alta intenção.' },
    { title: 'Informações', desc: 'Consistência de horários, telefones, links e raio de atuação.' },
    { title: 'Avaliações', desc: 'Estratégia ética para coleta e respostas com palavras-chave.' },
    { title: 'Conteúdo', desc: 'Fotos profissionais e postagens que engajam e convertem.' },
    { title: 'Presença Local', desc: 'Fortalecimento da relevância geográfica perante a concorrência.' },
    { title: 'Acompanhamento', desc: 'Ajustes finos contínuos e leitura de métricas oficiais.' },
  ];

  return (
    <section className="py-20 md:py-28 bg-[#17175C] relative border-y border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Massive visual stat */}
          <div className="lg:col-span-5 text-center lg:text-left space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#1D1D68] border border-white/10 text-xs font-semibold text-[#7C8CFF]">
              <Focus className="w-3.5 h-3.5" />
              Foco Exclusivo
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Especialização <span className="text-[#4F6BFF]">faz diferença</span>.
            </h2>

            <p className="text-base sm:text-lg text-[#B8B9D6] leading-relaxed">
              A <strong className="text-white font-semibold">GMB·PRO</strong> é focada em uma coisa:{' '}
              <span className="text-white font-medium">Google Perfil da Empresa</span>. Não dividimos nossa atenção
              com dezenas de serviços genéricos.
            </p>

            {/* Giant Stat Box */}
            <div className="p-8 rounded-3xl bg-[#1D1D68] border border-[#4F6BFF]/30 shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#4F6BFF]/10 rounded-full blur-2xl pointer-events-none" />
              <div className="text-5xl sm:text-6xl lg:text-7xl font-black text-white tracking-tighter tabular-nums">
                +100
              </div>
              <div className="text-lg sm:text-xl font-bold text-[#35D39A] mt-2">
                empresas otimizadas
              </div>
              <p className="text-xs text-[#B8B9D6] mt-2">
                Experiência prática acumulada em dezenas de nichos e cidades do Brasil.
              </p>
            </div>
          </div>

          {/* Right Column: 8 Pillars of Specialization */}
          <div className="lg:col-span-7 space-y-4">
            <div className="text-sm font-semibold text-white/90 mb-2 flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#4F6BFF]" />
              O foco especializado permite aprofundar cada pilar:
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {focusAreas.map((area) => (
                <div
                  key={area.title}
                  className="p-4 rounded-xl bg-[#1D1D68] border border-white/10 hover:border-[#4F6BFF]/50 transition-all duration-200 flex items-start gap-3 shadow-md"
                >
                  <div className="w-6 h-6 rounded-lg bg-[#4F6BFF]/20 text-[#7C8CFF] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white tracking-tight">
                      {area.title}
                    </h3>
                    <p className="text-xs text-[#B8B9D6] mt-1 leading-relaxed">
                      {area.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2 text-xs text-[#B8B9D6] flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#35D39A] shrink-0" />
              <span>Trabalho 100% alinhado com as políticas e diretrizes oficiais do Google.</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
