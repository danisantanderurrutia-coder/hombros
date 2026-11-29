/**
 * Catálogo Georreferenciado Oficial de Modelos Geográficos, Macro-Cuencas, Costas y Territorios de Chile (DGA-MOP / SHOA / MMA / AgriTwin)
 * 
 * Fuentes y Autoría declarada:
 * - Geometría, Coordenadas y Delimitación: Dirección General de Aguas (DGA-MOP Chile), SHOA/SUBPESCA (Maritorio), MMA (Salar/Criósfera) y MINVU (Urbano).
 * - Índices Espectrales & Órbitas Sentinel-2: AgriTwin STAC Client (v4.5) / Element84 Earth Search / ESA Copernicus BOA.
 * - Validación Hidrológica y Ecosistémica: Benchmark Multi-sitio AgriTwin (NSE > 0.75 / NASA SEAC4RS).
 */

export const GEOGRAPHIC_MODELS = [
  {
    id: 'cuenca',
    name: 'Cuenca Hidrográfica & Valle',
    shortName: 'Cuenca Hidrográfica',
    badge: 'DGA-MOP · Hidrología Continental',
    description: 'Sistema cordillera-valle-acuífero regulado por escorrentía superficial, deshielo nival, embalses y recarga de napas para Comités APR y riego.',
    unitNoun: 'la cuenca',
    unitTitle: 'Cuenca',
    crossSectionTitle: 'CORTE ESQUEMÁTICO: CORDILLERA ➔ EMBALSE ➔ VALLE & ACUÍFERO',
    vecinalNodeType: 'Comités de Agua Potable Rural (APR)',
    anchorNodeLabel: 'Fundo Meniel (Predio Ancla Keyline)',
    defaultNodes: ['Bullileo', 'Retiro Centro', 'Copihue', 'Romeral', 'Villaseca'],
    variableContext: {
      e1: 'Cobertura de bosque nativo de cabecera y corredores ribereños',
      e2: 'Seguridad hídrica renovable de cuenca y recarga de acuífero (Falkenmark)',
      e3: 'Materia orgánica de suelo agrícola/forestal (SOM %)',
      e4: 'Resiliencia ante incendios de interfaz (WUI) y viento Puelche'
    },
    shocks: [
      { id: 'normal', label: 'Condición basal', style: 'bg-emerald-950 border-emerald-500 text-emerald-200', vars: null },
      { id: 'megadrought', label: 'Megasequía / Abatimiento de pozo (E₂ → 0.28)', style: 'bg-cyan-950 border-cyan-500 text-cyan-200', vars: { e2: 0.28 } },
      { id: 'puelche', label: 'Tormenta de fuego & Viento Puelche (E₄ → 0.32)', style: 'bg-rose-950 border-rose-500 text-rose-200', vars: { e4: 0.32, e1: 0.44 } }
    ],
    pacts: {
      keylineAPR: {
        title: 'Cosecha de Aguas & Tranque Keyline para Comités APR',
        desc: 'Infiltración en ladera para recargar pozos rurales (sube S₁ y E₂)',
        shortLabel: 'Pacto 1: Tranque Keyline'
      },
      firebreakDAO: {
        title: 'Faja Cortafuegos Agroforestal WUI de 45 m',
        desc: 'Rompe continuidad de monocultivo inflamable (sube E₄ y S₄)',
        shortLabel: 'Pacto 2: Cortafuegos WUI'
      },
      p2pEnergyRewild: {
        title: 'Bombeo Solar Cooperativo P2P & Corredor Biológico',
        desc: 'Autonomía energética para APRs y polinización (sube K₁ y K₄)',
        shortLabel: 'Pacto 3: Solar P2P & Corredor'
      }
    }
  },
  {
    id: 'costa_maritorio',
    name: 'Zona Costera, Maritorio & Humedales',
    shortName: 'Costa & Maritorio',
    badge: 'SHOA / SUBPESCA · Borde Costero',
    description: 'Interfaz tierra-océano: bahías, estuarios, humedales costeros, dunas, bosques de macroalgas (kelp), caletas artesanales y ECMPO.',
    unitNoun: 'el borde costero y maritorio',
    unitTitle: 'Borde Costero / Maritorio',
    crossSectionTitle: 'CORTE ESQUEMÁTICO: CUENCA LITORAL ➔ HUMEDAL / ESTUARIO ➔ PRADERA DE ALGAS & MARITORIO',
    vecinalNodeType: 'Caletas Artesanales, AMERBs & Comités Costeros',
    anchorNodeLabel: 'Santuario Estuarino & Caleta Ancla',
    defaultNodes: ['Caleta Norte', 'Humedal Estuario', 'AMERB Bentónica', 'Comité Litoral', 'Duna Protectora'],
    variableContext: {
      e1: 'Integridad de bosques de algas (Macrocystis/Lessonia), humedales y campo dunar',
      e2: 'Caudal ecológico estuarino, cuña salina y calidad de columna de agua marina',
      e3: 'Salud de sedimentos bentónicos (libre de anoxia, metales pesados o antibióticos)',
      e4: 'Resiliencia costera ante marejadas extremas, erosión litoral y eventos HAB (marea roja)'
    },
    shocks: [
      { id: 'normal', label: 'Condición basal', style: 'bg-emerald-950 border-emerald-500 text-emerald-200', vars: null },
      { id: 'megadrought', label: 'Floración Algal Nociva / Hipoxia Marina (E₂ → 0.25)', style: 'bg-cyan-950 border-cyan-500 text-cyan-200', vars: { e2: 0.25, e3: 0.30 } },
      { id: 'puelche', label: 'Marejada Extrema & Erosión Dunar (E₄ → 0.28)', style: 'bg-rose-950 border-rose-500 text-rose-200', vars: { e4: 0.28, e1: 0.40 } }
    ],
    pacts: {
      keylineAPR: {
        title: 'Protección de Humedal Costero & Recarga Dulce contra Intrusión Salina',
        desc: 'Frena la salinización de norias costeras y depura el estuario (sube S₁ y E₂)',
        shortLabel: 'Pacto 1: Humedal & Estuario'
      },
      firebreakDAO: {
        title: 'Zona de Amortiguación Dunar & Veda Extractiva en Praderas de Algas',
        desc: 'Disipa energía de marejadas y protege semilleros marinos (sube E₄ y S₄)',
        shortLabel: 'Pacto 2: Defensa Dunar & Kelp'
      },
      p2pEnergyRewild: {
        title: 'Acuicultura Regenerativa Multitrófica en AMERB & Cadena Fría Solar',
        desc: 'Valor agregado para pesca artesanal sin intermediarios (sube K₁ y K₄)',
        shortLabel: 'Pacto 3: AMERB Regenerativa'
      }
    }
  },
  {
    id: 'urbano_metropolitano',
    name: 'Ecosistema Urbano, Periurbano & Ciudad Esponja',
    shortName: 'Urbano & Periurbano',
    badge: 'MINVU / MMA · Metabolismo Urbano',
    description: 'Metabolismo de ciudades e interfaz urbano-rural: sellado de suelo, islas de calor, parques inundables, humedales urbanos, movilidad y huella Scope 3.',
    unitNoun: 'el ecosistema urbano-metropolitano',
    unitTitle: 'Territorio Urbano / Metropolitano',
    crossSectionTitle: 'CORTE ESQUEMÁTICO: PIEDEMONTE PERIURBANO ➔ CORREDOR VERDE ➔ CIUDAD ESPONJA & HUMEDAL URBANO',
    vecinalNodeType: 'Juntas de Vecinos, Ecobarrios & Cooperativas Urbanas',
    anchorNodeLabel: 'Parque Esponja & Humedal Urbano Central',
    defaultNodes: ['Ecobarrio Norte', 'Junta Vecinal Sur', 'Huerta Periurbana', 'Cooperativa Vivienda', 'Humedal Urbano'],
    variableContext: {
      e1: 'Cobertura de arbolado urbano, parques interconectados y humedales urbanos (m²/hab)',
      e2: 'Infiltración pluvial (SUDS / Ciudad Esponja) y autonomía de agua potable urbana',
      e3: 'Fracción de suelo permeable vivo vs. impermeabilización asfáltica y pasivos industriales',
      e4: 'Mitigación de Isla de Calor Urbana (°C) y concentración anual de PM2.5 (µg/m³)'
    },
    shocks: [
      { id: 'normal', label: 'Condición basal', style: 'bg-emerald-950 border-emerald-500 text-emerald-200', vars: null },
      { id: 'megadrought', label: 'Inundación por Sellado / Corte Hídrico (E₂ → 0.26)', style: 'bg-cyan-950 border-cyan-500 text-cyan-200', vars: { e2: 0.26 } },
      { id: 'puelche', label: 'Domo Térmico & Emergencia PM2.5 (E₄ → 0.24)', style: 'bg-rose-950 border-rose-500 text-rose-200', vars: { e4: 0.24, e3: 0.36 } }
    ],
    pacts: {
      keylineAPR: {
        title: 'Sistemas de Drenaje Urbano Sostenible (SUDS) & Parques Inundables',
        desc: 'Despavimentación selectiva para infiltrar aguas lluvia al acuífero (sube S₁ y E₂)',
        shortLabel: 'Pacto 1: Ciudad Esponja SUDS'
      },
      firebreakDAO: {
        title: 'Corredores Climáticos Arbolados & Cinturón Agroecológico Periurbano',
        desc: 'Reduce -3.5°C la isla de calor y frena la expansión inmobiliaria (sube E₄ y S₄)',
        shortLabel: 'Pacto 2: Corredor Bioclimático'
      },
      p2pEnergyRewild: {
        title: 'Techos Solares Comunitarios, Compostaje Barrial & Feria Directa',
        desc: 'Cierra ciclos de residuos orgánicos y abate deuda Scope 3 (sube K₁ y K₄)',
        shortLabel: 'Pacto 3: Energía & Compost Barrial'
      }
    }
  },
  {
    id: 'altiplano_salar',
    name: 'Cuenca Endorreica, Salar Altoandino & Criósfera',
    shortName: 'Salar & Criósfera Andina',
    badge: 'DGA / SERNAGEOMIN · Sistemas Altoandinos',
    description: 'Cuencas cerradas de alta montaña, salares, bofedales, vegas altoandinas y glaciares rocosos bajo presión de minería de salmueras (litio/cobre) y cambio climático.',
    unitNoun: 'la cuenca endorreica y salar altoandino',
    unitTitle: 'Salar / Cuenca Altoandina',
    crossSectionTitle: 'CORTE ESQUEMÁTICO: CRIÓSFERA & GLACIAR ➔ BOFEDAL ALTOANDINO ➔ INTERFAZ SALMUERA / NÚCLEO DEL SALAR',
    vecinalNodeType: 'Comunidades Indígenas, Ayllus & Custodios de Vegas',
    anchorNodeLabel: 'Bofedal Madre & Laguna de Flamencos',
    defaultNodes: ['Comunidad Ayllu Norte', 'Vega Altoandina', 'Bofedal Sur', 'Pastores Camélidos', 'Ojo de Agua Dulce'],
    variableContext: {
      e1: 'Integridad de vegas, bofedales altoandinos (peatlands) y hábitat de avifauna endémica',
      e2: 'Balance hidrogeológico dulce/salmuera y aporte basal de criósfera y glaciares',
      e3: 'Integridad biogeoquímica de costras salinas, turberas andinas y microbiomas extremófilos',
      e4: 'Estabilidad criosférica ante radiación extrema, albedo glacial y estrés evaporítico'
    },
    shocks: [
      { id: 'normal', label: 'Condición basal', style: 'bg-emerald-950 border-emerald-500 text-emerald-200', vars: null },
      { id: 'megadrought', label: 'Depresión de Napa Dulce por Bombeo de Salmuera (E₂ → 0.22)', style: 'bg-cyan-950 border-cyan-500 text-cyan-200', vars: { e2: 0.22, e1: 0.30 } },
      { id: 'puelche', label: 'Retroceso Criosférico & Desecación de Bofedal (E₄ → 0.28)', style: 'bg-rose-950 border-rose-500 text-rose-200', vars: { e4: 0.28, e3: 0.35 } }
    ],
    pacts: {
      keylineAPR: {
        title: 'Cosecha Ancestral de Agua (Qochas / Amunas) & Blindaje de Bofedales',
        desc: 'Mantiene la cuña hidráulica de agua dulce que sostiene las vegas (sube S₁ y E₂)',
        shortLabel: 'Pacto 1: Blindaje de Bofedales'
      },
      firebreakDAO: {
        title: 'Zonificación Intangible de Glaciares, Ojos de Agua y Sitios de Nidificación',
        desc: 'Monitoreo comunitario piezoeléctrico de niveles freáticos (sube E₄ y S₄)',
        shortLabel: 'Pacto 2: Intangibilidad Criosférica'
      },
      p2pEnergyRewild: {
        title: 'Ganadería Regenerativa de Camélidos, Quínoa & Turismo Científico Comunitario',
        desc: 'Autonomía económica local frente al enclave extractivo minero (sube K₁ y K₄)',
        shortLabel: 'Pacto 3: Bioeconomía Altoandina'
      }
    }
  },
  {
    id: 'archipielago_fiordo',
    name: 'Archipiélago, Mar Interior, Fiordos & Turberas',
    shortName: 'Archipiélago & Fiordos',
    badge: 'SUBPESCA / CONAF · Sistemas Insulares Australes',
    description: 'Sistemas insulares y canales patagónicos donde la recarga hídrica depende exclusivamente de turberas (pomponales) y bosque nativo, articulados con el mar interior.',
    unitNoun: 'el archipiélago y mar interior',
    unitTitle: 'Archipiélago / Fiordo',
    crossSectionTitle: 'CORTE ESQUEMÁTICO: TURBERA (POMPONAL) & BOSQUE SIEMPREVERDE ➔ ESTERO INSULAR ➔ CANAL & FIORDO INTERIOR',
    vecinalNodeType: 'APR Insulares, Comunidades Williche & Sindicatos de Mitilicultores/Algueros',
    anchorNodeLabel: 'Turbera de Cabecera & ECMPO Mar Interior',
    defaultNodes: ['APR Insular Norte', 'Comunidad Williche', 'Caleta Mitilicultores', 'Corrales de Pesca', 'Reserva Turbera'],
    variableContext: {
      e1: 'Integridad de turberas de Sphagnum (pomponales) y bosque siempreverde chilote/patagónico',
      e2: 'Retención hídrica pluvial insular (acuífero superficial sin deshielo cordillerano)',
      e3: 'Calidad de fondos de fiordos y canales (oxígeno disuelto y ausencia de eutrofización)',
      e4: 'Resiliencia ante floraciones algales nocivas (FAN), calentamiento marino y sequía estival'
    },
    shocks: [
      { id: 'normal', label: 'Condición basal', style: 'bg-emerald-950 border-emerald-500 text-emerald-200', vars: null },
      { id: 'megadrought', label: 'Extracción de Pompón & Sequía Estival Insular (E₂ → 0.24)', style: 'bg-cyan-950 border-cyan-500 text-cyan-200', vars: { e2: 0.24, e1: 0.32 } },
      { id: 'puelche', label: 'Anoxia de Fiordo & Marea Roja Severa (E₃ → 0.25, E₄ → 0.30)', style: 'bg-rose-950 border-rose-500 text-rose-200', vars: { e3: 0.25, e4: 0.30 } }
    ],
    pacts: {
      keylineAPR: {
        title: 'Moratoria a la Extracción de Turba (Sphagnum) & Restauración de Pomponales',
        desc: 'Preserva la esponja hídrica natural que abastece a los APR de la isla (sube S₁ y E₂)',
        shortLabel: 'Pacto 1: Santuario de Turberas'
      },
      firebreakDAO: {
        title: 'Gobernanza en ECMPO (Espacio Costero Marino de Pueblos Originarios)',
        desc: 'Control comunitario de carga orgánica en canales y fiordos (sube E₄ y S₄)',
        shortLabel: 'Pacto 2: Custodia ECMPO'
      },
      p2pEnergyRewild: {
        title: 'Mitilicultura de Baja Impactación, Papas Nativas SIPAM & Carpintería de Ribera',
        desc: 'Soberanía alimentaria insular y patrimonio biocultural (sube K₁ y K₄)',
        shortLabel: 'Pacto 3: Red SIPAM & Maritorio'
      }
    }
  }
];

