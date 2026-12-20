import React, { useState, useEffect } from 'react';
import { Image as ImageIcon, ChevronLeft, ChevronRight, X, ZoomIn, Eye, Phone, Navigation } from 'lucide-react';
import { PROOF_ITEMS, ProofItem } from '../data/config';

export const ProofSection: React.FC = () => {
  const [selectedProofIndex, setSelectedProofIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => {
    setSelectedProofIndex(index);
  };

  const closeLightbox = () => {
    setSelectedProofIndex(null);
  };

  const prevImage = () => {
    if (selectedProofIndex === null) return;
    setSelectedProofIndex((prev) => (prev! > 0 ? prev! - 1 : PROOF_ITEMS.length - 1));
  };

  const nextImage = () => {
    if (selectedProofIndex === null) return;
    setSelectedProofIndex((prev) => (prev! < PROOF_ITEMS.length - 1 ? prev! + 1 : 0));
  };

  // Keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedProofIndex === null) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') prevImage();
      if (e.key === 'ArrowRight') nextImage();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProofIndex]);

  const activeItem: ProofItem | null =
    selectedProofIndex !== null ? PROOF_ITEMS[selectedProofIndex] : null;

  return (
    <section id="resultados" className="py-20 md:py-28 bg-[#11114E] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#1D1D68] border border-white/10 text-xs font-semibold text-[#7C8CFF]">
            Evidências & Transparência
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Não precisa acreditar apenas no que estamos dizendo.{' '}
            <span className="text-[#4F6BFF]">Veja o trabalho.</span>
          </h2>
          <p className="text-base sm:text-lg text-[#B8B9D6] leading-relaxed">
            Resultados e análises reais realizados pela GMB·PRO. Transparência técnica do processo de otimização
            e evolução de presença local.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {PROOF_ITEMS.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => openLightbox(idx)}
              className="bg-[#17175C] border border-white/10 rounded-2xl overflow-hidden hover:border-[#4F6BFF]/60 hover:bg-[#1D1D68] transition-all duration-300 group cursor-pointer shadow-xl flex flex-col justify-between"
            >
              {/* Image / Placeholder Area */}
              <div className="relative aspect-[16/10] bg-[#11114E] border-b border-white/10 flex flex-col items-center justify-center p-6 text-center overflow-hidden">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <div className="w-full h-full rounded-xl border border-dashed border-white/20 bg-[#1D1D68]/40 flex flex-col items-center justify-center p-4 space-y-3">
                    <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#7C8CFF] group-hover:scale-110 transition-transform">
                      <ImageIcon className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="text-sm font-bold tracking-wider text-white uppercase">
                        [ INSERIR PRINT REAL 0{idx + 1} ]
                      </div>
                      <div className="text-xs text-[#B8B9D6] mt-0.5">
                        Painel do Google Perfil da Empresa / Métricas
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-[11px] text-[#4F6BFF] font-medium bg-[#4F6BFF]/10 px-3 py-1 rounded-md border border-[#4F6BFF]/20">
                      <ZoomIn className="w-3.5 h-3.5" />
                      Clique para expandir
                    </span>
                  </div>
                )}
              </div>

              {/* Card Meta & Details */}
              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between text-xs text-[#B8B9D6]">
                  <span className="text-[#35D39A] font-semibold">{item.category}</span>
                  <span className="text-white/60">{item.period}</span>
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-[#4F6BFF] transition-colors">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#B8B9D6] leading-relaxed">
                  {item.description}
                </p>

                {/* Metrics Pill Indicators */}
                <div className="pt-3 border-t border-white/10 flex items-center gap-3 text-xs">
                  {item.metrics.views && (
                    <div className="flex items-center gap-1 text-white font-medium">
                      <Eye className="w-3.5 h-3.5 text-[#35D39A]" />
                      <span className="text-[#35D39A] font-bold">{item.metrics.views}</span>
                      <span className="text-[11px] text-[#B8B9D6]">visualizações</span>
                    </div>
                  )}
                  {item.metrics.calls && (
                    <div className="flex items-center gap-1 text-white font-medium">
                      <Phone className="w-3.5 h-3.5 text-[#4F6BFF]" />
                      <span className="text-[#4F6BFF] font-bold">{item.metrics.calls}</span>
                      <span className="text-[11px] text-[#B8B9D6]">ligações</span>
                    </div>
                  )}
                  {item.metrics.routes && (
                    <div className="flex items-center gap-1 text-white font-medium">
                      <Navigation className="w-3.5 h-3.5 text-[#7C8CFF]" />
                      <span className="text-[#7C8CFF] font-bold">{item.metrics.routes}</span>
                      <span className="text-[11px] text-[#B8B9D6]">rotas</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal / Lightbox for Prints */}
        {selectedProofIndex !== null && activeItem && (
          <div
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200"
            onClick={closeLightbox}
          >
            <div
              className="relative max-w-4xl w-full bg-[#17175C] border border-white/15 rounded-3xl overflow-hidden shadow-2xl space-y-0"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Top Bar */}
              <div className="p-4 sm:p-5 bg-[#1D1D68] border-b border-white/10 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-[#35D39A]">{activeItem.category}</span>
                    <span className="text-white/40">·</span>
                    <span className="text-xs text-[#B8B9D6]">{activeItem.period}</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-white mt-0.5">
                    {activeItem.title}
                  </h3>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xs text-[#B8B9D6] font-mono tabular-nums">
                    {selectedProofIndex + 1} de {PROOF_ITEMS.length}
                  </span>
                  <button
                    onClick={closeLightbox}
                    className="p-2 rounded-xl bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
                    aria-label="Fechar modal"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Modal Main Content Frame */}
              <div className="relative min-h-[300px] sm:min-h-[420px] bg-[#11114E] flex items-center justify-center p-6 text-center">
                {activeItem.image ? (
                  <img
                    src={activeItem.image}
                    alt={activeItem.title}
                    referrerPolicy="no-referrer"
                    className="max-h-[60vh] object-contain rounded-xl"
                  />
                ) : (
                  <div className="max-w-md p-8 rounded-2xl border border-dashed border-white/20 bg-[#1D1D68]/50 space-y-4">
                    <div className="w-16 h-16 rounded-2xl bg-[#4F6BFF]/20 text-[#4F6BFF] flex items-center justify-center mx-auto">
                      <ImageIcon className="w-8 h-8" />
                    </div>
                    <div className="space-y-1">
                      <div className="text-base font-extrabold text-white tracking-wide">
                        [ INSERIR PRINT REAL 0{selectedProofIndex + 1} ]
                      </div>
                      <p className="text-xs text-[#B8B9D6]">
                        Para exibir imagens reais de clientes, basta adicionar as fotos na pasta pública e atualizar
                        o array <code className="text-[#7C8CFF]">PROOF_ITEMS</code> no arquivo de configuração.
                      </p>
                    </div>
                  </div>
                )}

                {/* Left Arrow */}
                <button
                  onClick={prevImage}
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#1D1D68]/90 border border-white/15 text-white flex items-center justify-center hover:bg-[#4F6BFF] transition-colors cursor-pointer"
                  aria-label="Imagem anterior"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                {/* Right Arrow */}
                <button
                  onClick={nextImage}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#1D1D68]/90 border border-white/15 text-white flex items-center justify-center hover:bg-[#4F6BFF] transition-colors cursor-pointer"
                  aria-label="Próxima imagem"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Bottom Bar */}
              <div className="p-4 sm:p-5 bg-[#17175C] border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <p className="text-xs text-[#B8B9D6] max-w-xl">
                  {activeItem.description}
                </p>
                <div className="flex items-center gap-2">
                  <button
                    onClick={prevImage}
                    className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs text-white border border-white/10 cursor-pointer"
                  >
                    Anterior
                  </button>
                  <button
                    onClick={nextImage}
                    className="px-3 py-1.5 rounded-lg bg-[#4F6BFF] hover:bg-[#617AFF] text-xs text-white font-medium cursor-pointer"
                  >
                    Próxima
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
