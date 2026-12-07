import React from 'react';
import { Activity, Globe, GitCompare, Layers, Database, BookOpen, Landmark } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { getAssetUrl } from '../utils/assets';

const TAB_METADATA = {
  think_tank: {
    tag: 'THINK TANK & INCUBADORA TERRITORIAL · SUR GLOBAL',
    title: 'HOMBROS · Centro de Soberanía Biofísica, Cuidado Comunitario & Ecotecnologías',
    subtitle: 'Convergencia transdisciplinar entre geofísica de cuencas, psicología comunitaria en conflictos socioambientales y sociología de la seguridad vecinal. De la autopsia extractiva al autogobierno y la regeneración de la vida.',
    image: getAssetUrl('art/solarpunk_bridges.jpg'),
    icon: Landmark,
  },
  core: {
    tag: 'MOTOR MATEMÁTICO & REOLÓGICO DEL MODELO HOMBROS',
    title: 'CORE · El Corazón Constitutivo del Modelo Territorial',
    subtitle: 'Ecuaciones biofísicas fundamentales: Capacidad Portante y Trípode de Liebig (H), Tensión Sistémica (σ), Tasa Sintrópica (Γ), Simulador Prospectivo a 36 meses y Organismo Integrado.',
    image: getAssetUrl('art/header_core_agroecology.jpg'),
    icon: Activity,
  },
  audit: {
    tag: 'PROTOCOLO SEIA 2.0, HIPÓTESIS DE CUENCA & ROI BIOFÍSICO',
    title: 'Auditoría de Tracción Territorial, Hipótesis de Hombros & Dictamen Pre-Inversional',
    subtitle: 'Formulación de hipótesis paramétricas [0, 1], ensayo de tracción pre-inversión (σ₀ → σ_proj), conector de telemetría AgriTwin y calculadora de Costo de Inacción vs. Inversión Sintrópica.',
    image: getAssetUrl('art/header_cases_metrics.jpg'),
    icon: GitCompare,
  },
  articles: {
    tag: 'INCIDENCIA LEGISLATIVA, REFORMA AL SEIA & ENSAYOS OLCA',
    title: 'Artículos de Política Pública, Reforma al SEIA 2.0 & Tetralogía OLCA',
    subtitle: 'Propuesta de Reforma Estructural a la Ley 19.300 (Cláusula de Salvaguarda Pre-Inversional), 4 Policy Briefs adaptados de ensayos OLCA y arquitectura de integración con AgriTwin.',
    image: getAssetUrl('art/header_theory_library.jpg'),
    icon: BookOpen,
  },
  world_map: {
    tag: 'ATLAS GEODÉSICO, SEMÁFORO DE CIUDADES & CONTRASTE GLOBAL',
    title: 'Atlas Territorial, Semáforo Operativo Situado & Metabolismo',
    subtitle: 'Cartografía orbital, Semáforo Biofísico en 25 ciudades de Chile Central y Europa, contraste empírico multi-sitio, desplazamiento de emisiones Scope 1-3, Red Panal y fuentes abiertas.',
    image: getAssetUrl('art/header_world_watershed.jpg'),
    icon: Globe,
  },
  cases: {
    tag: 'TALLER DE INGENIERÍA ECOLÓGICA',
    title: 'Contraste Multimodelo y Diagnóstico de Resiliencia',
    subtitle: 'Evaluación comparativa entre modelos tradicionales de vulnerabilidad y la mecánica de medios continuos de Hombros.',
    image: getAssetUrl('art/header_cases_metrics.jpg'),
    icon: GitCompare,
  },
  scenarios: {
    tag: 'PROSPECTIVA Y RESTAURACIÓN DE PAISAJES',
    title: 'Simulador de Escenarios y Transición Regenerativa',
    subtitle: 'Proyecciones estocásticas ante shocks climáticos, variación de precipitaciones y desescalada extractiva.',
    image: getAssetUrl('art/header_scenarios_future.jpg'),
    icon: Layers,
  },
  data_sources: {
    tag: 'ESTACIÓN HIDROLÓGICA Y AMBIENTAL',
    title: 'Fuentes de Datos Abiertos y Trazabilidad Empírica',
    subtitle: 'Monitoreo territorial grounded: registros climáticos, sensores de cuenca y metadatos verificados.',
    image: getAssetUrl('art/header_data_sources.jpg'),
    icon: Database,
  },
  theory: {
    tag: 'BIBLIOTECA VIVA DEL BOSQUE',
    title: 'Marco Epistémico y Genealogía de Pensamiento',
    subtitle: 'Sustento conceptual sobre hombros de gigantes: bioeconomía, termodinámica abierta, buen vivir y ecología política.',
    image: getAssetUrl('art/header_theory_library.jpg'),
    icon: BookOpen,
  },
};

export default function TabHeaderBanner({ activeTab }) {
  const { t } = useTranslation(['common']);
  const metaKey = TAB_METADATA[activeTab] ? activeTab : 'core';
  const meta = TAB_METADATA[metaKey];
  const Icon = meta.icon;

  const tag = t(`tab_headers.${metaKey}.tag`, meta.tag);
  const title = t(`tab_headers.${metaKey}.title`, meta.title);
  const subtitle = t(`tab_headers.${metaKey}.subtitle`, meta.subtitle);

  return (
    <div
      className="relative w-full rounded-[4px] overflow-hidden border-2 border-[#111111] border-t-[5px] shadow-[0_8px_24px_rgba(0,0,0,0.08)] mb-8 group bg-[#111111]"
      style={{ borderTopColor: 'var(--ed-accent)' }}
    >
      <div className="relative h-48 sm:h-56 md:h-60 w-full overflow-hidden">
        <img
          src={meta.image}
          alt={title}
          className="w-full h-full object-cover filter brightness-[0.82] contrast-[1.06] group-hover:scale-[1.02] transition-transform duration-700"
          onError={(e) => {
            const fallback = getAssetUrl('art/header_core_agroecology.jpg');
            if (e.target.src !== fallback) {
              e.target.src = fallback;
            }
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/95 via-[#111111]/55 to-black/20 pointer-events-none" />
      </div>

      <div className="absolute inset-0 p-6 sm:p-8 flex flex-col justify-end text-white z-10 pointer-events-none">
        <div className="flex items-center gap-2.5 mb-2.5">
          <span className="ed-accent-box" />
          <span className="inline-flex items-center gap-1.5 text-[11px] font-sans font-extrabold tracking-[0.16em] uppercase text-white">
            <Icon className="w-3.5 h-3.5" style={{ color: 'var(--ed-accent)' }} />
            {tag}
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif font-black text-white tracking-tight leading-tight">
          {title}
        </h1>

        <p className="mt-2 text-xs sm:text-sm text-slate-200 max-w-3xl leading-relaxed font-sans hidden sm:block">
          {subtitle}
        </p>
      </div>
    </div>
  );
}
