import React from 'react';
import { UserCheck, TrendingUp, ArrowRight, ShieldCheck, CheckCircle } from 'lucide-react';
import { openWhatsApp, WHATSAPP_MESSAGES } from '../data/config';
import specialistImg from '../assets/images/specialist_portrait_1790219448988.jpg';

export const AboutSection: React.FC = () => {
  return (
    <section className="py-20 md:py-28 bg-[#17175C] relative border-y border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="max-w-5xl mx-auto bg-[#1D1D68] border border-white/15 rounded-3xl p-6 sm:p-10 lg:p-12 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Column: Professional Photo with Fallback */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-3xl overflow-hidden border-2 border-white/15 shadow-2xl bg-[#11114E] group">
                <img
                  src={specialistImg}
                  alt="Especialista GMB·PRO"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  onError={(e) => {
                    // Fallback in case of asset loading failure
                    e.currentTarget.style.display = 'none';
                    const parent = e.currentTarget.parentElement;
                    if (parent) {
                      const fallback = document.createElement('div');
                      fallback.className = 'w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#11114E] to-[#1D1D68] text-white';
                      fallback.innerHTML = `
                        <div class="w-16 h-16 rounded-2xl bg-[#4F6BFF]/20 text-[#4F6BFF] flex items-center justify-center mb-3">
                          <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                        </div>
                        <span class="text-sm font-bold">Especialista GMB·PRO</span>
                        <span class="text-xs text-[#B8B9D6] mt-1">Google Perfil da Empresa</span>
                      `;
                      parent.appendChild(fallback);
                    }
                  }}
                />

                {/* Floating pill badge */}
                <div className="absolute bottom-3 left-3 right-3 bg-[#11114E]/90 backdrop-blur-md border border-white/10 rounded-xl p-2.5 text-center text-xs">
                  <div className="font-extrabold text-white">+100 empresas otimizadas</div>
                  <div className="text-[11px] text-[#35D39A]">Atendimento Especializado</div>
                </div>
              </div>
            </div>

            {/* Right Column: Bio Copy */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#11114E] border border-white/10 text-xs font-semibold text-[#7C8CFF]">
                <UserCheck className="w-3.5 h-3.5" />
                Liderança Técnica
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
                Quem está por trás da <span className="text-[#4F6BFF]">GMB·PRO</span>
              </h2>

              <div className="space-y-4 text-base text-[#B8B9D6] leading-relaxed">
                <p>
                  A <strong className="text-white font-semibold">GMB·PRO</strong> nasceu com um objetivo simples: ajudar empresas locais a
                  aproveitarem melhor uma das principais ferramentas de presença digital do Google.
                </p>
                <p>
                  O trabalho é 100% focado em <strong className="text-white font-semibold">Google Perfil da Empresa</strong>, com análise detalhada,
                  otimização técnica, estratégia de autoridade e acompanhamento com base em métricas transparentes.
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4 text-xs sm:text-sm text-white font-semibold">
                <span className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#35D39A]" />
                  Mais de 100 empresas otimizadas
                </span>
                <span className="text-white/20">·</span>
                <span className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#35D39A]" />
                  Processo estruturado e seguro
                </span>
              </div>

              <div className="pt-4">
                <button
                  onClick={() => openWhatsApp(WHATSAPP_MESSAGES.specialist)}
                  className="inline-flex items-center justify-center gap-2 px-6 py-4 text-sm font-bold text-white bg-[#4F6BFF] hover:bg-[#617AFF] rounded-xl shadow-lg shadow-[#4F6BFF]/25 transition-all duration-200 cursor-pointer active:scale-[0.99] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>FALAR COM O ESPECIALISTA</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