export function getGeographicModelById(modelId) {
  return GEOGRAPHIC_MODELS.find(m => m.id === modelId) || GEOGRAPHIC_MODELS[0];
}

export const CHILE_DGA_CUENCAS = [
  // ──────────────────────────── ZONA NORTE ────────────────────────────
  {
    id: 'cuenca_elqui',
    nombre: 'Cuenca del Río Elqui',
    comunas: ['Vicuña', 'Paihuano', 'La Serena', 'Coquimbo'],
    region: 'Coquimbo (IV Región)',
    dga_code: '043',
    estacion_dga_ref: '04320001-2 (Río Elqui en Algarrobal)',
    coordinates: [-29.98, -70.58],
    bbox: [-70.85, -30.15, -70.30, -29.80],
    sentinel_tile: '19JCN',
    embalse_principal: 'Embalse Puclaro (200 hm³)',
    bioma: 'Valle transversal semiárido, pisqueras, uva de mesa y estrés hídrico extremo',
    poblacion_estimada: 480000,
    spectral_profile: {
      ndre: 0.38,
      mndwi: 0.28,
      soc_proxy: 0.42,
      nbr: 0.68,
      fwi_climatologico: 42
    },
    suggested_variables: {
      s1: 0.62, s2: 0.58, s3: 0.68, s4: 0.72,
      e1: 0.36, e2: 0.24, e3: 0.44, e4: 0.48,
      k1: 0.52, k2: 0.46, k3: 0.48, k4: 0.38
    },
    suggested_d1: 0.68,
    suggested_kappa: 0.26
  },
  {
    id: 'cuenca_limari',
    nombre: 'Cuenca del Río Limarí',
    comunas: ['Ovalle', 'Monte Patria', 'Combarbalá', 'Punitaqui', 'Río Hurtado'],
    region: 'Coquimbo (IV Región)',
    dga_code: '045',
    estacion_dga_ref: '04512001-6 (Río Hurtado en San Agustín)',
    coordinates: [-30.60, -71.20],
    bbox: [-71.50, -30.90, -70.90, -30.40],
    sentinel_tile: '19JCM',
    embalse_principal: 'Embalse La Paloma (750 hm³)',
    bioma: 'Secano interior semiárido, frutales bajo riego tecnificado y cabras criollas',
    poblacion_estimada: 175000,
    spectral_profile: {
      ndre: 0.34,
      mndwi: 0.22,
      soc_proxy: 0.38,
      nbr: 0.64,
      fwi_climatologico: 48
    },
    suggested_variables: {
      s1: 0.60, s2: 0.52, s3: 0.64, s4: 0.70,
      e1: 0.32, e2: 0.20, e3: 0.40, e4: 0.42,
      k1: 0.48, k2: 0.42, k3: 0.46, k4: 0.34
    },
    suggested_d1: 0.72,
    suggested_kappa: 0.24
  },
  {
    id: 'cuenca_choapa',
    nombre: 'Cuenca del Río Choapa',
    comunas: ['Illapel', 'Salamanca', 'Los Vilos', 'Canela'],
    region: 'Coquimbo (IV Región)',
    dga_code: '047',
    estacion_dga_ref: '04705001-5 (Río Choapa en Cuncumén)',
    coordinates: [-31.63, -71.16],
    bbox: [-71.40, -31.85, -70.95, -31.45],
    sentinel_tile: '19JBM',
    embalse_principal: 'Embalse Coronta (El Bato 25 hm³)',
    bioma: 'Valle minero-agrícola, pastoreo caprino y minería de cobre de cordillera',
    poblacion_estimada: 92000,
    spectral_profile: {
      ndre: 0.36,
      mndwi: 0.26,
      soc_proxy: 0.40,
      nbr: 0.66,
      fwi_climatologico: 45
    },
    suggested_variables: {
      s1: 0.58, s2: 0.54, s3: 0.62, s4: 0.66,
      e1: 0.34, e2: 0.22, e3: 0.42, e4: 0.45,
      k1: 0.44, k2: 0.40, k3: 0.42, k4: 0.36
    },
    suggested_d1: 0.74,
    suggested_kappa: 0.22
  },

  // ──────────────────────────── ZONA CENTRO ────────────────────────────
  {
    id: 'cuenca_petorca',
    nombre: 'Cuenca del Río Petorca y La Ligua',
    comunas: ['Petorca', 'Cabildo', 'La Ligua', 'Papudo', 'Zapallar'],
    region: 'Valparaíso (V Región)',
    dga_code: '053',
    estacion_dga_ref: '05301001-8 (Río Petorca en Hierro Viejo)',
    coordinates: [-32.25, -71.01],
    bbox: [-71.30, -32.45, -70.70, -32.10],
    sentinel_tile: '19HBD',
    embalse_principal: 'Sin embalse mayor de regulación (Agotamiento de napas)',
    bioma: 'Palto de ladera, monocultivo agroexportador intensivo y crisis hídrica de APR',
    poblacion_estimada: 78000,
    spectral_profile: {
      ndre: 0.42,
      mndwi: 0.18,
      soc_proxy: 0.45,
      nbr: 0.58,
      fwi_climatologico: 52
    },
    suggested_variables: {
      s1: 0.66, s2: 0.46, s3: 0.60, s4: 0.62,
      e1: 0.38, e2: 0.16, e3: 0.46, e4: 0.38,
      k1: 0.46, k2: 0.38, k3: 0.44, k4: 0.28
    },
    suggested_d1: 0.82,
    suggested_kappa: 0.20
  },
  {
    id: 'cuenca_aconcagua',
    nombre: 'Cuenca del Río Aconcagua',
    comunas: ['San Felipe', 'Los Andes', 'Quillota', 'La Calera', 'Limache', 'Concon', 'Catemu', 'Llay Llay'],
    region: 'Valparaíso (V Región)',
    dga_code: '054',
    estacion_dga_ref: '05410002-1 (Río Aconcagua en Chacabuquito)',
    coordinates: [-32.83, -70.60],
    bbox: [-71.10, -33.00, -70.40, -32.65],
    sentinel_tile: '19HBD',
    embalse_principal: 'Embalse Chacrillas (27 hm³)',
    bioma: 'Valle agroindustrial, fruticultura de carozo y uva, fundición Chagres y minería Andina',
    poblacion_estimada: 620000,
    spectral_profile: {
      ndre: 0.51,
      mndwi: 0.34,
      soc_proxy: 0.52,
      nbr: 0.60,
      fwi_climatologico: 46
    },
    suggested_variables: {
      s1: 0.54, s2: 0.52, s3: 0.62, s4: 0.64,
      e1: 0.44, e2: 0.26, e3: 0.50, e4: 0.44,
      k1: 0.58, k2: 0.48, k3: 0.46, k4: 0.40
    },
    suggested_d1: 0.70,
    suggested_kappa: 0.18
  },
  {
    id: 'cuenca_maipo',
    nombre: 'Cuenca del Río Maipo (Región Metropolitana)',
    comunas: ['Santiago', 'Puente Alto', 'San Bernardo', 'Melipilla', 'Pirque', 'Buin', 'Paine', 'Talagante', 'San José de Maipo'],
    region: 'Metropolitana (RM)',
    dga_code: '057',
    estacion_dga_ref: '05705001-2 (Río Maipo en El Manzano)',
    coordinates: [-33.67, -70.58],
    bbox: [-71.20, -33.90, -70.20, -33.40],
    sentinel_tile: '19HCD',
    embalse_principal: 'Embalse El Yeso (220 hm³)',
    bioma: 'Megápolis urbana central, piedemonte andino, viñedos del Maipo y presión de sellado',
    poblacion_estimada: 7200000,
    spectral_profile: {
      ndre: 0.48,
      mndwi: 0.41,
      soc_proxy: 0.56,
      nbr: 0.55,
      fwi_climatologico: 49
    },
    suggested_variables: {
      s1: 0.52, s2: 0.64, s3: 0.72, s4: 0.56,
      e1: 0.40, e2: 0.32, e3: 0.52, e4: 0.42,
      k1: 0.76, k2: 0.62, k3: 0.42, k4: 0.36
    },
    suggested_d1: 0.76,
    suggested_kappa: 0.22
  },
  {
    id: 'cuenca_rapel_cachapoal',
    nombre: 'Cuenca del Río Rapel (Cachapoal - Tinguiririca)',
    comunas: ['Rancagua', 'San Fernando', 'Rengo', 'Pichidegua', 'Las Cabras', 'Santa Cruz', 'Peumo'],
    region: 'O\'Higgins (VI Región)',
    dga_code: '060',
    estacion_dga_ref: '06015001-4 (Río Cachapoal en Puente Termas)',
    coordinates: [-34.25, -71.10],
    bbox: [-71.60, -34.60, -70.60, -33.95],
    sentinel_tile: '19HBD',
    embalse_principal: 'Lago Rapel (695 hm³)',
    bioma: 'Corazón agrícola del valle central, frutales mayores, viñedos de Colchagua y El Teniente',
    poblacion_estimada: 980000,
    spectral_profile: {
      ndre: 0.58,
      mndwi: 0.46,
      soc_proxy: 0.62,
      nbr: 0.59,
      fwi_climatologico: 44
    },
    suggested_variables: {
      s1: 0.64, s2: 0.58, s3: 0.66, s4: 0.70,
      e1: 0.50, e2: 0.42, e3: 0.58, e4: 0.48,
      k1: 0.66, k2: 0.54, k3: 0.50, k4: 0.46
    },
    suggested_d1: 0.62,
    suggested_kappa: 0.30
  },

  // ──────────────────────────── ZONA CENTRO-SUR (MAULE & BIOBÍO) ────────────────────────────
  {
    id: 'cuenca_mataquito',
    nombre: 'Cuenca del Río Mataquito',
    comunas: ['Curicó', 'Teno', 'Rauco', 'Sagrada Familia', 'Molina', 'Licantén', 'Hualañé', 'Curepto'],
    region: 'Maule (VII Región)',
    dga_code: '071',
    estacion_dga_ref: '07103001-9 (Río Mataquito en Licantén)',
    coordinates: [-35.00, -71.40],
    bbox: [-72.00, -35.30, -70.90, -34.80],
    sentinel_tile: '19HBD',
    embalse_principal: 'Sin gran embalse de cabecera (Régimen pluvio-nival libre)',
    bioma: 'Valle de Curicó, viñas patrimoniales, cerezos y celulosa Licancel en desembocadura',
    poblacion_estimada: 310000,
    spectral_profile: {
      ndre: 0.56,
      mndwi: 0.44,
      soc_proxy: 0.60,
      nbr: 0.58,
      fwi_climatologico: 41
    },
    suggested_variables: {
      s1: 0.68, s2: 0.56, s3: 0.64, s4: 0.74,
      e1: 0.52, e2: 0.40, e3: 0.58, e4: 0.50,
      k1: 0.62, k2: 0.50, k3: 0.52, k4: 0.48
    },
    suggested_d1: 0.56,
    suggested_kappa: 0.32
  },
  {
    id: 'cuenca_maule_longavi',
    nombre: 'Cuenca del Río Maule (Longaví - Bullileo - Retiro)',
    comunas: ['Talca', 'Linares', 'Longaví', 'Parral', 'Retiro', 'San Clemente', 'Colbún', 'Yerbas Buenas'],
    region: 'Maule (VII Región)',
    dga_code: '073',
    estacion_dga_ref: '07352001-3 (Río Longaví en Quiriquina / El Castillo)',
    coordinates: [-36.2115, -71.6050],
    bbox: [-71.6150, -36.2160, -71.5980, -36.2070],
    sentinel_tile: '18HYD',
    embalse_principal: 'Embalse Bullileo (110 hm³) + Laguna del Maule + Colbún',
    bioma: 'Transición agroecológica mediterránea, cerezos, arroz, avellanos, 5 APRs y Keyline',
    poblacion_estimada: 420000,
    spectral_profile: {
      ndre: 0.58,
      mndwi: 0.52,
      soc_proxy: 0.63,
      nbr: 0.65,
      fwi_climatologico: 38
    },
    suggested_variables: {
      s1: 0.72, s2: 0.58, s3: 0.64, s4: 0.76,
      e1: 0.54, e2: 0.50, e3: 0.61, e4: 0.58,
      k1: 0.58, k2: 0.46, k3: 0.54, k4: 0.62
    },
    suggested_d1: 0.44,
    suggested_kappa: 0.38,
    is_agritwin_anchor: true
  },
  {
    id: 'cuenca_itata',
    nombre: 'Cuenca del Río Itata',
    comunas: ['Chillán', 'San Carlos', 'Coelemu', 'Quirihue', 'Portezuelo', 'Trehuaco', 'Bulnes'],
    region: 'Ñuble (XVI Región)',
    dga_code: '081',
    estacion_dga_ref: '08110001-1 (Río Itata en Coelemu)',
    coordinates: [-36.60, -72.10],
    bbox: [-72.80, -36.90, -71.70, -36.30],
    sentinel_tile: '18HYE',
    embalse_principal: 'Embalse Coihueco + Proyecto La Punilla',
    bioma: 'Valle del Itata, viñas campesinas centenarias de secano y masivo monocultivo de pino',
    poblacion_estimada: 510000,
    spectral_profile: {
      ndre: 0.54,
      mndwi: 0.46,
      soc_proxy: 0.58,
      nbr: 0.52,
      fwi_climatologico: 46
    },
    suggested_variables: {
      s1: 0.70, s2: 0.54, s3: 0.62, s4: 0.72,
      e1: 0.48, e2: 0.44, e3: 0.54, e4: 0.46,
      k1: 0.54, k2: 0.44, k3: 0.50, k4: 0.44
    },
    suggested_d1: 0.52,
    suggested_kappa: 0.34
  },
  {
    id: 'cuenca_biobio',
    nombre: 'Cuenca del Río Biobío (Collipulli - Coihue)',
    comunas: ['Concepción', 'Los Ángeles', 'Collipulli', 'Mulchén', 'Nacimiento', 'Santa Bárbara', 'Alto Biobío'],
    region: 'Biobío / Araucanía (VIII y IX Región)',
    dga_code: '083',
    estacion_dga_ref: '08317001-4 (Río Biobío en Coihue)',
    coordinates: [-37.50, -72.60],
    bbox: [-73.10, -37.95, -71.80, -37.20],
    sentinel_tile: '18HYF',
    embalse_principal: 'Embalses Ralco (1.200 hm³) y Pangue',
    bioma: 'Cuenca hidroeléctrica y forestal mayor, plantaciones de pino/eucalipto y comunidades pehuenche',
    poblacion_estimada: 1250000,
    spectral_profile: {
      ndre: 0.62,
      mndwi: 0.58,
      soc_proxy: 0.66,
      nbr: 0.56,
      fwi_climatologico: 42
    },
    suggested_variables: {
      s1: 0.60, s2: 0.56, s3: 0.64, s4: 0.60,
      e1: 0.56, e2: 0.58, e3: 0.62, e4: 0.50,
      k1: 0.64, k2: 0.52, k3: 0.46, k4: 0.48
    },
    suggested_d1: 0.58,
    suggested_kappa: 0.32
  },

  // ──────────────────────────── ZONA SUR & LAGOS ────────────────────────────
  {
    id: 'cuenca_cautin_imperial',
    nombre: 'Cuenca del Río Imperial - Cautín',
    comunas: ['Temuco', 'Padre Las Casas', 'Nueva Imperial', 'Carahue', 'Lautaro', 'Galvarino'],
    region: 'Araucanía (IX Región)',
    dga_code: '091',
    estacion_dga_ref: '09115001-2 (Río Cautín en Almagro)',
    coordinates: [-38.74, -72.59],
    bbox: [-73.20, -38.95, -72.00, -38.40],
    sentinel_tile: '18GYC',
    embalse_principal: 'Régimen pluvial templado húmedo (Sin embalses artificiales mayores)',
    bioma: 'Bosque templado caducifolio, agricultura de cereales, mosaico forestal y comunidades mapuche',
    poblacion_estimada: 490000,
    spectral_profile: {
      ndre: 0.64,
      mndwi: 0.60,
      soc_proxy: 0.70,
      nbr: 0.62,
      fwi_climatologico: 35
    },
    suggested_variables: {
      s1: 0.66, s2: 0.54, s3: 0.68, s4: 0.58,
      e1: 0.60, e2: 0.62, e3: 0.68, e4: 0.56,
      k1: 0.56, k2: 0.46, k3: 0.48, k4: 0.54
    },
    suggested_d1: 0.48,
    suggested_kappa: 0.36
  },
  {
    id: 'cuenca_valdivia_cruces',
    nombre: 'Cuenca del Río Valdivia (Cruces - Calle-Calle)',
    comunas: ['Valdivia', 'Panguipulli', 'Mariquina', 'Los Lagos', 'Corral', 'Paillaco', 'Lanco'],
    region: 'Los Ríos (XIV Región)',
    dga_code: '101',
    estacion_dga_ref: '10110001-3 (Río Calle Calle en Valdivia)',
    coordinates: [-39.81, -73.24],
    bbox: [-73.50, -40.05, -72.40, -39.60],
    sentinel_tile: '18GYB',
    embalse_principal: 'Sistema Lacustre Natural Seven Lakes (Riis Riñihue, Panguipulli)',
    bioma: 'Selva Valdiviana húmeda, humedales protegidos, cisnes de cuello negro y acuicultura costera',
    poblacion_estimada: 290000,
    spectral_profile: {
      ndre: 0.72,
      mndwi: 0.74,
      soc_proxy: 0.78,
      nbr: 0.72,
      fwi_climatologico: 26
    },
    suggested_variables: {
      s1: 0.76, s2: 0.66, s3: 0.74, s4: 0.78,
      e1: 0.74, e2: 0.76, e3: 0.76, e4: 0.68,
      k1: 0.62, k2: 0.56, k3: 0.56, k4: 0.66
    },
    suggested_d1: 0.38,
    suggested_kappa: 0.42
  },
  {
    id: 'cuenca_llanquihue_maullin',
    nombre: 'Cuenca del Río Maullín y Lago Llanquihue',
    comunas: ['Puerto Montt', 'Puerto Varas', 'Frutillar', 'Llanquihue', 'Maullín', 'Fresia'],
    region: 'Los Lagos (X Región)',
    dga_code: '104',
    estacion_dga_ref: '10405001-7 (Río Maullín en Las Quemas)',
    coordinates: [-41.28, -73.00],
    bbox: [-73.60, -41.60, -72.50, -41.00],
    sentinel_tile: '18GYA',
    embalse_principal: 'Lago Llanquihue (Gran cuenca natural 860 km²)',
    bioma: 'Bosque laurifolio siempreverde, ganadería lechera de pradera y acuicultura salmonera',
    poblacion_estimada: 410000,
    spectral_profile: {
      ndre: 0.70,
      mndwi: 0.76,
      soc_proxy: 0.75,
      nbr: 0.74,
      fwi_climatologico: 24
    },
    suggested_variables: {
      s1: 0.74, s2: 0.64, s3: 0.70, s4: 0.80,
      e1: 0.72, e2: 0.78, e3: 0.74, e4: 0.70,
      k1: 0.68, k2: 0.58, k3: 0.54, k4: 0.60
    },
    suggested_d1: 0.42,
    suggested_kappa: 0.40,
    geoModel: 'cuenca'
  },

  // ──────────────────────────── MODELO: COSTA, MARITORIO & HUMEDALES ────────────────────────────
  {
    id: 'costa_chanco_pelluhue',
    geoModel: 'costa_maritorio',
    nombre: 'Borde Costero & Secano Litoral de Chanco - Pelluhue (Loanco)',
    comunas: ['Chanco', 'Pelluhue', 'Curanipe', 'Constitución'],
    region: 'Maule (VII Región)',
    dga_code: '074-C',
    estacion_dga_ref: 'SHOA-Maule / Humedal de Reloca & Caleta Loanco',
    coordinates: [-35.7333, -72.5333],
    bbox: [-72.65, -35.88, -72.38, -35.55],
    sentinel_tile: '18HYE',
    embalse_principal: 'Santuario Humedal de Reloca + Dunas de Chanco + Praderas de Cochayuyo',
    bioma: 'Interfaz secano costero, bosques de macroalgas (Durvillaea), caletas artesanales y presión forestal en cabeceras litorales',
    poblacion_estimada: 17500,
    spectral_profile: {
      ndre: 0.56,
      mndwi: 0.68,
      soc_proxy: 0.54,
      nbr: 0.58,
      fwi_climatologico: 39
    },
    suggested_variables: {
      s1: 0.74, s2: 0.52, s3: 0.66, s4: 0.78,
      e1: 0.52, e2: 0.48, e3: 0.56, e4: 0.54,
      k1: 0.48, k2: 0.36, k3: 0.62, k4: 0.52
    },
    suggested_d1: 0.52,
    suggested_kappa: 0.38
  },
  {
    id: 'costa_quintero_puchuncavi',
    geoModel: 'costa_maritorio',
    nombre: 'Bahía de Quintero - Puchuncaví & Humedal de Mantagua',
    comunas: ['Quintero', 'Puchuncaví', 'Ventanas', 'Concón'],
    region: 'Valparaíso (V Región)',
    dga_code: '055-C',
    estacion_dga_ref: 'SHOA-Quintero / Red Monitoreo Marino POAL & SINCA',
    coordinates: [-32.778, -71.522],
    bbox: [-71.58, -32.88, -71.42, -32.68],
    sentinel_tile: '19HBD',
    embalse_principal: 'Humedal Costero de Mantagua + Campo Dunar Ritoque + Bahía de Quintero',
    bioma: 'Bahía industrial-portuaria saturada (complejo termo-químico), caletas pesqueras en resistencia y sistema dunar-humedal amenazado',
    poblacion_estimada: 54000,
    spectral_profile: {
      ndre: 0.35,
      mndwi: 0.62,
      soc_proxy: 0.31,
      nbr: 0.44,
      fwi_climatologico: 46
    },
    suggested_variables: {
      s1: 0.64, s2: 0.38, s3: 0.58, s4: 0.42,
      e1: 0.28, e2: 0.30, e3: 0.22, e4: 0.20,
      k1: 0.30, k2: 0.34, s3_k: 0.40, k3: 0.42, k4: 0.24
    },
    suggested_d1: 0.88,
    suggested_kappa: 0.24
  },
  {
    id: 'costa_cahuil_pichilemu',
    geoModel: 'costa_maritorio',
    nombre: 'Estuario Nilahue, Salinas de Cáhuil & Borde Costero Cardenal Caro',
    comunas: ['Pichilemu', 'Cáhuil', 'Paredones', 'Bucalemu', 'Navidad'],
    region: "O'Higgins (VI Región)",
    dga_code: '061-C',
    estacion_dga_ref: 'Estación Estero Nilahue en Cáhuil (SHOA / DGA 06132001)',
    coordinates: [-34.48, -72.02],
    bbox: [-72.10, -34.65, -71.85, -34.30],
    sentinel_tile: '18HZF',
    embalse_principal: 'Laguna y Estuario de Cáhuil (Salinas Ancestrales) + Humedal Petrel',
    bioma: 'Estuario costero, oficio ancestral de salineros, algueras de cochayuyo/luche y alta presión de parcelación inmobiliaria costera',
    poblacion_estimada: 34000,
    spectral_profile: {
      ndre: 0.52,
      mndwi: 0.70,
      soc_proxy: 0.55,
      nbr: 0.60,
      fwi_climatologico: 41
    },
    suggested_variables: {
      s1: 0.72, s2: 0.56, s3: 0.70, s4: 0.76,
      e1: 0.56, e2: 0.52, e3: 0.58, e4: 0.54,
      k1: 0.58, k2: 0.48, k3: 0.54, k4: 0.56
    },
    suggested_d1: 0.54,
    suggested_kappa: 0.36
  },
  {
    id: 'costa_corral_kuriñanco',
    geoModel: 'costa_maritorio',
    nombre: 'Estuario del Río Valdivia, Bahía de Corral & Costa de Kuriñanco',
    comunas: ['Corral', 'Niebla', 'Valdivia Costa', 'Mariquina Litoral'],
    region: 'Los Ríos (XIV Región)',
    dga_code: '101-C',
    estacion_dga_ref: 'SHOA-Corral / Reserva Costera Valdiviana & AMERB Chaihuín',
    coordinates: [-39.86, -73.43],
    bbox: [-73.60, -40.05, -73.25, -39.70],
    sentinel_tile: '18GYB',
    embalse_principal: 'Estuario Guadalafquén (Corral-Niebla) + Bosque Olivillo Costero',
    bioma: 'Cordillera de la Costa valdiviana con alerzales costeros, recolección de loco en AMERBs y comunidades Lafkenche',
    poblacion_estimada: 28000,
    spectral_profile: {
      ndre: 0.74,
      mndwi: 0.78,
      soc_proxy: 0.76,
      nbr: 0.74,
      fwi_climatologico: 22
    },
    suggested_variables: {
      s1: 0.78, s2: 0.64, s3: 0.76, s4: 0.80,
      e1: 0.76, e2: 0.74, e3: 0.74, e4: 0.70,
      k1: 0.62, k2: 0.52, k3: 0.60, k4: 0.68
    },
    suggested_d1: 0.36,
    suggested_kappa: 0.44
  },

  // ──────────────────────────── MODELO: URBANO, PERIURBANO & CIUDAD ESPONJA ────────────────────────────
  {
    id: 'urbano_gran_concepcion',
    geoModel: 'urbano_metropolitano',
    nombre: 'Sistema Metropolitano Gran Concepción & Humedales Rocuant-Andalién-Los Batros',
    comunas: ['Concepción', 'Talcahuano', 'San Pedro de la Paz', 'Hualpén', 'Chiguayante', 'Penco'],
    region: 'Biobío (VIII Región)',
    dga_code: '083-U',
    estacion_dga_ref: 'Red Humedales Urbanos MMA Biobío / Estación Andalién',
    coordinates: [-36.827, -73.050],
    bbox: [-73.18, -36.95, -72.95, -36.70],
    sentinel_tile: '18HYF',
    embalse_principal: 'Marisma Rocuant-Andalién + Humedal Los Batros + Lagunas Urbanas de Concepción',
    bioma: 'Metrópolis anfibia construida sobre sistema de humedales y lagunas, amenazada por rellenos inmobiliarios, rutas viales e inundaciones invernales',
    poblacion_estimada: 1020000,
    spectral_profile: {
      ndre: 0.46,
      mndwi: 0.54,
      soc_proxy: 0.50,
      nbr: 0.52,
      fwi_climatologico: 38
    },
    suggested_variables: {
      s1: 0.66, s2: 0.62, s3: 0.72, s4: 0.60,
      e1: 0.46, e2: 0.50, e3: 0.44, e4: 0.48,
      k1: 0.68, k2: 0.58, k3: 0.48, k4: 0.42
    },
    suggested_d1: 0.66,
    suggested_kappa: 0.32
  },
  {
    id: 'urbano_santiago_piedemonte',
    geoModel: 'urbano_metropolitano',
    nombre: 'Metabolismo Urbano Gran Santiago, Piedemonte Andino & Humedal Batuco-Quilicura',
    comunas: ['Santiago', 'Maipú', 'La Florida', 'Peñalolén', 'Quilicura', 'Lampa', 'Renca', 'Pudahuel'],
    region: 'Metropolitana (RM)',
    dga_code: '057-U',
    estacion_dga_ref: 'Red SINCA RM / Parque Inundable Víctor Jara (Zanjón de la Aguada)',
    coordinates: [-33.4489, -70.6693],
    bbox: [-70.85, -33.65, -70.48, -33.32],
    sentinel_tile: '19HCD',
    embalse_principal: 'Acuífero Santiago Central + Parque Inundable Zanjón + Humedal de Batuco',
    bioma: 'Metrópolis de alta impermeabilización asfáltica, isla de calor estival (+4.5°C), desigualdad de arbolado urbano y presión sobre el piedemonte',
    poblacion_estimada: 6850000,
    spectral_profile: {
      ndre: 0.34,
      mndwi: 0.30,
      soc_proxy: 0.38,
      nbr: 0.48,
      fwi_climatologico: 50
    },
    suggested_variables: {
      s1: 0.52, s2: 0.64, s3: 0.74, s4: 0.52,
      e1: 0.34, e2: 0.32, e3: 0.36, e4: 0.34,
      k1: 0.78, k2: 0.66, k3: 0.40, k4: 0.32
    },
    suggested_d1: 0.78,
    suggested_kappa: 0.24
  },
  {
    id: 'urbano_valdivia_humedales',
    geoModel: 'urbano_metropolitano',
    nombre: 'Ciudad Esponja de Valdivia & Red de Humedales Urbanos (Angachilla - Catrico)',
    comunas: ['Valdivia Urbana', 'Las Ánimas', 'Angachilla', 'Miraflores'],
    region: 'Los Ríos (XIV Región)',
    dga_code: '101-U',
    estacion_dga_ref: 'Santuario Humedal Angachilla & Parque Urbano Catrico (Ciudad Ramsar)',
    coordinates: [-39.835, -73.235],
    bbox: [-73.30, -39.89, -73.18, -39.78],
    sentinel_tile: '18GYB',
    embalse_principal: 'Red de 815 ha de Humedales Urbanos Protegidos (Angachilla, Catrico, Krahmer)',
    bioma: 'Referente latinoamericano de Ciudad Humedal (Ramsar): amortiguación natural de inundaciones pluviales y gobernanza vecinal de humedales',
    poblacion_estimada: 178000,
    spectral_profile: {
      ndre: 0.68,
      mndwi: 0.74,
      soc_proxy: 0.72,
      nbr: 0.70,
      fwi_climatologico: 25
    },
    suggested_variables: {
      s1: 0.78, s2: 0.68, s3: 0.76, s4: 0.76,
      e1: 0.70, e2: 0.72, e3: 0.68, e4: 0.58,
      k1: 0.64, k2: 0.58, k3: 0.56, k4: 0.62
    },
    suggested_d1: 0.42,
    suggested_kappa: 0.44
  },

  // ──────────────────────────── MODELO: SALAR ALTOANDINO & CRIÓSFERA ────────────────────────────
  {
    id: 'salar_atacama_lickanantay',
    geoModel: 'altiplano_salar',
    nombre: 'Cuenca Endorreica del Salar de Atacama & Vegas Lickanantay',
    comunas: ['San Pedro de Atacama', 'Toconao', 'Socaire', 'Peine', 'Camar'],
    region: 'Antofagasta (II Región)',
    dga_code: '025-S',
    estacion_dga_ref: 'DGA-02500 / Río San Pedro en Cuchabrache & Lagunas Soncor/Quelana',
    coordinates: [-23.45, -68.25],
    bbox: [-68.60, -23.90, -67.85, -22.85],
    sentinel_tile: '19KFT',
    embalse_principal: 'Acuífero Dulce Marginal Oriental + Sistemas Lacustres Soncor y Aguas de Quelana',
    bioma: 'Cuenca evaporítica endorreica pre-andina, bofedales y algarrobales ancestrales bajo intensa extracción de salmueras de litio y turismo masivo',
    poblacion_estimada: 11500,
    spectral_profile: {
      ndre: 0.24,
      mndwi: 0.32,
      soc_proxy: 0.30,
      nbr: 0.72,
      fwi_climatologico: 44
    },
    suggested_variables: {
      s1: 0.72, s2: 0.50, s3: 0.70, s4: 0.64,
      e1: 0.38, e2: 0.22, e3: 0.40, e4: 0.36,
      k1: 0.34, k2: 0.42, k3: 0.44, k4: 0.26
    },
    suggested_d1: 0.86,
    suggested_kappa: 0.32
  },
  {
    id: 'salar_huasco_tarapaca',
    geoModel: 'altiplano_salar',
    nombre: 'Cuenca Altoandina del Salar del Huasco & Bofedales Aymara',
    comunas: ['Pica', 'Colchane', 'Cancosa', 'Pozo Almonte Alto'],
    region: 'Tarapacá (I Región)',
    dga_code: '010-S',
    estacion_dga_ref: 'DGA-01020 / Parque Nacional Salar del Huasco (Sitio Ramsar 3.800 msnm)',
    coordinates: [-20.28, -68.85],
    bbox: [-69.05, -20.45, -68.68, -20.10],
    sentinel_tile: '19KDA',
    embalse_principal: 'Acuífero Altiplánico Salar del Huasco + Bofedales de Cabecera',
    bioma: 'Humedal altoandino prístino, turberas de Oxychloe andina, pastoreo de alpacas/llamas y amenaza de abatimiento freático minero regional',
    poblacion_estimada: 6200,
    spectral_profile: {
      ndre: 0.38,
      mndwi: 0.48,
      soc_proxy: 0.52,
      nbr: 0.78,
      fwi_climatologico: 32
    },
    suggested_variables: {
      s1: 0.76, s2: 0.54, s3: 0.74, s4: 0.78,
      e1: 0.62, e2: 0.48, e3: 0.60, e4: 0.56,
      k1: 0.48, k2: 0.44, k3: 0.58, k4: 0.58
    },
    suggested_d1: 0.46,
    suggested_kappa: 0.38
  },

  // ──────────────────────────── MODELO: ARCHIPIÉLAGO, MAR INTERIOR & TURBERAS ────────────────────────────
  {
    id: 'archipielago_chiloe_mar_interior',
    geoModel: 'archipielago_fiordo',
    nombre: 'Archipiélago de Chiloé, Turberas de Pompón & Mar Interior (Ancud - Castro - Quellón)',
    comunas: ['Castro', 'Ancud', 'Quellón', 'Dalcahue', 'Chonchi', 'Quinchao', 'Lemuy', 'Quemchi'],
    region: 'Los Lagos (X Región)',
    dga_code: '109-A',
    estacion_dga_ref: 'DGA-Chiloé / Río Chepu en Butalcura & Turberas de Pumanzano',
    coordinates: [-42.48, -73.76],
    bbox: [-74.30, -43.20, -73.35, -41.80],
    sentinel_tile: '18GXT',
    embalse_principal: 'Manto de Turberas de Sphagnum (Pomponales) & Cuenca Lacustre Cucao-Huillinco',
    bioma: 'Archipiélago agrícola SIPAM sin cordillera nevada (100% dependiente de turberas y bosque nativo), mar interior con mitilicultura y salmonicultura',
    poblacion_estimada: 182000,
    spectral_profile: {
      ndre: 0.72,
      mndwi: 0.76,
      soc_proxy: 0.82,
      nbr: 0.74,
      fwi_climatologico: 22
    },
    suggested_variables: {
      s1: 0.78, s2: 0.56, s3: 0.76, s4: 0.78,
      e1: 0.64, e2: 0.50, e3: 0.76, e4: 0.62,
      k1: 0.54, k2: 0.46, k3: 0.58, k4: 0.52
    },
    suggested_d1: 0.58,
    suggested_kappa: 0.40
  },
  {
    id: 'archipielago_aysen_fiordos',
    geoModel: 'archipielago_fiordo',
    nombre: 'Fiordos de Aysén, Canal Puyuhuapi & Archipiélago de las Guaitecas (Melinka)',
    comunas: ['Puerto Aysén', 'Cisnes', 'Puyuhuapi', 'Guaitecas (Melinka)', 'Aguirre'],
    region: 'Aysén (XI Región)',
    dga_code: '111-A',
    estacion_dga_ref: 'SHOA-Chacabuco / Estación Río Aysén & ECMPO Islas Huichas',
    coordinates: [-45.40, -72.70],
    bbox: [-74.10, -45.80, -72.40, -43.85],
    sentinel_tile: '18GWR',
    embalse_principal: 'Campos de Hielo / Fiordo Aysén + Turberas Costeras Patagónicas',
    bioma: 'Canales y fiordos subantárticos, bosques siempreverdes de ciprés de las Guaitecas, ECMPOs Williche y presión acuícola en fiordos cerrados',
    poblacion_estimada: 36000,
    spectral_profile: {
      ndre: 0.76,
      mndwi: 0.82,
      soc_proxy: 0.84,
      nbr: 0.78,
      fwi_climatologico: 16
    },
    suggested_variables: {
      s1: 0.72, s2: 0.58, s3: 0.70, s4: 0.82,
      e1: 0.78, e2: 0.84, e3: 0.74, e4: 0.72,
      k1: 0.48, k2: 0.44, k3: 0.56, k4: 0.60
    },
    suggested_d1: 0.48,
    suggested_kappa: 0.38
  }
];

/**
 * Función de búsqueda rápida georreferenciada.
 * Coincide por nombre de territorio, comuna, región, código o modelo geográfico.
 */
export function searchChileCuencas(query, geoModelFilter = 'all') {
  const baseList = (!geoModelFilter || geoModelFilter === 'all')
    ? CHILE_DGA_CUENCAS
    : CHILE_DGA_CUENCAS.filter(c => (c.geoModel || 'cuenca') === geoModelFilter);

  if (!query || typeof query !== 'string' || query.trim().length === 0) {
    return baseList;
  }
  const q = query.toLowerCase().trim();
  return baseList.filter(c => {
    return (
      c.nombre.toLowerCase().includes(q) ||
      c.region.toLowerCase().includes(q) ||
      c.dga_code.toLowerCase().includes(q) ||
      c.comunas.some(com => com.toLowerCase().includes(q))
    );
  });
}
