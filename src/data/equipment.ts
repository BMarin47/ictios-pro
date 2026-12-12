/**
 * Equipamiento de Ictios S.A.
 * TODO(Ictios): estos datos existían en el código pero no se publican en el
 * sitio actual (el componente DetailedEquipment no estaba montado). Se
 * conservan para no perder información; decidir si se muestran en una sección.
 */
export interface EquipmentCategory {
  id: string;
  name: string;
  icon: string;
  description: string;
  items: {
    name: string;
    modelOrSpec?: string;
    description: string;
    badge?: string;
  }[];
}

export const EQUIPMENT_CATEGORIES: EquipmentCategory[] = [
  {
    id: "movilidad",
    name: "Movilidad Terrestre & Campaña",
    icon: "Truck",
    description: "Flota adaptada para acceso a terrenos complejos y campañas prolongadas en aislamiento.",
    items: [
      {
        name: "Camioneta Toyota Hilux SRX",
        modelOrSpec: "Modelo 2017",
        description: "Doble cabina con tracción integral 4x4 equipada para transporte de instrumental de laboratorio y remolque pesado de embarcaciones.",
        badge: "Tracción 4x4",
      },
      {
        name: "Motorhome Citroën Jumper",
        modelOrSpec: "Modelo 2020",
        description: "Unidad adaptada y autónoma que permite efectuar campañas laborales completas en campo sin contacto externo ni dependencia hotelera.",
        badge: "Autonomía en Campo",
      },
      {
        name: "Cuatriciclo Can-Am Outlander",
        modelOrSpec: "570 cc - Modelo 2020",
        description: "Vehículo todo terreno para muestreos en costas inaccesibles, bancos de arena y orillas escarpadas.",
        badge: "Acceso Remoto",
      },
      {
        name: "Moto Enduro Beta",
        modelOrSpec: "350 cc - Modelo 2018",
        description: "Vehículo ágil para reconocimiento expedito de trazas fluviales y cursos de agua de montaña.",
        badge: "Reconocimiento",
      },
      {
        name: "Moto Enduro Yamaha",
        modelOrSpec: "450 cc - Modelo 2008",
        description: "Unidad complementaria de relevamiento rápido en cuencas de difícil penetración.",
        badge: "Apoyo Operativo",
      },
    ],
  },
  {
    id: "nautica",
    name: "Flota Náutica & Motores",
    icon: "Ship",
    description: "Embarcaciones matriculadas ante la Prefectura Naval Argentina y autoridades provinciales.",
    items: [
      {
        name: "Embarcación Casco Semi-Rígido (Lancha)",
        modelOrSpec: "Modelo 2017 / Motor 4T Mod. 2014",
        description: "Matriculada en Prefectura Naval Argentina. Diseñada para navegación en grandes embalses, hidrografía, arrastre de redes y batimetrías.",
        badge: "Prefectura Naval",
      },
      {
        name: "Embarcación Neumática 'HIFEI'",
        modelOrSpec: "Modelo 2015",
        description: "Matriculada en Dirección de Recursos Naturales Renovables de Mendoza. Versátil para ríos rápidos y accesos reducidos.",
        badge: "DRNR Mendoza",
      },
      {
        name: "Embarcación Neumática 'Alovec's'",
        modelOrSpec: "Modelo 2009",
        description: "Matriculada en Dirección de Recursos Naturales Renovables de Mendoza. Empleada para monitoreos limnológicos costeros.",
        badge: "DRNR Mendoza",
      },
      {
        name: "Embarcación Neumática 'BIM'",
        modelOrSpec: "Resolución PNA",
        description: "Bote de apoyo ágil no matriculable por disposición técnica de la Prefectura Naval Argentina.",
        badge: "Auxiliar",
      },
      {
        name: "3 Motores Fuera de Borda",
        modelOrSpec: "Potencias: 60 HP, 20 HP y 2 HP (4 Tiempos)",
        description: "Motores ecológicos de 4 tiempos de baja emisión sonora y nulo residuo de hidrocarburos en agua.",
        badge: "Bajas Emisiones",
      },
    ],
  },
  {
    id: "sistemas-icticos",
    name: "Acuicultura, Peces Vivos & Pesca",
    icon: "Fish",
    description: "Infraestructura especializada para captura selectiva, desove, transporte y marcaje de peces vivos.",
    items: [
      {
        name: "3 Equipos de Transporte de Peces Vivos",
        modelOrSpec: "Sistemas presurizados y refrigerados",
        description: "Dotados de refrigeración, recirculación constante de agua, inyección de oxígeno comprimido por microburbujas y monitoreo permanente de T° y OD.",
        badge: "Soporte Vital",
      },
      {
        name: "Equipo de Pesca Eléctrica Portátil SAMUS",
        modelOrSpec: "Mod. 725 MP",
        description: "Equipo científico homologado para captura selectiva sin mortandad de ejemplares en ríos y arroyos de baja conductividad.",
        badge: "Pesca Científica",
      },
      {
        name: "42 Baterías de Redes Agalleras y de Enmalle",
        modelOrSpec: "Diversas luces de malla normalizadas",
        description: "Baterías completas para muestreos poblacionales de ictiofauna de acuerdo a estándares limnológicos internacionales.",
        badge: "Muestreo Masivo",
      },
      {
        name: "Contador de Óvulos y Ovas Embrionadas",
        modelOrSpec: "Precisión óptica",
        description: "Dispositivo para evaluación de fecundidad, madurez gonadal y desove en truchas y pejerreyes.",
        badge: "Acuicultura",
      },
      {
        name: "Pistola Marcadora de Peces Vivos & Ictiómetros",
        modelOrSpec: "Marcación Floy Tag / Lectora de Escamas",
        description: "Kit para biometría, marcado y recaptura, con equipos completos de disección y análisis esclerocronológico.",
        badge: "Biometría",
      },
      {
        name: "Trampas Pasivas y Equipos Fly Cast",
        modelOrSpec: "Trampeos para arroyos y ríos",
        description: "Trampas pasivas para pequeños peces y peces mayores, 4 cañas fly cast, y 4 redes de mano Pole Net.",
        badge: "Selectividad",
      },
      {
        name: "Conservadoras Especiales de Clasificación",
        modelOrSpec: "1 unidad de 12 compartimentos + 8 conservadoras",
        description: "Conservadoras térmicas para clasificación sectorizada por estación, especie y arte de pesca.",
        badge: "Conservación",
      },
    ],
  },
  {
    id: "batimetria-limnologia",
    name: "Batimetría, Hidrografía & Muestreadores",
    icon: "Compass",
    description: "Sistemas acústicos y muestreadores de fondo y columna de agua.",
    items: [
      {
        name: "Ecosonda para Batimetrías Raytheon",
        modelOrSpec: "Grado Hidrográfico",
        description: "Ecosonda de alta fidelidad para cálculo volumétrico de embalses, perfiles de fondo y detección de colmatación.",
        badge: "Alta Precisión",
      },
      {
        name: "4 Ecosondas de Detección de Peces y Fondo",
        modelOrSpec: "1 Humminbird, 1 Apelco, 2 Garmin",
        description: "Ecosondas con transductores de doble haz para detección de cardúmenes, termoclinas y morfometría de cuenca.",
        badge: "Doble Haz",
      },
      {
        name: "3 Navegadores Satelitales GPS Garmin",
        modelOrSpec: "Receptores de alta sensibilidad",
        description: "Geoposicionamiento milimétrico para trazado de transectas batimétricas y puntos de control limnológico.",
        badge: "Navegación GPS",
      },
      {
        name: "Botellas Tomamuestras de Meyer & Van Dörn",
        modelOrSpec: "Columna de agua y profundidad",
        description: "Toma de muestras certificadas a profundidades estratificadas sin contaminación de capas intermedias.",
        badge: "Estratificación",
      },
      {
        name: "Dragas de Fondo: De Arrastre & Ekman-Birge",
        modelOrSpec: "Muestreo bentónico y sedimentos",
        description: "Extracción cuantitativa de sedimentos, sustratos finos y fauna bentónica en lechos de lagos y ríos.",
        badge: "Sedimentología",
      },
      {
        name: "Redes Limnológicas de Especialidad",
        modelOrSpec: "Surber Sampler, Schindler, Kick Net, Casting Net",
        description: "Bomba tomamuestras de agua y plancton con conjunto de redes micronadas para filtrado de fito y zooplancton.",
        badge: "Plancton & Bentos",
      },
      {
        name: "Disco de Secchi & Odómetros",
        modelOrSpec: "Óptica e hidrometría",
        description: "Medición estándar de transparencia de la columna de agua y odómetros acuáticos y terrestres.",
        badge: "Transparencia",
      },
    ],
  },
  {
    id: "laboratorio-analitico",
    name: "Laboratorio Analítico & Precisión",
    icon: "FlaskConical",
    description: "Instrumentación electrónica de campo y material analítico de vidrio certificado.",
    items: [
      {
        name: "Laboratorio Analítico Portátil de Campo",
        modelOrSpec: "Kits de reactivos y fotometría in situ",
        description: "Determinaciones inmediatas a pie de agua para variables sensibles que se degradan en el traslado.",
        badge: "In Situ",
      },
      {
        name: "Instrumental Multiparamétrico HANNA",
        modelOrSpec: "Oxímetros, Peachímetro, Conductímetro y Termómetro",
        description: "2 Oxímetros electrónicos HANNA, Peachímetro electrónico HANNA, Termómetro digital HANNA y Conductímetro electrónico HANNA.",
        badge: "Calibración Oficial",
      },
      {
        name: "Termistor de Profundidad",
        modelOrSpec: "Perfilador térmico",
        description: "Registro milimétrico de saltos térmicos, termoclinas e hipolimnion en lagos y presas.",
        badge: "Perfil Térmico",
      },
      {
        name: "5 Balanzas Electrónicas de Precisión",
        modelOrSpec: "Calibración digital",
        description: "Determinaciones biométricas y pesaje exacto de muestras a campo.",
        badge: "Precisión Digital",
      },
      {
        name: "Balanza Mecánica de Laboratorio al Miligramo",
        modelOrSpec: "Sensibilidad 0.001 g",
        description: "Pesaje analítico de alta precisión en gabinete y laboratorio de referencia.",
        badge: "Sensibilidad mg",
      },
      {
        name: "Lupas Estereoscópicas y Microscopios Ópticos",
        modelOrSpec: "Óptica de contraste",
        description: "Determinación taxonómica de plancton, bentos, análisis histológico y lectura de escamas.",
        badge: "Microscopía",
      },
      {
        name: "Material Completo de Vidrio de Laboratorio",
        modelOrSpec: "Borosilicato certificado",
        description: "Pipetas, probetas, tubos de ensayo, cajas Petri, matraces Erlenmeyer y frascos con tapón esmerilado.",
        badge: "Gabinete",
      },
    ],
  },
  {
    id: "seguridad-comunicacion",
    name: "Seguridad, Óptica & Telecomunicaciones",
    icon: "Radio",
    description: "Comunicaciones redundantes, equipos de seguridad acuática y relevamiento aerofotográfico.",
    items: [
      {
        name: "Salvavidas Inflables Automáticos y Manuales",
        modelOrSpec: "Aire comprimido CO2 homologados",
        description: "Elementos de protección náutica personal con boyas flúor y luces autosuficientes de señalización acuática.",
        badge: "Norma PNA",
      },
      {
        name: "Equipo de Fotografías Aéreas y Subacuáticas",
        modelOrSpec: "Drones & Cámaras submarinas",
        description: "Relevamientos visuales cenitales de cuencas, frentes de presas y registro subacuático de estructuras.",
        badge: "Visual Sub & Aéreo",
      },
      {
        name: "Binoculares y Monoculares Ópticos",
        modelOrSpec: "Lentes de alta luminosidad",
        description: "Observación de aves acuáticas, fauna ribereña y actividades antrópicas en espejos de agua.",
        badge: "Óptica",
      },
      {
        name: "Comunicaciones en Terreno: Handies y Celulares",
        modelOrSpec: "4 Handies VHF/UHF + 3 Teléfonos satelitales/móviles",
        description: "Canales de comunicación encriptados y directos entre embarcación, base en tierra y motorhome.",
        badge: "Comms Redundantes",
      },
      {
        name: "2 Estaciones Informáticas de Gabinete y 2 Notebooks",
        modelOrSpec: "Con escáner de alta resolución e impresoras",
        description: "Procesamiento in situ de datos de batimetría, cartografía SIG y emisión inmediata de informes de campaña.",
        badge: "Procesamiento SIG",
      },
      {
        name: "Equipamiento Personal de Alta Exigencia",
        modelOrSpec: "Waders, trajes de agua, indumentaria térmica y bolsas de dormir",
        description: "Protección contra hipotermia y climatología extrema en lagos cordilleranos y ríos patagónicos.",
        badge: "Clima Extremo",
      },
      {
        name: "Determinador Solar y Lunar & Logística Pesada",
        modelOrSpec: "Efemérides solilunares, lingas, cuerdas y contrapesos",
        description: "Planificación de muestreos según actividad circadiana y mareográfica; maniobras de fondeo y sujeción pesada.",
        badge: "Logística",
      },
    ],
  },
];
