import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { 
  Sliders, RotateCcw, AlertOctagon, ShieldCheck, Activity, 
  Sparkles, Scale, Cpu, Flame, Layers, 
  Info, CheckCircle2, ShieldAlert, Terminal, Zap,
  Gauge, Users, Trees, Coins, HelpCircle, ArrowRight,
  ChevronRight, FileText, ExternalLink, BarChart3, TrendingUp,
  Globe, MapPin, Building2, AlertTriangle, Compass
} from 'lucide-react';

import StressStrainCurve from './StressStrainCurve';
import BasalResourceMeters from './BasalResourceMeters';
import MechanicalBalance from './MechanicalBalance';
import OrganismVisualAvatar from './OrganismVisualAvatar';
import ThreeShouldersBreakdown from './ThreeShouldersBreakdown';
import ScenarioSimulator from './ScenarioSimulator';
import TerritoryBodyVisualizer from './TerritoryBodyVisualizer';

// Specialized SVG Figures
import ShouldersRadarTripod from './ShouldersRadarTripod';
import SyntropyGauge from './SyntropyGauge';
import PhysicalTrafficLight from './PhysicalTrafficLight';
import TerritorialBenchmarkingMap, { BENCHMARK_CITIES } from './TerritorialBenchmarkingMap';
import KitAuditaTuCuencaBanner from './KitAuditaTuCuencaBanner';

import { calculateHombrosFullState } from '../models/santanderModel';
import { evaluateTerritoryState } from '../models/mechanics';
import { PROTOTYPICAL_PRESETS, VARIABLE_METADATA } from '../models/prototypicalModel';
import { INITIAL_TERRITORIES } from '../models/territories';

