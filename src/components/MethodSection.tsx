import React from 'react';
import { Search, LayoutGrid, Sliders, ShieldAlert, LineChart, Check } from 'lucide-react';

interface Step {
  step: string;
  title: string;
  icon: React.ReactNode;
  description: string;
  points: string[];
}

export const MethodSection: React.FC = () => {
  const steps: Step[] = [
    {
      step: '01',
      title: 'Diagnóstico',
      icon: <Search className="w-5 h-5 text-[#4F6BFF]" />,
      description: 'Análise aprofundada do perfil atual, estrutura de dados, consistência de informações, categorias ativas e mapeamento de oportunidades na sua região.',
      points: ['Auditoria de conformidade com as diretrizes', 'Mapeamento de concorrência local', 'Identificação de atributos negligenciados'],
    },
    {
      step: '02',
      title: 'Estrutura',
      icon: <LayoutGrid className="w-5 h-5 text-[#7C8CFF]" />,
      description: 'Organização minuciosa das informações vitais do seu negócio para garantir consistência cadastral e clareza para o cliente e para os algoritmos.',
      points: ['Definição precisa do raio de atendimento', 'Padronização de endereço e telefones', 'Horários regulares e de feriados'],
    },
    {
      step: '03',
      title: 'Otimização',
      icon: <Sliders className="w-5 h-5 text-[#35D39A]" />,
      description: 'Ajustes estratégicos de alta relevância: categoria principal, categorias complementares, redação persuasiva da descrição e catálogo detalhado de serviços.',
      points: ['Categoria primária de alto impacto', 'Descrições com palavras-chave geográficas', 'Catálogo de serviços com chamadas para ação'],
    },
    {
      step: '04',
      title: 'Autoridade',
      icon: <ShieldAlert className="w-5 h-5 text-amber-300" />,
      description: 'Estratégia sólida para fortalecer a reputação do negócio através de fotos geolocalizadas, postagens de conteúdo relevante e rotina ética de avaliações.',
      points: ['Diretrizes para captação contínua de avaliações', 'Respostas estratégicas com termos de busca', 'Curadoria de imagens de alta resolução'],
    },
    {
      step: '05',
      title: 'Acompanhamento',
      icon: <LineChart className="w-5 h-5 text-[#FF5C70]" />,
      description: 'Monitoramento contínuo das métricas da ferramenta, ajustes finos periódicos e relatórios transparentes para entender a evolução do ativo.',
      points: ['Análise de chamadas, rotas e cliques no site', 'Refinamentos baseados no comportamento do público', 'Relatório claro de status e evolução'],
    },
  ];

  return (
    <section id="o-que-fazemos" className="py-20 md:py-28 bg-[#17175C] relative border-y border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#1D1D68] border border-white/10 text-xs font-semibold text-[#7C8CFF]">
            Método GMB·PRO
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Não é apenas criar um perfil.{' '}
            <span className="text-[#4F6BFF]">É estruturar sua presença local.</span>
          </h2>
          <p className="text-base sm:text-lg text-[#B8B9D6] leading-relaxed">
            A GMB·PRO trabalha cada elemento estratégico do seu Perfil da Empresa para transformar um perfil básico em
            uma presença local completa, profissional e orientada a conversão.
          </p>
        </div>

        {/* 5 Numbered Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((item, index) => (
            <div
              key={item.step}
              className={`bg-[#1D1D68] border border-white/10 rounded-2xl p-6 sm:p-7 flex flex-col justify-between space-y-5 hover:border-white/25 hover:bg-[#242477] transition-all duration-200 group shadow-lg ${
                index === 3 ? 'lg:col-span-1' : index === 4 ? 'lg:col-span-2' : ''
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:scale-105 transition-transform">
                    {item.icon}
                  </div>
                  <span className="text-2xl font-black text-white/30 group-hover:text-[#4F6BFF] transition-colors tabular-nums">
                    {item.step}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-white transition-colors">
                    {item.step} &mdash; {item.title}
                  </h3>
                  <p className="text-sm text-[#B8B9D6] leading-relaxed mt-2">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 space-y-2">
                {item.points.map((pt) => (
                  <div key={pt} className="flex items-center gap-2 text-xs text-white/80">
                    <Check className="w-3.5 h-3.5 text-[#35D39A] shrink-0" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
