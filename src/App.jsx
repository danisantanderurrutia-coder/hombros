import React, { useState, useMemo, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import Navbar from './components/Navbar';
import LandingView from './components/LandingView';
import TabHeaderBanner from './components/TabHeaderBanner';
import CoreDashboard from './components/CoreDashboard';
import WorldTerritoriesMap from './components/WorldTerritoriesMap';
import DeepDiveCasesView from './components/DeepDiveCasesView';
import ScenarioSimulator from './components/ScenarioSimulator';
import DataSourcesView from './components/DataSourcesView';
import TheoryView from './components/TheoryView';
import MetabolicAuditView from './components/MetabolicAuditView';
import ArticlesPolicyView from './components/ArticlesPolicyView';
import ThinkTankView from './components/ThinkTankView';
import SolarpunkAtlasCanvas from './components/SolarpunkAtlasCanvas';
import { INITIAL_TERRITORIES } from './models/territories';
import { evaluateTerritoryState } from './models/mechanics';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { applyDomTranslation } from './utils/domTranslator';

const TAB_SLUGS = {
  landing: 'inicio',
  think_tank: 'think-tank',
  articles: 'articulos',
  core: 'nucleo',
  world_map: 'atlas',
  audit: 'auditoria-cuenca',
  theory: 'teoria',
  cases: 'casos',
  data_sources: 'datos',
  scenarios: 'escenarios'
};

const SLUG_TO_TAB = {
  '': 'landing',
  'inicio': 'landing',
  'landing': 'landing',
  'think-tank': 'think_tank',
  'think_tank': 'think_tank',
  'institucional': 'think_tank',
  'quienes-somos': 'think_tank',
  'articulos': 'articles',
  'articles': 'articles',
  'nucleo': 'core',
  'core': 'core',
  'atlas': 'world_map',
  'mapa': 'world_map',
  'world_map': 'world_map',
  'auditoria-cuenca': 'audit',
  'auditoria-territorio': 'audit',
  'audita-tu-territorio': 'audit',
  'auditoria': 'audit',
  'audit': 'audit',
  'teoria': 'theory',
  'theory': 'theory',
  'casos': 'cases',
  'cases': 'cases',
  'datos': 'data_sources',
  'data_sources': 'data_sources',
  'escenarios': 'scenarios',
  'scenarios': 'scenarios'
};

function parseHashRoute() {
  const raw = window.location.hash.replace(/^#\/?/, '');
  if (!raw) return { tab: 'landing', anchor: null };

  let [path, anchor] = raw.split('#');
  const parts = path.split('/');
  const slug = parts[0] ? parts[0].toLowerCase() : '';
  const sub = parts[1] ? parts[1].toLowerCase() : null;

  if (!anchor && sub) {
    if (sub === 'corporeidad' || sub === 'corporeidad-compleja') {
      anchor = 'corporeidad-compleja';
    } else if (sub === 'abstract' || sub === 'resumen') {
      anchor = 'abstract';
    } else if (sub === 'gaps') {
      anchor = 'gaps-estandares';
    } else if (sub === 'mecanica' || sub === 'ecuaciones') {
      anchor = 'formulacion-mecanica';
    } else if (sub === 'benchmark') {
      anchor = 'benchmark-empirico';
    } else if (sub === 'figuras') {
      anchor = 'galeria-figuras';
    }
  }

  const tab = SLUG_TO_TAB[slug] || 'landing';
  return { tab, anchor };
}

function AppContent() {
  const { t, i18n } = useTranslation(['common']);
  const [territories] = useState(INITIAL_TERRITORIES);
  const [selectedTerritoryId, setSelectedTerritoryId] = useState('chanco');
  const initialRoute = useMemo(() => parseHashRoute(), []);
  const [activeTab, setActiveTabState] = useState(initialRoute.tab);
  const [customAuditMode, setCustomAuditMode] = useState(() => {
    return window.location.hash.includes('auditoria-cuenca') ? 'kit_cuenca' : null;
  });

  // Sincronización reactiva del título de la página (<title>), atributo lang y traducción global del DOM
  useEffect(() => {
    const currentLang = i18n.language ? i18n.language.slice(0, 2) : 'es';
    document.documentElement.lang = currentLang;
    const pageTitle = t(`page_titles.${activeTab}`, {
      defaultValue: t('page_titles.default', 'HOMBROS · Territorial Metabolic System')
    });
    document.title = pageTitle;

    let isApplying = false;
    const runPass = () => {
      if (isApplying) return;
      isApplying = true;
      try {
        applyDomTranslation(currentLang);
      } finally {
        isApplying = false;
      }
    };

    runPass();
    const timer1 = setTimeout(runPass, 90);
    const timer2 = setTimeout(runPass, 320);

    if (currentLang === 'en') {
      const rootEl = document.getElementById('root');
      if (rootEl) {
        const observer = new MutationObserver(() => {
          runPass();
        });
        observer.observe(rootEl, {
          childList: true,
          subtree: true,
          characterData: true
        });
        const handleInteraction = () => {
          setTimeout(runPass, 60);
          setTimeout(runPass, 280);
        };
        rootEl.addEventListener('click', handleInteraction);
        rootEl.addEventListener('change', handleInteraction);
        return () => {
          clearTimeout(timer1);
          clearTimeout(timer2);
          observer.disconnect();
          rootEl.removeEventListener('click', handleInteraction);
          rootEl.removeEventListener('change', handleInteraction);
        };
      }
    }

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [activeTab, i18n.language, t]);

  // Función de navegación con actualización de slugs en la URL
  const handleSelectTab = (tab, targetAnchor = null) => {
    setActiveTabState(tab);
    const slug = TAB_SLUGS[tab] || tab;
    const targetHash = targetAnchor 
      ? `#/${slug}#${targetAnchor}` 
      : (slug === 'inicio' ? '#/' : `#/${slug}`);
    
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
    if (!targetAnchor) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Sincronización bidireccional con eventos del navegador (atrás/adelante o enlaces compartidos)
  useEffect(() => {
    const handleHashSync = () => {
      const { tab, anchor } = parseHashRoute();
      setActiveTabState(tab);
      if (window.location.hash.includes('auditoria-cuenca')) {
        setCustomAuditMode('kit_cuenca');
      }
      if (anchor) {
        setTimeout(() => {
          const el = document.getElementById(anchor);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 150);
      }
    };

    // Si había un ancla al inicio, desplazarse
    if (initialRoute.anchor) {
      setTimeout(() => {
        const el = document.getElementById(initialRoute.anchor);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 300);
    }

    window.addEventListener('hashchange', handleHashSync);
    return () => window.removeEventListener('hashchange', handleHashSync);
  }, [initialRoute.anchor]);

  const handleNavigateCustomAudit = (mode = 'kit_cuenca', territoryId = null) => {
    if (territoryId) {
      setSelectedTerritoryId(territoryId);
    }
    setCustomAuditMode(mode);
    handleSelectTab('audit');
  };

  const [modifiers, setModifiers] = useState({
    climateShock: 0,
    extractivePressure: 0,
    regenerativeInvestment: 0,
  });

  const currentTerritory = useMemo(() => {
    return territories.find(t => t.id === selectedTerritoryId) || territories[0];
  }, [territories, selectedTerritoryId]);

  const territoryState = useMemo(() => {
    return evaluateTerritoryState(currentTerritory, modifiers);
  }, [currentTerritory, modifiers]);

  return (
    <div className="min-h-screen flex flex-col justify-between bg-white text-[#111111] font-sans relative overflow-x-hidden">
      <div className="relative z-10">
        <Navbar 
          activeTab={activeTab} 
          setActiveTab={handleSelectTab} 
          onNavigateCustomAudit={handleNavigateCustomAudit}
        />

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {activeTab !== 'landing' && (
            <TabHeaderBanner activeTab={activeTab} />
          )}

          {activeTab === 'landing' && (
            <LandingView 
              onNavigate={handleSelectTab} 
              onNavigateCustomAudit={handleNavigateCustomAudit}
            />
          )}

          {activeTab === 'think_tank' && (
            <ThinkTankView 
              onNavigate={handleSelectTab} 
              onNavigateCustomAudit={handleNavigateCustomAudit}
            />
          )}

          {activeTab === 'core' && (
            <CoreDashboard 
              onNavigate={handleSelectTab} 
              onNavigateCustomAudit={handleNavigateCustomAudit} 
            />
          )}

          {activeTab === 'audit' && (
            <MetabolicAuditView 
              initialCustomMode={customAuditMode} 
              externalTerritoryId={selectedTerritoryId}
            />
          )}

          {activeTab === 'articles' && (
            <ArticlesPolicyView 
              onNavigateTab={handleSelectTab} 
              onNavigateCustomAudit={handleNavigateCustomAudit}
            />
          )}

          {(activeTab === 'world_map' || activeTab === 'cases' || activeTab === 'data_sources') && (
            <WorldTerritoriesMap
              territories={territories}
              selectedTerritoryId={selectedTerritoryId}
              setSelectedTerritoryId={setSelectedTerritoryId}
              globalModifiers={modifiers}
              onNavigateCustomAudit={handleNavigateCustomAudit}
              initialSubTab={activeTab === 'cases' ? 'cases' : activeTab === 'data_sources' ? 'data_sources' : 'map'}
            />
          )}

          {activeTab === 'scenarios' && (
            <CoreDashboard 
              initialSubtab="prospectiva" 
              onNavigate={handleSelectTab}
              onNavigateCustomAudit={handleNavigateCustomAudit}
            />
          )}

          {activeTab === 'theory' && (
            <TheoryView 
              onNavigate={handleSelectTab}
              onNavigateCustomAudit={handleNavigateCustomAudit}
            />
          )}
        </main>
      </div>

      {/* Footer Editorial Imprenta */}
      <footer
        className="bg-[#111111] text-white py-8 mt-14 border-t-4 text-xs"
        style={{ borderTopColor: 'var(--ed-accent)' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span
              className="w-3 h-4 inline-block border border-white/30 shrink-0"
              style={{ backgroundColor: 'var(--ed-accent)' }}
            />
            <span className="text-slate-300">
              <strong className="font-serif font-black text-white tracking-wider uppercase">{t('brand.name')}</strong> · {t('footer.description')}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href="https://github.com/danisantanderurrutia-coder/hombros"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] font-mono font-bold uppercase tracking-wider px-3 py-1 rounded-[2px] border border-white/20 bg-white/10 text-white hover:bg-white hover:text-[#111111] transition-colors"
            >
              GitHub · Hombros Lab
            </a>
            <div
              className="text-[11px] font-mono font-bold uppercase tracking-wider px-3 py-1 rounded-[2px] border border-white/15 bg-white/5"
              style={{ color: 'var(--ed-accent)' }}
            >
              {t('footer.badge')}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}
