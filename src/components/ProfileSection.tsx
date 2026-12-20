import React, { useState } from 'react';
import {
  MapPin,
  Star,
  Phone,
  Clock,
  Camera,
  Wrench,
  Globe,
  Share2,
  Bookmark,
  CheckCircle,
  Sparkles,
} from 'lucide-react';

interface HighlightFeature {
  id: string;
  icon: React.ReactNode;
  label: string;
  description: string;
}

export const ProfileSection: React.FC = () => {
  const [activeHighlight, setActiveHighlight] = useState<string>('reviews');

  const highlights: HighlightFeature[] = [
    {
      id: 'reviews',
      icon: <Star className="w-4 h-4 text-amber-300" />,
      label: '⭐ Avaliações',
      description: 'Gera confiança imediata com nota alta e respostas estratégicas que demonstram credibilidade.',
    },
    {
      id: 'location',
      icon: <MapPin className="w-4 h-4 text-[#FF5C70]" />,
      label: '📍 Localização',
      description: 'Endereço e raio de atendimento exatos para guiar o cliente até sua porta via GPS.',
    },
    {
      id: 'phone',
      icon: <Phone className="w-4 h-4 text-[#35D39A]" />,
      label: '📞 Telefone',
      description: 'Botão de ligação direta em 1 toque na tela do smartphone de quem está pronto para contratar.',
    },
    {
      id: 'hours',
      icon: <Clock className="w-4 h-4 text-[#7C8CFF]" />,
      label: '🕐 Horários',
      description: 'Indicação em tempo real de "Aberto agora" e horários especiais para evitar clientes perdidos.',
    },
    {
      id: 'photos',
      icon: <Camera className="w-4 h-4 text-purple-400" />,
      label: '📷 Fotos',
      description: 'Imagens profissionais de fachada, estrutura e equipe que eliminam a desconfiança.',
    },
    {
      id: 'services',
      icon: <Wrench className="w-4 h-4 text-cyan-400" />,
      label: '🛠 Serviços',
      description: 'Catálogo detalhado de soluções e especialidades para responder exatamente à busca do cliente.',
    },
    {
      id: 'website',
      icon: <Globe className="w-4 h-4 text-blue-400" />,
      label: '🌐 Site',
      description: 'Link direto com parâmetros de conversão para sua página comercial ou WhatsApp.',
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-[#11114E] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#1D1D68] border border-white/10 text-xs font-semibold text-[#7C8CFF]">
            A Vitrine Número 1 do Seu Negócio
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Seu Perfil da Empresa é uma <span className="text-[#4F6BFF]">vitrine viva no Google</span>.
          </h2>
          <p className="text-base sm:text-lg text-[#B8B9D6] leading-relaxed">
            Quando alguém pesquisa a sua marca ou o seu segmento, o Perfil da Empresa é a principal porta de entrada
            para o cliente conhecer seu negócio, ligar, traçar rota, ver fotos e tomar a decisão.
          </p>
        </div>

        {/* Feature Pill Selectors */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10 max-w-4xl mx-auto">
          {highlights.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveHighlight(item.id)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                activeHighlight === item.id
                  ? 'bg-[#4F6BFF] text-white shadow-lg shadow-[#4F6BFF]/30 scale-105'
                  : 'bg-[#17175C] text-[#B8B9D6] hover:text-white hover:bg-[#1D1D68] border border-white/10'
              }`}
            >
              <span>{item.label}</span>
            </button>
          ))}
        </div>

        {/* Interactive Active Feature Description Bar */}
        <div className="max-w-2xl mx-auto mb-10 p-4 rounded-xl bg-[#17175C] border border-white/10 text-center text-xs sm:text-sm text-white/90 animate-in fade-in duration-150">
          <span className="font-bold text-[#7C8CFF] mr-1">
            {highlights.find((h) => h.id === activeHighlight)?.label}:
          </span>
          <span>{highlights.find((h) => h.id === activeHighlight)?.description}</span>
        </div>

        {/* Grand Mockup of Google Business Profile */}
        <div className="max-w-4xl mx-auto bg-[#17175C] border border-white/15 rounded-3xl p-4 sm:p-8 shadow-2xl relative overflow-hidden backdrop-blur-sm">
          
          {/* Top Google Card Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-6 border-b border-white/10 gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-semibold text-[#35D39A] bg-[#35D39A]/15 border border-[#35D39A]/30 px-2 py-0.5 rounded">
                  Perfil Verificado pelo Google
                </span>
                <span className="text-xs text-[#B8B9D6]">Negócio Local</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                Sua Empresa Exemplo
              </h3>
              <p className="text-sm text-[#7C8CFF] font-medium mt-0.5">
                Categoria Principal Estratégica &bull; Serviços Especializados
              </p>
            </div>

            {/* Simulated Action CTAs (Call, Route, Share, Save) */}
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <button className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#4F6BFF] text-white text-xs font-bold shadow cursor-default">
                <Phone className="w-3.5 h-3.5" />
                <span>Ligar</span>
              </button>
              <button className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#1D1D68] text-white text-xs font-semibold border border-white/10 cursor-default">
                <MapPin className="w-3.5 h-3.5 text-[#FF5C70]" />
                <span>Rotas</span>
              </button>
              <button className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#1D1D68] text-white text-xs font-semibold border border-white/10 cursor-default">
                <Globe className="w-3.5 h-3.5 text-blue-400" />
                <span>Website</span>
              </button>
              <button className="hidden sm:flex p-2 rounded-xl bg-[#1D1D68] text-[#B8B9D6] border border-white/10 cursor-default">
                <Share2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-6 items-start">
            
            {/* Left Column: Essential Info */}
            <div className="md:col-span-7 space-y-4">
              
              {/* Reviews Card */}
              <div
                className={`p-3.5 rounded-xl border transition-all duration-200 ${
                  activeHighlight === 'reviews'
                    ? 'bg-[#1D1D68] border-[#4F6BFF] ring-2 ring-[#4F6BFF]/40 shadow-lg'
                    : 'bg-[#11114E]/70 border-white/5'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-bold text-white">4.9</span>
                    <div className="flex text-amber-300">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-300 text-amber-300" />
                      ))}
                    </div>
                    <span className="text-xs text-[#B8B9D6]">(180+ avaliações no Google)</span>
                  </div>
                  <span className="text-[11px] text-[#35D39A] font-medium hidden sm:inline">Excelente</span>
                </div>
              </div>

              {/* Address / Location */}
              <div
                className={`flex items-start gap-3 p-3.5 rounded-xl border transition-all duration-200 ${
                  activeHighlight === 'location'
                    ? 'bg-[#1D1D68] border-[#4F6BFF] ring-2 ring-[#4F6BFF]/40 shadow-lg'
                    : 'bg-[#11114E]/70 border-white/5'
                }`}
              >
                <MapPin className="w-4 h-4 text-[#FF5C70] shrink-0 mt-0.5" />
                <div className="text-xs sm:text-sm">
                  <div className="font-semibold text-white">Endereço & Área de Atendimento</div>
                  <div className="text-[#B8B9D6]">Av. Principal do Bairro, 1000 &bull; Atende sua cidade e região</div>
                </div>
              </div>

              {/* Working Hours */}
              <div
                className={`flex items-start gap-3 p-3.5 rounded-xl border transition-all duration-200 ${
                  activeHighlight === 'hours'
                    ? 'bg-[#1D1D68] border-[#4F6BFF] ring-2 ring-[#4F6BFF]/40 shadow-lg'
                    : 'bg-[#11114E]/70 border-white/5'
                }`}
              >
                <Clock className="w-4 h-4 text-[#7C8CFF] shrink-0 mt-0.5" />
                <div className="text-xs sm:text-sm">
                  <div className="font-semibold text-white flex items-center gap-2">
                    <span>Horário de Funcionamento</span>
                    <span className="text-[#35D39A] text-xs font-bold bg-[#35D39A]/15 px-2 py-0.5 rounded">
                      Aberto agora
                    </span>
                  </div>
                  <div className="text-[#B8B9D6]">Segunda a Sexta: 08:00 às 18:30 &bull; Sáb: 08:00 às 13:00</div>
                </div>
              </div>

              {/* Phone & Direct Contact */}
              <div
                className={`flex items-start gap-3 p-3.5 rounded-xl border transition-all duration-200 ${
                  activeHighlight === 'phone'
                    ? 'bg-[#1D1D68] border-[#4F6BFF] ring-2 ring-[#4F6BFF]/40 shadow-lg'
                    : 'bg-[#11114E]/70 border-white/5'
                }`}
              >
                <Phone className="w-4 h-4 text-[#35D39A] shrink-0 mt-0.5" />
                <div className="text-xs sm:text-sm">
                  <div className="font-semibold text-white">Telefone e Atendimento</div>
                  <div className="text-[#B8B9D6]">(XX) XXXXX-XXXX &bull; Ligação e WhatsApp integrados</div>
                </div>
              </div>

            </div>

            {/* Right Column: Visual Showcase (Photos & Services) */}
            <div className="md:col-span-5 space-y-4">
              
              {/* Photos Panel */}
              <div
                className={`p-3.5 rounded-xl border transition-all duration-200 ${
                  activeHighlight === 'photos'
                    ? 'bg-[#1D1D68] border-[#4F6BFF] ring-2 ring-[#4F6BFF]/40 shadow-lg'
                    : 'bg-[#11114E]/70 border-white/5'
                }`}
              >
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-xs font-semibold text-white flex items-center gap-1.5">
                    <Camera className="w-3.5 h-3.5 text-purple-400" />
                    Fotos do Perfil
                  </span>
                  <span className="text-[11px] text-[#B8B9D6]">42 fotos adicionadas</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <div className="aspect-video bg-[#1D1D68] rounded-lg border border-white/10 flex items-center justify-center text-[10px] text-[#B8B9D6] text-center p-1 font-medium">
                    Fachada
                  </div>
                  <div className="aspect-video bg-[#1D1D68] rounded-lg border border-white/10 flex items-center justify-center text-[10px] text-[#B8B9D6] text-center p-1 font-medium">
                    Ambiente
                  </div>
                  <div className="aspect-video bg-[#1D1D68] rounded-lg border border-white/10 flex items-center justify-center text-[10px] text-[#B8B9D6] text-center p-1 font-medium">
                    Equipe
                  </div>
                </div>
              </div>

              {/* Services List Panel */}
              <div
                className={`p-3.5 rounded-xl border transition-all duration-200 ${
                  activeHighlight === 'services'
                    ? 'bg-[#1D1D68] border-[#4F6BFF] ring-2 ring-[#4F6BFF]/40 shadow-lg'
                    : 'bg-[#11114E]/70 border-white/5'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-white flex items-center gap-1.5">
                    <Wrench className="w-3.5 h-3.5 text-cyan-400" />
                    Catálogo de Serviços
                  </span>
                  <span className="text-[11px] text-[#35D39A]">Ativos</span>
                </div>
                <div className="space-y-1.5 text-xs text-[#B8B9D6]">
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#4F6BFF]" />
                    <span>Serviço Principal Estruturado</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#4F6BFF]" />
                    <span>Atendimento Especializado com Descrição</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#4F6BFF]" />
                    <span>Consultoria e Orçamento Sob Medida</span>
                  </div>
                </div>
              </div>

              {/* Strategic takeaway badge */}
              <div className="p-3 rounded-xl bg-gradient-to-r from-[#4F6BFF]/20 to-[#1D1D68] border border-[#4F6BFF]/30 text-xs text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#7C8CFF] shrink-0" />
                <span>Cada detalhe bem configurado aumenta a probabilidade de conversão.</span>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
