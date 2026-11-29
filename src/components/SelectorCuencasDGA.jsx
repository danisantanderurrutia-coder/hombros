import React, { useState, useMemo } from 'react';
import { 
  Search, 
  MapPin, 
  Compass, 
  Waves, 
  Satellite, 
  CheckCircle2, 
  ExternalLink, 
  Building2, 
  Sparkles,
  Info,
  Mountain,
  Anchor,
  Trees,
  Sun
} from 'lucide-react';
import { 
  CHILE_DGA_CUENCAS, 
  GEOGRAPHIC_MODELS, 
  getGeographicModelById, 
  searchChileCuencas 
} from '../data/chileCuencasDGA';

const MODEL_ICONS = {
  cuenca: Waves,
  costa_maritorio: Anchor,
  urbano_metropolitano: Building2,
  altiplano_salar: Sun,
  archipielago_fiordo: Trees
};

/**
 * SelectorCuencasDGA (Selector Georreferenciado Multitemático de Territorios y Modelos Geográficos)
 * 
 * Permite:
 * 1. Seleccionar el Modelo Geográfico (Cuenca Hidrográfica, Costa y Maritorio, Ecosistema Urbano/Periurbano,
 *    Salar Altoandino y Criósfera, o Archipiélago, Fiordos y Turberas).
 * 2. Buscar en tiempo real cualquier comuna o unidad territorial (ej. "Chanco", "Cáhuil", "Longaví", "Chiloé", "Atacama", "Concepción").
 * 3. Cargar instantáneamente reflectancias Sentinel-2 BOA (Tile ESA), estación de referencia y perfiles bioclimáticos.
 */
