import React, { useState } from 'react';
import { Check, ClipboardCheck, Sparkles, Filter } from 'lucide-react';
import { CHECKLIST_ITEMS } from '../data/config';

export const OptimizationChecklist: React.FC = () => {
  const [checkedIds, setCheckedIds] = useState<number[]>(
    CHECKLIST_ITEMS.map((item) => item.id) // Default all checked as completed standard
  );

  const toggleCheck = (id: number) => {
    if (checkedIds.includes(id)) {
      setCheckedIds(checkedIds.filter((item) => item !== id));
    } else {
      setCheckedIds([...checkedIds, id]);
    }
  };

  const percentage = Math.round((checkedIds.length / CHECKLIST_ITEMS.length) * 100);

  return (
    <section className="py-20 md:py-28 bg-[#11114E] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#1D1D68] border border-white/10 text-xs font-semibold text-[#7C8CFF]">
            Checklist de Auditoria Técnica
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            O que analisamos no seu <span className="text-[#4F6BFF]">Perfil da Empresa</span>
          </h2>
          <p className="text-base sm:text-lg text-[#B8B9D6] leading-relaxed">
            Nenhuma ponta fica solta. Avaliamos e configuramos cada pilar recomendado pelo Google para maximizar
            a relevância e a taxa de conversão do seu perfil.
          </p>
        </div>

        {/* Progress Bar Container */}
        <div className="max-w-3xl mx-auto mb-12 p-6 rounded-2xl bg-[#17175C] border border-white/10 shadow-xl space-y-3">
          <div className="flex items-center justify-between text-xs sm:text-sm">
            <span className="font-semibold text-white flex items-center gap-2">
              <ClipboardCheck className="w-4 h-4 text-[#35D39A]" />
              Itens Analisados no Diagnóstico GMB·PRO
            </span>
            <span className="text-[#35D39A] font-extrabold tabular-nums">
              {checkedIds.length} de {CHECKLIST_ITEMS.length} critérios ({percentage}%)
            </span>
          </div>

          <div className="w-full h-3 rounded-full bg-[#11114E] border border-white/10 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#4F6BFF] to-[#35D39A] rounded-full transition-all duration-300"
              style={{ width: `${percentage}%` }}
            />
          </div>

          <div className="flex items-center justify-between text-[11px] text-[#B8B9D6] pt-1">
            <span>Clique nos itens para simular o checklist</span>
            <button
              onClick={() => setCheckedIds(CHECKLIST_ITEMS.map((item) => item.id))}
              className="text-[#7C8CFF] hover:underline cursor-pointer"
            >
              Marcar todos como verificados
            </button>
          </div>
        </div>

        {/* Checklist Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
          {CHECKLIST_ITEMS.map((item) => {
            const isChecked = checkedIds.includes(item.id);
            return (
              <div
                key={item.id}
                onClick={() => toggleCheck(item.id)}
                className={`p-4 rounded-xl border transition-all duration-200 cursor-pointer select-none flex items-start gap-3 ${
                  isChecked
                    ? 'bg-[#1D1D68] border-[#35D39A]/40 text-white shadow-md'
                    : 'bg-[#17175C]/50 border-white/5 text-[#B8B9D6] opacity-60 hover:opacity-90'
                }`}
              >
                <div
                  className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 transition-colors mt-0.5 ${
                    isChecked
                      ? 'bg-[#35D39A] text-[#11114E]'
                      : 'bg-white/10 text-transparent border border-white/20'
                  }`}
                >
                  <Check className="w-4 h-4 stroke-[3]" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-sm font-bold text-white tracking-tight">
                    {item.title}
                  </h4>
                  <p className="text-xs text-[#B8B9D6] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Reassurance note */}
        <div className="mt-10 text-center text-xs text-[#B8B9D6]">
          Todos os 16 pontos são minuciosamente conferidos e otimizados durante a execução do serviço.
        </div>

      </div>
    </section>
  );
};
