import React from 'react';
import { motion } from 'framer-motion';
import {
  Activity, Globe, Layers, BookOpen,
  ArrowRight, Shield, Trees
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import LandingHeroBanner from './LandingHeroBanner';
import VisualToolsShowcase from './VisualToolsShowcase';
import KitAuditaTuCuencaBanner from './KitAuditaTuCuencaBanner';

export default function LandingView({ onNavigate, onNavigateCustomAudit }) {
  const { i18n } = useTranslation();
  const isEn = !i18n.language || i18n.language.slice(0, 2) === 'en';

  const modules = isEn
    ? [
        {
          id: 'articles',
          number: '01',
          title: 'Policy Instruments & Institutional Reform',
          tag: 'PUBLIC POLICY & REGIONAL GOVERNANCE',
          desc: 'Regulatory modernization proposals (Binding Pre-Investment Safeguards, EIA 2.0) and Policy Briefs bridging ecological limits and welfare regimes.',
          icon: BookOpen,
          btnText: 'Read Policy Briefs',
          accentVar: 'var(--ed-primary)',
        },
        {
          id: 'core',
          number: '02',
          title: 'CORE: Mathematical Engine',
          tag: 'NON-COMPENSATORY AGGREGATION',
          desc: 'The analytical core of the HOMBROS model: Carrying Capacity (H), Systemic Stress (σ = D/H), Adaptive Capacity Trajectory (Γ), and Forecasting.',
          icon: Activity,
          btnText: 'Open CORE Engine',
          accentVar: 'var(--ed-accent)',
        },
        {
          id: 'world_map',
          number: '03',
          title: 'Comparative Territorial Atlas',
          tag: 'EMPIRICAL BENCHMARKING (EU & LATAM)',
          desc: 'Orbital cartography, structural stress diagnostics across 25 regions (Europe & Latin America), Multi-Model Comparison, and Scope 3 displacement.',
          icon: Globe,
          btnText: 'Open Comparative Atlas',
          accentVar: 'var(--ed-primary)',
        },
        {
          id: 'audit',
          number: '04',
          title: 'Regional Vulnerability Audit (EIA 2.0)',
          tag: 'PRE-INVESTMENT STRESS TESTING',
          desc: 'Evaluate net hydrological footprint, ecological debt, and distributive stress of major industrial and real-estate investments.',
          icon: Shield,
          btnText: 'Audit a Region',
          accentVar: 'var(--ed-danger)',
        },
        {
          id: 'scenarios',
          number: '05',
          title: 'Forecasting & Transition Simulator',
          tag: 'STOCHASTIC SCENARIO PROJECTIONS',
          desc: 'Stress-test any region under megadroughts, supply-chain disruptions, and post-growth / Doughnut transition pathways.',
          icon: Layers,
          btnText: 'Simulate Scenarios',
          accentVar: 'var(--ed-accent)',
        },
        {
          id: 'pedagogical',
          number: '06',
          title: 'Interactive Pedagogical Model',
          tag: 'VISUAL METAPHOR & FORMAL PROOF',
          desc: 'Standalone visual demonstration contrasting additive GDP aggregation against non-compensatory geometric carrying capacity H = (E · S · K)^(1/3).',
          icon: Trees,
          btnText: 'Open Pedagogical Model',
          accentVar: 'var(--ed-primary)',
        },
      ]
    : [
        {
          id: 'articles',
          number: '01',
          title: 'Instrumentos, Normativa & Policy',
          tag: 'THINK TANK & GOBERNANZA TERRITORIAL',
          desc: 'Propuestas de modernización regulatoria (Planes Reguladores, SEIA, ordenanzas de protección) y Policy Briefs de soberanía biofísica.',
          icon: BookOpen,
          btnText: 'Leer Propuestas & Policy',
          accentVar: 'var(--ed-primary)',
        },
        {
          id: 'core',
          number: '02',
          title: 'CORE: El Motor del Modelo',
          tag: 'LEYES BIOFÍSICAS & CAPACIDAD PORTANTE',
          desc: 'El corazón matemático del modelo HOMBROS: Capacidad Portante (H), Tensión Sistémica (σ = D/H), Tasa Sintrópica (Γ), Prospectiva y Organismo Integrado.',
          icon: Activity,
          btnText: 'Abrir CORE',
          accentVar: 'var(--ed-accent)',
        },
        {
          id: 'world_map',
          number: '03',
          title: 'Atlas Territorial & Semáforo',
          tag: 'OBSERVATORIO SITUADO DE CUENCAS',
          desc: 'Cartografía orbital, Semáforo Biofísico en 25 ciudades (Chile Central y Europa), Contraste de Modelos, Deuda Scope 3 y Red Panal.',
          icon: Globe,
          btnText: 'Ver Atlas Territorial',
          accentVar: 'var(--ed-primary)',
        },
        {
          id: 'audit',
          number: '04',
          title: 'Auditoría Biofísica SEIA 2.0 & ROI',
          tag: 'AUDITORÍA CONTRACÍCLICA DE PROYECTOS',
          desc: 'Mide la huella hídrica neta, la deuda fotosintética y el balance de entropía de inversiones inmobiliarias e industriales.',
          icon: Shield,
          btnText: 'Auditar un Proyecto',
          accentVar: 'var(--ed-danger)',
        },
        {
          id: 'scenarios',
          number: '05',
          title: 'Simulador Prospectivo',
          tag: 'PROYECCIONES ESTOCÁSTICAS',
          desc: 'Pon a prueba cualquier territorio ante megasequías, colapsos de cadenas de suministro y transición agroecológica sintrópica.',
          icon: Layers,
          btnText: 'Simular Futuros',
          accentVar: 'var(--ed-accent)',
        },
        {
          id: 'pedagogical',
          number: '06',
          title: 'Modelo Pedagógico Interactivo',
          tag: 'METÁFORA VISUAL & PRUEBA FORMAL',
          desc: 'Demostración visual independiente que contrasta la agregación aditiva tipo PIB frente a la capacidad portante geométrica no compensable.',
          icon: Trees,
          btnText: 'Abrir Modelo Pedagógico',
          accentVar: 'var(--ed-primary)',
        },
      ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="space-y-12"
    >
      {/* 1. HERO MONUMENTAL INTERACTIVO */}
      <LandingHeroBanner
        onNavigate={onNavigate}
        onNavigateCustomAudit={onNavigateCustomAudit}
      />

      {/* 2. ACCESOS DIRECTOS A LAS HERRAMIENTAS VISUALES */}
      <VisualToolsShowcase
        onNavigate={onNavigate}
        onNavigateCustomAudit={onNavigateCustomAudit}
      />

      {/* 3. BANNER DESTACADO: KIT AUDITA TU PROPIA CUENCA */}
      <KitAuditaTuCuencaBanner
        isCustomActive={false}
        onActivateCustom={(useAgriTwin) => {
          if (onNavigateCustomAudit) {
            onNavigateCustomAudit(useAgriTwin ? 'agritwin' : 'blank');
          } else {
            onNavigate('audit');
          }
        }}
      />

      {/* 4. CATÁLOGO EDITORIAL DE MÓDULOS */}
      <section className="space-y-6 pt-2 border-t border-[#e2e8f0]">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-3 pt-4">
          <div>
            <div className="flex items-center gap-2.5 mb-1.5">
              <span className="ed-accent-box" />
              <span className="text-[11px] font-sans uppercase tracking-[0.18em] text-[#111111] font-extrabold">
                {isEn ? 'INTEGRATED RESEARCH PLATFORM' : 'PLATAFORMA CIBERNÉTICA INTEGRAL'}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-black text-[#111111] tracking-tight">
              {isEn ? 'Platform Modules & Analytical Tools' : 'Módulos del Sistema Territorial'}
            </h2>
          </div>
          <p className="text-xs text-[#666666] font-sans font-semibold uppercase tracking-wider">
            {isEn ? 'Select any module to explore' : 'Haz clic en cualquier módulo para ingresar'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modules.map((m) => {
            const Icon = m.icon;
            return (
              <article
                key={m.id}
                onClick={() => onNavigate(m.id)}
                style={{ borderTopColor: m.accentVar }}
                className="ed-card p-6 cursor-pointer flex flex-col justify-between group"
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-extrabold px-2 py-0.5 bg-[#111111] text-white rounded-[2px]">
                      {m.number}
                    </span>
                    <div
                      className="w-9 h-9 rounded-[4px] border border-[#e2e8f0] flex items-center justify-center transition-colors bg-[#f4f4f2] text-[#111111] group-hover:bg-[#111111] group-hover:text-white"
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  <div>
                    <span className="text-[10px] font-sans uppercase tracking-[0.16em] font-extrabold text-[#666666] block">
                      {m.tag}
                    </span>
                    <h3 className="text-xl font-serif font-black text-[#111111] mt-1 leading-snug">
                      {m.title}
                    </h3>
                  </div>

                  <p className="text-sm text-[#333333] leading-relaxed font-sans">
                    {m.desc}
                  </p>
                </div>

                <div className="pt-4 mt-5 border-t border-[#e2e8f0] flex items-center justify-between text-xs font-sans font-extrabold uppercase tracking-wider text-[#111111]">
                  <span className="border-b-2 pb-0.5 transition-colors" style={{ borderBottomColor: 'var(--ed-accent)' }}>
                    {m.btnText}
                  </span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </motion.div>
  );
}
