import React from 'react';
import { useTranslation } from 'react-i18next';
import { NORMALIZATION_GOALPOSTS } from '../models/normalization';

/**
 * ResumenSimple
 * Traduce el resultado técnico a palabras simples para municipios, comités de agua
 * y dirigentes. No calcula nada nuevo: solo explica lo que ya calculó el modelo.
 */
const SHOULDER_NAMES_ES = {
  S: 'social (las personas y su organización)',
  E: 'ambiental (agua, suelo, bosque)',
  K: 'económico (producción y recursos locales)'
};

const SHOULDER_NAMES_EN = {
  S: 'social (people and community organization)',
  E: 'ecological (water, living soil, forest)',
  K: 'economic (local production and resources)'
};

function trafficFor(sigma, hasCritical, isEn) {
  if (hasCritical || sigma > 1.0) {
    return {
      icon: '🔴',
      code: 'RED',
      label: isEn ? 'RED' : 'ROJO',
      box: 'border-rose-600/40 bg-gradient-to-br from-[#FBF4F0] to-[#F7E8E2] shadow-md',
      badge: 'bg-rose-700 text-white border-rose-500',
      text: 'text-rose-900',
      subtext: 'text-rose-800'
    };
  }
  if (sigma >= 0.7) {
    return {
      icon: '🟡',
      code: 'YELLOW',
      label: isEn ? 'YELLOW' : 'AMARILLO',
      box: 'border-amber-600/40 bg-gradient-to-br from-[#FCFBF7] to-[#F5EFE2] shadow-md',
      badge: 'bg-amber-600 text-white border-amber-500',
      text: 'text-amber-950',
      subtext: 'text-amber-900'
    };
  }
  return {
    icon: '🟢',
    code: 'GREEN',
    label: isEn ? 'GREEN' : 'VERDE',
    box: 'border-emerald-700/35 bg-gradient-to-br from-[#F4F8F8] to-[#E8F1F1] shadow-md',
    badge: 'bg-[#1B4332] text-white border-emerald-700',
    text: 'text-[#1B4332]',
    subtext: 'text-emerald-900'
  };
}

