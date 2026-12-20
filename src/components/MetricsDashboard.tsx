import React, { useState } from 'react';
import { Eye, Phone, Navigation, Globe, MousePointerClick, TrendingUp, Info } from 'lucide-react';
import { DEMO_METRICS } from '../data/config';

export const MetricsDashboard: React.FC = () => {
  const [activeMetric, setActiveMetric] = useState<'views' | 'calls' | 'routes' | 'clicks'>('views');

  const metricCards = [
    {
      id: 'views' as const,
      label: 'Visualizações',
      value: '+XX%',
      sublabel: 'Buscas diretas e de descoberta',
      icon: <Eye className="w-5 h-5 text-[#35D39A]" />,
      color: '#35D39A',
    },
    {
      id: 'calls' as const,
      label: 'Ligações',
      value: '+XX%',
      sublabel: 'Chamadas feitas via perfil',
      icon: <Phone className="w-5 h-5 text-[#4F6BFF]" />,
      color: '#4F6BFF',
    },
    {
      id: 'routes' as const,
      label: 'Solicitações de rota',
      value: '+XX%',
      sublabel: 'Direcionamentos via GPS',
      icon: <Navigation className="w-5 h-5 text-[#7C8CFF]" />,
      color: '#7C8CFF',
    },
    {
      id: 'clicks' as const,
      label: 'Cliques no site',
      value: '+XX%',
      sublabel: 'Visitas à página ou link',
      icon: <Globe className="w-5 h-5 text-cyan-400" />,
      color: '#22d3ee',
    },
    {
      id: 'interactions' as const,
      label: 'Interações',
      value: '+XX%',
      sublabel: 'Ações totais combinadas',
      icon: <MousePointerClick className="w-5 h-5 text-amber-300" />,
      color: '#fcd34d',
    },
  ];

  // SVG Chart points calculation for demonstration trend
  const chartPoints = DEMO_METRICS.chartTrend.map((item, idx) => {
    let val = item.views;
    if (activeMetric === 'calls') val = item.calls * 40;
    if (activeMetric === 'routes') val = item.routes * 30;
    if (activeMetric === 'clicks') val = item.clicks * 18;

    // Normalizing between y: 220 and y: 40 for height: 260
    const x = 50 + idx * 210;
    const y = 220 - (val / 6500) * 170;
    return { x, y, label: item.month, val: item[activeMetric] };
  });

  const svgPathD = chartPoints.reduce((acc, pt, idx) => {
    if (idx === 0) return `M ${pt.x} ${pt.y}`;
    const prev = chartPoints[idx - 1];
    const cp1x = prev.x + (pt.x - prev.x) / 2;
    const cp1y = prev.y;
    const cp2x = prev.x + (pt.x - prev.x) / 2;
    const cp2y = pt.y;
    return `${acc} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${pt.x} ${pt.y}`;
  }, '');

  const areaD = `${svgPathD} L ${chartPoints[chartPoints.length - 1].x} 230 L ${chartPoints[0].x} 230 Z`;

  return (
    <section className="py-20 md:py-28 bg-[#17175C] relative border-y border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#1D1D68] border border-white/10 text-xs font-semibold text-[#7C8CFF]">
            Métricas & Dados Oficiais
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Otimização precisa ser <span className="text-[#4F6BFF]">acompanhada por dados</span>.
          </h2>
          <p className="text-base sm:text-lg text-[#B8B9D6] leading-relaxed">
            O Google Perfil da Empresa fornece informações transparentes sobre como os usuários descobrem e interagem
            com a sua empresa mês a mês.
          </p>
        </div>

        {/* Mandatory Transparency Disclaimer Banner */}
        <div className="max-w-4xl mx-auto mb-10 p-4 rounded-xl bg-[#11114E] border border-white/15 flex items-start sm:items-center gap-3 text-xs text-[#B8B9D6]">
          <Info className="w-5 h-5 text-[#7C8CFF] shrink-0 mt-0.5 sm:mt-0" />
          <div>
            <span className="font-bold text-white uppercase mr-1.5">[ DADOS DEMONSTRATIVOS ]</span>
            Os números e o gráfico abaixo representam uma visualização ilustrativa das métricas acompanhadas pela GMB·PRO.
            Não representam promessa de resultados fixos, pois cada segmento possui seu próprio volume de buscas.
          </div>
        </div>

        {/* 5 Metric Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-12">
          {metricCards.map((metric) => (
            <div
              key={metric.label}
              onClick={() => {
                if (metric.id !== 'interactions') {
                  setActiveMetric(metric.id);
                }
              }}
              className={`bg-[#1D1D68] border rounded-2xl p-5 space-y-3 transition-all duration-200 cursor-pointer ${
                activeMetric === metric.id
                  ? 'border-[#4F6BFF] ring-2 ring-[#4F6BFF]/30 shadow-lg scale-[1.02]'
                  : 'border-white/10 hover:border-white/20'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                  {metric.icon}
                </div>
                <span className="text-[10px] font-mono text-[#B8B9D6] bg-white/5 px-2 py-0.5 rounded">
                  MÉTRICA
                </span>
              </div>

              <div>
                <div className="text-2xl font-black text-white tracking-tight tabular-nums">
                  {metric.value}
                </div>
                <div className="text-xs font-bold text-white mt-0.5">
                  {metric.label}
                </div>
                <div className="text-[11px] text-[#B8B9D6] mt-1 leading-snug">
                  {metric.sublabel}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Simulated Performance Dashboard Console */}
        <div className="max-w-4xl mx-auto bg-[#1D1D68] border border-white/15 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 border-b border-white/10 gap-3">
            <div>
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-[#35D39A]" />
                <h3 className="text-base sm:text-lg font-bold text-white">
                  Evolução de Desempenho no Google
                </h3>
              </div>
              <p className="text-xs text-[#B8B9D6] mt-0.5">
                Exibição de curva de tendência simulada para acompanhamento semanal
              </p>
            </div>

            {/* Metric Selector Tabs */}
            <div className="flex items-center gap-1 bg-[#11114E] p-1 rounded-xl border border-white/10 text-xs">
              {(['views', 'calls', 'routes', 'clicks'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveMetric(tab)}
                  className={`px-3 py-1.5 rounded-lg font-medium transition-colors cursor-pointer ${
                    activeMetric === tab
                      ? 'bg-[#4F6BFF] text-white shadow-sm'
                      : 'text-[#B8B9D6] hover:text-white'
                  }`}
                >
                  {tab === 'views' ? 'Visualizações' : tab === 'calls' ? 'Ligações' : tab === 'routes' ? 'Rotas' : 'Cliques'}
                </button>
              ))}
            </div>
          </div>

          {/* SVG Trend Graph */}
          <div className="relative w-full h-64 sm:h-72 bg-[#11114E]/80 rounded-2xl border border-white/10 p-4 overflow-hidden flex flex-col justify-between">
            
            {/* Background grid lines */}
            <div className="absolute inset-0 grid grid-rows-4 divide-y divide-white/5 pointer-events-none p-4">
              <div />
              <div />
              <div />
              <div />
            </div>

            <svg className="w-full h-full overflow-visible" viewBox="0 0 740 240" preserveAspectRatio="none">
              <defs>
                <linearGradient id="gradient-area" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#4F6BFF" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#4F6BFF" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Gradient fill under line */}
              <path d={areaD} fill="url(#gradient-area)" />

              {/* Main curve */}
              <path d={svgPathD} fill="none" stroke="#4F6BFF" strokeWidth="3.5" strokeLinecap="round" />

              {/* Data points */}
              {chartPoints.map((pt, i) => (
                <g key={i}>
                  <circle cx={pt.x} cy={pt.y} r="5" fill="#35D39A" stroke="#11114E" strokeWidth="2.5" />
                  <text
                    x={pt.x}
                    y={pt.y - 12}
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="11"
                    fontWeight="bold"
                  >
                    +{i === 0 ? '15%' : i === 1 ? '38%' : i === 2 ? '72%' : '110%'}
                  </text>
                  <text
                    x={pt.x}
                    y={235}
                    textAnchor="middle"
                    fill="#B8B9D6"
                    fontSize="11"
                  >
                    {pt.label}
                  </text>
                </g>
              ))}
            </svg>

            {/* Bottom tag */}
            <div className="flex items-center justify-between text-[11px] text-[#B8B9D6] pt-2 border-t border-white/5 z-10">
              <span>Semana 1 (Início do Diagnóstico)</span>
              <span className="text-[#35D39A] font-semibold">Semana 4 (Perfil Estruturado e Ativo)</span>
            </div>
          </div>

          <div className="text-center text-xs text-[#B8B9D6]">
            Relatórios periódicos com métricas oficiais exportadas diretamente do painel do Google Perfil da Empresa.
          </div>
        </div>

      </div>
    </section>
  );
};
