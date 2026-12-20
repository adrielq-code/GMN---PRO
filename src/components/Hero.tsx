import React, { useState } from 'react';
import { Search, MapPin, Star, Phone, Navigation, Eye, MousePointerClick, CheckCircle2, ArrowRight } from 'lucide-react';
import { openWhatsApp, WHATSAPP_MESSAGES } from '../data/config';

interface SearchScenario {
  id: string;
  query: string;
  category: string;
  results: {
    name: string;
    rating: string;
    reviews: string;
    category: string;
    distance: string;
    status: string;
    featured: boolean;
  }[];
}

const SCENARIOS: SearchScenario[] = [
  {
    id: 'clinica',
    query: 'clínica médica perto de mim',
    category: 'Saúde & Bem-estar',
    results: [
      {
        name: 'Clínica Integrada Modelo',
        rating: '4.9',
        reviews: '(148)',
        category: 'Clínica Médica Especializada',
        distance: '0.8 km',
        status: 'Aberto · Fecha às 19:00',
        featured: true,
      },
      {
        name: 'Centro Clínico Regional',
        rating: '4.4',
        reviews: '(52)',
        category: 'Clínica Médica',
        distance: '1.4 km',
        status: 'Aberto · Fecha às 18:00',
        featured: false,
      },
      {
        name: 'Consultórios Médicos Associados',
        rating: '4.2',
        reviews: '(29)',
        category: 'Consultório Médico',
        distance: '2.1 km',
        status: 'Aberto · Fecha às 18:30',
        featured: false,
      },
    ],
  },
  {
    id: 'advogado',
    query: 'advogado perto de mim',
    category: 'Direito & Assessoria',
    results: [
      {
        name: 'Advocacia & Consultoria Estratégica',
        rating: '5.0',
        reviews: '(94)',
        category: 'Escritório de Advocacia',
        distance: '1.1 km',
        status: 'Aberto · Atendimento agendado',
        featured: true,
      },
      {
        name: 'Sociedade de Advogados Associados',
        rating: '4.3',
        reviews: '(41)',
        category: 'Escritório de Advocacia',
        distance: '1.9 km',
        status: 'Aberto · Fecha às 18:00',
        featured: false,
      },
      {
        name: 'Assessoria Jurídica Local',
        rating: '4.1',
        reviews: '(19)',
        category: 'Advogado',
        distance: '2.6 km',
        status: 'Aberto · Fecha às 17:30',
        featured: false,
      },
    ],
  },
  {
    id: 'oficina',
    query: 'oficina mecânica perto de mim',
    category: 'Serviços Automotivos',
    results: [
      {
        name: 'Centro Automotivo & Diagnóstico Pro',
        rating: '4.9',
        reviews: '(215)',
        category: 'Oficina Mecânica Especializada',
        distance: '0.6 km',
        status: 'Aberto · Fecha às 18:00',
        featured: true,
      },
      {
        name: 'Mecânica e Auto Elétrica Central',
        rating: '4.2',
        reviews: '(63)',
        category: 'Oficina Mecânica',
        distance: '1.8 km',
        status: 'Aberto · Fecha às 18:00',
        featured: false,
      },
      {
        name: 'Manutenção Automotiva Geral',
        rating: '4.0',
        reviews: '(34)',
        category: 'Mecânica Automotiva',
        distance: '2.4 km',
        status: 'Aberto · Fecha às 17:30',
        featured: false,
      },
    ],
  },
];