export default function ResumenSimple({ territoryName, baseline, projected, archetypeName, variables, dataMode, unitNoun = 'el territorio', geoModelName }) {
  const { i18n } = useTranslation();
  const isEn = i18n.language && i18n.language.startsWith('en');

  const t = trafficFor(baseline.sigma, baseline.hasCriticalShoulder, isEn);
  const tp = trafficFor(projected.sigma, projected.hasCriticalShoulder, isEn);

  const shoulders = [['S', baseline.S], ['E', baseline.E], ['K', baseline.K]].sort((a, b) => a[1] - b[1]);
  const weakest = shoulders[0];
  const shoulderNames = isEn ? SHOULDER_NAMES_EN : SHOULDER_NAMES_ES;

  const varEntries = Object.entries(variables)
    .filter(([k]) => NORMALIZATION_GOALPOSTS[k])
    .sort((a, b) => a[1] - b[1])
    .slice(0, 3);

  const sigmaWithoutKappa = baseline.sigma * (1 + (baseline.kappa || 0));
  const kappaHelps = (baseline.kappa || 0) > 0.001;

  const headline = isEn
    ? t.code === 'GREEN'
      ? 'Today the territory sustains the pressure it receives, with a safe margin.'
      : t.code === 'YELLOW'
      ? 'Today the territory is near its limit: any new pressure requires caution.'
      : 'Today the territory is overloaded: any new pressure could cause hard-to-reverse damage.'
    : t.code === 'GREEN'
      ? `Hoy ${unitNoun} soporta la presión que recibe, con margen.`
      : t.code === 'YELLOW'
      ? `Hoy ${unitNoun} está cerca de su límite: cualquier presión nueva requiere cuidado.`
      : `Hoy ${unitNoun} está en sobrecarga: una presión nueva podría dañarlo de forma difícil de revertir.`;

  const dataText = isEn
    ? dataMode === 'agritwin'
      ? 'Data: some values come from AgriTwin (modeled prototype) and the rest are sample values.'
      : 'Data: these are sample values. They are not yet real field measurements from this territory.'
    : dataMode === 'agritwin'
      ? 'Datos: algunos vienen de AgriTwin (modelados, prototipo) y el resto son valores de ejemplo.'
      : `Datos: son valores de ejemplo. Aún no son mediciones reales de ${unitNoun}.`;

  const cleanArchetype = (archetypeName || '').replace(/^\d+\.\s*/, '');

  return (
    <section
      aria-label={isEn ? 'Plain-language summary' : 'Resumen en palabras simples'}
      className={`rounded-3xl border p-5 sm:p-6 ${t.box} text-slate-800 relative overflow-hidden`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3.5 border-b border-[#D4C9B8]/70">
        <div className="flex items-center gap-3.5">
          <span className="text-3xl p-2 rounded-2xl bg-white/80 border border-[#D4C9B8] shadow-sm" aria-hidden="true">{t.icon}</span>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#28475A]">
                {isEn ? 'Plain-Language Executive Summary' : 'Síntesis Ciudadana en Lenguaje Claro'}
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/80 border border-[#D4C9B8] text-slate-700 font-bold">
                {territoryName}
              </span>
            </div>
            <h2 className={`text-lg sm:text-xl font-serif font-extrabold mt-0.5 ${t.text}`}>
              {isEn ? `Traffic Light ${t.label}: ${headline}` : `Semáforo ${t.label}: ${headline}`}
            </h2>
          </div>
        </div>
        <span className={`self-start sm:self-center px-3 py-1 rounded-xl text-xs font-mono font-bold border shadow-sm shrink-0 ${t.badge}`}>
          σ₀ = {baseline.sigma.toFixed(2)} · H = {baseline.H.toFixed(2)}
        </span>
      </div>

      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm leading-relaxed">
        <div className="p-3.5 rounded-2xl bg-white/75 border border-[#D4C9B8]/80 shadow-sm">
          <strong className="text-[#1E293B] font-serif block mb-0.5">{isEn ? '1. Weakest Support Pillar (Liebig):' : '1. Eslabón o Pilar más Débil (Liebig):'}</strong>
          <span className="text-slate-700">
            {isEn
              ? `The ${shoulderNames[weakest[0]]} pillar (${weakest[1].toFixed(2)} out of 1).`
              : `El pilar ${shoulderNames[weakest[0]]} (${weakest[1].toFixed(2)} de 1).`}
            {baseline.hasCriticalShoulder && (
              <strong className="text-rose-700 block mt-0.5">
                {isEn
                  ? '⚠️ Below the safety minimum (0.25): that alone triggers the alert.'
                  : '⚠️ Está bajo el mínimo de seguridad (0,25): eso por sí solo ya enciende la alerta.'}
              </strong>
            )}
          </span>
        </div>

        <div className="p-3.5 rounded-2xl bg-white/75 border border-[#D4C9B8]/80 shadow-sm">
          <strong className="text-[#1E293B] font-serif block mb-0.5">{isEn ? '2. Top 3 Priorities to Improve First:' : '2. Los 3 Puntos a Mejorar Primero:'}</strong>
          <span className="text-slate-700 font-medium">
            {varEntries
              .map(([k, v]) => {
                const spec = NORMALIZATION_GOALPOSTS[k];
                const vName = isEn ? (spec.name_en || spec.name) : spec.name;
                return `${vName} (${v.toFixed(2)})`;
              })
              .join(' · ')}.
          </span>
        </div>

        <div className="p-3.5 rounded-2xl bg-white/75 border border-[#D4C9B8]/80 shadow-sm">
          <strong className="text-[#1E293B] font-serif block mb-0.5">{isEn ? '3. Effect of Community Organization (κ):' : '3. Efecto de la Organización Vecinal (κ):'}</strong>
          <span className="text-slate-700">
            {kappaHelps
              ? isEn
                ? `With current community agreements, systemic stress drops from ${sigmaWithoutKappa.toFixed(2)} to ${baseline.sigma.toFixed(2)}. The more organized the community, the more shock it absorbs.`
                : `Con los acuerdos actuales, la tensión baja de ${sigmaWithoutKappa.toFixed(2)} a ${baseline.sigma.toFixed(2)}. Mientras más organizada la comunidad, más golpe absorbe.`
              : isEn
                ? 'Currently no community damping is being counted.'
                : 'Hoy no se está contando ninguna amortiguación vecinal.'}
          </span>
        </div>

        <div className="p-3.5 rounded-2xl bg-white/75 border border-[#D4C9B8]/80 shadow-sm">
          <strong className="text-[#1E293B] font-serif block mb-0.5">{isEn ? `4. If "${cleanArchetype}" Were Built:` : `4. Si se Hiciera «${cleanArchetype}»:`}</strong>
          <span className="text-slate-700">
            {isEn
              ? `The traffic light would shift to ${tp.icon} ${tp.label} (projected stress σ = ${projected.sigma.toFixed(2)}).`
              : `El semáforo pasaría a ${tp.icon} ${tp.label} (tensión proyectada σ = ${projected.sigma.toFixed(2)}).`}
          </span>
        </div>
      </div>

      <div className="mt-3.5 pt-3 border-t border-[#D4C9B8]/60 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-600">
        <span>
          {dataText} {isEn ? 'It is a tool for dialogue and simulation, not an official legal ruling.' : 'Es una herramienta para conversar y simular, no un dictamen.'}
        </span>

        <details className="text-xs">
          <summary className="cursor-pointer font-mono font-bold text-[#28475A] hover:text-[#1B4332]">
            {isEn ? 'What do the acronyms mean? (click to view)' : '¿Qué significan las siglas? (clic para ver)'}
          </summary>
          {isEn ? (
            <dl className="mt-2 p-3 rounded-xl bg-white/90 border border-[#D4C9B8] space-y-1 text-slate-700">
              <div><dt className="inline font-bold text-slate-900">S, E, K:</dt> <dd className="inline">the three pillars: Social (S), Ecological/Environmental (E), and Economic/Capital (K).</dd></div>
              <div><dt className="inline font-bold text-slate-900">H:</dt> <dd className="inline">"carrying capacity": how much pressure the territory can sustain. It rises when all three pillars are healthy.</dd></div>
              <div><dt className="inline font-bold text-slate-900">σ (stress):</dt> <dd className="inline">pressure received divided by carrying capacity. Below 0.70 there is a safe margin; above 1.0 there is overload.</dd></div>
              <div><dt className="inline font-bold text-slate-900">κ:</dt> <dd className="inline">community organization damping: how much of the shock is absorbed by the community network.</dd></div>
              <div><dt className="inline font-bold text-slate-900">Liebig Cutoff (0.25):</dt> <dd className="inline">if any pillar falls below 0.25, it cannot be compensated by the others: like a chain, it is only as strong as its weakest link.</dd></div>
              <div><dt className="inline font-bold text-slate-900">Sample / modeled / measured:</dt> <dd className="inline">"sample" is an illustrative placeholder; "modeled" comes from prototype calculations; "measured" comes from stations and satellites.</dd></div>
            </dl>
          ) : (
            <dl className="mt-2 p-3 rounded-xl bg-white/90 border border-[#D4C9B8] space-y-1 text-slate-700">
              <div><dt className="inline font-bold text-slate-900">S, E, K:</dt> <dd className="inline">los tres pilares: Social, Ambiental (E de «Ecológico») y Económico (K de «Capital»).</dd></div>
              <div><dt className="inline font-bold text-slate-900">H:</dt> <dd className="inline">«capacidad de carga»: cuánta presión aguanta el territorio. Sube si los tres pilares están sanos.</dd></div>
              <div><dt className="inline font-bold text-slate-900">σ (tensión):</dt> <dd className="inline">presión recibida dividida por lo que se aguanta. Bajo 0,70 hay margen; sobre 1,0 hay sobrecarga.</dd></div>
              <div><dt className="inline font-bold text-slate-900">κ:</dt> <dd className="inline">amortiguación por organización vecinal: qué parte del golpe absorbe la comunidad.</dd></div>
              <div><dt className="inline font-bold text-slate-900">Corte de Liebig (0,25):</dt> <dd className="inline">si un pilar cae bajo 0,25, no se compensa con los otros: como una cadena, vale lo que su eslabón más débil.</dd></div>
              <div><dt className="inline font-bold text-slate-900">Ejemplo / modelado / medido:</dt> <dd className="inline">«ejemplo» es un valor de muestra; «modelado» sale de un cálculo del prototipo; «medido» vendrá de estaciones y satélites cuando existan.</dd></div>
            </dl>
          )}
        </details>
      </div>
    </section>
  );
}
