import React, { useState, useRef, useCallback, useMemo } from 'react';
import {
  Waves,
  Hexagon,
  ShieldCheck,
  Flame,
  Droplet,
  Zap,
  RefreshCw,
  CheckCircle2,
  AlertTriangle,
  Plug,
  WifiOff,
  Compass
} from 'lucide-react';
import {
  loadSavedAgriTwinUrl,
  saveAgriTwinUrl,
  fetchBasinSync,
  deriveLiveVariables
} from '../services/agritwinClient';
import { CHILE_DGA_CUENCAS, getGeographicModelById } from '../data/chileCuencasDGA';

/**
 * AgriTwinBasinVecinalConsole
 *
 * Consola de Doble Lente del Kit "Audita tu Territorio":
 *  - Lente 1 (Macro-Territorial): corte esquemático adaptado al Modelo Geográfico elegido
 *    (Cuenca Hidrográfica, Costa y Maritorio, Ecosistema Urbano/Periurbano, Salar Altoandino o Archipiélago/Fiordos).
 *  - Lente 2 (Meso-Vecinal · El Panal): 5 nodos comunitarios + nodo ancla regenerativo.
 *
 * HONESTIDAD DE DATOS
 *  - Sin conexión: todo es un ESQUEMA ILUSTRATIVO con supuestos de ejemplo.
 *  - Con conexión a AgriTwin (GET /api/basin-sync, solo lectura): se muestran
 *    valores reales de AgriTwin (clima en vivo + modelo hidrológico) y se
 *    pueden aplicar a E2 y E4 como proxies declarados.
 */

const PACT_EFFECTS = {
  keylineAPR: { kappa: 0.16, vars: { s1: 0.06, e2: 0.05 } },
  firebreakDAO: { kappa: 0.21, vars: { e4: 0.10, s4: 0.05 } },
  p2pEnergyRewild: { kappa: 0.15, vars: { k1: 0.06, k4: 0.06 } }
};

const HEX_CENTERS = [
  [140, 70],
  [260, 70],
  [80, 125],
  [320, 125],
  [200, 180]
];
const hexPoints = (cx, cy) =>
  [[cx, cy - 30], [cx + 35, cy - 15], [cx + 35, cy + 15], [cx, cy + 30], [cx - 35, cy + 15], [cx - 35, cy - 15]]
    .map((p) => p.join(','))
    .join(' ');

const PACT_COLORS = {
  cyan: { on: 'bg-cyan-950/40 border-cyan-500/60', icon: 'text-cyan-400', text: 'text-cyan-300' },
  emerald: { on: 'bg-emerald-950/40 border-emerald-500/60', icon: 'text-emerald-400', text: 'text-emerald-300' },
  amber: { on: 'bg-amber-950/40 border-amber-500/60', icon: 'text-amber-400', text: 'text-amber-300' }
};

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const short = (s, n = 13) => (s.length > n ? `${s.slice(0, n - 1)}…` : s);

const STATUS_STYLE = {
  normal: { fill: '#0c4a6e', stroke: '#38bdf8', label: 'Normal' },
  recharge_positive: { fill: '#065f46', stroke: '#34d399', label: 'Recarga / balance positivo' },
  warning_abatimiento: { fill: '#78350f', stroke: '#f59e0b', label: 'Alerta: estrés o abatimiento' }
};

