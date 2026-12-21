import React from 'react';
import { BarChart3, MapPin, MessageCircle, Phone, Route, Star } from 'lucide-react';

const cases = [
  {
    segment: 'Clínica médica',
    city: 'Caruaru/PE',
    rating: '5,0',
    reviews: '290 avaliações',
    views: '21.861',
    interactions: '2.960 interações',
    highlights: [
      { icon: Phone, label: '423 chamadas' },
      { icon: MessageCircle, label: '779 cliques no chat' },
      { icon: Route, label: '1.623 pedidos de rota' },
    ],
  },
  {
    segment: 'Clínica de oftalmologia',
    city: 'Belo Jardim/PE',
    rating: '4,9',
    reviews: '12 avaliações',
    views: '2.510',
    interactions: '596 interações',
    highlights: [
      { icon: Phone, label: '226 chamadas' },
      { icon: Route, label: '345 pedidos de rota' },
      { icon: BarChart3, label: '353 pesquisas exibiram o perfil' },
    ],
  },
  {
    segment: 'Clínica de estética',
    city: 'Belo Jardim/PE',
    rating: '5,0',
    reviews: '57 avaliações',
    views: '2.112',
    interactions: '281 interações',
    highlights: [
      { icon: Route, label: '226 pedidos de rota' },
      { icon: MessageCircle, label: '38 cliques no chat' },
      { icon: BarChart3, label: '282 pesquisas exibiram o perfil' },
    ],
  },
];

export const ProofSection: React.FC = () => {
  return (
    <section className="py-20 md:py-28 bg-[#11114E] relative border-y border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#1D1D68] border border-white/10 text-xs font-semibold text-[#35D39A]">
            <BarChart3 className="w-3.5 h-3.5" />
            Dados oficiais do Google
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Perfis que geram <span className="text-[#35D39A]">contato de verdade</span>
          </h2>
          <p className="text-base sm:text-lg text-[#B8B9D6] leading-relaxed">
            Números reais de perfis sob gestão, lidos na área de desempenho do Google Perfil da Empresa
            entre julho e dezembro de 2026. Sem promessa de resultado: é o que um perfil bem cuidado
            coloca na frente de quem já está procurando.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          {cases.map((item) => (
            <article
              key={`${item.segment}-${item.city}`}
              className="p-6 sm:p-8 rounded-3xl bg-[#1D1D68] border border-white/10 hover:border-[#35D39A]/50 transition-all duration-200 shadow-2xl flex flex-col"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-lg font-bold text-white tracking-tight">{item.segment}</h3>
                  <p className="text-sm text-[#B8B9D6] mt-1 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#7C8CFF]" />
                    {item.city}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-sm font-bold text-white flex items-center justify-end gap-1">
                    <Star className="w-4 h-4 text-[#FFC24B] fill-[#FFC24B]" />
                    {item.rating}
                  </p>
                  <p className="text-xs text-[#B8B9D6] mt-1">{item.reviews}</p>
                </div>
              </div>

              <div className="mt-8">
                <p className="text-4xl sm:text-5xl font-black text-white tracking-tighter tabular-nums">
                  {item.views}
                </p>
                <p className="text-sm font-semibold text-[#35D39A] mt-2">
                  pessoas visualizaram o perfil
                </p>
                <p className="text-sm text-[#B8B9D6] mt-1">{item.interactions} no período</p>
              </div>

              <ul className="mt-8 pt-6 border-t border-white/10 space-y-3">
                {item.highlights.map((highlight) => {
                  const Icon = highlight.icon;
                  return (
                    <li key={highlight.label} className="flex items-center gap-3 text-sm text-white/90">
                      <span className="w-8 h-8 rounded-lg bg-[#4F6BFF]/20 text-[#7C8CFF] flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4" />
                      </span>
                      {highlight.label}
                    </li>
                  );
                })}
              </ul>
            </article>
          ))}
        </div>

        <p className="text-center text-xs text-[#B8B9D6] mt-8">
          Fonte: área “Desempenho” do Google Perfil da Empresa, julho a dezembro de 2026.
          Resultados variam por nicho, cidade e concorrência.
        </p>
      </div>
    </section>
  );
};