export const Hero: React.FC = () => {
  const [activeScenario, setActiveScenario] = useState<string>('clinica');
  const currentScenario = SCENARIOS.find((s) => s.id === activeScenario) || SCENARIOS[0];

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-[#11114E]">
      {/* Background Subtle Tech Ambient Gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[#4F6BFF]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-10 right-10 w-96 h-96 bg-[#1D1D68]/40 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Proposition & Copy */}
          <div className="lg:col-span-6 space-y-6 text-left">
            {/* Tagline / Subtitle indicator */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#1D1D68] border border-white/10 text-xs font-semibold text-[#7C8CFF] tracking-wide">
              <span className="w-2 h-2 rounded-full bg-[#35D39A] animate-pulse" />
              <span>Especialista em Google Perfil da Empresa</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[2.9rem] font-extrabold text-white tracking-tight leading-[1.15] text-balance">
              Sua empresa está aparecendo quando seus clientes procuram por você?
            </h1>

            {/* Subheadline */}
            <p className="text-base sm:text-lg text-[#B8B9D6] leading-relaxed max-w-xl">
              Todos os dias, pessoas procuram empresas, serviços e produtos no Google. A{' '}
              <strong className="text-white font-semibold">GMB·PRO</strong> estrutura e otimiza o seu Perfil da
              Empresa para transformar essas buscas em mais oportunidades reais para o seu negócio.
            </p>

            {/* CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
              <button
                onClick={() => openWhatsApp(WHATSAPP_MESSAGES.hero)}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-4 text-sm sm:text-base font-bold text-white bg-[#4F6BFF] hover:bg-[#617AFF] rounded-xl shadow-lg shadow-[#4F6BFF]/25 hover:shadow-[#4F6BFF]/40 transition-all duration-200 cursor-pointer active:scale-[0.99] focus:outline-none focus-visible:ring-2 focus-visible:ring-white whitespace-nowrap"
              >
                <span>QUERO APARECER MAIS NO GOOGLE</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => openWhatsApp(WHATSAPP_MESSAGES.header)}
                className="inline-flex items-center justify-center gap-2 px-6 py-4 text-sm sm:text-base font-semibold text-white bg-[#1D1D68] hover:bg-[#242477] border border-white/15 rounded-xl transition-all duration-200 cursor-pointer active:scale-[0.99] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F6BFF] whitespace-nowrap"
              >
                <span>FALAR COM UM ESPECIALISTA</span>
              </button>
            </div>

            {/* Quiet micro-guarantee / reassurance */}
            <div className="pt-2 flex items-center gap-4 text-xs text-[#B8B9D6]">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#35D39A]" />
                Atendimento direto via WhatsApp
              </span>
              <span className="text-white/20">·</span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#35D39A]" />
                Sem burocracia ou intermediários
              </span>
            </div>
          </div>

          {/* Right Column: High-Fidelity Local Search Simulation */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              
              {/* Floating Quick Indicators (Illustrative elements) */}
              <div className="hidden sm:flex absolute -top-4 -right-2 z-20 items-center gap-2 px-3 py-2 bg-[#17175C]/95 backdrop-blur-md border border-white/10 rounded-xl shadow-xl text-xs text-white">
                <Eye className="w-3.5 h-3.5 text-[#35D39A]" />
                <span>+ Visualizações no Mapa</span>
              </div>

              <div className="hidden sm:flex absolute -bottom-4 -left-2 z-20 items-center gap-2 px-3 py-2 bg-[#17175C]/95 backdrop-blur-md border border-white/10 rounded-xl shadow-xl text-xs text-white">
                <Phone className="w-3.5 h-3.5 text-[#4F6BFF]" />
                <span>+ Ligações & Rotas</span>
              </div>

              {/* Simulated Google Search Browser Frame */}
              <div className="bg-[#17175C] border border-white/15 rounded-2xl shadow-2xl overflow-hidden backdrop-blur-sm">
                
                {/* Search Header Bar */}
                <div className="p-4 bg-[#1D1D68]/80 border-b border-white/10 space-y-3">
                  <div className="flex items-center justify-between text-xs text-[#B8B9D6]">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#FF5C70]/80" />
                      <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/80" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#35D39A]/80" />
                      <span className="ml-2 font-mono text-[11px] text-[#B8B9D6]/70">google.com/search</span>
                    </div>
                    <span className="text-[11px] text-[#35D39A] font-medium">Busca Local Ativa</span>
                  </div>

                  {/* Interactive Search Bar */}
                  <div className="relative flex items-center bg-[#11114E] border border-white/15 rounded-xl px-3.5 py-2.5 shadow-inner">
                    <Search className="w-4 h-4 text-[#4F6BFF] shrink-0 mr-2.5" />
                    <span className="text-sm font-medium text-white tracking-wide truncate">
                      {currentScenario.query}
                    </span>
                    <span className="ml-auto text-[10px] text-[#B8B9D6] bg-white/5 px-2 py-0.5 rounded border border-white/10 hidden sm:inline-block">
                      Simulação
                    </span>
                  </div>

                  {/* Scenario Toggle Tabs */}
                  <div className="flex items-center gap-1.5 pt-1 overflow-x-auto pb-1 scrollbar-none">
                    <span className="text-[11px] text-[#B8B9D6] mr-1 shrink-0">Testar nicho:</span>
                    {SCENARIOS.map((scenario) => (
                      <button
                        key={scenario.id}
                        onClick={() => setActiveScenario(scenario.id)}
                        className={`text-xs px-2.5 py-1 rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                          activeScenario === scenario.id
                            ? 'bg-[#4F6BFF] text-white font-medium shadow-sm'
                            : 'bg-white/5 text-[#B8B9D6] hover:text-white hover:bg-white/10'
                        }`}
                      >
                        {scenario.id === 'clinica' ? 'Clínica' : scenario.id === 'advogado' ? 'Advogado' : 'Oficina'}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Local 3-Pack Results List */}
                <div className="p-4 sm:p-5 space-y-3 bg-[#11114E]/60">
                  <div className="flex items-center justify-between text-xs text-[#B8B9D6] pb-1 border-b border-white/5">
                    <span className="font-semibold text-white/90 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#FF5C70]" />
                      Empresas na sua região
                    </span>
                    <span className="text-[11px] text-[#B8B9D6]">Representação ilustrativa</span>
                  </div>

                  {currentScenario.results.map((biz, idx) => (
                    <div
                      key={biz.name}
                      className={`relative p-3.5 rounded-xl border transition-all duration-200 ${
                        biz.featured
                          ? 'bg-[#1D1D68] border-[#4F6BFF]/60 shadow-md ring-1 ring-[#4F6BFF]/30'
                          : 'bg-[#17175C]/50 border-white/5 opacity-80'
                      }`}
                    >
                      {biz.featured && (
                        <div className="absolute top-2.5 right-2.5 flex items-center gap-1 bg-[#35D39A]/15 border border-[#35D39A]/30 text-[#35D39A] px-2 py-0.5 rounded text-[10px] font-bold">
                          <span>Perfil Otimizado</span>
                        </div>
                      )}

                      <div className="flex items-start gap-3">
                        <div
                          className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 ${
                            biz.featured
                              ? 'bg-[#4F6BFF] text-white shadow'
                              : 'bg-white/10 text-[#B8B9D6]'
                          }`}
                        >
                          {idx + 1}
                        </div>

                        <div className="space-y-1 flex-1 min-w-0 pr-16 sm:pr-20">
                          <h4 className="text-sm font-semibold text-white truncate">
                            {biz.name}
                          </h4>

                          <div className="flex items-center gap-1.5 text-xs text-[#B8B9D6]">
                            <span className="font-bold text-amber-300 flex items-center gap-0.5">
                              {biz.rating}
                              <Star className="w-3 h-3 fill-amber-300 text-amber-300 inline" />
                            </span>
                            <span className="text-[11px]">{biz.reviews}</span>
                            <span>·</span>
                            <span className="text-[11px] truncate">{biz.category}</span>
                          </div>

                          <div className="flex items-center gap-2 text-[11px] text-[#B8B9D6]">
                            <span className="text-[#35D39A] font-medium">{biz.status}</span>
                            <span>·</span>
                            <span>{biz.distance}</span>
                          </div>
                        </div>
                      </div>

                      {/* Action buttons on featured profile */}
                      {biz.featured && (
                        <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between text-xs">
                          <div className="flex items-center gap-2">
                            <span className="inline-flex items-center gap-1 text-[11px] bg-white/5 hover:bg-white/10 text-white px-2 py-1 rounded border border-white/10">
                              <Phone className="w-3 h-3 text-[#35D39A]" />
                              Ligar
                            </span>
                            <span className="inline-flex items-center gap-1 text-[11px] bg-white/5 hover:bg-white/10 text-white px-2 py-1 rounded border border-white/10">
                              <Navigation className="w-3 h-3 text-[#4F6BFF]" />
                              Rotas
                            </span>
                            <span className="inline-flex items-center gap-1 text-[11px] bg-white/5 hover:bg-white/10 text-white px-2 py-1 rounded border border-white/10">
                              <MousePointerClick className="w-3 h-3 text-white" />
                              Website
                            </span>
                          </div>
                          <span className="text-[11px] text-[#35D39A] font-semibold hidden sm:inline">
                            + Oportunidades
                          </span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Bottom Notice on Illustrative Nature */}
                <div className="px-4 py-2.5 bg-[#17175C] border-t border-white/10 text-center text-[11px] text-[#B8B9D6]">
                  Exibição simulada para ilustrar a estrutura de pesquisa local no Google Perfil da Empresa.
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
