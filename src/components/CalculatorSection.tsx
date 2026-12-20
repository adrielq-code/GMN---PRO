import React, { useState } from 'react';
import { Calculator, DollarSign, Users, ArrowRight, Info, Sparkles } from 'lucide-react';
import { openWhatsApp, WHATSAPP_MESSAGES } from '../data/config';

export const CalculatorSection: React.FC = () => {
  const [ticket, setTicket] = useState<number>(500);
  const [clients, setClients] = useState<number>(5);

  const potentialRevenue = ticket * clients;

  return (
    <section className="py-20 md:py-28 bg-[#17175C] relative border-y border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#1D1D68] border border-white/10 text-xs font-semibold text-[#7C8CFF]">
            <Calculator className="w-3.5 h-3.5" />
            Simulador de Oportunidades
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Quanto vale uma nova oportunidade para o <span className="text-[#4F6BFF]">seu negócio</span>?
          </h2>
          <p className="text-base sm:text-lg text-[#B8B9D6] leading-relaxed">
            Muitas vezes, apenas 1 ou 2 clientes a mais no mês já pagam com sobra todo o investimento na presença digital da sua empresa.
          </p>
        </div>

        {/* Interactive Calculator Box */}
        <div className="max-w-3xl mx-auto bg-[#1D1D68] border border-white/15 rounded-3xl p-6 sm:p-10 shadow-2xl space-y-8">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 items-center">
            
            {/* Input 1: Ticket Médio */}
            <div className="space-y-3">
              <label className="block text-xs sm:text-sm font-bold text-white flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <DollarSign className="w-4 h-4 text-[#35D39A]" />
                  Ticket Médio por Cliente
                </span>
                <span className="text-white font-mono font-bold text-base">
                  R$ {ticket.toLocaleString('pt-BR')}
                </span>
              </label>

              <input
                type="range"
                min="50"
                max="5000"
                step="50"
                value={ticket}
                onChange={(e) => setTicket(Number(e.target.value))}
                className="w-full h-2 bg-[#11114E] rounded-lg appearance-none cursor-pointer accent-[#4F6BFF]"
              />

              <div className="flex justify-between text-[11px] text-[#B8B9D6]">
                <span>R$ 50</span>
                <span>R$ 2.500</span>
                <span>R$ 5.000</span>
              </div>
            </div>

            {/* Input 2: Quantidade de novos clientes */}
            <div className="space-y-3">
              <label className="block text-xs sm:text-sm font-bold text-white flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-[#7C8CFF]" />
                  Novos Clientes no Mês
                </span>
                <span className="text-white font-mono font-bold text-base">
                  {clients} {clients === 1 ? 'cliente' : 'clientes'}
                </span>
              </label>

              <input
                type="range"
                min="1"
                max="30"
                step="1"
                value={clients}
                onChange={(e) => setClients(Number(e.target.value))}
                className="w-full h-2 bg-[#11114E] rounded-lg appearance-none cursor-pointer accent-[#35D39A]"
              />

              <div className="flex justify-between text-[11px] text-[#B8B9D6]">
                <span>1 cliente</span>
                <span>15 clientes</span>
                <span>30 clientes</span>
              </div>
            </div>

          </div>

          {/* Results Summary Box */}
          <div className="p-6 rounded-2xl bg-[#11114E] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
            <div className="space-y-1">
              <div className="text-xs uppercase tracking-wider text-[#B8B9D6] font-semibold">
                Potencial de Faturamento Simulado
              </div>
              <div className="text-3xl sm:text-4xl font-black text-[#35D39A] tracking-tight tabular-nums">
                R$ {potentialRevenue.toLocaleString('pt-BR')} <span className="text-xs text-white/60 font-normal">/ mês</span>
              </div>
              <div className="text-[11px] text-[#B8B9D6]">
                Fórmula: Ticket médio (R$ {ticket}) &times; {clients} clientes = R$ {potentialRevenue.toLocaleString('pt-BR')}
              </div>
            </div>

            <button
              onClick={() => openWhatsApp(WHATSAPP_MESSAGES.calculator(ticket, clients, potentialRevenue))}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs sm:text-sm font-bold text-white bg-[#4F6BFF] hover:bg-[#617AFF] rounded-xl transition-all shadow-md cursor-pointer whitespace-nowrap active:scale-[0.99]"
            >
              <span>QUERO ALCANÇAR ESSES CLIENTES</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mandatory Disclaimers */}
          <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-white/5 border border-white/5 text-[11px] text-[#B8B9D6]">
            <Info className="w-4 h-4 text-[#7C8CFF] shrink-0 mt-0.5" />
            <div>
              <strong className="text-white">Simulação ilustrativa. Não representa promessa de resultado.</strong>{' '}
              O número de contatos e clientes depende do volume de pesquisas na sua cidade, qualidade do seu atendimento e
              competitividade comercial da sua empresa.
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