function renderCrossSectionSvg(geoModelId, live) {
  if (geoModelId === 'costa_maritorio') {
    return (
      <svg viewBox="0 0 500 160" className="w-full h-40" role="img" aria-label="Esquema de borde costero: cordillera de la costa, humedal estuarino, dunas, caleta y bosque de algas">
        <defs>
          <linearGradient id="coastLandGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#14532d" />
            <stop offset="45%" stopColor="#a16207" />
            <stop offset="100%" stopColor="#0369a1" />
          </linearGradient>
        </defs>
        {/* Maritorio / Océano */}
        <rect x="260" y="95" width="235" height="60" fill="#075985" opacity="0.65" />
        {/* Cordillera de la costa -> Duna -> Plataforma continental */}
        <path d="M 10 140 L 55 55 L 115 95 L 185 105 L 245 92 L 320 125 L 490 148 L 490 155 L 10 155 Z" fill="url(#coastLandGrad)" opacity="0.8" />
        {/* Humedal Costero / Estuario */}
        <ellipse cx="165" cy="105" rx="34" ry="8" fill="#22d3ee" opacity="0.85" />
        <text x="110" y="90" fill="#a5f3fc" fontSize="10" fontFamily="monospace" fontWeight="bold">
          Humedal / Estuario
        </text>
        {/* Campo Dunar */}
        <text x="218" y="84" fill="#fde047" fontSize="10" fontFamily="monospace" fontWeight="bold">
          Duna Litoral
        </text>
        {/* Olas y Praderas de Algas (Kelp) */}
        <path d="M 265 96 Q 320 90 375 96 T 485 96" fill="none" stroke="#38bdf8" strokeWidth="2.5" />
        <path d="M 340 132 Q 335 112 343 102 M 370 138 Q 365 115 373 103 M 405 142 Q 400 118 408 105" fill="none" stroke="#10b981" strokeWidth="3" />
        <text x="315" y="116" fill="#6ee7b7" fontSize="10" fontFamily="monospace" fontWeight="bold">
          Bosque de Algas (AMERB / ECMPO)
        </text>
        <text x="295" y="30" fill="#7dd3fc" fontSize="10" fontFamily="monospace">
          Surgencia Humboldt & Marejadas
        </text>
      </svg>
    );
  }

  if (geoModelId === 'urbano_metropolitano') {
    return (
      <svg viewBox="0 0 500 160" className="w-full h-40" role="img" aria-label="Esquema urbano: piedemonte periurbano, ciudad impermeable, corredor verde y humedal urbano esponja">
        <defs>
          <linearGradient id="urbanGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#166534" />
            <stop offset="40%" stopColor="#334155" />
            <stop offset="80%" stopColor="#0f766e" />
            <stop offset="100%" stopColor="#0284c7" />
          </linearGradient>
        </defs>
        <path d="M 10 140 L 65 45 L 130 112 L 490 122 L 490 155 L 10 155 Z" fill="url(#urbanGrad)" opacity="0.7" />
        {/* Edificios / Matriz Urbana */}
        <rect x="160" y="75" width="22" height="38" fill="#64748b" stroke="#94a3b8" strokeWidth="1" />
        <rect x="190" y="62" width="26" height="51" fill="#475569" stroke="#94a3b8" strokeWidth="1" />
        <rect x="225" y="82" width="20" height="31" fill="#64748b" stroke="#94a3b8" strokeWidth="1" />
        <text x="152" y="52" fill="#fca5a5" fontSize="10" fontFamily="monospace" fontWeight="bold">
          Isla de Calor & Suelo Sellado
        </text>
        {/* Corredor Verde & SUDS */}
        <circle cx="290" cy="105" r="11" fill="#10b981" />
        <circle cx="315" cy="103" r="13" fill="#059669" />
        <text x="265" y="84" fill="#6ee7b7" fontSize="10" fontFamily="monospace" fontWeight="bold">
          Corredor Bioclimático SUDS
        </text>
        {/* Humedal Urbano Esponja */}
        <ellipse cx="420" cy="122" rx="45" ry="9" fill="#38bdf8" opacity="0.85" />
        <text x="355" y="146" fill="#bae6fd" fontSize="10" fontFamily="monospace" fontWeight="bold">
          Humedal Urbano / Parque Esponja
        </text>
      </svg>
    );
  }

  if (geoModelId === 'altiplano_salar') {
    return (
      <svg viewBox="0 0 500 160" className="w-full h-40" role="img" aria-label="Esquema altoandino: volcán y criósfera, bofedal de agua dulce e interfaz de salmuera en el salar">
        <defs>
          <linearGradient id="salarGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#78350f" />
            <stop offset="45%" stopColor="#b45309" />
            <stop offset="100%" stopColor="#0f766e" />
          </linearGradient>
        </defs>
        {/* Cuenca Endorreica Cerrada */}
        <path d="M 10 145 L 65 25 L 145 105 L 395 112 L 455 50 L 490 145 L 490 155 L 10 155 Z" fill="url(#salarGrad)" opacity="0.7" />
        <polygon points="50,52 65,25 80,52 65,58" fill="#f8fafc" opacity="0.9" />
        <text x="18" y="20" fill="#e2e8f0" fontSize="10" fontFamily="monospace" fontWeight="bold">
          Criósfera / Volcán
        </text>
        {/* Vega / Bofedal */}
        <ellipse cx="185" cy="108" rx="35" ry="7" fill="#10b981" opacity="0.9" />
        <text x="135" y="95" fill="#6ee7b7" fontSize="10" fontFamily="monospace" fontWeight="bold">
          Bofedal & Napa Dulce
        </text>
        {/* Núcleo del Salar y Lagunas */}
        <ellipse cx="320" cy="112" rx="65" ry="8" fill="#e2e8f0" opacity="0.85" />
        <ellipse cx="305" cy="112" rx="22" ry="5" fill="#38bdf8" />
        <text x="255" y="96" fill="#bae6fd" fontSize="10" fontFamily="monospace" fontWeight="bold">
          Laguna & Costra del Salar
        </text>
        <text x="235" y="144" fill="#fcd34d" fontSize="10" fontFamily="monospace">
          Cuña Hidráulica Dulce ⇄ Salmuera
        </text>
      </svg>
    );
  }

  if (geoModelId === 'archipielago_fiordo') {
    return (
      <svg viewBox="0 0 500 160" className="w-full h-40" role="img" aria-label="Esquema insular y de fiordos: turbera pomponal, bosque siempreverde, canal interior y fiordo">
        <defs>
          <linearGradient id="islandGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#065f46" />
            <stop offset="50%" stopColor="#0d9488" />
            <stop offset="100%" stopColor="#1e3a8a" />
          </linearGradient>
        </defs>
        {/* Mar Interior y Fiordo */}
        <rect x="210" y="98" width="280" height="55" fill="#0c4a6e" opacity="0.75" />
        {/* Isla con Turbera -> Canal -> Cordillera Patagónica */}
        <path d="M 15 135 Q 95 45 205 110 L 265 142 L 365 140 L 445 35 L 490 135 L 490 155 L 15 155 Z" fill="url(#islandGrad)" opacity="0.8" />
        {/* Turbera / Pomponal */}
        <ellipse cx="105" cy="76" rx="38" ry="9" fill="#34d399" opacity="0.85" />
        <text x="35" y="60" fill="#a7f3d0" fontSize="10" fontFamily="monospace" fontWeight="bold">
          Turbera Sphagnum (Esponja Insular)
        </text>
        {/* Mar Interior / ECMPO */}
        <text x="230" y="88" fill="#7dd3fc" fontSize="10" fontFamily="monospace" fontWeight="bold">
          Mar Interior · ECMPO & Mitilicultura
        </text>
        <text x="240" y="128" fill="#bae6fd" fontSize="10" fontFamily="monospace">
          Circulación de Fiordo & Oxígeno Disuelto
        </text>
      </svg>
    );
  }

  // Default: 'cuenca'
  return (
    <svg viewBox="0 0 500 160" className="w-full h-40" role="img" aria-label="Esquema de la cuenca: cordillera, embalse Bullileo, río Longaví y tranque Keyline">
      <defs>
        <linearGradient id="basinGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#1e3a5f" />
          <stop offset="40%" stopColor="#0d5c75" />
          <stop offset="80%" stopColor="#0f766e" />
          <stop offset="100%" stopColor="#15803d" />
        </linearGradient>
        <linearGradient id="snowGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#93c5fd" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      <path d="M 10 140 L 40 50 L 80 80 L 130 20 L 190 95 L 280 110 L 390 125 L 490 135 L 490 155 L 10 155 Z" fill="url(#basinGrad)" opacity="0.7" />
      <polygon points="115,35 130,20 145,35 130,42" fill="url(#snowGrad)" />
      <ellipse cx="205" cy="98" rx="28" ry="8" fill="#38bdf8" opacity="0.85" />
      <text x="150" y="88" fill="#bae6fd" fontSize="10" fontFamily="monospace" fontWeight="bold">
        {live ? `Embalse Bullileo ${live.reservoir.fillPct.toFixed(0)}% lleno` : 'Embalse / Regulación'}
      </text>
      <path d="M 230 100 Q 290 108 340 120 T 490 138" fill="none" stroke="#38bdf8" strokeWidth="3" strokeDasharray="4 2" />
      <text x="300" y="112" fill="#7dd3fc" fontSize="10" fontFamily="monospace">
        {live ? `Río Longaví ${live.river.flow.toFixed(1)} m³/s` : 'Cauce & Acuífero'}
      </text>
      <circle cx="420" cy="132" r="6" fill="#10b981" stroke="#ffffff" strokeWidth="1.5" />
      <text x="340" y="152" fill="#a7f3d0" fontSize="10" fontFamily="monospace" fontWeight="bold">
        Tranque Keyline{live?.tranque.capacityM3 ? ` (${live.tranque.capacityM3.toLocaleString('es-CL')} m³)` : ''}
      </text>
      <path d="M 50 30 L 120 45" stroke="#f59e0b" strokeWidth="2" strokeDasharray="3 3" />
      <text x="20" y="22" fill="#fcd34d" fontSize="10" fontFamily="monospace">
        {live?.puelcheGustsKmh != null ? `Viento puelche ${live.puelcheGustsKmh.toFixed(0)} km/h` : 'Viento Puelche / Deshielo'}
      </text>
    </svg>
  );
}

