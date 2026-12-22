import React, { useState } from 'react';
import {
  ArrowRight, Trees, Users, Coins, Activity,
  ChevronRight, Mountain, BookOpen, Globe, Landmark, ShieldAlert, Eye, EyeOff
} from 'lucide-react';
import GoldenAtlasHillAscent from './GoldenAtlasHillAscent';
import FilosofiaHombrosModal from './FilosofiaHombrosModal';
import { useTheme } from '../context/ThemeContext';

export default function LandingHeroBanner({ onNavigate }) {
  const { isCipe } = useTheme();
  const [E, setE] = useState(0.72); // Ecológico
  const [S, setS] = useState(0.68); // Social
  const [K, setK] = useState(0.70); // Económico / Capital
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showPedagogicalFigure, setShowPedagogicalFigure] = useState(false);

  const H = Math.pow(E * S * K, 1 / 3);
  const aritH = (E + S + K) / 3;
  const liebigPenalty = (aritH - H).toFixed(3);

  const minVal = Math.min(E, S, K);
  const bottleneckName = isCipe
    ? (minVal === E ? 'Ecological Base (E)' : minVal === S ? 'Socioeconomic Vulnerability (S)' : 'Fiscal & Institutional Capacity (K)')
    : (minVal === E ? 'Ecológico (E)' : minVal === S ? 'Social (S)' : 'Económico (K)');

  const getRegimeStatus = () => {
    if (isCipe) {
      if (minVal < 0.3) {
        return {
          title: 'CRITICAL STRUCTURAL BOTTLENECK · GROWTH MODEL LIMIT',
          dotColor: 'var(--ed-danger)',
          desc: `The ${bottleneckName} pillar has fallen below the critical threshold (< 0.30). Under non-compensatory aggregation, GDP growth or aggregate capital expansion cannot offset this structural bottleneck.`,
        };
      }
      if (H < 0.5) {
        return {
          title: 'ELEVATED DISTRIBUTIVE & METABOLIC STRESS',
          dotColor: '#D97706',
          desc: 'Regional carrying capacity is strained. Extractive growth pressures outpace welfare regime buffers and ecological regeneration.',
        };
      }
      if (H >= 0.8) {
        return {
          title: 'POST-GROWTH / DOUGHNUT EQUILIBRIUM',
          dotColor: 'var(--ed-accent)',
          desc: 'Balanced ecological boundaries, welfare regimes, and institutional capacity sustain high multidimensional wellbeing within biophysical limits.',
        };
      }
      return {
        title: 'ELASTIC EQUILIBRIUM · SUSTAINED CAPACITY',
        dotColor: 'var(--ed-primary)',
        desc: 'Sufficient structural carrying capacity to sustain socioeconomic wellbeing while remaining within regional ecological thresholds.',
      };
    }

    if (minVal < 0.3) {
      return {
        title: 'ASIMETRÍA CRÍTICA · CUELLO DE BOTELLA',
        dotColor: 'var(--ed-danger)',
        desc: `El hombro ${bottleneckName} está colapsado y bloquea el ascenso del territorio, sin importar cuánto crezcan los otros dos.`,
      };
    }
    if (H < 0.5) {
      return {
        title: 'FATIGA DE ASCENSO · CAPACIDAD LIMITADA',
        dotColor: 'var(--ed-accent)',
        desc: 'La esfera se siente pesada y la musculatura comunitaria se fatiga en la pendiente.',
      };
    }
    if (H >= 0.8) {
      return {
        title: 'AUTOSUSTENTO SINTRÓPICO PLENO',
        dotColor: 'var(--ed-primary)',
        desc: 'Hombros gigantescos elevan la biosfera hacia las estrellas con solidez inquebrantable.',
      };
    }
    return {
      title: 'DESARROLLO EN EQUILIBRIO ELÁSTICO',
      dotColor: 'var(--ed-accent)',
      desc: 'Capacidad portante suficiente para sostener la carga territorial y continuar el ascenso continuo.',
    };
  };

  const status = getRegimeStatus();

  const applyPreset = (presetE, presetS, presetK) => {
    setE(presetE);
    setS(presetS);
    setK(presetK);
  };

  if (isCipe) {
    const additivePct = Math.round(aritH * 100);
    const geometricPct = Math.round(H * 100);

    return (
      <section
        className="relative w-full rounded-[4px] overflow-hidden border-2 border-[#111111] border-t-[6px] bg-white text-[#111111] shadow-[0_12px_32px_rgba(15,23,42,0.08)]"
        style={{ borderTopColor: 'var(--ed-primary)' }}
      >
        {/* SOBER ACADEMIC POLICY HEADER (PAPER / NAVY) */}
        <div className="p-6 sm:p-10 bg-[#F8FAFC] border-b border-[#CBD5E1]">
          <div className="max-w-4xl space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-[2px] text-[11px] font-mono font-extrabold uppercase tracking-[0.14em] bg-[#1E3A5F] text-white">
                <Landmark className="w-3.5 h-3.5" />
                <span>GROWTH MODELS · WELFARE REGIMES · ECOLOGICAL POLITICAL ECONOMY</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[2px] text-[11px] font-mono font-bold uppercase tracking-wider bg-white text-[#334155] border border-[#CBD5E1]">
                Beyond-GDP &amp; Doughnut Economics · H = (S · E · K)¹/³
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-black tracking-tight text-[#0F172A] leading-[1.12]">
              Multidimensional Regional Vulnerability &amp;{' '}
              <span style={{ color: 'var(--ed-primary)' }}>Structural Carrying Capacity</span>
            </h1>

            <p className="text-sm sm:text-base text-[#334155] max-w-3xl font-sans leading-relaxed">
              A comparative political economy framework bridging <strong className="text-[#0F172A]">Growth Models</strong>,{' '}
              <strong className="text-[#0F172A]">Welfare Regimes</strong>, and <strong className="text-[#0F172A]">Ecological Political Economy</strong>.
              By replacing additive indices with non-compensatory geometric aggregation across{' '}
              <strong className="text-[#0F172A]">Ecological Boundaries (E)</strong>,{' '}
              <strong className="text-[#0F172A]">Welfare &amp; Social Cohesion (S)</strong>, and{' '}
              <strong className="text-[#0F172A]">Productive &amp; Fiscal Capacity (K)</strong>, the model demonstrates how structural bottlenecks constrain sustained development beyond GDP.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('core')}
                className="ed-btn-dark px-5 py-2.5 text-xs"
              >
                <Activity className="w-4 h-4" />
                <span>Open CORE Mathematical Engine</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('world_map')}
                className="ed-btn-secondary px-5 py-2.5 text-xs"
              >
                <Globe className="w-4 h-4" />
                <span>Comparative Atlas (EU &amp; LatAm)</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('articles')}
                className="ed-btn-secondary px-5 py-2.5 text-xs"
              >
                <BookOpen className="w-4 h-4" />
                <span>Policy Briefs &amp; Reform</span>
              </button>
            </div>
          </div>
        </div>

        {/* INTERACTIVE NON-COMPENSATORY AGGREGATION CONSOLE */}
        <div className="relative z-10 p-6 sm:p-8 bg-white text-[#111111] space-y-6">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pb-5 border-b border-[#E2E8F0]">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[2px] text-[11px] font-mono font-extrabold uppercase tracking-wider bg-[#0F172A] text-white">
                  <span className="w-2.5 h-2.5 inline-block" style={{ backgroundColor: status.dotColor }} />
                  <span>{status.title}</span>
                </div>
                <span className="text-xs font-mono font-bold px-2.5 py-1 bg-[#F8FAFC] border border-[#CBD5E1] text-[#0F172A]">
                  H = {H.toFixed(3)} <span className="text-[#64748B] font-normal">| Additive Mean: {aritH.toFixed(3)} | Penalty: −{liebigPenalty}</span>
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#475569] max-w-3xl leading-relaxed">
                {status.desc}
              </p>
            </div>

            {/* Growth Model / Welfare Regime Archetypes + Pedagogical Figure Toggle */}
            <div className="flex flex-wrap items-center gap-1.5 shrink-0">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#64748B] mr-1">
                Regimes:
              </span>
              <button
                type="button"
                onClick={() => applyPreset(0.22, 0.55, 0.78)}
                className="px-2.5 py-1.5 text-[11px] font-mono font-bold rounded-[3px] bg-[#FEF2F2] text-[#991B1B] border border-[#FECACA] hover:bg-[#FEE2E2] cursor-pointer"
              >
                Extractive Growth
              </button>
              <button
                type="button"
                onClick={() => applyPreset(0.62, 0.60, 0.62)}
                className="px-2.5 py-1.5 text-[11px] font-mono font-bold rounded-[3px] bg-[#F8FAFC] text-[#334155] border border-[#CBD5E1] hover:bg-[#E2E8F0] cursor-pointer"
              >
                Baseline
              </button>
              <button
                type="button"
                onClick={() => applyPreset(0.82, 0.84, 0.80)}
                className="px-2.5 py-1.5 text-[11px] font-mono font-bold rounded-[3px] bg-[#F0FDFA] text-[#0F766E] border border-[#99F6E4] hover:bg-[#CCFBF1] cursor-pointer"
              >
                Doughnut / Post-Growth
              </button>
              <button
                type="button"
                onClick={() => setShowPedagogicalFigure((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-mono font-bold rounded-[3px] border transition-colors cursor-pointer ${
                  showPedagogicalFigure
                    ? 'bg-[#1E3A5F] text-white border-[#1E3A5F]'
                    : 'bg-white text-[#1E3A5F] border-[#1E3A5F]/40 hover:bg-[#EFF6FF]'
                }`}
                title="Toggle interactive visual metaphor paired with mathematical proof"
              >
                {showPedagogicalFigure ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                <span>{showPedagogicalFigure ? 'Hide Visual Metaphor' : 'Pedagogical Model (Outreach)'}</span>
              </button>
            </div>
          </div>

          {/* COLLAPSIBLE 50/50 PANEL: VISUAL METAPHOR + MATHEMATICAL PROOF (OPTIONS 1 + 3) */}
          {showPedagogicalFigure && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 p-4 sm:p-5 rounded-[4px] bg-[#F8FAFC] border border-[#CBD5E1]">
              {/* Left 50%: Interactive Visual Metaphor */}
              <div className="lg:col-span-6 rounded-[4px] overflow-hidden border border-[#1E3A5F]/30 bg-[#0B192C] relative flex flex-col justify-between">
                <div className="px-3 py-2 border-b border-white/10 flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-slate-300">
                  <span>Pedagogical Illustration · Load-Bearing Metaphor</span>
                  <span className="text-[#5EEAD4] font-bold">Live Sliders Linked</span>
                </div>
                <div className="relative w-full overflow-hidden">
                  <GoldenAtlasHillAscent E={E} S={S} K={K} className="w-full" />
                </div>
              </div>

              {/* Right 50%: Live Additive vs. Non-Compensatory Mathematical Proof */}
              <div className="lg:col-span-6 p-4 sm:p-5 rounded-[4px] bg-white border border-[#CBD5E1] flex flex-col justify-between space-y-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono font-extrabold uppercase tracking-wider text-[#1E3A5F]">
                    Formal Proof · Weak vs. Strong Sustainability
                  </span>
                  <h3 className="text-base font-serif font-bold text-[#0F172A]">
                    Additive Mean (GDP Logic) vs. Geometric Capacity (H)
                  </h3>
                  <p className="text-xs text-[#475569] leading-relaxed">
                    Under standard additive aggregation, high capital accumulation (K) masks ecological or welfare collapse. Non-compensatory aggregation penalizes asymmetry directly.
                  </p>
                </div>

                <div className="space-y-3 font-mono text-xs">
                  {/* Additive Bar */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[#334155]">
                      <span>Additive Mean: (E + S + K) / 3</span>
                      <strong className="text-[#0F172A]">{aritH.toFixed(3)}</strong>
                    </div>
                    <div className="w-full h-2.5 bg-[#E2E8F0] rounded-[2px] overflow-hidden">
                      <div className="h-full bg-[#64748B] transition-all duration-300" style={{ width: `${additivePct}%` }} />
                    </div>
                  </div>

                  {/* Geometric Bar */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[#334155]">
                      <span>Non-Compensatory: H = (E · S · K)¹/³</span>
                      <strong className={minVal < 0.3 ? 'text-[#B91C1C]' : 'text-[#0F766E]'}>{H.toFixed(3)}</strong>
                    </div>
                    <div className="w-full h-2.5 bg-[#E2E8F0] rounded-[2px] overflow-hidden">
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

                <div className="p-3 rounded-[3px] bg-[#F8FAFC] border border-[#E2E8F0] text-[11px] font-mono flex items-center justify-between">
                  <span className="text-[#475569]">Structural Asymmetry Penalty (Δ):</span>
                  <strong className={parseFloat(liebigPenalty) > 0.05 ? 'text-[#B91C1C]' : 'text-[#0F766E]'}>
                    −{liebigPenalty} ({bottleneckName})
                  </strong>
                </div>
              </div>
            </div>
          )}

          {/* 3 Structural Capacity Sliders (Growth Models & Welfare Regimes Framing) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* E Pillar */}
            <div className={`p-4 rounded-[4px] border border-t-4 space-y-2.5 ${E < 0.3 ? 'bg-[#FEF2F2] border-[#FCA5A5]' : 'bg-[#F8FAFC] border-[#CBD5E1]'}`} style={{ borderTopColor: E < 0.3 ? '#B91C1C' : '#0F766E' }}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Trees className="w-4 h-4 text-[#0F766E]" />
                  <span className="text-xs font-serif font-bold text-[#0F172A]">Ecological Boundaries (E)</span>
                </div>
                <span className={`text-sm font-mono font-black ${E < 0.3 ? 'text-[#B91C1C]' : 'text-[#0F766E]'}`}>{E.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min="0.05"
                max="1.0"
                step="0.01"
                value={E}
                onChange={(e) => setE(parseFloat(e.target.value))}
                className="w-full accent-[#0F766E] cursor-pointer h-1.5"
              />
              <p className="text-[11px] text-[#475569] leading-snug">
                Biophysical carrying capacity, watershed integrity, soil regeneration, and planetary boundaries.
              </p>
            </div>

            {/* S Pillar */}
            <div className={`p-4 rounded-[4px] border border-t-4 space-y-2.5 ${S < 0.3 ? 'bg-[#FEF2F2] border-[#FCA5A5]' : 'bg-[#F8FAFC] border-[#CBD5E1]'}`} style={{ borderTopColor: S < 0.3 ? '#B91C1C' : '#1E3A5F' }}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-[#1E3A5F]" />
                  <span className="text-xs font-serif font-bold text-[#0F172A]">Welfare &amp; Social Pillar (S)</span>
                </div>
                <span className={`text-sm font-mono font-black ${S < 0.3 ? 'text-[#B91C1C]' : 'text-[#1E3A5F]'}`}>{S.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min="0.05"
                max="1.0"
                step="0.01"
                value={S}
                onChange={(e) => setS(parseFloat(e.target.value))}
                className="w-full accent-[#1E3A5F] cursor-pointer h-1.5"
              />
              <p className="text-[11px] text-[#475569] leading-snug">
                Welfare regime buffers, social cohesion, equity (1 − Gini), care networks, and basic service access.
              </p>
            </div>

            {/* K Pillar */}
            <div className={`p-4 rounded-[4px] border border-t-4 space-y-2.5 ${K < 0.3 ? 'bg-[#FEF2F2] border-[#FCA5A5]' : 'bg-[#F8FAFC] border-[#CBD5E1]'}`} style={{ borderTopColor: K < 0.3 ? '#B91C1C' : '#334155' }}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Coins className="w-4 h-4 text-[#334155]" />
                  <span className="text-xs font-serif font-bold text-[#0F172A]">Productive &amp; Fiscal Capacity (K)</span>
                </div>
                <span className={`text-sm font-mono font-black ${K < 0.3 ? 'text-[#B91C1C]' : 'text-[#334155]'}`}>{K.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min="0.05"
                max="1.0"
                step="0.01"
                value={K}
                onChange={(e) => setK(parseFloat(e.target.value))}
                className="w-full accent-[#334155] cursor-pointer h-1.5"
              />
              <p className="text-[11px] text-[#475569] leading-snug">
                Productive diversification, subnational fiscal autonomy, and regenerative-to-extractive balance.
              </p>
            </div>
          </div>

          {minVal < 0.3 && (
            <div className="p-3.5 rounded-[4px] bg-[#FEF2F2] border border-[#FCA5A5] flex items-start gap-2.5 text-xs text-[#991B1B]">
              <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
              <div>
                <strong>Beyond-GDP Non-Compensability:</strong> Even if Productive Capital (K) expands to 1.00, the collapsed pillar ({bottleneckName}) depresses geometric carrying capacity H—demonstrating why additive GDP growth masks structural ecological and welfare breakdown.
              </div>
            </div>
          )}
        </div>
      </section>
    );
  }

  return (
    <>
      <section
        className="relative w-full rounded-[4px] overflow-hidden border-2 border-[#111111] border-t-[6px] bg-[#091522] text-white shadow-[0_18px_45px_rgba(0,0,0,0.16)]"
        style={{ borderTopColor: 'var(--ed-accent)' }}
      >
        {/* BLOQUE SUPERIOR EDITORIAL SOBRE BASE OSCURA */}
        <div className="relative z-10 pt-10 sm:pt-12 pb-4 sm:pb-6 px-4 sm:px-8 text-center max-w-4xl mx-auto space-y-4">
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[2px] text-[11px] font-sans font-extrabold uppercase tracking-[0.16em] bg-[#111111] text-white border border-white/20">
              <span className="w-2.5 h-3.5 inline-block border border-white/30" style={{ backgroundColor: 'var(--ed-accent)' }} />
              <span>SISTEMA METABÓLICO TERRITORIAL · LEY DE LIEBIG &amp; CAUCHY</span>
            </div>
            <button
              onClick={() => setIsModalOpen(true)}
              style={{ backgroundColor: 'var(--ed-accent)', color: '#111111' }}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[2px] text-[11px] font-sans font-extrabold uppercase tracking-wider border border-[#111111] hover:brightness-105 transition-all cursor-pointer"
            >
              <Mountain className="w-3.5 h-3.5" />
              <span>Alegoría de los Hombros</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-serif font-black tracking-tight text-white leading-[1.12] drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
            Desarrollar los hombros, <br className="hidden sm:inline" />
            <span style={{ color: 'var(--ed-accent)' }}>
              autosustentar el desarrollo
            </span>
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-slate-200 max-w-2xl mx-auto font-sans leading-relaxed">
            El peso del porvenir no se aligera disminuyendo aspiraciones, sino ensanchando la capacidad portante territorial: los tres hombros inseparables{' '}
            <strong className="font-bold text-white">Ecológico (E)</strong>,{' '}
            <strong className="font-bold text-white">Social (S)</strong> y{' '}
            <strong className="font-bold text-white">Económico o Capital (K)</strong>.
          </p>
        </div>

        {/* ESCENA INTERACTIVA DE LA DIOSA Y ESFERA CÓSMICA */}
        <div
          className="relative w-full overflow-hidden -mt-6 sm:-mt-10 md:-mt-14"
          style={{
            maskImage: 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.5) 12%, rgba(0,0,0,0.95) 24%, black 36%)',
            WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.5) 12%, rgba(0,0,0,0.95) 24%, black 36%)',
          }}
        >
          <div className="absolute inset-x-0 top-0 h-44 sm:h-56 md:h-68 bg-gradient-to-b from-[#091522] via-[#091522]/85 to-transparent pointer-events-none z-10" />
          <div className="absolute top-0 right-0 w-2/3 h-52 sm:h-64 md:h-76 bg-gradient-to-bl from-[#091522] via-[#091522]/85 to-transparent pointer-events-none z-10" />
          <GoldenAtlasHillAscent E={E} S={S} K={K} className="w-full" />
        </div>

        {/* CONSOLA EDITORIAL DE CONTROL DE HOMBROS (IMPRENTA DE ALTO CONTRASTE) */}
        <div className="relative z-10 p-5 sm:p-7 md:p-8 bg-white text-[#111111] border-t-2 border-[#111111] space-y-6">
          
          {/* Barra de Telemetría y Arquetipos */}
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pb-5 border-b border-[#e2e8f0]">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[2px] text-[11px] font-sans font-extrabold uppercase tracking-wider bg-[#111111] text-white">
                  <span className="w-2.5 h-2.5 inline-block" style={{ backgroundColor: status.dotColor }} />
                  <span>{status.title}</span>
                </div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[2px] bg-[#f4f4f2] border border-[#e2e8f0] text-xs font-mono">
                  <span className="text-[#666666] font-semibold">Capacidad Portante H:</span>
                  <span className="text-[#111111] font-extrabold">{H.toFixed(3)}</span>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-[#333333] font-sans leading-relaxed max-w-xl">
                {status.desc}
              </p>
            </div>

            {/* Arquetipos Territoriales */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[10px] font-sans uppercase tracking-wider text-[#666666] font-extrabold mr-1">
                Arquetipos:
              </span>
              {[
                { label: '⚡ Colapso Extractivo', vals: [0.20, 0.35, 0.90] },
                { label: '⚖️ Equilibrio Basal', vals: [0.55, 0.55, 0.55] },
                { label: '🌿 Resiliencia', vals: [0.85, 0.90, 0.65] },
                { label: '🌟 Plenitud Sintrópica', vals: [0.95, 0.92, 0.96] },
              ].map((preset) => {
                const isSelected =
                  E === preset.vals[0] && S === preset.vals[1] && K === preset.vals[2];
                return (
                  <button
                    key={preset.label}
                    onClick={() => applyPreset(...preset.vals)}
                    style={
                      isSelected
                        ? { backgroundColor: 'var(--ed-accent)', color: '#111111', borderColor: '#111111' }
                        : undefined
                    }
                    className={`px-3 py-1.5 rounded-[4px] text-[11px] font-sans font-extrabold uppercase tracking-wider border transition-all cursor-pointer ${
                      isSelected
                        ? ''
                        : 'bg-[#f4f4f2] text-[#333333] border-[#e2e8f0] hover:border-[#111111] hover:text-[#111111]'
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* SLIDERS GRID: E, S, K */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            
            {/* 1. Hombro Ecológico (E) */}
            <div
              className="ed-card p-5 space-y-3"
              style={{ borderTopColor: 'var(--ed-primary)' }}
            >
              <div className="flex justify-between items-center">
                <span className="text-xs font-sans font-extrabold uppercase tracking-wider text-[#111111] flex items-center gap-2">
                  <span
                    className="w-7 h-7 rounded-[4px] flex items-center justify-center border border-[#111111]"
                    style={{ backgroundColor: 'var(--ed-primary)', color: 'var(--ed-primary-fg)' }}
                  >
                    <Trees className="w-4 h-4" />
                  </span>
                  Hombro Ecológico (E)
                </span>
                <span className="font-mono text-base font-extrabold text-[#111111] px-2 py-0.5 rounded-[2px] bg-[#f4f4f2] border border-[#e2e8f0]">
                  {E.toFixed(2)}
                </span>
              </div>

              <input
                type="range"
                min="0.10"
                max="1.00"
                step="0.01"
                value={E}
                onChange={(e) => setE(parseFloat(e.target.value))}
                style={{ accentColor: 'var(--ed-primary)' }}
                className="w-full cursor-pointer h-2 rounded-[2px]"
              />

              <div className="text-xs text-[#333333] space-y-1 pt-2 border-t border-[#e2e8f0]">
                <p className="flex items-center justify-between font-mono text-[10px] font-bold text-[#111111]">
                  <span>MÚSCULO: DELTOIDES</span>
                  <span>{Math.round(E * 100)}%</span>
                </p>
                <p className="text-[#666666] text-[11px] leading-relaxed">
                  Cuenca hídrica, suelo vivo, biomasa activa y regeneración fotosintética.
                </p>
              </div>
            </div>

            {/* 2. Hombro Social (S) */}
            <div
              className="ed-card p-5 space-y-3"
              style={{ borderTopColor: 'var(--ed-danger)' }}
            >
              <div className="flex justify-between items-center">
                <span className="text-xs font-sans font-extrabold uppercase tracking-wider text-[#111111] flex items-center gap-2">
                  <span
                    className="w-7 h-7 rounded-[4px] flex items-center justify-center border border-[#111111] text-white"
                    style={{ backgroundColor: 'var(--ed-danger)' }}
                  >
                    <Users className="w-4 h-4" />
                  </span>
                  Hombro Social (S)
                </span>
                <span className="font-mono text-base font-extrabold text-[#111111] px-2 py-0.5 rounded-[2px] bg-[#f4f4f2] border border-[#e2e8f0]">
                  {S.toFixed(2)}
                </span>
              </div>

              <input
                type="range"
                min="0.10"
                max="1.00"
                step="0.01"
                value={S}
                onChange={(e) => setS(parseFloat(e.target.value))}
                style={{ accentColor: 'var(--ed-danger)' }}
                className="w-full cursor-pointer h-2 rounded-[2px]"
              />

              <div className="text-xs text-[#333333] space-y-1 pt-2 border-t border-[#e2e8f0]">
                <p className="flex items-center justify-between font-mono text-[10px] font-bold text-[#111111]">
                  <span>MÚSCULO: BÍCEPS &amp; AGARRE</span>
                  <span>{Math.round(S * 100)}%</span>
                </p>
                <p className="text-[#666666] text-[11px] leading-relaxed">
                  Cohesión comunitaria, redes de cuidado, equidad vecinal y salud colectiva.
                </p>
              </div>
            </div>

            {/* 3. Hombro Económico (K) */}
            <div
              className="ed-card p-5 space-y-3"
              style={{ borderTopColor: 'var(--ed-accent)' }}
            >
              <div className="flex justify-between items-center">
                <span className="text-xs font-sans font-extrabold uppercase tracking-wider text-[#111111] flex items-center gap-2">
                  <span
                    className="w-7 h-7 rounded-[4px] flex items-center justify-center border border-[#111111]"
                    style={{ backgroundColor: 'var(--ed-accent)', color: 'var(--ed-accent-fg)' }}
                  >
                    <Coins className="w-4 h-4" />
                  </span>
                  Hombro Económico (K)
                </span>
                <span className="font-mono text-base font-extrabold text-[#111111] px-2 py-0.5 rounded-[2px] bg-[#f4f4f2] border border-[#e2e8f0]">
                  {K.toFixed(2)}
                </span>
              </div>

              <input
                type="range"
                min="0.10"
                max="1.00"
                step="0.01"
                value={K}
                onChange={(e) => setK(parseFloat(e.target.value))}
                style={{ accentColor: '#111111' }}
                className="w-full cursor-pointer h-2 rounded-[2px]"
              />

              <div className="text-xs text-[#333333] space-y-1 pt-2 border-t border-[#e2e8f0]">
                <p className="flex items-center justify-between font-mono text-[10px] font-bold text-[#111111]">
                  <span>MÚSCULO: TORSO &amp; COLUMNA</span>
                  <span>{Math.round(K * 100)}%</span>
                </p>
                <p className="text-[#666666] text-[11px] leading-relaxed">
                  Capital regenerativo, diversificación productiva y soberanía material.
                </p>
              </div>
            </div>

          </div>

          {/* METRIC BREAKDOWN & ACTION DOCK */}
          <div
            className="p-4 sm:p-5 rounded-[4px] bg-[#f4f4f2] border border-[#e2e8f0] flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 font-mono text-xs"
            style={{ borderLeft: '5px solid var(--ed-primary)' }}
          >
            <div className="flex items-center gap-3">
              <div>
                <span className="text-[#666666] block text-[10px] uppercase font-bold tracking-wider">
                  Fórmula de Liebig (Media Geométrica):
                </span>
                <span className="text-[#111111] font-extrabold text-sm">
                  H = (E · S · K)<sup>1/3</sup> = <strong className="text-base underline decoration-2" style={{ textDecorationColor: 'var(--ed-accent)' }}>{H.toFixed(3)}</strong>
                </span>
              </div>
            </div>

            <div className="text-[#333333] text-left text-xs max-w-md font-sans">
              {parseFloat(liebigPenalty) > 0.08 ? (
                <span className="font-semibold" style={{ color: 'var(--ed-danger)' }}>
                  ⚠️ Asimetría: El hombro más rezagado ({bottleneckName}) limita la capacidad portante (penalización Liebig: -{liebigPenalty}).
                </span>
              ) : (
                <span className="font-semibold" style={{ color: 'var(--ed-primary)' }}>
                  ✨ Armonía de Trípode: Los tres hombros equilibran la carga sin fisuras metabólicas.
                </span>
              )}
            </div>

            {/* Botones de Acción Editorial */}
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                onClick={() => setIsModalOpen(true)}
                className="ed-btn-secondary px-4 py-2.5 text-xs"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Alegoría Completa</span>
              </button>

              {onNavigate && (
                <>
                  <button
                    onClick={() => onNavigate('core')}
                    className="ed-btn-primary px-4 py-2.5 text-xs"
                  >
                    <Activity className="w-3.5 h-3.5" />
                    <span>Entrar a CORE</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => onNavigate('world_map')}
                    className="ed-btn-dark px-4 py-2.5 text-xs"
                  >
                    <Globe className="w-3.5 h-3.5" />
                    <span>Atlas Territorial</span>
                  </button>
                </>
              )}
            </div>
          </div>

        </div>
      </section>

      <FilosofiaHombrosModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
