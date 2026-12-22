import React from 'react';
import { Activity, Globe, BookOpen, ShieldCheck, FileText, Download, Landmark } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { getAssetUrl } from '../utils/assets';
import { useTheme } from '../context/ThemeContext';
import LanguageSwitcher from './LanguageSwitcher';

export default function Navbar({ activeTab, setActiveTab }) {
  const { t, i18n } = useTranslation(['common']);
  const { isCipe, setAcademicMode } = useTheme();

  const handleToggleCipe = () => {
    if (!isCipe) {
      setAcademicMode('cipe');
      if (i18n.language?.slice(0, 2) !== 'en') {
        i18n.changeLanguage('en');
        if (typeof window !== 'undefined') {
          localStorage.setItem('hombros_lang', 'en');
        }
      }
    } else {
      setAcademicMode('standard');
    }
  };

  const navItems = [
    { id: 'audit', label: isCipe ? 'Regional Audit' : t('nav.audit'), icon: ShieldCheck },
    { id: 'core', label: isCipe ? 'CORE Engine' : t('nav.core'), icon: Activity },
    { id: 'world_map', label: isCipe ? 'Comparative Atlas' : t('nav.world_map'), icon: Globe },
    { id: 'articles', label: isCipe ? 'Policy Briefs' : t('nav.articles'), icon: FileText },
    { id: 'theory', label: isCipe ? 'Methodology' : t('nav.theory'), icon: BookOpen },
  ];

  return (
    <>
      {/* TOP BAR UTILITARIA NEGRA ESTILO IMPRENTA */}
      <div className="bg-[#111111] text-slate-200 border-b border-white/10 py-1.5 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-[11px] sm:text-xs font-sans">
            <span
              className="w-2.5 h-3.5 inline-block border border-white/30 shrink-0"
              style={{ backgroundColor: 'var(--ed-accent)' }}
            />
            {isCipe ? (
              <span>
                <strong style={{ color: '#93C5FD' }}>MULTIDIMENSIONAL REGIONAL VULNERABILITY &amp; DISTRIBUTIVE STRESS:</strong>{' '}
                <span className="text-slate-300">Non-Compensatory Framework for Comparative Political Economy (CIPE).</span>
              </span>
            ) : (
              <span>
                <strong style={{ color: 'var(--ed-accent)' }}>SISTEMA METABÓLICO TERRITORIAL:</strong>{' '}
                <span className="text-slate-300">Ciencia Abierta, Capacidad Portante &amp; Ley de Liebig al servicio de los territorios.</span>
              </span>
            )}
          </div>

          <div className="flex items-center gap-2.5 text-[11px] font-mono text-slate-300">
            <span className="hidden xl:inline text-slate-400">
              {isCipe ? 'E · Ecological | S · Socioeconomic | K · Fiscal Capacity' : 'E · Ecológico | S · Social | K · Capital'}
            </span>
            <button
              type="button"
              onClick={handleToggleCipe}
              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[2px] border font-bold transition-colors cursor-pointer ${
                isCipe
                  ? 'bg-[#1E3A5F] text-white border-[#93C5FD]/60 hover:bg-[#0F766E]'
                  : 'bg-white/10 text-slate-200 border-white/25 hover:bg-[#1E3A5F] hover:text-white'
              }`}
              title={isCipe ? 'Switch back to Standard Biophysical Edition' : 'Switch to CIPE Academic Policy Edition (English)'}
            >
              <Landmark className="w-3 h-3" />
              <span>{isCipe ? 'CIPE Policy Mode: ON' : 'CIPE Academic Mode'}</span>
            </button>
            <a
              href="https://github.com/danisantanderurrutia-coder/hombros"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[2px] bg-white/10 hover:bg-white hover:text-[#111111] border border-white/20 text-white font-bold transition-colors"
              title="Repositorio en GitHub · Hombros Lab"
            >
              <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
              </svg>
              <span>GitHub</span>
            </a>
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
                  {isCipe ? 'Political Economy & Stress' : 'Metabolismo & Soberanía'}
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
