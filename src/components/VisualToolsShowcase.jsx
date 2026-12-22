import React, { useState } from 'react';
import { ArrowRight, Activity, Satellite, Sparkles, Move } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import LandingSatelliteMapPreview from './LandingSatelliteMapPreview';
import ShouldersRadarTripod from './ShouldersRadarTripod';

export default function VisualToolsShowcase({ onNavigate, onNavigateCustomAudit }) {
  const { t, i18n } = useTranslation(['landing', 'common']);
  const isEn = !i18n.language || i18n.language.slice(0, 2) === 'en';

  const [S, setS] = useState(0.70);
  const [E, setE] = useState(0.75);
  const [K, setK] = useState(0.65);

  const H = Math.pow(S * E * K, 1 / 3);
  const hasCritical = S < 0.25 || E < 0.25 || K < 0.25;

  const handleShoulderChange = (shoulder, val) => {
    if (shoulder === 'S') setS(val);
    if (shoulder === 'E') setE(val);
    if (shoulder === 'K') setK(val);
  };

  return (
    <section className="space-y-6">
      {/* Section Header Editorial */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-2 border-b border-[#e2e8f0]">
        <div>
          <div className="flex items-center gap-2.5 mb-1.5">
            <span className="ed-accent-box" />
            <span className="text-[11px] font-sans uppercase tracking-[0.18em] text-[#111111] font-extrabold">
              {t('visual_tools.section_badge')}
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif font-black text-[#111111] tracking-tight">
            {t('visual_tools.section_title')}
          </h2>
        </div>
        <p className="text-xs text-[#666666] font-sans font-semibold uppercase tracking-wider">
          {t('visual_tools.section_sub')}
        </p>
      </div>

      {/* 2-Column Editorial Gateways */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        
        {/* CARD 1: Cartografía Satelital & Atlas */}
        <div
          className="ed-card flex flex-col justify-between overflow-hidden"
          style={{ borderTopColor: 'var(--ed-primary)' }}
        >
          <div className="p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="ed-badge-ink">
                <Satellite className="w-3.5 h-3.5" style={{ color: 'var(--ed-accent)' }} />
                {t('visual_tools.atlas.badge')}
              </span>
              <button
                onClick={() => onNavigate('world_map')}
                className="ed-btn-secondary px-3 py-1.5 text-[11px]"
              >
                <span>{t('visual_tools.atlas.btn_top')}</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>

            <div>
              <h3 className="text-xl sm:text-2xl font-serif font-black text-[#111111]">
                {t('visual_tools.atlas.title')}
              </h3>
              <p className="text-xs sm:text-sm text-[#333333] font-sans mt-1.5 leading-relaxed">
                {t('visual_tools.atlas.description')}
              </p>

              {/* Informative Feature Badges */}
              <div className="flex flex-wrap items-center gap-2 pt-3 text-[11px] font-sans">
                <span className="ed-badge-paper">
                  <span className="w-2 h-2 inline-block" style={{ backgroundColor: 'var(--ed-primary)' }} />
                  <strong>{t('visual_tools.atlas.pill_nodos')}</strong>
                </span>
                <span className="ed-badge-paper">
                  <span className="w-2 h-2 inline-block" style={{ backgroundColor: 'var(--ed-accent)' }} />
                  <span>{t('visual_tools.atlas.pill_semaforo')}</span>
                </span>
                <span className="ed-badge-paper">
                  <span className="w-2 h-2 inline-block" style={{ backgroundColor: 'var(--ed-danger)' }} />
                  <span>{t('visual_tools.atlas.pill_scope3')}</span>
                </span>
              </div>
            </div>

            <div className="border border-[#e2e8f0] rounded-[4px] overflow-hidden">
              <LandingSatelliteMapPreview onNavigate={onNavigate} />
            </div>
          </div>

          <div
            onClick={() => onNavigate('world_map')}
            className="px-5 py-3.5 bg-[#f4f4f2] border-t border-[#e2e8f0] flex items-center justify-between text-xs font-sans font-extrabold uppercase tracking-wider text-[#111111] hover:bg-[#e2e8f0]/60 cursor-pointer transition-colors"
          >
            <span className="flex items-center gap-2">
              <span>{t('visual_tools.atlas.footer_text')}</span>
              <span className="text-[10px] font-mono font-semibold text-[#666666] normal-case">{t('visual_tools.atlas.footer_sub')}</span>
            </span>
            <ArrowRight className="w-4 h-4" />
          </div>
        </div>

        {/* CARD 2: Trípode de Capacidad Portante */}
        <div
          className="ed-card flex flex-col justify-between overflow-hidden"
          style={{ borderTopColor: 'var(--ed-danger)' }}
        >
          <div className="p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="ed-badge-ink" style={{ borderLeftColor: 'var(--ed-danger)' }}>
                <Activity className="w-3.5 h-3.5" style={{ color: 'var(--ed-accent)' }} />
                {t('visual_tools.tripod.badge')}
              </span>
              <button
                onClick={() => onNavigate('core')}
                className="ed-btn-secondary px-3 py-1.5 text-[11px]"
              >
                <span>{t('visual_tools.tripod.btn_top')}</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>

            <div>
              <h3 className="text-xl sm:text-2xl font-serif font-black text-[#111111]">
                {t('visual_tools.tripod.title')}
              </h3>
              <p className="text-xs sm:text-sm text-[#333333] font-sans mt-1.5 leading-relaxed">
                {t('visual_tools.tripod.description')}
              </p>
            </div>

            <div
              onClick={() => onNavigate('core')}
              className="p-2.5 rounded-[4px] bg-[#111111] border border-[#111111] text-white flex items-center justify-between cursor-pointer hover:opacity-95 transition-all"
              style={{ borderLeft: '4px solid var(--ed-accent)' }}
            >
              <div className="flex items-center gap-2 text-xs font-mono">
                <span className="w-2 h-2 inline-block" style={{ backgroundColor: 'var(--ed-accent)' }} />
                <span className="font-bold text-white">{t('visual_tools.tripod.floating_cta')}</span>
              </div>
              <span className="text-[11px] font-mono text-slate-300 hidden sm:flex items-center gap-1">
                <Move className="w-3 h-3" style={{ color: 'var(--ed-accent)' }} />
                <span>{t('visual_tools.tripod.floating_sub')}</span>
              </span>
            </div>

            <div className="relative rounded-[4px] overflow-hidden border border-[#e2e8f0] bg-[#f9f9f8] p-2 sm:p-2.5 flex items-center justify-center">
              <ShouldersRadarTripod
                S={S}
                E={E}
                K={K}
                H={H}
                hasCriticalShoulder={hasCritical}
                criticalDetails={{}}
                onShoulderChange={handleShoulderChange}
              />
            </div>
          </div>

          <div
            onClick={() => onNavigate('core')}
            className="px-5 py-3.5 bg-[#f4f4f2] border-t border-[#e2e8f0] flex items-center justify-between text-xs font-sans font-extrabold uppercase tracking-wider text-[#111111] hover:bg-[#e2e8f0]/60 cursor-pointer transition-colors"
          >
            <span className="flex items-center gap-2">
              <span>{t('visual_tools.tripod.footer_text')}</span>
              <span className="text-[10px] font-mono font-semibold text-[#666666] normal-case">{t('visual_tools.tripod.footer_sub')}</span>
            </span>
            <ArrowRight className="w-4 h-4" />
          </div>
        </div>
      </div>

      {/* Puente Unificador Editorial */}
      <div
        className="rounded-[4px] border-2 border-[#111111] bg-white p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-[0_4px_18px_rgba(0,0,0,0.06)]"
        style={{ borderLeftWidth: '6px', borderLeftColor: 'var(--ed-accent)' }}
      >
        <div className="flex items-center gap-3.5">
          <div
            className="w-10 h-10 rounded-[4px] border border-[#111111] flex items-center justify-center shrink-0"
            style={{ backgroundColor: 'var(--ed-tint)', color: '#111111' }}
          >
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-serif font-black text-[#111111]">
              {isEn
                ? 'Want to test these models on your specific region?'
                : '¿Quieres contrastar estos modelos en tu territorio específico?'}
            </h4>
            <p className="text-xs text-[#333333] font-sans mt-0.5">
              {isEn
                ? 'Cross-reference satellite cartography and the non-compensatory carrying capacity tensor across watersheds, coasts, salt flats, or cities.'
                : 'Cruza la cartografía satelital y el tensor de Liebig en cuencas, costas, salares, archipiélagos o ciudades con el Kit Audita tu Territorio.'}
            </p>
          </div>
        </div>
        <button
          onClick={() => (onNavigateCustomAudit ? onNavigateCustomAudit('kit_cuenca') : onNavigate('audit'))}
          className="ed-btn-primary shrink-0 w-full sm:w-auto px-5 py-2.5 text-xs"
        >
          <span>{isEn ? '★ Audit My Region (EIA 2.0)' : '★ Auditar Mi Territorio (SEIA 2.0)'}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </section>
  );
}
