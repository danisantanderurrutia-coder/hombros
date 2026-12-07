import React from 'react';
import { Activity, Globe, BookOpen, ShieldCheck, FileText, Download, Palette } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { getAssetUrl } from '../utils/assets';
import LanguageSwitcher from './LanguageSwitcher';
import { useTheme } from '../context/ThemeContext';

export default function Navbar({ activeTab, setActiveTab }) {
  const { t } = useTranslation(['common']);
  const { palette, setPalette, palettes } = useTheme();

  const navItems = [
    { id: 'audit', label: t('nav.audit'), icon: ShieldCheck },
    { id: 'core', label: t('nav.core'), icon: Activity },
    { id: 'world_map', label: t('nav.world_map'), icon: Globe },
    { id: 'articles', label: t('nav.articles'), icon: FileText },
    { id: 'theory', label: t('nav.theory'), icon: BookOpen },
  ];

  return (
    <>
      {/* TOP BAR UTILITARIA NEGRA ESTILO IMPRENTA + SELECTOR DE PALETAS EN VIVO */}
      <div className="bg-[#111111] text-slate-200 border-b border-white/10 py-2 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-[11px] sm:text-xs font-sans">
            <span
              className="w-2.5 h-3.5 inline-block border border-white/30 shrink-0"
              style={{ backgroundColor: 'var(--ed-accent)' }}
            />
            <span>
              <strong style={{ color: 'var(--ed-accent)' }}>SISTEMA METABÓLICO TERRITORIAL:</strong>{' '}
              <span className="text-slate-300">Ciencia Abierta, Capacidad Portante &amp; Ley de Liebig.</span>
            </span>
          </div>

          {/* Selector en vivo de las 3 paletas */}
          <div className="flex items-center gap-2 flex-wrap justify-center">
            <span className="inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider text-slate-400">
              <Palette className="w-3 h-3" />
              <span>Probar Paleta:</span>
            </span>
            <div className="inline-flex items-center bg-[#222222] border border-white/15 rounded-[4px] p-0.5 gap-0.5">
              {palettes.map((p) => {
                const active = palette === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPalette(p.id)}
                    title={p.name}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[3px] text-[11px] font-bold transition-all cursor-pointer ${
                      active
                        ? 'bg-white text-[#111111] shadow-sm'
                        : 'text-slate-300 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    <span className="inline-flex items-center gap-0.5">
                      {p.swatches.slice(0, 3).map((hex, i) => (
                        <span
                          key={i}
                          className="w-2.5 h-2.5 inline-block border border-black/30"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </span>
                    <span>{p.shortName}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* HEADER PRINCIPAL EDITORIAL EN BLANCO IMPOLUTO */}
      <header className="bg-white border-b-2 border-[#111111] text-[#111111] sticky top-0 z-50 shadow-[0_4px_15px_rgba(0,0,0,0.05)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-[74px] gap-4">
            
            {/* Brand Logo */}
            <div
              onClick={() => setActiveTab('landing')}
              className="flex items-center gap-3 cursor-pointer group shrink-0"
              title={t('nav.go_home')}
            >
              <img
                src={getAssetUrl('art/hombros_mark_transparent.png')}
                alt="Hombros"
                className="h-11 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
              />
              <div className="flex flex-col">
                <span className="text-xl sm:text-2xl font-black font-serif tracking-wider text-[#111111] uppercase leading-none">
                  {t('brand.name')}
                </span>
                <span className="text-[10px] font-sans font-bold uppercase tracking-[0.15em] text-[#666666] mt-1">
                  Metabolismo &amp; Soberanía
                </span>
              </div>
            </div>

            {/* Menú de Pestañas Editorial */}
            <nav className="hidden lg:flex items-center gap-1 bg-[#f4f4f2] p-1 rounded-[4px] border border-[#e2e8f0]">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                const isAudit = item.id === 'audit';

                if (isAudit) {
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveTab(item.id)}
                      style={
                        isActive
                          ? { backgroundColor: 'var(--ed-accent)', color: 'var(--ed-accent-fg)', borderColor: '#111111' }
                          : { backgroundColor: 'var(--ed-primary)', color: 'var(--ed-primary-fg)', borderColor: '#111111' }
                      }
                      className="flex items-center gap-1.5 px-3.5 py-2 rounded-[4px] text-xs font-extrabold uppercase tracking-wider border transition-all hover:opacity-90 cursor-pointer"
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{item.label}</span>
                    </button>
                  );
                }

                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    style={
                      isActive
                        ? {
                            backgroundColor: 'var(--ed-accent)',
                            color: 'var(--ed-accent-fg)',
                            borderColor: '#111111',
                          }
                        : undefined
                    }
                    className={`flex items-center gap-1.5 px-3.5 py-2 rounded-[4px] text-xs uppercase tracking-wider transition-all cursor-pointer ${
                      isActive
                        ? 'font-extrabold border'
                        : 'text-[#333333] hover:text-[#111111] hover:bg-[#e2e8f0]/70 font-bold border border-transparent'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Acciones Derecha */}
            <div className="flex items-center gap-2.5 shrink-0">
              <LanguageSwitcher />

              <div className="hidden xl:flex items-center">
                <a
                  href={getAssetUrl('docs/HOMBROS_Presentacion_Oficial.pdf')}
                  download="HOMBROS_Presentacion_Oficial.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ed-btn-secondary px-3.5 py-2 text-xs"
                  title={t('actions.download_pdf')}
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{t('nav.dossier_pdf')}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Mobile Navigation Tabs */}
          <div className="flex lg:hidden overflow-x-auto py-2 gap-1.5 border-t border-[#e2e8f0]">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  style={
                    isActive
                      ? { backgroundColor: 'var(--ed-accent)', color: 'var(--ed-accent-fg)', borderColor: '#111111' }
                      : undefined
                  }
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] text-[11px] uppercase tracking-wider whitespace-nowrap shrink-0 border ${
                    isActive
                      ? 'font-extrabold'
                      : 'bg-[#f4f4f2] text-[#333333] border-[#e2e8f0] font-bold'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </header>
    </>
  );
}
