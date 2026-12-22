import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft, Trees, Users, Coins, ShieldAlert, Landmark, Activity
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import GoldenAtlasHillAscent from './GoldenAtlasHillAscent';

export default function PedagogicalModelView({ onNavigate }) {
  const { i18n } = useTranslation();
  const isEn = !i18n.language || i18n.language.slice(0, 2) === 'en';

  const [E, setE] = useState(0.72);
  const [S, setS] = useState(0.68);
  const [K, setK] = useState(0.70);

  const H = Math.pow(E * S * K, 1 / 3);
  const aritH = (E + S + K) / 3;
  const liebigPenalty = (aritH - H).toFixed(3);

  const minVal = Math.min(E, S, K);
  const bottleneckName = isEn
    ? (minVal === E ? 'Ecological Boundaries (E)' : minVal === S ? 'Welfare & Social Pillar (S)' : 'Productive & Fiscal Capacity (K)')
    : (minVal === E ? 'Límites Ecológicos (E)' : minVal === S ? 'Bienestar y Cohesión Social (S)' : 'Capacidad Productiva y Fiscal (K)');

  const additivePct = Math.round(aritH * 100);
  const geometricPct = Math.round(H * 100);

  const applyPreset = (pE, pS, pK) => {
    setE(pE);
    setS(pS);
    setK(pK);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      {/* Top Back Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onNavigate('landing')}
          className="ed-btn-secondary px-4 py-2 text-xs"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{isEn ? 'Back to Academic Overview' : 'Volver al Inicio'}</span>
        </button>

        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-[2px] text-[11px] font-mono font-extrabold uppercase tracking-wider bg-[#1E3A5F] text-white">
          <Landmark className="w-3.5 h-3.5" />
          <span>{isEn ? 'PEDAGOGICAL OUTREACH · VISUAL METAPHOR OF NON-COMPENSABILITY' : 'MODELO PEDAGÓGICO · METÁFORA VISUAL DE NO-COMPENSABILIDAD'}</span>
        </span>
      </div>

      {/* Main Dedicated Visual Metaphor + 50/50 Mathematical Proof */}
      <section
        className="w-full rounded-[4px] overflow-hidden border-2 border-[#111111] border-t-[6px] bg-white text-[#111111] shadow-[0_14px_36px_rgba(15,23,42,0.12)]"
        style={{ borderTopColor: 'var(--ed-primary)' }}
      >
        <div className="p-6 sm:p-8 bg-[#F8FAFC] border-b border-[#CBD5E1] flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif font-black text-[#0F172A] tracking-tight">
              {isEn ? 'Interactive Load-Bearing Metaphor: The Three Shoulders' : 'Metáfora Visual Interactiva: Los Tres Hombros'}
            </h1>
            <p className="text-xs sm:text-sm text-[#334155] leading-relaxed">
              {isEn
                ? 'This standalone pedagogical illustration demonstrates why non-compensatory geometric aggregation H = (E · S · K)^(1/3) behaves differently from additive GDP-style indices. Adjust any pillar below to observe how a single structural bottleneck collapses overall carrying capacity.'
                : 'Esta ilustración pedagógica independiente demuestra por qué la agregación geométrica no compensable H = (E · S · K)^(1/3) se comporta de manera distinta a los índices aditivos tipo PIB. Ajusta cualquier pilar para observar cómo un solo cuello de botella colapsa la capacidad portante.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => applyPreset(0.22, 0.55, 0.85)}
              className="px-3 py-1.5 text-[11px] font-mono font-bold rounded-[3px] bg-[#FEF2F2] text-[#991B1B] border border-[#FECACA] hover:bg-[#FEE2E2] cursor-pointer"
            >
              {isEn ? 'Extractive Growth (E Collapse)' : 'Crecimiento Extractivo (Colapso E)'}
            </button>
            <button
              type="button"
              onClick={() => applyPreset(0.62, 0.60, 0.62)}
              className="px-3 py-1.5 text-[11px] font-mono font-bold rounded-[3px] bg-white text-[#334155] border border-[#CBD5E1] hover:bg-[#E2E8F0] cursor-pointer"
            >
              {isEn ? 'Baseline' : 'Equilibrio Base'}
            </button>
            <button
              type="button"
              onClick={() => applyPreset(0.84, 0.85, 0.82)}
              className="px-3 py-1.5 text-[11px] font-mono font-bold rounded-[3px] bg-[#F0FDFA] text-[#0F766E] border border-[#99F6E4] hover:bg-[#CCFBF1] cursor-pointer"
            >
              {isEn ? 'Doughnut / Post-Growth' : 'Donut / Post-Crecimiento'}
            </button>
          </div>
        </div>

        {/* 50/50 Split: Interactive Figure + Formal Proof */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 border-b border-[#CBD5E1]">
          {/* Left 7 cols: Interactive Figure */}
          <div className="lg:col-span-7 bg-[#0B192C] relative flex flex-col justify-between overflow-hidden">
            <div className="px-4 py-2.5 border-b border-white/10 flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-slate-300">
              <span>{isEn ? 'Fig. 1 · Interactive Non-Compensatory Load-Bearing Model' : 'Fig. 1 · Modelo Interactivo de Carga No Compensable'}</span>
              <span className="text-[#5EEAD4] font-bold">H = {H.toFixed(3)}</span>
            </div>
            <div className="relative w-full overflow-hidden">
              <GoldenAtlasHillAscent E={E} S={S} K={K} className="w-full" />
            </div>
          </div>

          {/* Right 5 cols: Live Formal Proof */}
          <div className="lg:col-span-5 p-6 sm:p-8 bg-white flex flex-col justify-between space-y-6 border-t lg:border-t-0 lg:border-l border-[#CBD5E1]">
            <div className="space-y-2">
              <span className="text-[10px] font-mono font-extrabold uppercase tracking-wider text-[#1E3A5F]">
                {isEn ? 'Formal Comparison · Weak vs. Strong Sustainability' : 'Prueba Formal · Sustentabilidad Débil vs. Fuerte'}
              </span>
              <h2 className="text-xl font-serif font-black text-[#0F172A]">
                {isEn ? 'Additive Mean vs. Geometric Capacity (H)' : 'Media Aditiva vs. Capacidad Geométrica (H)'}
              </h2>
              <p className="text-xs text-[#475569] leading-relaxed">
                {isEn
                  ? 'Standard additive indices assume perfect substitutability: rising GDP (K) conceals ecological or welfare depletion. Geometric aggregation penalizes structural asymmetry immediately.'
                  : 'Los índices aditivos asumen sustituibilidad perfecta: el aumento del PIB (K) oculta el deterioro ecológico o social. La agregación geométrica penaliza la asimetría estructural de inmediato.'}
              </p>
            </div>

            <div className="space-y-4 font-mono text-xs">
              <div className="space-y-1.5">
                <div className="flex justify-between text-[#334155]">
                  <span>{isEn ? 'Additive Mean: (E + S + K) / 3' : 'Media Aditiva: (E + S + K) / 3'}</span>
                  <strong className="text-[#0F172A]">{aritH.toFixed(3)}</strong>
                </div>
                <div className="w-full h-3 bg-[#E2E8F0] rounded-[2px] overflow-hidden">
                  <div className="h-full bg-[#64748B] transition-all duration-300" style={{ width: `${additivePct}%` }} />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-[#334155]">
                  <span>{isEn ? 'Non-Compensatory: H = (E · S · K)¹/³' : 'No Compensable: H = (E · S · K)¹/³'}</span>
                  <strong className={minVal < 0.3 ? 'text-[#B91C1C]' : 'text-[#0F766E]'}>{H.toFixed(3)}</strong>
                </div>
                <div className="w-full h-3 bg-[#E2E8F0] rounded-[2px] overflow-hidden">
                  <div
                    className="h-full transition-all duration-300"
                    style={{
                      width: `${geometricPct}%`,
                      backgroundColor: minVal < 0.3 ? '#B91C1C' : '#0F766E',
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="p-3.5 rounded-[3px] bg-[#F8FAFC] border border-[#CBD5E1] text-xs font-mono space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[#475569]">{isEn ? 'Asymmetry Penalty (Δ):' : 'Penalización por Asimetría (Δ):'}</span>
                <strong className={parseFloat(liebigPenalty) > 0.05 ? 'text-[#B91C1C]' : 'text-[#0F766E]'}>
                  −{liebigPenalty}
                </strong>
              </div>
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-[#64748B]">{isEn ? 'Limiting Pillar:' : 'Pilar Limitante:'}</span>
                <strong className="text-[#0F172A]">{bottleneckName}</strong>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('core')}
              className="ed-btn-dark w-full py-2.5 text-xs"
            >
              <Activity className="w-4 h-4" />
              <span>{isEn ? 'Proceed to Full Mathematical Engine (CORE)' : 'Ir al Motor Matemático Completo (CORE)'}</span>
            </button>
          </div>
        </div>

        {/* 3 Sliders */}
        <div className="p-6 sm:p-8 bg-white space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className={`p-4 rounded-[4px] border border-t-4 space-y-2.5 ${E < 0.3 ? 'bg-[#FEF2F2] border-[#FCA5A5]' : 'bg-[#F8FAFC] border-[#CBD5E1]'}`} style={{ borderTopColor: E < 0.3 ? '#B91C1C' : '#0F766E' }}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Trees className="w-4 h-4 text-[#0F766E]" />
                  <span className="text-xs font-serif font-bold text-[#0F172A]">{isEn ? 'Ecological Boundaries (E)' : 'Límites Ecológicos (E)'}</span>
                </div>
                <span className={`text-sm font-mono font-black ${E < 0.3 ? 'text-[#B91C1C]' : 'text-[#0F766E]'}`}>{E.toFixed(2)}</span>
              </div>
              <input type="range" min="0.05" max="1.0" step="0.01" value={E} onChange={(e) => setE(parseFloat(e.target.value))} className="w-full accent-[#0F766E] cursor-pointer h-1.5" />
            </div>

            <div className={`p-4 rounded-[4px] border border-t-4 space-y-2.5 ${S < 0.3 ? 'bg-[#FEF2F2] border-[#FCA5A5]' : 'bg-[#F8FAFC] border-[#CBD5E1]'}`} style={{ borderTopColor: S < 0.3 ? '#B91C1C' : '#1E3A5F' }}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-[#1E3A5F]" />
                  <span className="text-xs font-serif font-bold text-[#0F172A]">{isEn ? 'Welfare & Social Pillar (S)' : 'Bienestar y Cohesión (S)'}</span>
                </div>
                <span className={`text-sm font-mono font-black ${S < 0.3 ? 'text-[#B91C1C]' : 'text-[#1E3A5F]'}`}>{S.toFixed(2)}</span>
              </div>
              <input type="range" min="0.05" max="1.0" step="0.01" value={S} onChange={(e) => setS(parseFloat(e.target.value))} className="w-full accent-[#1E3A5F] cursor-pointer h-1.5" />
            </div>

            <div className={`p-4 rounded-[4px] border border-t-4 space-y-2.5 ${K < 0.3 ? 'bg-[#FEF2F2] border-[#FCA5A5]' : 'bg-[#F8FAFC] border-[#CBD5E1]'}`} style={{ borderTopColor: K < 0.3 ? '#B91C1C' : '#334155' }}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Coins className="w-4 h-4 text-[#334155]" />
                  <span className="text-xs font-serif font-bold text-[#0F172A]">{isEn ? 'Productive & Fiscal Capacity (K)' : 'Capacidad Productiva y Fiscal (K)'}</span>
                </div>
                <span className={`text-sm font-mono font-black ${K < 0.3 ? 'text-[#B91C1C]' : 'text-[#334155]'}`}>{K.toFixed(2)}</span>
              </div>
              <input type="range" min="0.05" max="1.0" step="0.01" value={K} onChange={(e) => setK(parseFloat(e.target.value))} className="w-full accent-[#334155] cursor-pointer h-1.5" />
            </div>
          </div>

          {minVal < 0.3 && (
            <div className="p-3.5 rounded-[4px] bg-[#FEF2F2] border border-[#FCA5A5] flex items-start gap-2.5 text-xs text-[#991B1B]">
              <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
              <div>
                <strong>{isEn ? 'Non-Compensability Alert:' : 'Alerta de No-Compensabilidad:'}</strong>{' '}
                {isEn
                  ? `Even if Productive Capital (K) reaches 1.00, the collapsed pillar (${bottleneckName}) keeps geometric carrying capacity H depressed.`
                  : `Aunque el Capital Productivo (K) llegue a 1.00, el pilar colapsado (${bottleneckName}) mantiene deprimida la capacidad portante geométrica H.`}
              </div>
            </div>
          )}
        </div>
      </section>
    </motion.div>
  );
}