export default function AgriTwinBasinVecinalConsole({
  effectiveVariables = { e1: 0.5, e2: 0.5, e3: 0.5, e4: 0.5, s1: 0.5, s2: 0.5, s3: 0.5, s4: 0.5, k1: 0.5, k2: 0.5, k3: 0.5, k4: 0.5 },
  onVariableChange,
  onVariablesChange,
  kappa = 0.32,
  onKappaChange,
  onLoadAgriTwinPreset,
  pacts: externalPacts,
  onPactsChange,
  onLiveChange,
  onImportJson,
  cuencaId,
  geoModelId: propGeoModelId,
  onTelemetryUpdate
}) {
  const [activeLens, setActiveLens] = useState('both'); // 'both' | 'basin' | 'vecinal'
  const [activeBand, setActiveBand] = useState('NDRE');
  const [basinShock, setBasinShock] = useState('normal');
  const shockSnapshot = useRef(null);

  const activeCatalogItem = useMemo(() => {
    return CHILE_DGA_CUENCAS.find(c => c.id === cuencaId) || CHILE_DGA_CUENCAS.find(c => c.id === 'cuenca_maule_longavi');
  }, [cuencaId]);

  const effectiveGeoModelId = propGeoModelId || activeCatalogItem?.geoModel || 'cuenca';
  const activeGeoModel = useMemo(() => getGeographicModelById(effectiveGeoModelId), [effectiveGeoModelId]);

  const [localPacts, setLocalPacts] = useState({
    keylineAPR: false,
    firebreakDAO: false,
    p2pEnergyRewild: false
  });
  const pacts = externalPacts || localPacts;
  const setPactsState = (updater) => {
    if (onPactsChange) {
      const next = typeof updater === 'function' ? updater(pacts) : updater;
      onPactsChange(next);
    } else {
      setLocalPacts(updater);
    }
  };
  const [selectedHex, setSelectedHex] = useState('meniel');

  // Conexión con AgriTwin (solo lectura)
  const [agriUrl, setAgriUrl] = useState(loadSavedAgriTwinUrl);
  const [conn, setConn] = useState({ state: 'idle', live: null, error: null });

  const live = conn.state === 'ok' ? conn.live : null;

  const applyVars = useCallback(
    (changes) => {
      if (onVariablesChange) onVariablesChange(changes);
      else if (onVariableChange) Object.entries(changes).forEach(([k, v]) => onVariableChange(k, v));
    },
    [onVariableChange, onVariablesChange]
  );

  const handleConnect = async () => {
    setConn({ state: 'loading', live: null, error: null });
    try {
      const data = await fetchBasinSync(agriUrl);
      saveAgriTwinUrl(agriUrl.trim());
      setConn({ state: 'ok', live: data, error: null });
      if (onLiveChange) onLiveChange(data);
      if (onTelemetryUpdate) onTelemetryUpdate(data);
    } catch (err) {
      setConn({ state: 'error', live: null, error: err.message });
      if (onLiveChange) onLiveChange(null);
    }
  };

  const handleApplyLive = () => {
    if (!live) return;
    applyVars(deriveLiveVariables(live));
  };

  const togglePact = (key) => {
    const turningOn = !pacts[key];
    const sign = turningOn ? 1 : -1;
    const eff = PACT_EFFECTS[key];

    setPactsState((p) => ({ ...p, [key]: turningOn }));
    if (onKappaChange) onKappaChange(parseFloat(clamp((kappa ?? 0.32) + sign * eff.kappa, 0.05, 0.75).toFixed(2)));

    const changes = {};
    Object.entries(eff.vars).forEach(([k, delta]) => {
      changes[k] = parseFloat(clamp(((effectiveVariables && effectiveVariables[k]) ?? 0.5) + sign * delta, 0.02, 1).toFixed(2));
    });
    applyVars(changes);
  };

  const handleBasinShockChange = (shockObj) => {
    const shockId = shockObj.id;
    if (basinShock === 'normal' && shockId !== 'normal') {
      shockSnapshot.current = {
        e1: effectiveVariables?.e1 ?? 0.5,
        e2: effectiveVariables?.e2 ?? 0.5,
        e3: effectiveVariables?.e3 ?? 0.5,
        e4: effectiveVariables?.e4 ?? 0.5
      };
    }
    setBasinShock(shockId);

    if (shockId === 'normal') {
      if (shockSnapshot.current) {
        applyVars(shockSnapshot.current);
        shockSnapshot.current = null;
      }
    } else if (shockObj.vars) {
      applyVars(shockObj.vars);
    }
  };

  const handleReset = () => {
    setPactsState({ keylineAPR: false, firebreakDAO: false, p2pEnergyRewild: false });
    setBasinShock('normal');
    shockSnapshot.current = null;
    setActiveBand('NDRE');
    if (onLoadAgriTwinPreset) onLoadAgriTwinPreset();
  };

  const bandInject = (band, key, value) => {
    setActiveBand(band);
    applyVars({ [key]: value });
  };

  const defaultNodes = activeGeoModel.defaultNodes || ['Bullileo', 'Retiro Centro', 'Copihue', 'Romeral', 'Villaseca'];
  const aprs = HEX_CENTERS.map((c, i) => {
    const liveApr = live?.aprs?.[i];
    const customComunaName = activeCatalogItem?.comunas?.[i] || defaultNodes[i];
    return {
      key: `apr${i}`,
      center: c,
      name: liveApr?.name || (effectiveGeoModelId === 'cuenca' && activeCatalogItem?.id === 'cuenca_maule_longavi' ? defaultNodes[i] : customComunaName),
      families: liveApr?.families ?? null,
      depthM: liveApr?.depthM ?? null,
      status: liveApr?.status || 'normal',
      isLive: !!liveApr
    };
  });
  const selectedApr = aprs.find((a) => a.key === selectedHex);

  const e = effectiveVariables || { e1: 0.5, e2: 0.5, e3: 0.5, e4: 0.5, s1: 0.5, s2: 0.5, s3: 0.5, s4: 0.5, k1: 0.5, k2: 0.5, k3: 0.5, k4: 0.5 };
  const sp = activeCatalogItem?.spectral_profile || { ndre: 0.58, mndwi: 0.52, soc_proxy: 0.63, nbr: 0.65 };

  const pactList = [
    {
      key: 'keylineAPR',
      Icon: Droplet,
      title: activeGeoModel.pacts?.keylineAPR?.title || 'Tranque Keyline recarga los pozos de los comités',
      desc: activeGeoModel.pacts?.keylineAPR?.desc || 'Más agua para las familias (sube S₁ y E₂)',
      color: 'cyan',
      gain: '+0.16'
    },
    {
      key: 'firebreakDAO',
      Icon: ShieldCheck,
      title: activeGeoModel.pacts?.firebreakDAO?.title || 'Faja cortafuegos de 45 m acordada por los vecinos',
      desc: activeGeoModel.pacts?.firebreakDAO?.desc || 'Protege la interfaz con el bosque (sube E₄ y S₄)',
      color: 'emerald',
      gain: '+0.21'
    },
    {
      key: 'p2pEnergyRewild',
      Icon: Zap,
      title: activeGeoModel.pacts?.p2pEnergyRewild?.title || 'Intercambio de energía solar y corredor de biodiversidad',
      desc: activeGeoModel.pacts?.p2pEnergyRewild?.desc || 'Economía local más diversa (sube K₁ y K₄)',
      color: 'amber',
      gain: '+0.15'
    }
  ];

  return (
    <div className="bg-gradient-to-br from-[#F4F8F8] via-[#FAF7F0] to-[#EFECE4] border border-[#7DB2B2]/70 rounded-3xl p-5 sm:p-6 shadow-md text-slate-800 font-sans relative overflow-hidden">
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#7DB2B2]/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-[#C86D51]/15 rounded-full blur-3xl pointer-events-none" />

      {/* Cabecera */}
      <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between pb-4 border-b border-[#D4C9B8] gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h3 className="text-lg font-serif font-extrabold text-[#1B4332] tracking-wide">
              Consola Biescala Territorial ⇄ HOMBROS ({activeGeoModel.shortName})
            </h3>
            <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[#28475A] text-white font-bold shadow-sm">
              {activeGeoModel.badge}
            </span>
            {live ? (
              <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-[#1B4332] text-white font-bold shadow-sm">
                🟢 DATOS DE AGRITWIN
              </span>
            ) : (
              <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-400 font-bold">
                🟡 ESQUEMA ILUSTRATIVO · valores de ejemplo
              </span>
            )}
          </div>
          <p className="text-xs text-slate-700 mt-1 font-medium">
            Escala macro ({activeGeoModel.unitTitle}: {activeCatalogItem?.nombre || 'Territorio activo'}) y escala vecinal (El Panal · {activeGeoModel.vecinalNodeType}).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex bg-white/90 p-1 rounded-xl border border-[#D4C9B8] text-xs font-mono shadow-sm" role="group" aria-label="Elegir vista">
            {[
              ['both', 'Doble vista'],
              ['basin', `🛰️ Solo ${activeGeoModel.unitTitle}`],
              ['vecinal', '🐝 Solo El Panal']
            ].map(([id, label]) => (
              <button
                key={id}
                onClick={() => setActiveLens(id)}
                aria-pressed={activeLens === id}
                className={`px-3 py-1 rounded-lg transition-all ${activeLens === id ? 'bg-[#1B4332] text-white font-bold shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
              >
                {label}
              </button>
            ))}
          </div>

          <label className="cursor-pointer flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono font-bold bg-white hover:bg-[#FAF7F0] text-[#376E6F] border border-[#7DB2B2] shadow-sm transition-all">
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Cargar archivo JSON</span>
            <input
              type="file"
              accept=".json"
              aria-label="Cargar archivo JSON de variables"
              className="hidden"
              onChange={(ev) => {
                const file = ev.target.files?.[0];
                if (file && onImportJson) {
                  const reader = new FileReader();
                  reader.onload = (event) => {
                    try {
                      onImportJson(JSON.parse(event.target.result));
                    } catch (err) {
                      alert('No se pudo leer el archivo JSON: ' + err.message);
                    }
                  };
                  reader.readAsText(file);
                }
                ev.target.value = '';
              }}
            />
          </label>
        </div>
      </div>

      {/* Barra de conexión con AgriTwin */}
      <div className="relative z-10 mt-4 p-3 rounded-xl bg-white/90 border border-[#D4C9B8] shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center gap-3">
          <div className="flex items-center gap-2 text-xs font-mono text-[#28475A] font-bold shrink-0">
            {live ? <Plug className="w-4 h-4 text-[#1B4332]" /> : <WifiOff className="w-4 h-4 text-[#C86D51]" />}
            Conexión de Telemetría (AgriTwin / Sensores Locales)
          </div>
          <input
            type="text"
            value={agriUrl}
            onChange={(ev) => setAgriUrl(ev.target.value)}
            aria-label="Dirección del servidor AgriTwin"
            placeholder="http://localhost:7777"
            className="flex-1 px-3 py-1.5 rounded-lg bg-[#FAF7F0] border border-[#D4C9B8] text-slate-900 text-xs font-mono"
          />
          <button
            onClick={handleConnect}
            disabled={conn.state === 'loading'}
            className="px-3.5 py-1.5 rounded-lg bg-[#28475A] hover:bg-[#1e3544] disabled:opacity-60 text-white text-xs font-mono font-bold shadow-sm transition-all"
          >
            {conn.state === 'loading' ? 'Conectando…' : live ? 'Actualizar' : 'Conectar'}
          </button>
          {live && (
            <button
              onClick={handleApplyLive}
              className="px-3.5 py-1.5 rounded-lg bg-[#1B4332] hover:bg-[#376E6F] text-white text-xs font-mono font-bold shadow-sm transition-all"
              title="Copia los indicadores en vivo a E₂ y E₄"
            >
              Aplicar a E₂ y E₄
            </button>
          )}
        </div>

        {conn.state === 'error' && (
          <p className="mt-2 text-xs text-rose-800 flex items-start gap-1.5 font-medium" role="alert">
            <AlertTriangle className="w-3.5 h-3.5 mt-0.5 shrink-0 text-rose-700" />
            {conn.error} Se siguen mostrando valores de ejemplo. Para encender AgriTwin: en su carpeta, <code className="font-mono bg-rose-100 px-1 rounded">node server.cjs</code>.
          </p>
        )}
        {live && (
          <p className="mt-2 text-xs text-slate-700">
            Actualizado: <span className="font-mono text-slate-900 font-bold">{live.timestamp ? new Date(live.timestamp).toLocaleString('es-CL') : '—'}</span>
            {' · '}Clima: <span className={live.weatherIsReal ? 'text-[#1B4332] font-bold' : 'text-amber-800 font-bold'}>
              {live.weatherIsReal ? 'real (Open-Meteo)' : 'simulado'}
            </span>
            {' · '}Caudal, embalse y riesgo de incendio son <strong>modelados por AgriTwin (prototipo)</strong>.
          </p>
        )}
      </div>

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 mt-5">
        {/* LENTE 1: MODELO GEOGRÁFICO MACRO */}
        {(activeLens === 'both' || activeLens === 'basin') && (
          <div className={`${activeLens === 'both' ? 'lg:col-span-6' : 'lg:col-span-12'} bg-white/90 border border-[#D4C9B8] rounded-2xl p-4 shadow-sm`}>
            <div className="flex items-center justify-between pb-3 border-b border-[#D4C9B8]">
              <div className="flex items-center gap-2">
                <Waves className="w-4 h-4 text-[#376E6F]" />
                <span className="text-xs font-mono uppercase font-bold text-[#1B4332]">
                  Modelo Macro: {activeGeoModel.name}
                </span>
              </div>
              <span className="text-xs font-mono text-[#28475A] font-semibold">
                Tile Sentinel-2 {activeCatalogItem?.sentinel_tile || '18HYD'}
              </span>
            </div>

            <div className="mt-3 bg-[#091216] rounded-xl p-3 border border-[#376E6F]/40 text-white shadow-inner">
              <div className="text-xs font-mono text-cyan-300/90 mb-1">
                {activeGeoModel.crossSectionTitle} <span className="text-slate-400">(esquema ilustrativo)</span>
              </div>

              {renderCrossSectionSvg(effectiveGeoModelId, live)}

              <div className="grid grid-cols-2 gap-2 mt-2 pt-2 border-t border-cyan-500/20 text-xs font-mono">
                <div className="bg-[#0E1B20] p-1.5 rounded border border-cyan-500/20">
                  <span className="text-slate-300">Hídrico / Marino (E₂):</span>{' '}
                  <span className="text-cyan-300 font-bold">{(e?.e2 ?? 0.5).toFixed(2)}</span>
                  {live?.reservoir.volumeHm3 != null && (
                    <span className="text-slate-400"> · {live.reservoir.volumeHm3.toFixed(1)} hm³</span>
                  )}
                </div>
                <div className="bg-[#0E1B20] p-1.5 rounded border border-cyan-500/20">
                  <span className="text-slate-300">Resiliencia Climática (E₄):</span>{' '}
                  <span className="text-cyan-300 font-bold">
                    {live ? `FWI ${live.fwi.value} (${live.fwi.label.toLowerCase()})` : `${(e?.e4 ?? 0.5).toFixed(2)}`}
                  </span>
                </div>
              </div>
            </div>

            {/* Bandas Satelitales contextualizadas al modelo geográfico */}
            <div className="mt-4">
              <span className="text-xs font-mono text-slate-900 font-bold block mb-0.5">
                🛰️ Qué mide cada banda satelital en {activeGeoModel.unitNoun} y a qué variable alimenta
              </span>
              <p className="text-xs text-slate-600 mb-2">
                Los botones asignan el perfil espectral de ejemplo del territorio seleccionado.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { id: 'NDRE', code: 'NDRE / NDVI', title: 'Biomasa / Hábitat', key: 'e1', val: sp.ndre, label: 'E₁', on: 'bg-[#1B4332] border-[#1B4332] text-white shadow-sm', tc: 'text-[#1B4332]' },
                  { id: 'MNDWI', code: 'MNDWI / NDWI', title: 'Agua / Humedal', key: 'e2', val: sp.mndwi, label: 'E₂', on: 'bg-[#28475A] border-[#28475A] text-white shadow-sm', tc: 'text-[#28475A]' },
                  { id: 'SOC', code: 'SOC / Sedimento', title: 'Suelo / Bentos', key: 'e3', val: sp.soc_proxy, label: 'E₃', on: 'bg-[#927660] border-[#927660] text-white shadow-sm', tc: 'text-[#927660]' },
                  { id: 'NBR', code: 'NBR / Térmico', title: 'Resiliencia / Clima', key: 'e4', val: sp.nbr, label: 'E₄', on: 'bg-[#C86D51] border-[#C86D51] text-white shadow-sm', tc: 'text-[#C86D51]' }
                ].map((b) => (
                  <button
                    key={b.id}
                    onClick={() => bandInject(b.id, b.key, b.val)}
                    aria-pressed={activeBand === b.id}
                    className={`p-2 rounded-xl border text-left transition-all ${activeBand === b.id ? b.on : 'bg-[#FAF7F0] border-[#D4C9B8] text-slate-800 hover:bg-white'}`}
                  >
                    <div className={`text-xs font-mono font-bold ${activeBand === b.id ? 'text-amber-300' : b.tc}`}>{b.code}</div>
                    <div className="text-xs font-semibold">{b.title}</div>
                    <div className={`text-xs font-mono font-bold ${activeBand === b.id ? 'text-white' : 'text-slate-600'}`}>{b.label}: {e[b.key].toFixed(2)}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Shocks específicos del modelo geográfico */}
            <div className="mt-4 pt-3 border-t border-[#D4C9B8]">
              <span className="text-xs font-mono text-slate-900 font-bold flex items-center gap-1.5 mb-2">
                <Flame className="w-3.5 h-3.5 text-[#C86D51]" />
                Probar un escenario de estrés en {activeGeoModel.unitNoun}:
              </span>
              <div className="flex flex-wrap gap-2">
                {(activeGeoModel.shocks || []).map((sh) => (
                  <button
                    key={sh.id}
                    onClick={() => handleBasinShockChange(sh)}
                    aria-pressed={basinShock === sh.id}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium border transition-all ${
                      basinShock === sh.id
                        ? 'bg-[#C86D51] border-[#C86D51] text-white font-bold shadow-sm'
                        : 'bg-[#FAF7F0] border-[#D4C9B8] text-slate-700 hover:bg-white'
                    }`}
                  >
                    {sh.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* LENTE 2: EL PANAL VECINAL */}
        {(activeLens === 'both' || activeLens === 'vecinal') && (
          <div className={`${activeLens === 'both' ? 'lg:col-span-6' : 'lg:col-span-12'} bg-white/90 border border-[#D4C9B8] rounded-2xl p-4 shadow-sm`}>
            <div className="flex items-center justify-between pb-3 border-b border-[#D4C9B8]">
              <div className="flex items-center gap-2">
                <Hexagon className="w-4 h-4 text-[#C86D51]" />
                <span className="text-xs font-mono uppercase font-bold text-[#9A4B1A]">
                  El Panal ({activeGeoModel.vecinalNodeType})
                </span>
              </div>
              <span className="text-xs font-mono text-slate-700">
                Amortiguación κ: <strong className="text-[#1B4332]">{kappa.toFixed(2)}</strong>
              </span>
            </div>

            <div className="mt-3 bg-[#091216] rounded-xl p-3 border border-[#376E6F]/40 text-white shadow-inner">
              <div className="text-xs font-mono text-amber-300/90 mb-1">
                RED POLICÉNTRICA DE 5 NODOS COMUNITARIOS + ESPACIO ANCLA{' '}
                <span className="text-slate-400">({live && live.aprs.length ? 'datos en vivo' : 'esquema ilustrativo'})</span>
              </div>

              <svg viewBox="0 0 400 215" className="w-full h-52" role="img" aria-label="Tablero hexagonal con el nodo ancla y cinco organizaciones territoriales">
                <ellipse
                  cx="200" cy="110" rx="185" ry="95" fill="none"
                  stroke={pacts.firebreakDAO ? '#10b981' : '#f43f5e'}
                  strokeWidth={pacts.firebreakDAO ? '4' : '2'}
                  strokeDasharray={pacts.firebreakDAO ? 'none' : '5 5'}
                  opacity="0.8"
                />
                <text x="200" y="14" fill={pacts.firebreakDAO ? '#34d399' : '#fb7185'} fontSize="10" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
                  {pacts.firebreakDAO
                    ? `✓ ${activeGeoModel.pacts?.firebreakDAO?.shortLabel || 'Blindaje territorial'} activo`
                    : `⚠ Sin ${activeGeoModel.pacts?.firebreakDAO?.shortLabel || 'faja protectora'} (pacto apagado)`}
                </text>

                {/* Nodo ancla */}
                <g onClick={() => setSelectedHex('meniel')} className="cursor-pointer" role="button" aria-label="Nodo ancla regenerativo">
                  <polygon points={hexPoints(200, 105)} fill="#065f46" stroke="#34d399" strokeWidth={selectedHex === 'meniel' ? '3' : '1.5'} />
                  <text x="200" y="103" fill="#ffffff" fontSize="9" fontFamily="sans-serif" textAnchor="middle" fontWeight="bold">
                    {short(activeGeoModel.anchorNodeLabel || 'Nodo Ancla', 14)}
                  </text>
                  <text x="200" y="115" fill="#a7f3d0" fontSize="8" fontFamily="monospace" textAnchor="middle">espacio ancla</text>
                </g>

                {aprs.map((a) => {
                  const st = STATUS_STYLE[a.status] || STATUS_STYLE.normal;
                  const [cx, cy] = a.center;
                  return (
                    <g key={a.key} onClick={() => setSelectedHex(a.key)} className="cursor-pointer" role="button" aria-label={`Nodo comunitario ${a.name}`}>
                      <polygon points={hexPoints(cx, cy)} fill={st.fill} stroke={st.stroke} strokeWidth={selectedHex === a.key ? '3' : '1.5'} />
                      <text x={cx} y={cy - 2} fill="#ffffff" fontSize="9" fontFamily="sans-serif" textAnchor="middle" fontWeight="bold">{short(a.name)}</text>
                      <text x={cx} y={cy + 10} fill="#bae6fd" fontSize="8" fontFamily="monospace" textAnchor="middle">
                        {a.families != null ? `${a.families} familias` : 'nodo local'}
                      </text>
                    </g>
                  );
                })}
              </svg>

              <div className="mt-2 p-2 bg-[#0E1B20] rounded border border-amber-500/20 text-xs">
                <span className="text-slate-300">Nodo elegido: </span>
                <strong className="text-amber-300 font-serif">
                  {selectedHex === 'meniel' ? activeGeoModel.anchorNodeLabel : `Nodo ${selectedApr?.name}`}
                </strong>
                {selectedHex !== 'meniel' && selectedApr?.isLive && (
                  <span className="text-slate-200">
                    {' '}· {STATUS_STYLE[selectedApr.status]?.label || selectedApr.status}
                    {selectedApr.depthM != null && ` · pozo a ${selectedApr.depthM} m`}
                  </span>
                )}
                {selectedHex !== 'meniel' && !selectedApr?.isLive && (
                  <span className="text-slate-400"> · {activeGeoModel.vecinalNodeType}</span>
                )}
              </div>
            </div>

            {/* Pactos adaptados al modelo geográfico */}
            <div className="mt-4">
              <span className="text-xs font-mono text-slate-900 font-bold block mb-0.5">
                🤝 Pactos territoriales en {activeGeoModel.unitNoun} (cada uno suma amortiguación κ)
              </span>
              <p className="text-xs text-slate-600 mb-2">
                Los aportes (+0,16 / +0,21 / +0,15) son supuestos de ejemplo para simular gobernanza policéntrica (Ostrom).
              </p>
              <div className="space-y-2">
                {pactList.map(({ key, Icon, title, desc, gain }) => (
                  <button
                    key={key}
                    onClick={() => togglePact(key)}
                    aria-pressed={pacts[key]}
                    className={`w-full text-left p-2.5 rounded-xl border flex items-center justify-between gap-2 transition-all ${
                      pacts[key]
                        ? 'bg-[#F4F8F8] border-[#1B4332] ring-1 ring-[#1B4332]/40 shadow-sm'
                        : 'bg-[#FAF7F0] border-[#D4C9B8] hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon className={`w-4 h-4 shrink-0 ${pacts[key] ? 'text-[#1B4332]' : 'text-slate-500'}`} />
                      <div>
                        <div className="text-xs font-bold text-slate-900">{title}</div>
                        <div className="text-xs text-slate-600">{desc}</div>
                      </div>
                    </div>
                    <span className={`text-xs font-mono font-bold shrink-0 px-2 py-0.5 rounded ${
                      pacts[key] ? 'bg-[#1B4332] text-white' : 'bg-[#EDE8DC] text-slate-600'
                    }`}>
                      {pacts[key] ? `${gain} κ` : 'apagado'}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="relative z-10 mt-5 pt-3 border-t border-[#D4C9B8] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-700 font-mono">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-[#1B4332]" />
          <span>Modelo Geográfico: <strong className="text-[#28475A]">{activeGeoModel.shortName}</strong> · Amortiguación κ = <strong className="text-[#1B4332]">{kappa.toFixed(2)}</strong></span>
        </div>
        <button
          onClick={handleReset}
          className="text-xs px-3.5 py-1.5 rounded-xl bg-white hover:bg-[#FAF7F0] text-[#376E6F] font-bold border border-[#7DB2B2] shadow-sm transition-all font-mono"
        >
          Restablecer territorio base
        </button>
      </div>
    </div>
  );
}