export default function CoreDashboard({ initialSubtab = 'hombros', onNavigate, onNavigateCustomAudit }) {
  const { i18n } = useTranslation();
  const isEn = !i18n.language || i18n.language.slice(0, 2) === 'en';
  // Navigation Subtabs
  const [activeSubtab, setActiveSubtab] = useState(initialSubtab); // 'hombros' | 'tension' | 'sintropia' | 'prospectiva' | 'semaforo' | 'organismo'

  // Active Archetype Preset
  const [selectedPresetId, setSelectedPresetId] = useState('sintropico');
  const [manipulationMode, setManipulationMode] = useState('essential'); // 'essential' (3 shoulders) vs 'advanced' (12 variables)

  // Current Working State initialized from Preset
  const activePreset = useMemo(() => {
    return PROTOTYPICAL_PRESETS.find(p => p.id === selectedPresetId) || PROTOTYPICAL_PRESETS[0];
  }, [selectedPresetId]);

  // Customizable variables state
  const [customVariables, setCustomVariables] = useState(activePreset.variables);
  const [customPressures, setCustomPressures] = useState(activePreset.pressureVars);

  // Environmental and external modifiers
  const [modifiers, setModifiers] = useState({
    climateShock: 0,
    extractivePressure: 0,
    regenerativeInvestment: 0,
  });

  // Selected territory for Subtab 4 (Semáforo & Ciudades)
  const [selectedCityId, setSelectedCityId] = useState('quillota');
  const [cityStressDelta, setCityStressDelta] = useState(0);

  // When changing preset, update the custom variables
  const handleSelectPreset = (presetId) => {
    setSelectedPresetId(presetId);
    const p = PROTOTYPICAL_PRESETS.find(x => x.id === presetId);
    if (p) {
      setCustomVariables({ ...p.variables });
      setCustomPressures({ ...p.pressureVars });
      setModifiers({ climateShock: 0, extractivePressure: 0, regenerativeInvestment: 0 });
    }
  };

  // Synthetic territory object for mechanics.js and santanderModel.js
  const syntheticTerritory = useMemo(() => {
    return {
      id: 'prototypical_organism',
      name: isEn ? 'Prototypical Regional System' : 'Organismo Territorial Prototípico',
      variables: customVariables,
      pressureVars: customPressures,
      resources: activePreset.resources,
      materialProperties: activePreset.materialProperties,
      history: [
        { year: 2017, H: 0.65 },
        { year: 2024, H: 0.60 }
      ]
    };
  }, [customVariables, customPressures, activePreset]);

  // Calculate Santander's Mathematical Model State
  const santanderState = useMemo(() => {
    return calculateHombrosFullState(syntheticTerritory, {
      pressureMod: modifiers.extractivePressure,
      regenMod: modifiers.regenerativeInvestment
    });
  }, [syntheticTerritory, modifiers]);

  // COUPLED CONTINUUM MECHANICS STATE (Directly drives StressStrainCurve using sigma = D / H)
  const coupledMechanicsState = useMemo(() => {
    const yieldStress = activePreset.materialProperties?.yieldStress || 0.85;
    const ultimateStress = activePreset.materialProperties?.ultimateStress || 1.10;
    const fractureStress = activePreset.materialProperties?.fractureStress || 1.25;
    const modulusElasticity = activePreset.materialProperties?.modulusElasticity || 1.25;

    // REAL COUPLING TO SANTANDER'S MODEL: sigma = D / H
    const sigma = santanderState.sigma;
    const epsilonYield = yieldStress / modulusElasticity;

    let epsilon = 0;
    let regime = 'green';
    let statusTitle = '';

    if (sigma < yieldStress * 0.75) {
      epsilon = sigma / modulusElasticity;
      regime = 'green';
      statusTitle = isEn ? 'Resilient Elastic Regime (Safe Buffer)' : 'Zona Segura y Sintrópica (Régimen Elástico)';
    } else if (sigma < yieldStress) {
      epsilon = sigma / modulusElasticity;
      regime = 'amber';
      statusTitle = isEn ? 'Elastic Stress (Absorbable Fatigue)' : 'Tensión Elástica (Fatiga Absorbible)';
    } else if (sigma < fractureStress) {
      const plasticOver = sigma - yieldStress;
      epsilon = epsilonYield + Math.pow(plasticOver, 1.2) * 1.5;
      regime = 'red';
      statusTitle = isEn ? 'Plastic Deformation (Structural Damage / Hysteresis)' : 'Deformación Plástica (Daño Estructural / Histéresis)';
    } else {
      epsilon = epsilonYield + 1.2;
      regime = 'black';
      statusTitle = isEn ? 'Fracture Point & Systemic Collapse' : 'Punto de Fractura y Colapso Metabólico';
    }

    // Basal Resource Metrics calculation
    const rawMetrics = evaluateTerritoryState(syntheticTerritory, modifiers);

    return {
      sigma: parseFloat(sigma.toFixed(3)),
      epsilon: parseFloat(epsilon.toFixed(3)),
      regime,
      statusTitle,
      resourceMetrics: rawMetrics.resourceMetrics,
      materialProperties: {
        yieldStress,
        ultimateStress,
        fractureStress,
        modulusElasticity
      }
    };
  }, [santanderState.sigma, activePreset, syntheticTerritory, modifiers]);

  // Selected City Evaluation for Subtab 4 (Semáforo & Ciudades)
  const activeCityData = useMemo(() => {
    if (selectedCityId === 'prototype') {
      return {
        id: 'prototype',
        name: 'Organismo Prototípico (Calibración Actual)',
        country: 'Modelo Universal',
        bioregion: 'Sintrópico / Prototípico',
        description: 'Territorio con los parámetros y palancas configurados actualmente en El Núcleo.',
        state: santanderState
      };
    }

    // 1. Resolve from 25 Benchmark Cities (Europe 10 + Chile Central 15)
    const benchmarkCity = BENCHMARK_CITIES.find(c => c.id === selectedCityId);
    if (benchmarkCity) {
      const adjustedSigma = benchmarkCity.sigma * (1 + cityStressDelta);
      const isCritical = benchmarkCity.trafficLight === 'critical_red' || benchmarkCity.S < 0.25 || benchmarkCity.E < 0.25 || benchmarkCity.K < 0.25;

      let effectiveLight = benchmarkCity.trafficLight;
      if (adjustedSigma > 1.25) effectiveLight = 'black';
      else if (adjustedSigma > 1.0) effectiveLight = 'red';
      else if (adjustedSigma > 0.85) effectiveLight = 'amber';
      else effectiveLight = 'green';
      if (isCritical) effectiveLight = 'critical_red';

      const activeAlerts = [];
      if (isCritical) {
        activeAlerts.push({
          id: 'crit_shoulder',
          condition: 'Falla Estructural de Hombro (H_i < 0.25)',
          signal: '🔴',
          action: benchmarkCity.remedy,
          severity: 'critical'
        });
      }
      if (adjustedSigma > 1.20) {
        activeAlerts.push({
          id: 'crit_sigma',
          condition: `σ = ${adjustedSigma.toFixed(2)} > 1.20`,
          signal: '🔴🔴',
          action: 'Ruptura inminente: moratoria a la extracción y penalización de flujos de exportación.',
          severity: 'critical'
        });
      } else if (adjustedSigma > 0.85) {
        activeAlerts.push({
          id: 'amber_sigma',
          condition: `0.85 ≤ σ = ${adjustedSigma.toFixed(2)} ≤ 1.20`,
          signal: '🟡',
          action: 'Zona de fluencia elástica: reorientar inversiones hacia regeneración y retención hídrica.',
          severity: 'high'
        });
      } else {
        activeAlerts.push({
          id: 'safe_sigma',
          condition: `σ = ${adjustedSigma.toFixed(2)} < 0.85`,
          signal: '🟢',
          action: 'Margen biofísico seguro: custodiar cuencas y fortalecer circuitos cortos de economía comunitaria.',
          severity: 'safe'
        });
      }

      return {
        id: benchmarkCity.id,
        name: benchmarkCity.name,
        country: benchmarkCity.country,
        bioregion: benchmarkCity.region,
        coordinates: benchmarkCity.coords,
        description: benchmarkCity.diagnosis,
        state: {
          H: benchmarkCity.H,
          sigma: adjustedSigma,
          trafficLight: effectiveLight,
          actionCode: benchmarkCity.actionCode,
          trafficTitle: benchmarkCity.actionTitle,
          hasCriticalShoulder: isCritical,
          activeAlerts,
          S: benchmarkCity.S,
          E: benchmarkCity.E,
          K: benchmarkCity.K
        }
      };
    }

    // 2. Fallback to INITIAL_TERRITORIES
    const terr = INITIAL_TERRITORIES.find(t => t.id === selectedCityId) || INITIAL_TERRITORIES[0];
    const evaluated = calculateHombrosFullState(terr, {
      pressureMod: cityStressDelta,
      regenMod: 0
    });

    return {
      id: terr.id,
      name: terr.name,
      country: terr.country,
      bioregion: terr.bioregion,
      coordinates: terr.coordinates,
      description: terr.description,
      state: evaluated
    };
  }, [selectedCityId, cityStressDelta, santanderState]);

  // Handlers for sliders
  const handleVariableChange = (key, val) => {
    setCustomVariables(prev => ({ ...prev, [key]: parseFloat(val) }));
    setSelectedPresetId('custom');
  };

  const handlePressureChange = (key, val) => {
    setCustomPressures(prev => ({ ...prev, [key]: parseFloat(val) }));
    setSelectedPresetId('custom');
  };

  // Adjust an entire shoulder directly (in essential mode)
  const handleShoulderChange = (shoulderLetter, val) => {
    const floatVal = parseFloat(val);
    setSelectedPresetId('custom');
    setCustomVariables(prev => {
      const updated = { ...prev };
      if (shoulderLetter === 'S') {
        updated.s1 = floatVal; updated.s2 = floatVal; updated.s3 = floatVal; updated.s4 = floatVal;
      } else if (shoulderLetter === 'E') {
        updated.e1 = floatVal; updated.e2 = floatVal; updated.e3 = floatVal; updated.e4 = floatVal;
      } else if (shoulderLetter === 'K') {
        updated.k1 = floatVal; updated.k2 = floatVal; updated.k3 = floatVal; updated.k4 = floatVal;
      }
      return updated;
    });
  };

  // Quick adjust H directly in Subtab 2
  const handleDirectHAdjust = (val) => {
    const floatVal = parseFloat(val);
    setSelectedPresetId('custom');
    setCustomVariables(prev => {
      const updated = { ...prev };
      ['s1','s2','s3','s4','e1','e2','e3','e4','k1','k2','k3','k4'].forEach(k => {
        updated[k] = floatVal;
      });
      return updated;
    });
  };

  // Direct interactive adjustment of stress σ on the rheological curve
  const handleStressChange = (targetSigma) => {
    const targetD = targetSigma * santanderState.H;
    const newD1 = Math.max(0.1, Math.min(3.0, (targetD * 3) - customPressures.d2 - customPressures.d3));
    setCustomPressures(prev => ({
      ...prev,
      d1: parseFloat(newD1.toFixed(2))
    }));
    setSelectedPresetId('custom');
  };

  const handleModifierChange = (key, val) => {
    setModifiers(prev => ({ ...prev, [key]: parseFloat(val) }));
  };

  const handleReset = () => {
    handleSelectPreset('sintropico');
    setCityStressDelta(0);
  };

  // Calculations for Neoclassical (Arithmetic) vs Liebig (Geometric) Gap
  const H_geom = santanderState.H;
  const H_arit = (santanderState.S + santanderState.E + santanderState.K) / 3;
  const liebigGap = parseFloat((H_arit - H_geom).toFixed(3));
  const safetyFactor = santanderState.D > 0 ? parseFloat((santanderState.H / santanderState.D).toFixed(2)) : 999;

  // Subtabs list definition
  const subtabs = [
    { 
      id: 'hombros', 
      number: '1', 
      label: 'Capacidad Portante (H)', 
      tag: 'Trípode & Hombros', 
      icon: ShieldCheck,
      color: 'from-[#C86D51] to-[#A85138]' 
    },
    { 
      id: 'cuerpo', 
      number: '2', 
      label: 'Territorio como Cuerpo', 
      tag: 'Corporeidad & 3D', 
      icon: Layers,
      color: 'from-emerald-500 via-teal-600 to-[#376E6F]',
      highlight: true
    },
    { 
      id: 'tension', 
      number: '3', 
      label: 'Tensión Sistémica (σ)', 
      tag: 'Reología & Cargas', 
      icon: Scale,
      color: 'from-[#28475A] to-[#1A2E33]' 
    },
    { 
      id: 'sintropia', 
      number: '4', 
      label: 'Tasa Sintrópica (Γ)', 
      tag: 'Metabolismo Basal', 
      icon: Sparkles,
      color: 'from-[#376E6F] to-[#254b4c]' 
    },
    { 
      id: 'prospectiva', 
      number: '5', 
      label: 'Simulador Prospectivo', 
      tag: 'Dinámica a 36 Meses', 
      icon: TrendingUp,
      color: 'from-[#927660] to-[#78350F]' 
    },
    { 
      id: 'organismo', 
      number: '6', 
      label: 'Organismo Integrado', 
      tag: 'Vista Holística', 
      icon: Cpu,
      color: 'from-[#487075] to-[#28475A]' 
    },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-8 animate-fade-in"
    >
      
      {/* =========================================================================
          CABECERA HERO DE CORE & HUD DE SIGNOS VITALES PERSISTENTE
          ========================================================================= */}
      <div className="rounded-3xl p-6 sm:p-8 bg-white/95 backdrop-blur-md relative overflow-hidden shadow-md border border-[#D4C9B8] text-slate-900">
        <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#1B4332] via-[#487075] to-[#C86D51]" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-[#7DB2B2]/15 via-[#C86D51]/10 to-transparent pointer-events-none rounded-bl-full" />
        
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 relative z-10">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider mb-2.5 bg-[#28475A] text-white shadow-xs">
              <Terminal className="w-3.5 h-3.5 text-amber-300" />
              [ CORE DEL MODELO HOMBROS · MOTOR MATEMÁTICO & REOLÓGICO ]
            </div>
            
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-serif tracking-tight text-slate-900">
              CORE: El Motor Central del Modelo Biofísico
            </h1>
            
            <p className="mt-2 text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
              Esta sección es el <strong>CORE del modelo HOMBROS</strong>: el laboratorio algorítmico donde residen y se calibran en tiempo real las leyes físico-matemáticas que gobiernan la resistencia y regeneración de cualquier territorio.
            </p>

            {/* Resumen breve de lo que incluye el CORE */}
            <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] font-mono">
              <span className="font-bold text-slate-900 uppercase mr-1">Incluye:</span>
              <span className="px-2.5 py-1 rounded-lg bg-white border border-[#D4C9B8] text-slate-800 font-semibold shadow-2xs">
                1. Capacidad Portante (H) & Trípode de Liebig
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-white border border-[#D4C9B8] text-slate-800 font-semibold shadow-2xs">
                2. Tensión Sistémica (σ = D/H) & Fluencia
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-white border border-[#D4C9B8] text-slate-800 font-semibold shadow-2xs">
                3. Tasa Sintrópica (Γ)
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-white border border-[#D4C9B8] text-slate-800 font-semibold shadow-2xs">
                4. Simulador Prospectivo (36 meses)
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-white border border-[#D4C9B8] text-slate-800 font-semibold shadow-2xs">
                5. Organismo Integrado
              </span>
            </div>
          </div>

          {/* Quick Reset Button */}
          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-mono font-bold bg-[#28475A] hover:bg-[#1d3544] text-white shadow-md self-start lg:self-center transition-all shrink-0"
            title="Restablecer todos los parámetros al arquetipo sintrópico basal"
          >
            <RotateCcw className="w-3.5 h-3.5 text-amber-300" />
            REINICIAR TELEMETRÍA
          </button>
        </div>

        {/* HUD TELEMETRÍA EN TIEMPO REAL: SIGNOS VITALES */}
        <div className="mt-5 pt-4 border-t border-[#D4C9B8] grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-3">
          
          {/* Signo 1: Estado / Régimen */}
          <div className="col-span-2 sm:col-span-4 lg:col-span-1 p-2.5 rounded-xl bg-[#FAF7F0] border border-[#D4C9B8] flex flex-col justify-center">
            <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 font-bold">Régimen Vital</span>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className={`w-2.5 h-2.5 rounded-full animate-pulse ${
                santanderState.hasCriticalShoulder ? 'bg-rose-500 shadow-[0_0_8px_#f43f5e]' :
                santanderState.sigma < 0.85 ? 'bg-emerald-500 shadow-[0_0_8px_#10B981]' :
                santanderState.sigma <= 1.00 ? 'bg-amber-500 shadow-[0_0_8px_#F59E0B]' :
                'bg-rose-500 shadow-[0_0_8px_#f43f5e]'
              }`} />
              <strong className={`font-mono text-xs font-bold ${
                santanderState.hasCriticalShoulder ? 'text-rose-700' :
                santanderState.sigma < 0.85 ? 'text-emerald-700' :
                santanderState.sigma <= 1.00 ? 'text-amber-700' :
                'text-rose-700'
              }`}>
                {santanderState.hasCriticalShoulder ? 'CRÍTICO' :
                 santanderState.sigma < 0.85 ? 'SINTRÓPICO' :
                 santanderState.sigma <= 1.00 ? 'FATIGA' : 'SOBRECARGA'}
              </strong>
            </div>
          </div>

          {/* Signo 2: Capacidad Portante H */}
          <div className="p-2.5 rounded-xl bg-[#FAF7F0] border border-[#D4C9B8]">
            <div className="flex items-center justify-between text-[10px] font-mono text-slate-500">
              <span className="font-semibold">H (Capacidad)</span>
              <span className="text-[#C86D51] font-bold">∛(S·E·K)</span>
            </div>
            <div className="text-xl font-mono font-bold text-slate-900 mt-0.5">
              {santanderState.H.toFixed(3)}
            </div>
          </div>

          {/* Signo 3: Tensión Sistémica σ */}
          <div className="p-2.5 rounded-xl bg-[#FAF7F0] border border-[#D4C9B8]">
            <div className="flex items-center justify-between text-[10px] font-mono text-slate-500">
              <span className="font-semibold">σ (Tensión)</span>
              <span className="text-[#28475A] font-bold">D / H</span>
            </div>
            <div className={`text-xl font-mono font-bold mt-0.5 ${
              santanderState.sigma < 0.85 ? 'text-emerald-700' :
              santanderState.sigma <= 1.00 ? 'text-amber-700' : 'text-rose-700'
            }`}>
              {santanderState.sigma.toFixed(3)}
            </div>
          </div>

          {/* Signo 4: Factor de Seguridad */}
          <div className="p-2.5 rounded-xl bg-[#FAF7F0] border border-[#D4C9B8]">
            <div className="flex items-center justify-between text-[10px] font-mono text-slate-500">
              <span className="font-semibold">Factor Seg. (FS)</span>
              <span className="text-[#487075] font-bold">H / D</span>
            </div>
            <div className={`text-xl font-mono font-bold mt-0.5 ${
              safetyFactor >= 1.2 ? 'text-emerald-700' :
              safetyFactor >= 1.0 ? 'text-amber-700' : 'text-rose-700'
            }`}>
              {safetyFactor.toFixed(2)}x
            </div>
          </div>

          {/* Signo 5: Tasa Sintrópica Γ */}
          <div className="p-2.5 rounded-xl bg-[#FAF7F0] border border-[#D4C9B8]">
            <div className="flex items-center justify-between text-[10px] font-mono text-slate-500">
              <span className="font-semibold">Γ (Sintropía)</span>
              <span className="text-[#1B4332] font-bold">ΔH/(H·Δt)</span>
            </div>
            <div className={`text-xl font-mono font-bold mt-0.5 ${
              santanderState.gamma > 0 ? 'text-emerald-700' :
              santanderState.gamma === 0 ? 'text-slate-600' : 'text-rose-700'
            }`}>
              {santanderState.gamma > 0 ? `+${santanderState.gamma.toFixed(3)}` : santanderState.gamma.toFixed(3)}
            </div>
          </div>

        </div>

        {/* SELECTOR RÁPIDO DE MÓDULOS ARQUETÍPICOS */}
        <div className="mt-4 pt-3 border-t border-[#D4C9B8] flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-mono text-slate-600 font-semibold flex items-center gap-1 mr-1">
            <Cpu className="w-3.5 h-3.5 text-[#C86D51]" />
            Cargar Arquetipo:
          </span>
          {PROTOTYPICAL_PRESETS.map(preset => {
            const isSelected = selectedPresetId === preset.id;
            return (
              <button
                key={preset.id}
                onClick={() => handleSelectPreset(preset.id)}
                className={`text-xs px-3 py-1.5 rounded-xl border transition-all duration-150 flex items-center gap-1.5 ${
                  isSelected
                    ? 'bg-[#28475A] text-white font-serif font-bold border-[#1E293B] shadow-md ring-1 ring-[#28475A]/50'
                    : 'bg-white hover:bg-[#EDE8DC] text-slate-700 border-[#D4C9B8] text-[11px]'
                }`}
              >
                <span>{preset.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* =========================================================================
          BARRA DE NAVEGACIÓN PROGRESIVA EN SUBPESTAÑAS DEL NÚCLEO
          ========================================================================= */}
      <div className="bg-[#FAF7F0]/95 border border-[#D4C9B8] p-1.5 rounded-2xl shadow-md backdrop-blur-md sticky top-20 z-40 text-slate-800">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-1.5">
          {subtabs.map(tab => {
            const Icon = tab.icon;
            const isActive = activeSubtab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveSubtab(tab.id)}
                className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl transition-all text-left relative overflow-hidden group ${
                  isActive
                    ? 'bg-gradient-to-r from-[#1B4332] via-[#28475A] to-[#376E6F] text-white shadow-md border border-white/20 font-bold'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-white/80 border border-transparent'
                }`}
              >
                <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 text-xs font-mono font-bold ${
                  isActive ? 'bg-white/20 text-white' : 'bg-[#EDE8DC] text-[#487075] group-hover:bg-white'
                }`}>
                  <Icon className="w-3.5 h-3.5" />
                </div>
                <div className="truncate">
                  <div className={`text-[10px] font-mono uppercase tracking-wider leading-none ${
                    isActive ? 'text-slate-200' : 'text-slate-500'
                  }`}>
                    {tab.tag}
                  </div>
                  <div className="text-xs font-serif font-semibold truncate leading-tight mt-0.5">
                    {tab.label}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* =========================================================================
          CONTENIDO DINÁMICO SEGÚN LA SUBPESTAÑA ACTIVA
          ========================================================================= */}
      <AnimatePresence mode="wait">
        
        {/* =======================================================================
            SUBPESTAÑA 1: CAPACIDAD PORTANTE (H) & LOS 3 HOMBROS (VINCULADO A TRÍPODE)
            ======================================================================= */}
        {activeSubtab === 'hombros' && (
          <motion.div
            key="subtab_hombros"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="space-y-6"
          >
            {/* 1.1 Fila Principal: Variables de Calibración frente al Trípode Geométrico */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Controles de Hombros (Columna Izquierda 7/12) */}
              <div className="lg:col-span-7 p-6 rounded-3xl card-slate border border-white/10 shadow-xl space-y-5">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-white/10">
                  <div>
                    <div className="flex items-center gap-2">
                      <Sliders className="w-5 h-5 text-[#C86D51]" />
                      <h2 className="text-lg font-serif font-bold text-slate-900 tracking-wide">
                        Palancas de Calibración de Hombros
                      </h2>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5 font-mono">
                      Mueve las barras y observa cómo se deforma el trípode al instante
                    </p>
                  </div>

                  {/* Mode Switcher */}
                  <div className="flex items-center gap-1.5 p-1 rounded-xl bg-[#FAF7F0] border border-[#D4C9B8] text-xs font-mono">
                    <button
                      onClick={() => setManipulationMode('essential')}
                      className={`px-3 py-1.5 rounded-lg transition-all font-bold ${
                        manipulationMode === 'essential'
                          ? 'bg-[#376E6F] text-white shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      3 Hombros
                    </button>
                    <button
                      onClick={() => setManipulationMode('advanced')}
                      className={`px-3 py-1.5 rounded-lg transition-all font-bold ${
                        manipulationMode === 'advanced'
                          ? 'bg-[#28475A] text-white shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      12 Variables
                    </button>
                  </div>
                </div>

                {/* Sliders Grid */}
                {manipulationMode === 'essential' ? (
                  <div className="space-y-4">
                    {/* Hombro Social (S) con sus 4 Componentes */}
                    <div className={`p-4 rounded-2xl card-rose space-y-3 shadow-md transition-all ${
                      santanderState.S < 0.25 ? 'ring-2 ring-rose-500 bg-rose-950/70' : ''
                    }`}>
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-bold font-serif text-[#DA7B93] flex items-center gap-2">
                          <Users className="w-4 h-4 text-[#DA7B93]" />
                          Hombro Social (S)
                        </span>
                        <span className={`font-mono font-bold text-base ${santanderState.S < 0.25 ? 'text-rose-400 animate-pulse' : 'text-white'}`}>
                          {santanderState.S.toFixed(2)} {santanderState.S < 0.25 && '⚠️ CRÍTICO'}
                        </span>
                      </div>
                      <input
                        type="range"
                        min="0.05"
                        max="1.0"
                        step="0.01"
                        value={santanderState.S}
                        onChange={e => handleShoulderChange('S', e.target.value)}
                        className="w-full accent-[#DA7B93] cursor-pointer h-2 bg-black/40 rounded-lg"
                      />
                      <p className="text-[11px] text-slate-300">
                        Cohesión comunitaria, instituciones locales, capital humano y paz territorial.
                      </p>
                      {/* 4 Sub-componentes del Hombro Social */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-white/10">
                        {[
                          { key: 's1', code: 'S₁', label: 'Cohesión APR' },
                          { key: 's2', code: 'S₂', label: 'Instituciones' },
                          { key: 's3', code: 'S₃', label: 'Cap. Humano' },
                          { key: 's4', code: 'S₄', label: 'Paz Social' }
                        ].map(item => (
                          <div key={item.key} className="p-2 rounded-xl bg-black/35 border border-white/10 space-y-1">
                            <div className="flex items-center justify-between text-[10px] font-mono">
                              <span className="text-[#DA7B93] font-bold">{item.code} {item.label}</span>
                              <strong className="text-white">{(customVariables[item.key] ?? 0.5).toFixed(2)}</strong>
                            </div>
                            <input
                              type="range"
                              min="0.05"
                              max="1.0"
                              step="0.02"
                              value={customVariables[item.key] || 0.5}
                              onChange={e => handleVariableChange(item.key, e.target.value)}
                              className="w-full accent-[#DA7B93] cursor-pointer h-1 bg-black/50 rounded"
                            />
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Hombro Ambiental (E) con sus 4 Componentes */}
                    <div className={`p-4 rounded-2xl card-teal space-y-3 shadow-md transition-all ${
                      santanderState.E < 0.25 ? 'ring-2 ring-rose-500 bg-rose-950/70' : ''
                    }`}>
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-bold font-serif text-[#376E6F] flex items-center gap-2">
                          <Trees className="w-4 h-4 text-[#376E6F]" />
                          Hombro Ambiental (E)
                        </span>
                        <span className={`font-mono font-bold text-base ${santanderState.E < 0.25 ? 'text-rose-400 animate-pulse' : 'text-white'}`}>
                          {santanderState.E.toFixed(2)} {santanderState.E < 0.25 && '⚠️ CRÍTICO'}
                        </span>
                      </div>
                      <input
                        type="range"
                        min="0.05"
                        max="1.0"
                        step="0.01"
                        value={santanderState.E}
                        onChange={e => handleShoulderChange('E', e.target.value)}
                        className="w-full accent-[#376E6F] cursor-pointer h-2 bg-black/40 rounded-lg"
                      />
                      <p className="text-[11px] text-slate-300">
                        Integridad ecosistémica, disponibilidad hídrica por cuenca, suelo vivo y clima.
                      </p>
                      {/* 4 Sub-componentes del Hombro Ambiental */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-white/10">
                        {[
                          { key: 'e1', code: 'E₁', label: 'Dosel Nativo' },
                          { key: 'e2', code: 'E₂', label: 'Agua Cuenca' },
                          { key: 'e3', code: 'E₃', label: 'Suelo SOC' },
                          { key: 'e4', code: 'E₄', label: 'Resil. Clima' }
                        ].map(item => (
                          <div key={item.key} className="p-2 rounded-xl bg-black/35 border border-white/10 space-y-1">
                            <div className="flex items-center justify-between text-[10px] font-mono">
                              <span className="text-emerald-300 font-bold">{item.code} {item.label}</span>
                              <strong className="text-white">{(customVariables[item.key] ?? 0.5).toFixed(2)}</strong>
                            </div>
                            <input
                              type="range"
                              min="0.05"
                              max="1.0"
                              step="0.02"
                              value={customVariables[item.key] || 0.5}
                              onChange={e => handleVariableChange(item.key, e.target.value)}
                              className="w-full accent-[#376E6F] cursor-pointer h-1 bg-black/50 rounded"
                            />
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Hombro Económico (K) con sus 4 Componentes */}
                    <div className={`p-4 rounded-2xl card-slate space-y-3 shadow-md transition-all ${
                      santanderState.K < 0.25 ? 'ring-2 ring-rose-500 bg-rose-950/70' : ''
                    }`}>
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-bold font-serif text-[#927660] flex items-center gap-2">
                          <Coins className="w-4 h-4 text-[#927660]" />
                          Hombro Económico (K)
                        </span>
                        <span className={`font-mono font-bold text-base ${santanderState.K < 0.25 ? 'text-rose-500 animate-pulse' : 'text-slate-900'}`}>
                          {santanderState.K.toFixed(2)} {santanderState.K < 0.25 && '⚠️ CRÍTICO'}
                        </span>
                      </div>
                      <input
                        type="range"
                        min="0.05"
                        max="1.0"
                        step="0.01"
                        value={santanderState.K}
                        onChange={e => handleShoulderChange('K', e.target.value)}
                        className="w-full accent-[#927660] cursor-pointer h-2 bg-slate-200 rounded-lg"
                      />
                      <p className="text-[11px] text-slate-600">
                        Diversificación productiva, autonomía comunal, equidad distributiva y balance biótico.
                      </p>
                      {/* 4 Sub-componentes del Hombro Económico */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-[#D4C9B8]">
                        {[
                          { key: 'k1', code: 'K₁', label: 'Diversific.' },
                          { key: 'k2', code: 'K₂', label: 'Autonomía' },
                          { key: 'k3', code: 'K₃', label: 'Equidad Gini' },
                          { key: 'k4', code: 'K₄', label: 'Bal. Biótico' }
                        ].map(item => (
                          <div key={item.key} className="p-2 rounded-xl bg-white/80 border border-[#D4C9B8] space-y-1">
                            <div className="flex items-center justify-between text-[10px] font-mono">
                              <span className="text-[#927660] font-bold">{item.code} {item.label}</span>
                              <strong className="text-slate-900">{(customVariables[item.key] ?? 0.5).toFixed(2)}</strong>
                            </div>
                            <input
                              type="range"
                              min="0.05"
                              max="1.0"
                              step="0.02"
                              value={customVariables[item.key] || 0.5}
                              onChange={e => handleVariableChange(item.key, e.target.value)}
                              className="w-full accent-[#927660] cursor-pointer h-1 bg-slate-200 rounded"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Modo Detallado: 12 Variables */
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {/* Social */}
                    <div className="space-y-2 p-3 rounded-2xl card-rose shadow-md text-xs">
                      <span className="block font-mono font-bold uppercase tracking-wider text-[#DA7B93] text-[10px]">
                        Hombro Social (S₁-S₄)
                      </span>
                      {['s1', 's2', 's3', 's4'].map(k => (
                        <div key={k} className="space-y-0.5">
                          <div className="flex justify-between text-[10px]">
                            <span className="text-slate-300 truncate">{VARIABLE_METADATA[k].name}</span>
                            <strong className="font-mono text-white">{customVariables[k]?.toFixed(2)}</strong>
                          </div>
                          <input
                            type="range"
                            min="0.05"
                            max="1.0"
                            step="0.02"
                            value={customVariables[k] || 0.5}
                            onChange={e => handleVariableChange(k, e.target.value)}
                            className="w-full accent-[#DA7B93] cursor-pointer h-1.5 bg-black/40 rounded"
                          />
                        </div>
                      ))}
                    </div>

                    {/* Ambiental */}
                    <div className="space-y-2 p-3 rounded-2xl card-teal shadow-md text-xs">
                      <span className="block font-mono font-bold uppercase tracking-wider text-[#376E6F] text-[10px]">
                        Hombro Ambiental (E₁-E₄)
                      </span>
                      {['e1', 'e2', 'e3', 'e4'].map(k => (
                        <div key={k} className="space-y-0.5">
                          <div className="flex justify-between text-[10px]">
                            <span className="text-slate-300 truncate">{VARIABLE_METADATA[k].name}</span>
                            <strong className="font-mono text-white">{customVariables[k]?.toFixed(2)}</strong>
                          </div>
                          <input
                            type="range"
                            min="0.05"
                            max="1.0"
                            step="0.02"
                            value={customVariables[k] || 0.5}
                            onChange={e => handleVariableChange(k, e.target.value)}
                            className="w-full accent-[#376E6F] cursor-pointer h-1.5 bg-black/40 rounded"
                          />
                        </div>
                      ))}
                    </div>

                    {/* Económico */}
                    <div className="space-y-2 p-3 rounded-2xl bg-[#FAF7F0] border border-[#D4C9B8] shadow-2xs text-xs">
                      <span className="block font-mono font-bold uppercase tracking-wider text-[#927660] text-[10px]">
                        Hombro Económico (K₁-K₄)
                      </span>
                      {['k1', 'k2', 'k3', 'k4'].map(k => (
                        <div key={k} className="space-y-0.5">
                          <div className="flex justify-between text-[10px]">
                            <span className="text-slate-600 truncate">{VARIABLE_METADATA[k].name}</span>
                            <strong className="font-mono text-slate-900">{customVariables[k]?.toFixed(2)}</strong>
                          </div>
                          <input
                            type="range"
                            min="0.05"
                            max="1.0"
                            step="0.02"
                            value={customVariables[k] || 0.5}
                            onChange={e => handleVariableChange(k, e.target.value)}
                            className="w-full accent-[#927660] cursor-pointer h-1.5 bg-slate-200 rounded"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Figura Geométrica Dinámica: Trípode de Hombros (Columna Derecha 5/12) */}
              <div className="lg:col-span-5">
                <ShouldersRadarTripod
                  S={santanderState.S}
                  E={santanderState.E}
                  K={santanderState.K}
                  H={santanderState.H}
                  hasCriticalShoulder={santanderState.hasCriticalShoulder}
                  criticalDetails={santanderState.criticalDetails}
                  onShoulderChange={handleShoulderChange}
                />
              </div>

            </div>

            {/* 1.2 Comparador Interactivo de la Ley de Liebig */}
            <div className="p-5 rounded-3xl bg-gradient-to-r from-[#201030] to-[#121c25] border border-white/15 shadow-xl">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-3">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#DA7B93] font-bold block">
                    Demostración Matemática: Falacia de Sustituibilidad
                  </span>
                  <h3 className="text-base font-serif font-bold text-white">
                    Ley del Mínimo de Liebig: Media Geométrica vs. Promedio Aritmético Neoclásico
                  </h3>
                </div>
                <div className="text-xs font-mono px-3 py-1.5 rounded-xl bg-black/50 border border-white/10 text-slate-200">
                  Ecuación: <strong className="text-[#DA7B93]">H = (S · E · K)<sup>1/3</sup></strong>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-center font-mono">
                <div className="p-3.5 rounded-xl bg-black/40 border border-emerald-500/30">
                  <span className="text-[10px] text-slate-400 block uppercase">HOMBROS (Liebig / Geométrica)</span>
                  <strong className="text-2xl text-emerald-400 block mt-1">{H_geom.toFixed(3)}</strong>
                  <span className="text-[10px] text-emerald-300/80">No compensatoria (Realidad biofísica)</span>
                </div>

                <div className="p-3.5 rounded-xl bg-black/40 border border-purple-500/30">
                  <span className="text-[10px] text-slate-400 block uppercase">Modelo Neoclásico (Aritmética)</span>
                  <strong className="text-2xl text-purple-300 block mt-1">{H_arit.toFixed(3)}</strong>
                  <span className="text-[10px] text-purple-300/80">Sustituible (Falsa solvencia monetaria)</span>
                </div>

                <div className="p-3.5 rounded-xl bg-black/40 border border-[#DA7B93]/30">
                  <span className="text-[10px] text-slate-400 block uppercase">Brecha de Autoengaño Económico</span>
                  <strong className="text-2xl text-[#DA7B93] block mt-1">
                    {liebigGap > 0 ? `+${liebigGap.toFixed(3)}` : liebigGap.toFixed(3)}
                  </strong>
                  <span className="text-[10px] text-slate-300">
                    {liebigGap > 0.15 
                      ? '⚠️ El dinero enmascara la destrucción del suelo o agua' 
                      : 'Equilibrio relativo entre los tres hombros'}
                  </span>
                </div>
              </div>
            </div>

            {/* 1.3 Desglose Anatómico Completo */}
            <ThreeShouldersBreakdown santanderState={santanderState} territory={syntheticTerritory} />
          </motion.div>
        )}

        {/* =======================================================================
            SUBPESTAÑA 2: EL TERRITORIO COMO CUERPO (CORPOREIDAD & ECOSISTEMA 3D)
            ======================================================================= */}
        {activeSubtab === 'cuerpo' && (
          <motion.div
            key="subtab_cuerpo"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="space-y-6"
          >
            <TerritoryBodyVisualizer santanderState={santanderState} territory={syntheticTerritory} />
          </motion.div>
        )}

        {/* =======================================================================
            SUBPESTAÑA 3: TENSIÓN SISTÉMICA (σ) & REOLOGÍA (VINCULADA A CURVA Y BALANZA)
            ======================================================================= */}
        {activeSubtab === 'tension' && (
          <motion.div
            key="subtab_tension"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="space-y-6"
          >
            {/* 2.1 Palancas de Carga (D) y Capacidad (H) frente a Balanza y Curva */}
            <div className="p-6 rounded-3xl card-slate border border-white/10 shadow-xl space-y-5">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-white/10">
                <div>
                  <div className="flex items-center gap-2">
                    <Scale className="w-5 h-5 text-purple-400" />
                    <h2 className="text-lg font-serif font-bold text-white tracking-wide">
                      Palancas Mecánicas: Ley de Cauchy Territorial (σ = D / H)
                    </h2>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5 font-mono">
                    Ajusta la Carga de Desarrollo (D) y la Resistencia (H) para mover la balanza y la curva reológica
                  </p>
                </div>

                <div className="flex items-center gap-2 text-xs font-mono px-3 py-1.5 rounded-xl bg-black/50 border border-white/10">
                  <span className="text-slate-400">Tensión Directa:</span>
                  <strong className={`text-sm ${
                    santanderState.sigma < 0.85 ? 'text-emerald-400' :
                    santanderState.sigma <= 1.00 ? 'text-amber-400' : 'text-rose-400'
                  }`}>
                    σ = {santanderState.sigma.toFixed(3)}
                  </strong>
                </div>
              </div>

              {/* Controles de Carga D1, D2, D3 + Control de Resistencia H */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs font-mono">
                
                {/* D1 */}
                <div className="p-3.5 rounded-2xl card-plum space-y-1.5 shadow-md">
                  <div className="flex justify-between">
                    <span className="text-slate-300">D₁: Extracción</span>
                    <strong className="text-rose-400 font-bold">{customPressures.d1.toFixed(2)}x</strong>
                  </div>
                  <input
                    type="range"
                    min="0.2"
                    max="2.5"
                    step="0.05"
                    value={customPressures.d1}
                    onChange={e => handlePressureChange('d1', e.target.value)}
                    className="w-full accent-rose-500 cursor-pointer h-1.5 bg-black/40 rounded"
                  />
                  <span className="text-[10px] text-slate-400 block truncate">Carga biótica y mineral</span>
                </div>

                {/* D2 */}
                <div className="p-3.5 rounded-2xl card-teal space-y-1.5 shadow-md">
                  <div className="flex justify-between">
                    <span className="text-slate-300">D₂: Demografía</span>
                    <strong className="text-[#376E6F] font-bold">{customPressures.d2.toFixed(2)}x</strong>
                  </div>
                  <input
                    type="range"
                    min="0.2"
                    max="2.0"
                    step="0.05"
                    value={customPressures.d2}
                    onChange={e => handlePressureChange('d2', e.target.value)}
                    className="w-full accent-[#376E6F] cursor-pointer h-1.5 bg-black/40 rounded"
                  />
                  <span className="text-[10px] text-slate-400 block truncate">Carga sobre infraestructura</span>
                </div>

                {/* D3 */}
                <div className="p-3.5 rounded-2xl bg-white/95 border border-[#D4C9B8] space-y-1.5 shadow-md">
                  <div className="flex justify-between">
                    <span className="text-slate-700 font-semibold">D₃: Dependencia</span>
                    <strong className="text-[#C86D51] font-bold">{customPressures.d3.toFixed(2)}x</strong>
                  </div>
                  <input
                    type="range"
                    min="0.2"
                    max="2.0"
                    step="0.05"
                    value={customPressures.d3}
                    onChange={e => handlePressureChange('d3', e.target.value)}
                    className="w-full accent-[#C86D51] cursor-pointer h-1.5 bg-slate-200 rounded"
                  />
                  <span className="text-[10px] text-slate-500 block truncate">Fuga exógena de plusvalía</span>
                </div>

                {/* Direct Control of H (Capability) */}
                <div className="p-3.5 rounded-2xl card-indigo space-y-1.5 shadow-md border border-white/15">
                  <div className="flex justify-between">
                    <span className="text-slate-200 font-bold">H: Resistencia Base</span>
                    <strong className="text-emerald-400 font-bold">{santanderState.H.toFixed(2)}</strong>
                  </div>
                  <input
                    type="range"
                    min="0.10"
                    max="1.0"
                    step="0.02"
                    value={santanderState.H}
                    onChange={e => handleDirectHAdjust(e.target.value)}
                    className="w-full accent-emerald-400 cursor-pointer h-1.5 bg-black/40 rounded"
                  />
                  <span className="text-[10px] text-slate-300 block truncate">Modula el soporte estructural</span>
                </div>

              </div>
            </div>

            {/* 2.2 Balanza Mecánica y Curva Reológica en Cascada Vertical */}
            <div className="space-y-6">
              {/* Balanza Mecánica con Inclinación Física y Fluidéz Orgánica */}
              <MechanicalBalance santanderState={santanderState} />
              
              {/* Curva de Esfuerzo-Deformación Conectada Directamente a sigma = D / H (Debajo de la Balanza e Interactiva) */}
              <StressStrainCurve 
                state={coupledMechanicsState} 
                territory={syntheticTerritory} 
                onStressChange={handleStressChange}
              />
            </div>

            {/* 2.3 Panel de Reología & Histéresis Territorial */}
            <div className="p-6 rounded-3xl card-slate border border-white/10 shadow-xl space-y-3">
              <div className="flex items-center gap-2 pb-2 border-b border-white/10">
                <TrendingUp className="w-4 h-4 text-teal-400" />
                <h3 className="font-serif font-bold text-white text-base">
                  Histéresis Reológica y la Memoria Física del Territorio
                </h3>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Cuando un territorio supera el <strong>límite de fluencia (σ &gt; 0.85)</strong>, el sistema abandona el régimen elástico reversible. 
                Ocurre <strong>deformación plástica permanente</strong>: compactación y erosión irrecuperable de la capa arable, salinización de acuíferos o quebre del tejido de cuidados vecinales. 
                Aunque se detenga la extracción a cero (D → 0), <strong>el territorio no vuelve a su estado original sin subsidios masivos de energía y tiempo</strong>.
              </p>
            </div>
          </motion.div>
        )}

        {/* =======================================================================
            SUBPESTAÑA 3: TASA SINTRÓPICA (Γ) & METABOLISMO BASAL (VINCULADA A DIAL Y BATERÍAS)
            ======================================================================= */}
        {activeSubtab === 'sintropia' && (
          <motion.div
            key="subtab_sintropia"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="space-y-6"
          >
            {/* 3.1 Palancas de Flujo Metabólico */}
            <div className="p-6 rounded-3xl card-slate border border-white/10 shadow-xl space-y-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-white/10">
                <div>
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-cyan-400" />
                    <h2 className="text-lg font-serif font-bold text-white tracking-wide">
                      Palancas del Ciclaje Sintrópico y Homeostasis Basal
                    </h2>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5 font-mono">
                    Modula los flujos de regeneración y perturbación climática para mover la aguja del velocímetro
                  </p>
                </div>

                <div className="flex items-center gap-2 text-xs font-mono px-3 py-1.5 rounded-xl bg-black/50 border border-white/10 text-slate-300">
                  <span>Velocidad Negentrópica:</span>
                  <strong className={santanderState.gamma >= 0 ? 'text-emerald-400' : 'text-rose-400'}>
                    Γ = {santanderState.gamma >= 0 ? `+${santanderState.gamma.toFixed(3)}` : santanderState.gamma.toFixed(3)}/año
                  </strong>
                </div>
              </div>

              {/* Sliders de Flujo Metabólico */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs font-mono">
                
                {/* Inversión Regenerativa */}
                <div className="p-3.5 rounded-2xl card-teal space-y-1.5 shadow-md">
                  <div className="flex justify-between">
                    <span className="text-slate-300">Siembra de Agua & Suelo:</span>
                    <strong className="text-emerald-400 font-bold">
                      +{(modifiers.regenerativeInvestment * 100).toFixed(0)}%
                    </strong>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="1.0"
                    step="0.05"
                    value={modifiers.regenerativeInvestment}
                    onChange={e => handleModifierChange('regenerativeInvestment', e.target.value)}
                    className="w-full accent-emerald-400 cursor-pointer h-1.5 bg-black/40 rounded"
                  />
                  <span className="text-[10px] text-slate-400 block truncate">Reforestación, zanjas de infiltración</span>
                </div>

                {/* Choque Climático */}
                <div className="p-3.5 rounded-2xl card-plum space-y-1.5 shadow-md">
                  <div className="flex justify-between">
                    <span className="text-slate-300">Choque Climático (Sequía/Incendio):</span>
                    <strong className="text-rose-400 font-bold">
                      {(modifiers.climateShock * 100).toFixed(0)}%
                    </strong>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="0.8"
                    step="0.05"
                    value={modifiers.climateShock}
                    onChange={e => handleModifierChange('climateShock', e.target.value)}
                    className="w-full accent-rose-500 cursor-pointer h-1.5 bg-black/40 rounded"
                  />
                  <span className="text-[10px] text-slate-400 block truncate">Disminuye caudales y fotosíntesis</span>
                </div>

                {/* Presión Extractiva Exógena */}
                <div className="p-3.5 rounded-2xl bg-[#FAF7F0] border border-[#D4C9B8] space-y-1.5 shadow-2xs sm:col-span-2 lg:col-span-1 text-slate-800">
                  <div className="flex justify-between">
                    <span className="text-slate-600">Intensidad de Cosecha Neta:</span>
                    <strong className="text-[#C86D51] font-bold">
                      {(customPressures.d1).toFixed(2)}x
                    </strong>
                  </div>
                  <input
                    type="range"
                    min="0.2"
                    max="2.5"
                    step="0.05"
                    value={customPressures.d1}
                    onChange={e => handlePressureChange('d1', e.target.value)}
                    className="w-full accent-[#C86D51] cursor-pointer h-1.5 bg-slate-200 rounded"
                  />
                  <span className="text-[10px] text-slate-500 block truncate">Tasa de vaciado de reservas</span>
                </div>

              </div>
            </div>

            {/* 3.2 Visualizadores Vinculados: Velocímetro Sintrópico con Aguja + Baterías de Recursos */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Velocímetro Dinámico SVG */}
              <SyntropyGauge
                gamma={santanderState.gamma}
                gammaStatus={santanderState.gammaStatus}
                gammaTitle={santanderState.gammaTitle}
                H={santanderState.H}
              />

              {/* Baterías de Recursos Basales */}
              <BasalResourceMeters territory={syntheticTerritory} state={coupledMechanicsState} />
            </div>
          </motion.div>
        )}

        {/* =======================================================================
            SUBPESTAÑA 4: SIMULADOR PROSPECTIVO (DINÁMICA TEMPORAL 12-60 MESES)
            ======================================================================= */}
        {activeSubtab === 'prospectiva' && (
          <motion.div
            key="subtab_prospectiva"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="space-y-6"
          >
            <ScenarioSimulator territory={syntheticTerritory} />
          </motion.div>
        )}

        {/* =======================================================================
            SUBPESTAÑA 5: SEMÁFORO OPERATIVO FÍSICO & MAPA DE CIUDADES (LÁMINA 21)
            ======================================================================= */}
        {activeSubtab === 'semaforo' && (
          <motion.div
            key="subtab_semaforo"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="space-y-6"
          >
            {/* 4.1 Fila Principal: Semáforo Físico Iluminado frente a la Cartografía Territorial */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              
              {/* SEMÁFORO BIOFÍSICO LUMINOSO (Columna Izquierda 4/12) */}
              <div className="lg:col-span-4 space-y-4">
                <PhysicalTrafficLight
                  trafficLight={activeCityData.state.trafficLight}
                  actionCode={activeCityData.state.actionCode}
                  actionTitle={activeCityData.state.trafficTitle}
                  sigma={activeCityData.state.sigma}
                  hasCriticalShoulder={activeCityData.state.hasCriticalShoulder}
                />

                {/* Simulador de Estrés Dinámico para la Ciudad Seleccionada */}
                <div className="p-4 rounded-3xl bg-white/95 border border-[#927660]/30 shadow-md space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-black flex items-center gap-1.5">
                      <Flame className="w-4 h-4 text-[#C86D51]" /> Test de Estrés (Δσ):
                    </span>
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded-lg font-mono font-bold text-xs ${
                        cityStressDelta > 0 
                          ? 'bg-[#FEECE8] text-[#C86D51]' 
                          : cityStressDelta < 0 
                            ? 'bg-[#E2F4F2] text-[#487075]' 
                            : 'bg-[#FAF7F0] text-black border border-[#DDD5C5]'
                      }`}>
                        {cityStressDelta > 0 ? `+${(cityStressDelta * 100).toFixed(0)}%` : `${(cityStressDelta * 100).toFixed(0)}%`}
                      </span>
                      {cityStressDelta !== 0 && (
                        <button
                          onClick={() => setCityStressDelta(0)}
                          title="Restablecer tensión nominal"
                          className="p-1 rounded-md text-zinc-500 hover:text-black hover:bg-black/5"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>

                  <input
                    type="range"
                    min="-0.4"
                    max="0.8"
                    step="0.05"
                    value={cityStressDelta}
                    onChange={(e) => setCityStressDelta(parseFloat(e.target.value))}
                    className="w-full accent-[#C86D51] cursor-pointer"
                  />

                  <div className="flex justify-between text-[10px] font-mono text-black font-semibold">
                    <span className="text-[#487075]">-40% Regeneración</span>
                    <span className="text-zinc-600">Nominal (0%)</span>
                    <span className="text-[#C86D51]">+80% Shock</span>
                  </div>
                </div>
              </div>

              {/* MAPA TERRITORIAL DE CIUDADES (Columna Derecha 8/12) */}
              <div className="lg:col-span-8">
                <TerritorialBenchmarkingMap
                  selectedCityId={selectedCityId}
                  onSelectCity={(cityId) => {
                    setSelectedCityId(cityId);
                    setCityStressDelta(0);
                  }}
                />
              </div>

            </div>

            {/* 4.2 Lista de Dictámenes y Protocolos Normativos para el Territorio Activo */}
            <div className="p-6 rounded-3xl card-slate border border-[#927660]/30 shadow-xl space-y-4 bg-white/95">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#D4C9B8]">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-xl bg-[#28475A] text-white shadow-xs">
                    <AlertOctagon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-serif font-extrabold text-black text-base sm:text-lg">
                      Dictámenes de Gobernanza Territorial & Salvaguarda Pre-Inversional para {activeCityData.name}
                    </h3>
                    <p className="text-xs text-black font-medium">
                      Protocolos normativos vinculantes según el régimen mecánico-metabólico activo
                    </p>
                  </div>
                </div>
                <span className="text-xs font-mono font-bold px-3 py-1 rounded-xl bg-[#FAF7F0] border border-[#DDD5C5] text-black">
                  {activeCityData.state.activeAlerts?.length || 1} protocolo(s) vinculante(s)
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {(activeCityData.state.activeAlerts || []).map(alert => (
                  <div 
                    key={alert.id}
                    className={`p-4 rounded-2xl border flex items-start gap-3.5 text-xs shadow-xs transition-all ${
                      alert.severity === 'critical'
                        ? 'bg-[#FEECE8] border-[#F4A79D] text-black'
                        : alert.severity === 'high'
                          ? 'bg-[#FFF9EE] border-[#E9D7A5] text-black'
                          : 'bg-[#E2F4F2] border-[#7DB2B2] text-black'
                    }`}
                  >
                    <span className="text-lg shrink-0 mt-0.5">{alert.signal}</span>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-black text-black uppercase text-[10px] tracking-wider px-2 py-0.5 rounded-lg bg-white/80 shadow-2xs">
                          {alert.condition}
                        </span>
                      </div>
                      <p className="font-sans text-xs text-black leading-relaxed font-semibold">
                        {alert.action}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* =======================================================================
            SUBPESTAÑA 6: ORGANISMO INTEGRADO (VISTA HOLÍSTICA SIN DUPLICIDAD DE RIG)
            ======================================================================= */}
        {activeSubtab === 'organismo' && (
          <motion.div
            key="subtab_organismo"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="space-y-6"
          >
            {/* 5.1 Avatar Bio-Digital Completo */}
            <OrganismVisualAvatar santanderState={santanderState} activePreset={activePreset} />

            {/* 5.2 Matriz de Diagnóstico Territorial Sintético (Síntesis de Todas las Capas) */}
            <div className="p-6 rounded-3xl card-slate border border-white/10 shadow-xl space-y-5">
              <div className="flex items-center gap-2 pb-3 border-b border-white/10">
                <Cpu className="w-5 h-5 text-teal-400" />
                <h3 className="font-serif font-bold text-white text-base">
                  Matriz Cibernética de Síntesis Territorial
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs font-mono">
                {/* 1. Hombros Base */}
                <div className="p-4 rounded-2xl bg-[#FAF7F0] border border-[#D4C9B8] space-y-1.5 shadow-2xs">
                  <span className="text-[10px] text-slate-500 uppercase block font-bold">Capa 1: Los 3 Hombros</span>
                  <div className="space-y-1 text-slate-700">
                    <div className="flex justify-between"><span>Social (S):</span> <b className="text-[#C86D51] font-bold">{santanderState.S.toFixed(2)}</b></div>
                    <div className="flex justify-between"><span>Ambiental (E):</span> <b className="text-[#487075] font-bold">{santanderState.E.toFixed(2)}</b></div>
                    <div className="flex justify-between"><span>Económico (K):</span> <b className="text-[#927660] font-bold">{santanderState.K.toFixed(2)}</b></div>
                  </div>
                </div>

                {/* 2. Capacidad e Índice */}
                <div className="p-4 rounded-2xl bg-[#FAF7F0] border border-[#D4C9B8] space-y-1.5 shadow-2xs">
                  <span className="text-[10px] text-slate-500 uppercase block font-bold">Capa 2: Capacidad & Carga</span>
                  <div className="space-y-1 text-slate-700">
                    <div className="flex justify-between"><span>Capacidad Portante (H):</span> <b className="text-emerald-700 font-bold">{santanderState.H.toFixed(3)}</b></div>
                    <div className="flex justify-between"><span>Presión Externa (D):</span> <b className="text-rose-700 font-bold">{santanderState.D.toFixed(3)}</b></div>
                    <div className="flex justify-between"><span>Margen de Reserva (H-D):</span> <b className={santanderState.H - santanderState.D >= 0 ? 'text-emerald-700 font-bold' : 'text-rose-700 font-bold'}>{(santanderState.H - santanderState.D).toFixed(2)}</b></div>
                  </div>
                </div>

                {/* 3. Tensión y Reología */}
                <div className="p-4 rounded-2xl bg-[#FAF7F0] border border-[#D4C9B8] space-y-1.5 shadow-2xs">
                  <span className="text-[10px] text-slate-500 uppercase block font-bold">Capa 3: Tensión & Seguridad</span>
                  <div className="space-y-1 text-slate-700">
                    <div className="flex justify-between"><span>Tensión Cauchy (σ):</span> <b className="text-[#28475A] font-bold">{santanderState.sigma.toFixed(3)}</b></div>
                    <div className="flex justify-between"><span>Factor Seguridad (FS):</span> <b className="text-[#487075] font-bold">{safetyFactor.toFixed(2)}x</b></div>
                    <div className="flex justify-between"><span>Régimen Elástico:</span> <b className="text-slate-900 font-bold">{coupledMechanicsState.regime.toUpperCase()}</b></div>
                  </div>
                </div>

                {/* 4. Ciclaje Sintrópico */}
                <div className="p-4 rounded-2xl bg-[#FAF7F0] border border-[#D4C9B8] space-y-1.5 shadow-2xs">
                  <span className="text-[10px] text-slate-500 uppercase block font-bold">Capa 4: Ciclaje Sintrópico</span>
                  <div className="space-y-1 text-slate-700">
                    <div className="flex justify-between"><span>Velocidad (Γ):</span> <b className={santanderState.gamma >= 0 ? 'text-emerald-700 font-bold' : 'text-rose-700 font-bold'}>{santanderState.gamma.toFixed(3)}/año</b></div>
                    <div className="flex justify-between"><span>Estado Negentrópico:</span> <b className="text-[#1B4332] font-bold">{santanderState.gammaStatus}</b></div>
                    <div className="flex justify-between"><span>Código Acción:</span> <b className="text-white">{santanderState.actionCode}</b></div>
                  </div>
                </div>
              </div>
            </div>

            {/* 5.3 Ficha Diagnóstica del Arquetipo Territorial Activo */}
            <div className="p-6 rounded-3xl card-slate border border-white/10 shadow-xl space-y-4">
              <div className="flex items-center gap-2 pb-3 border-b border-white/10">
                <Building2 className="w-5 h-5 text-[#DA7B93]" />
                <h3 className="font-serif font-bold text-white text-base">
                  Arquetipo Activo: {activePreset.name}
                </h3>
              </div>

              <p className="text-xs text-slate-200 leading-relaxed italic bg-black/40 p-4 rounded-2xl border border-white/10 font-serif">
                "{activePreset.description}"
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-300 pt-1">
                <div className="p-3.5 rounded-xl bg-black/30 border border-white/5 space-y-1">
                  <strong className="text-white font-serif block">Implicancia para la Planificación:</strong>
                  <p>
                    Este arquetipo ilustra la interacción no-lineal entre el metabolismo social y la base biofísica. 
                    Cualquier política que intente estimular la inversión sin verificar el factor de seguridad $FS &gt; 1.0$ acelera la entrada en régimen plástico irreversible.
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-black/30 border border-white/5 space-y-1">
                  <strong className="text-white font-serif block">Protocolo de Intervención Recomendado:</strong>
                  <p>
                    Reemplazar subsidios extractivos por bonos de regeneración de suelo y agua. Establecer gobernanza comunitaria de cuenca para blindar el Hombro Ambiental antes de permitir nueva actividad productiva.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}

      </AnimatePresence>

      {/* =======================================================================
          PUENTE HACIA LA PIEDRA ANGULAR: KIT AUDITA TU TERRITORIO
          ======================================================================= */}
      <div className="pt-6">
        <KitAuditaTuCuencaBanner
          isCustomActive={false}
          onSelectGeoModel={() => {
            if (onNavigateCustomAudit) onNavigateCustomAudit('kit_cuenca');
            else if (onNavigate) onNavigate('audit');
          }}
          onActivateCustom={(useAgriTwin) => {
            if (onNavigateCustomAudit) {
              onNavigateCustomAudit(useAgriTwin ? 'agritwin' : 'blank');
            } else if (onNavigate) {
              onNavigate('audit');
            }
          }}
        />
      </div>

    </motion.div>
  );
}