export default function SelectorCuencasDGA({
  selectedCuencaId,
  onSelectCuenca,
  selectedGeoModel = 'cuenca',
  onSelectGeoModel
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [filterByModel, setFilterByModel] = useState('all');

  const activeCuenca = useMemo(() => {
    return CHILE_DGA_CUENCAS.find(c => c.id === selectedCuencaId) || CHILE_DGA_CUENCAS.find(c => c.id === 'cuenca_maule_longavi');
  }, [selectedCuencaId]);

  const effectiveGeoModelId = selectedGeoModel || activeCuenca?.geoModel || 'cuenca';
  const activeGeoModel = useMemo(() => getGeographicModelById(effectiveGeoModelId), [effectiveGeoModelId]);

  const filteredCuencas = useMemo(() => {
    return searchChileCuencas(searchQuery, filterByModel);
  }, [searchQuery, filterByModel]);

  const handleChooseTerritory = (territorio) => {
    const modelId = territorio.geoModel || 'cuenca';
    if (onSelectGeoModel) {
      onSelectGeoModel(modelId);
    }
    onSelectCuenca(territorio);
    setIsOpen(false);
  };

  const handleChooseGeoModel = (modelId) => {
    if (onSelectGeoModel) {
      onSelectGeoModel(modelId);
    }
    setFilterByModel(modelId);
    // Si el territorio actual no pertenece a este modelo geográfico, cargar el primer territorio representativo del modelo elegido
    const currentModel = activeCuenca?.geoModel || 'cuenca';
    if (currentModel !== modelId) {
      const firstMatch = CHILE_DGA_CUENCAS.find(c => (c.geoModel || 'cuenca') === modelId);
      if (firstMatch && onSelectCuenca) {
        onSelectCuenca(firstMatch);
      }
    }
  };

  return (
    <div className="bg-gradient-to-br from-[#F4F8F8] via-[#FAF7F0] to-[#EFECE4] border border-[#7DB2B2]/60 rounded-2xl p-4 sm:p-5 shadow-md text-slate-800 font-sans space-y-4">
      {/* Cabecera del Selector con Declaración de Autoría */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-[#D4C9B8] gap-2">
        <div className="flex items-center gap-2">
          <Compass className="w-4 h-4 text-[#376E6F]" />
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#1B4332]">
            Selector de Modelo Geográfico & Catálogo Territorial Georreferenciado
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-[10px] font-mono text-slate-600">
          <span className="px-2.5 py-0.5 rounded-full bg-white/80 border border-[#D4C9B8] text-[#28475A] font-semibold">
            Fuentes: DGA-MOP · SHOA/SUBPESCA · MMA · Sentinel-2 STAC
          </span>
        </div>
      </div>

      {/* Selector de Modelo Geográfico (5 Tipologías Biofísicas) */}
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-mono uppercase tracking-wider text-[#28475A] font-bold">
            1. Elige el Modelo Geográfico de tu Territorio:
          </span>
          <button
            type="button"
            onClick={() => setFilterByModel(filterByModel === 'all' ? effectiveGeoModelId : 'all')}
            className="text-[10px] font-mono text-[#376E6F] hover:text-[#1B4332] font-bold underline"
          >
            {filterByModel === 'all' ? 'Filtrar lista por modelo activo' : `Mostrando solo: ${activeGeoModel.shortName} (ver todos)`}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
          {GEOGRAPHIC_MODELS.map((m) => {
            const Icon = MODEL_ICONS[m.id] || Compass;
            const isSelected = effectiveGeoModelId === m.id;
            const count = CHILE_DGA_CUENCAS.filter(c => (c.geoModel || 'cuenca') === m.id).length;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => handleChooseGeoModel(m.id)}
                className={`p-3 rounded-xl border text-left transition-all flex flex-col justify-between gap-1.5 ${
                  isSelected
                    ? 'bg-gradient-to-br from-[#1B4332] via-[#28475A] to-[#376E6F] border-[#1B4332] ring-2 ring-[#487075]/40 shadow-md text-white'
                    : 'bg-white/85 border-[#D4C9B8] hover:border-[#487075] hover:bg-white text-slate-700 shadow-sm'
                }`}
              >
                <div className="flex items-center justify-between gap-1.5">
                  <span className={`p-1.5 rounded-lg ${isSelected ? 'bg-white/20 text-amber-300' : 'bg-[#EDE8DC] text-[#376E6F]'}`}>
                    <Icon className="w-3.5 h-3.5" />
                  </span>
                  <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded border ${
                    isSelected ? 'bg-white/15 text-emerald-100 border-white/20' : 'bg-[#FAF7F0] text-slate-600 border-[#D4C9B8]'
                  }`}>
                    {count} casos
                  </span>
                </div>
                <div>
                  <div className={`text-xs font-serif font-bold leading-snug ${isSelected ? 'text-white' : 'text-slate-900'}`}>
                    {m.shortName}
                  </div>
                  <div className={`text-[10px] font-mono truncate mt-0.5 ${isSelected ? 'text-emerald-200' : 'text-[#487075]'}`}>
                    {m.badge}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Explicación contextual del Modelo Geográfico activo */}
        <div className="p-3.5 rounded-xl bg-white/85 border border-[#D4C9B8] text-xs space-y-2 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono font-bold text-[#1B4332] text-[11px]">
              Modelo Activo: {activeGeoModel.name}
            </span>
            <span className="text-[10px] font-mono text-[#28475A] bg-[#F4F8F8] px-2.5 py-0.5 rounded-full border border-[#7DB2B2]/60 font-semibold">
              Tejido Vecinal: {activeGeoModel.vecinalNodeType}
            </span>
          </div>
          <p className="text-[11px] text-slate-700 leading-relaxed">
            {activeGeoModel.description}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-1.5 pt-1 text-[10px] font-mono text-slate-700">
            <div className="bg-[#F4F8F8] px-2.5 py-1.5 rounded-lg border border-[#7DB2B2]/40">
              <strong className="text-[#1B4332]">E₁:</strong> {activeGeoModel.variableContext.e1}
            </div>
            <div className="bg-[#F2F6F9] px-2.5 py-1.5 rounded-lg border border-[#28475A]/25">
              <strong className="text-[#28475A]">E₂:</strong> {activeGeoModel.variableContext.e2}
            </div>
            <div className="bg-[#FCFBF7] px-2.5 py-1.5 rounded-lg border border-[#D4C9B8]">
              <strong className="text-[#927660]">E₃:</strong> {activeGeoModel.variableContext.e3}
            </div>
            <div className="bg-[#FBF4F0] px-2.5 py-1.5 rounded-lg border border-[#C86D51]/30">
              <strong className="text-[#C86D51]">E₄:</strong> {activeGeoModel.variableContext.e4}
            </div>
          </div>
        </div>
      </div>

      {/* Barra de Búsqueda de Comuna / Cuenca / Costa / Salar */}
      <div className="relative space-y-1.5">
        <span className="text-[11px] font-mono uppercase tracking-wider text-[#28475A] font-bold block">
          2. Selecciona o Busca tu Territorio / Comuna ({filteredCuencas.length} disponibles):
        </span>
        <div className="relative flex items-center">
          <Search className="w-4 h-4 text-[#487075] absolute left-3.5 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setIsOpen(true);
            }}
            onFocus={() => setIsOpen(true)}
            placeholder="Busca por comuna, costa, cuenca, salar o isla (ej. Chanco, Cáhuil, Longaví, Chiloé, Atacama, Concepción)..."
            className="w-full pl-10 pr-24 py-2.5 rounded-xl bg-white border border-[#7DB2B2] text-xs sm:text-sm font-mono text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#487075]/40 shadow-sm"
          />
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="absolute right-2 px-2.5 py-1 rounded-lg bg-[#376E6F] hover:bg-[#1B4332] text-white text-[10px] font-mono font-bold shadow-sm transition-all"
          >
            {isOpen ? 'Cerrar' : 'Ver lista'}
          </button>
        </div>

        {/* Dropdown de Resultados Filtrados */}
        {isOpen && (
          <div className="absolute top-full left-0 right-0 mt-2 z-50 bg-[#FCFBF7] border border-[#7DB2B2] rounded-xl max-h-72 overflow-y-auto shadow-2xl divide-y divide-[#D4C9B8]/60">
            {filteredCuencas.length === 0 ? (
              <div className="p-4 text-xs font-mono text-slate-600 text-center space-y-2">
                <div>No encontramos territorios para "{searchQuery}" en este filtro.</div>
                {filterByModel !== 'all' && (
                  <button
                    type="button"
                    onClick={() => setFilterByModel('all')}
                    className="px-3 py-1 rounded bg-[#376E6F] text-white text-[11px] font-bold"
                  >
                    Buscar en todos los modelos geográficos
                  </button>
                )}
              </div>
            ) : (
              filteredCuencas.map(cuenca => {
                const itemModel = getGeographicModelById(cuenca.geoModel || 'cuenca');
                return (
                  <div
                    key={cuenca.id}
                    onClick={() => handleChooseTerritory(cuenca)}
                    className={`p-3 cursor-pointer hover:bg-[#E8F1F1] transition-all flex items-start justify-between gap-3 ${
                      activeCuenca?.id === cuenca.id ? 'bg-[#E8F1F1] border-l-4 border-[#1B4332]' : ''
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <strong className="text-xs font-serif font-bold text-slate-900">{cuenca.nombre}</strong>
                        <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-[#C86D51]/15 text-[#9A4B1A] border border-[#C86D51]/30 font-semibold">
                          {itemModel.shortName}
                        </span>
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#28475A]/10 text-[#28475A] border border-[#28475A]/25">
                          Cód. {cuenca.dga_code}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-600 font-sans mt-0.5 flex flex-wrap gap-1">
                        <span>{cuenca.region} · </span>
                        <span className="text-slate-700 font-medium">Comunas: {cuenca.comunas.slice(0, 4).join(', ')}{cuenca.comunas.length > 4 ? '…' : ''}</span>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="text-[10px] font-mono text-[#1B4332] font-bold block">Tile {cuenca.sentinel_tile}</span>
                      <span className="text-[9px] font-mono text-slate-500">NDRE {cuenca.spectral_profile.ndre}</span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}
      </div>

      {/* Ficha Resumen del Territorio Seleccionado Activo */}
      {activeCuenca && (
        <div className="p-3.5 rounded-xl bg-white/90 border border-[#D4C9B8] grid grid-cols-1 md:grid-cols-12 gap-3 text-xs font-mono shadow-sm">
          <div className="md:col-span-7 space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#C86D51]" />
              <strong className="text-[#1B4332] font-serif font-bold text-sm">{activeCuenca.nombre}</strong>
              <span className="text-[10px] px-2 py-0.5 rounded bg-[#C86D51]/15 text-[#9A4B1A] border border-[#C86D51]/30 font-semibold">
                {activeGeoModel.shortName}
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-[#28475A]/10 text-[#28475A] border border-[#28475A]/25">
                Código {activeCuenca.dga_code}
              </span>
            </div>
            <p className="text-[11px] text-slate-700 font-sans">
              <strong className="text-slate-900">Bioma & Sistema Socio-Ecológico:</strong> {activeCuenca.bioma}
            </p>
            <div className="text-[10px] text-slate-600 flex flex-wrap gap-x-3 gap-y-1">
              <span>📍 Lat/Lng: {activeCuenca.coordinates[0]}, {activeCuenca.coordinates[1]}</span>
              <span>🌊 Estación Ref.: {activeCuenca.estacion_dga_ref}</span>
              <span>🏞️ Activo Hídrico/Ecosistémico: {activeCuenca.embalse_principal}</span>
            </div>
          </div>

          {/* Telemetría Satelital Sentinel-2 Estimada (AgriTwin) */}
          <div className="md:col-span-5 p-3 rounded-xl bg-[#F4F8F8] border border-[#7DB2B2]/60 space-y-2 text-slate-800">
            <div className="flex items-center justify-between text-[10px] text-slate-600 pb-1 border-b border-[#D4C9B8]/70">
              <span className="flex items-center gap-1 font-bold text-[#1B4332]">
                <Satellite className="w-3.5 h-3.5 text-[#376E6F]" /> Sentinel-2 BOA ({activeCuenca.sentinel_tile})
              </span>
              <span className="text-[#28475A] font-semibold">AgriTwin Calibrated</span>
            </div>
            <div className="grid grid-cols-4 gap-1.5 text-center">
              <div className="bg-white p-1.5 rounded-lg border border-[#D4C9B8]/80 shadow-sm">
                <div className="text-[9px] text-[#1B4332] font-bold">NDRE</div>
                <div className="text-xs font-extrabold text-slate-900">{activeCuenca.spectral_profile.ndre}</div>
              </div>
              <div className="bg-white p-1.5 rounded-lg border border-[#D4C9B8]/80 shadow-sm">
                <div className="text-[9px] text-[#28475A] font-bold">MNDWI</div>
                <div className="text-xs font-extrabold text-slate-900">{activeCuenca.spectral_profile.mndwi}</div>
              </div>
              <div className="bg-white p-1.5 rounded-lg border border-[#D4C9B8]/80 shadow-sm">
                <div className="text-[9px] text-[#927660] font-bold">SOC</div>
                <div className="text-xs font-extrabold text-slate-900">{activeCuenca.spectral_profile.soc_proxy}</div>
              </div>
              <div className="bg-white p-1.5 rounded-lg border border-[#D4C9B8]/80 shadow-sm">
                <div className="text-[9px] text-[#C86D51] font-bold">NBR</div>
                <div className="text-xs font-extrabold text-slate-900">{activeCuenca.spectral_profile.nbr}</div>
              </div>
            </div>
            <div className="text-[10px] text-slate-600 text-right font-medium">
              Población territorio: ~{activeCuenca.poblacion_estimada.toLocaleString('es-CL')} hab.
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
