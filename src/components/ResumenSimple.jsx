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
      box: 'border-rose-500/60 bg-rose-950/40',
      text: 'text-rose-300'
    };
  }
  if (sigma >= 0.7) {
    return {
      icon: '🟡',
      code: 'YELLOW',
      label: isEn ? 'YELLOW' : 'AMARILLO',
      box: 'border-amber-500/60 bg-amber-950/40',
      text: 'text-amber-300'
    };
  }
  return {
    icon: '🟢',
    code: 'GREEN',
    label: isEn ? 'GREEN' : 'VERDE',
    box: 'border-emerald-500/60 bg-emerald-950/40',
    text: 'text-emerald-300'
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
      className={`rounded-2xl border-2 p-4 sm:p-5 ${t.box} text-slate-100`}
    >
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-3xl" aria-hidden="true">{t.icon}</span>
        <div>
          <div className="text-xs font-mono uppercase text-slate-300">
            {isEn ? 'Plain-Language Summary' : 'Resumen en palabras simples'} · {territoryName}
          </div>
          <h2 className={`text-lg sm:text-xl font-serif font-bold ${t.text}`}>
            {isEn ? `Traffic Light ${t.label}: ${headline}` : `Semáforo ${t.label}: ${headline}`}
          </h2>
        </div>
      </div>

      <ul className="mt-3 space-y-1.5 text-sm leading-relaxed list-disc pl-5">
        <li>
          <strong>{isEn ? 'Weakest pillar:' : 'Lo más débil:'}</strong>{' '}
          {isEn
            ? `the ${shoulderNames[weakest[0]]} pillar (${weakest[1].toFixed(2)} out of 1).`
            : `el pilar ${shoulderNames[weakest[0]]} (${weakest[1].toFixed(2)} de 1).`}
          {baseline.hasCriticalShoulder && (
            isEn
              ? ' It is below the safety minimum (0.25): that alone triggers the alert.'
              : ' Está bajo el mínimo de seguridad (0,25): eso por sí solo ya enciende la alerta.'
          )}
        </li>
        <li>
          <strong>{isEn ? 'Top 3 priorities to improve first:' : 'Los 3 puntos a mejorar primero:'}</strong>{' '}
          {varEntries
            .map(([k, v]) => {
              const spec = NORMALIZATION_GOALPOSTS[k];
              const vName = isEn ? (spec.name_en || spec.name) : spec.name;
              return `${vName} (${v.toFixed(2)})`;
            })
            .join(' · ')}.
        </li>
        <li>
          <strong>{isEn ? 'Effect of community organization:' : 'El efecto de la organización vecinal:'}</strong>{' '}
          {kappaHelps
            ? isEn
              ? `with current community agreements, systemic stress drops from ${sigmaWithoutKappa.toFixed(2)} to ${baseline.sigma.toFixed(2)}. The more organized the community, the more shock it absorbs.`
              : `con los acuerdos actuales, la tensión baja de ${sigmaWithoutKappa.toFixed(2)} a ${baseline.sigma.toFixed(2)}. Mientras más organizada la comunidad, más golpe absorbe.`
            : isEn
              ? 'currently no community damping is being counted.'
              : 'hoy no se está contando ninguna amortiguación vecinal.'}
        </li>
        <li>
          <strong>{isEn ? `If "${cleanArchetype}" were built:` : `Si se hiciera «${cleanArchetype}»:`}</strong>{' '}
          {isEn
            ? `the traffic light would shift to ${tp.icon} ${tp.label} (stress ${projected.sigma.toFixed(2)}).`
            : `el semáforo pasaría a ${tp.icon} ${tp.label} (tensión ${projected.sigma.toFixed(2)}).`}
        </li>
      </ul>

      <p className="mt-3 text-xs text-amber-200">
        {dataText} {isEn ? 'It is a tool for dialogue and simulation, not an official legal ruling.' : 'Es una herramienta para conversar y simular, no un dictamen.'}
      </p>

      <details className="mt-3 text-xs">
        <summary className="cursor-pointer font-bold text-slate-200">
          {isEn ? 'What do the acronyms mean? (click to view)' : '¿Qué significan las siglas? (clic para ver)'}
        </summary>
        {isEn ? (
          <dl className="mt-2 space-y-1 text-slate-300">
            <div><dt className="inline font-bold">S, E, K:</dt> <dd className="inline">the three pillars: Social (S), Ecological/Environmental (E), and Economic/Capital (K).</dd></div>
            <div><dt className="inline font-bold">H:</dt> <dd className="inline">"carrying capacity": how much pressure the territory can sustain. It rises when all three pillars are healthy.</dd></div>
            <div><dt className="inline font-bold">σ (stress):</dt> <dd className="inline">pressure received divided by carrying capacity. Below 0.70 there is a safe margin; above 1.0 there is overload.</dd></div>
            <div><dt className="inline font-bold">κ:</dt> <dd className="inline">community organization damping: how much of the shock is absorbed by the community network.</dd></div>
            <div><dt className="inline font-bold">Liebig Cutoff (0.25):</dt> <dd className="inline">if any pillar falls below 0.25, it cannot be compensated by the others: like a chain, it is only as strong as its weakest link.</dd></div>
            <div><dt className="inline font-bold">Sample / modeled / measured:</dt> <dd className="inline">"sample" is an illustrative placeholder; "modeled" comes from prototype calculations; "measured" comes from stations and satellites.</dd></div>
          </dl>
        ) : (
          <dl className="mt-2 space-y-1 text-slate-300">
            <div><dt className="inline font-bold">S, E, K:</dt> <dd className="inline">los tres pilares: Social, Ambiental (E de «Ecológico») y Económico (K de «Capital»).</dd></div>
            <div><dt className="inline font-bold">H:</dt> <dd className="inline">«capacidad de carga»: cuánta presión aguanta el territorio. Sube si los tres pilares están sanos.</dd></div>
            <div><dt className="inline font-bold">σ (tensión):</dt> <dd className="inline">presión recibida dividida por lo que se aguanta. Bajo 0,70 hay margen; sobre 1,0 hay sobrecarga.</dd></div>
            <div><dt className="inline font-bold">κ:</dt> <dd className="inline">amortiguación por organización vecinal: qué parte del golpe absorbe la comunidad.</dd></div>
            <div><dt className="inline font-bold">Corte de Liebig (0,25):</dt> <dd className="inline">si un pilar cae bajo 0,25, no se compensa con los otros: como una cadena, vale lo que su eslabón más débil.</dd></div>
            <div><dt className="inline font-bold">Ejemplo / modelado / medido:</dt> <dd className="inline">«ejemplo» es un valor de muestra; «modelado» sale de un cálculo del prototipo; «medido» vendrá de estaciones y satélites cuando existan.</dd></div>
          </dl>
        )}
      </details>
    </section>
  );
}
