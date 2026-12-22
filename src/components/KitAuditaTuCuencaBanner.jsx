import React from 'react';
import { motion } from 'framer-motion';
import {
  Radio, Droplets, ShieldCheck,
  ArrowRight, Compass, FileText,
  Sliders, RotateCcw, BookOpen,
  Waves, Anchor, Building2, Sun, Trees
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { getAssetUrl } from '../utils/assets';
import { GEOGRAPHIC_MODELS, getGeographicModelById } from '../data/chileCuencasDGA';

const MODEL_ICONS = {
  cuenca: Waves,
  costa_maritorio: Anchor,
  urbano_metropolitano: Building2,
  altiplano_salar: Sun,
  archipielago_fiordo: Trees
};

export default function KitAuditaTuCuencaBanner({
  isCustomActive = false,
  customMeta = {},
  selectedGeoModel = 'cuenca',
  onSelectGeoModel,
  onActivateCustom,
  onResetToBenchmark,
}) {
  const { t, i18n } = useTranslation(['landing', 'common']);
  const isEn = !i18n.language || i18n.language.slice(0, 2) === 'en';
  const EN_GEO_NAMES = {
    cuenca: 'Watershed',
    costa_maritorio: 'Coast & Maritory',
    urbano_metropolitano: 'Metropolitan Urban',
    altiplano_salar: 'Highland Salt Flat',
    archipielago_fiordo: 'Archipelago & Fjord',
  };
  const isAgriTwin = customMeta?.agritwinLinked;
  const activeModel = getGeographicModelById(selectedGeoModel || customMeta?.geoModel || 'cuenca');

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      style={{ borderTopColor: 'var(--ed-accent)' }}
      className={`relative w-full rounded-[4px] overflow-hidden border-2 border-[#111111] border-t-[5px] bg-[#111111] text-white shadow-[0_12px_32px_rgba(0,0,0,0.14)] ${
        isCustomActive ? 'ring-2 ring-offset-2 ring-[#111111]' : ''
      }`}
    >
      <div className="relative z-10 p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        
        {/* Left Column */}
        <div className="space-y-4 max-w-3xl">
          
          {/* Editorial Top Badges */}
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[2px] text-[10px] font-sans font-extrabold uppercase tracking-[0.12em] text-[#111111]"
              style={{ backgroundColor: 'var(--ed-accent)' }}
            >
              <span className="w-1.5 h-1.5 bg-[#111111] inline-block" />
              {t('kit_banner.badge_citizen')}
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[2px] text-[10px] font-mono font-bold uppercase tracking-wider bg-white/10 text-slate-200 border border-white/15">
              <Radio className="w-3 h-3" style={{ color: 'var(--ed-accent)' }} />
              {t('kit_banner.badge_telemetry')}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[2px] text-[10px] font-mono font-bold uppercase tracking-wider bg-white/5 text-slate-300 border border-white/10">
              {t('kit_banner.badge_protocol')}
            </span>
            <a
              href={getAssetUrl('docs/PAPER_PRACTICO_AUDITA_TU_CUENCA.md')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[2px] text-[10px] font-mono font-bold uppercase tracking-wider bg-white text-[#111111] hover:opacity-90 transition-opacity"
            >
              <BookOpen className="w-3 h-3" />
              <span>{t('kit_banner.badge_paper')}</span>
            </a>
          </div>

          {/* Heading */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-serif font-black text-white tracking-tight leading-tight flex flex-wrap items-center gap-2">
              <span>{t('kit_banner.title_main')}</span>
              <span className="font-serif italic text-xl sm:text-2xl font-normal" style={{ color: 'var(--ed-accent)' }}>
                {t('kit_banner.title_sub')}
              </span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed font-sans">
              {t('kit_banner.description')}
            </p>
          </div>

          {/* Geographic Models Selector */}
          <div className="pt-1 space-y-2">
            <span
              className="text-[10px] font-sans uppercase tracking-[0.14em] font-extrabold block"
              style={{ color: 'var(--ed-accent)' }}
            >
              {isEn ? 'Selectable Geographic Models (5 territorial typologies):' : 'Modelos Geográficos Seleccionables (5 tipologías territoriales):'}
            </span>
            <div className="flex flex-wrap items-center gap-1.5">
              {GEOGRAPHIC_MODELS.map((gm) => {
                const Icon = MODEL_ICONS[gm.id] || Compass;
                const isSelected = activeModel.id === gm.id;
                return (
                  <button
                    key={gm.id}
                    type="button"
                    onClick={() => {
                      if (onSelectGeoModel) onSelectGeoModel(gm.id);
                      else if (onActivateCustom) onActivateCustom(true);
                    }}
                    style={
                      isSelected
                        ? { backgroundColor: 'var(--ed-accent)', color: '#111111', borderColor: 'var(--ed-accent)' }
                        : undefined
                    }
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] text-[11px] font-sans uppercase tracking-wider transition-all border cursor-pointer ${
                      isSelected
                        ? 'font-extrabold'
                        : 'bg-[#1c1c1c] text-slate-300 border-white/15 hover:border-white/50 hover:text-white font-bold'
                    }`}
                  >
                    <Icon className="w-3 h-3" />
                    <span>{isEn ? (EN_GEO_NAMES[gm.id] || gm.shortName) : gm.shortName}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quick Metrics */}
          <div className="flex flex-wrap items-center gap-2.5 pt-1 text-[11px] font-mono text-slate-300">
            <div className="flex items-center gap-1.5 bg-[#1c1c1c] px-3 py-1 rounded-[2px] border border-white/15">
              <Droplets className="w-3.5 h-3.5" style={{ color: 'var(--ed-accent)' }} />
              <span>{t('kit_banner.pill_vars')}</span>
            </div>
            <div className="flex items-center gap-1.5 bg-[#1c1c1c] px-3 py-1 rounded-[2px] border border-white/15">
              <ShieldCheck className="w-3.5 h-3.5" style={{ color: 'var(--ed-primary)' }} />
              <span>{t('kit_banner.pill_liebig')}</span>
            </div>
            <div className="flex items-center gap-1.5 bg-[#1c1c1c] px-3 py-1 rounded-[2px] border border-white/15">
              <FileText className="w-3.5 h-3.5" style={{ color: 'var(--ed-accent)' }} />
              <span>{t('kit_banner.pill_json')}</span>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="w-full lg:w-auto shrink-0 flex flex-col gap-3">
          {isCustomActive ? (
            <div className="p-4 rounded-[4px] bg-[#1c1c1c] border border-white/20 space-y-3 min-w-[280px]">
              <div className="flex items-center justify-between">
                <span
                  className="text-[10px] font-mono font-extrabold uppercase tracking-wider flex items-center gap-1.5"
                  style={{ color: 'var(--ed-accent)' }}
                >
                  <span className="w-2 h-2 inline-block" style={{ backgroundColor: 'var(--ed-accent)' }} />
                  {t('kit_banner.active_badge')}
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-[2px] bg-white/10 text-white border border-white/15">
                  {activeModel.shortName}
                </span>
              </div>

              <div>
                <strong className="text-sm font-serif block text-white">
                  {customMeta.name || t('kit_banner.default_basin_name')}
                </strong>
                <span className="text-[11px] font-mono text-slate-300 block">
                  {customMeta.region || t('kit_banner.default_region')} · {customMeta.population?.toLocaleString() || '15.000'} {t('kit_banner.pop_unit')}
                </span>
              </div>

              <div className="flex flex-wrap gap-2 pt-2 border-t border-white/10">
                <button
                  onClick={() => onActivateCustom && onActivateCustom(!isAgriTwin)}
                  className="px-3 py-1.5 rounded-[4px] text-[11px] font-sans font-bold uppercase tracking-wider bg-white text-[#111111] hover:opacity-90 transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>{isAgriTwin ? t('kit_banner.switch_to_blank') : t('kit_banner.load_agritwin_preset')}</span>
                </button>

                {onResetToBenchmark && (
                  <button
                    onClick={onResetToBenchmark}
                    className="px-3 py-1.5 rounded-[4px] text-[11px] font-sans font-bold uppercase tracking-wider text-slate-300 hover:text-white border border-white/20 transition-all cursor-pointer"
                  >
                    {t('kit_banner.back_to_benchmarks')}
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 min-w-[290px]">
              <button
                onClick={() => onActivateCustom && onActivateCustom(true)}
                style={{ backgroundColor: 'var(--ed-accent)', color: '#111111' }}
                className="group w-full px-4 py-3.5 rounded-[4px] border-2 border-white/20 hover:brightness-105 font-sans text-xs sm:text-sm transition-all flex items-center justify-between gap-3 text-left cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-[4px] bg-[#111111] text-white">
                    <Radio className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block leading-tight font-extrabold uppercase tracking-wide text-[#111111]">
                      {t('kit_banner.btn_agritwin_title')}
                    </span>
                    <span className="block text-[10px] font-mono font-semibold text-[#111111]/80 mt-0.5">
                      {t('kit_banner.btn_agritwin_sub')}
                    </span>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#111111] group-hover:translate-x-1 transition-transform shrink-0" />
              </button>

              <button
                onClick={() => onActivateCustom && onActivateCustom(false)}
                className="group w-full px-4 py-3.5 rounded-[4px] bg-[#1c1c1c] hover:bg-white hover:text-[#111111] text-white border-2 border-white/25 hover:border-white font-sans text-xs sm:text-sm transition-all flex items-center justify-between gap-3 text-left cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-[4px] bg-white/10 text-white group-hover:bg-[#111111] group-hover:text-white">
                    <Sliders className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block leading-tight font-extrabold uppercase tracking-wide">
                      {t('kit_banner.btn_blank_title')}
                    </span>
                    <span className="block text-[10px] font-mono font-normal opacity-80 mt-0.5">
                      {t('kit_banner.btn_blank_sub')}
                    </span>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform shrink-0" />
              </button>
            </div>
          )}
        </div>

      </div>
    </motion.div>
  );
}
