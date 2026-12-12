export interface Service {
  id: string;
  title: string;
  category: string;
  description: string;
  details: string[];
  image: string;
  imageAlt: string;
}

// TODO(Ictios): en el sitio anterior las fotos estaban asignadas a otro servicio
// (p. ej. la ecosonda figuraba en Ictiología y el pez marcado en Batimetría).
// Se reasignaron a lo que ilustran; confirmar o revertir.
export const SERVICES: Service[] = [
  {
    id: "calidad-agua",
    title: "Estudios de calidad de agua y fauna acuática",
    category: "Química y limnología",
    description:
      "Monitoreos físico-químicos, limnológicos y relevamiento de fauna acuática para centrales hidroeléctricas, industrias y cuencas hídricas con instrumental certificado in situ.",
    details: [
      "Instrumental multiparamétrico HANNA de última generación",
      "Muestreos de profundidad con botellas Van Dörn y Meyer",
      "Evaluación continua de Oxígeno Disuelto, pH, Temperatura y Conductividad",
      "Transparencia óptica con disco de Secchi y turbidez",
    ],
    image: "/images/services/servicio2.jpg",
    imageAlt: "Análisis de una muestra de laboratorio bajo lupa estereoscópica",
  },
  {
    id: "impacto-ambiental",
    title: "Estudios de impacto ambiental y líneas de base",
    category: "Gestión y normativa",
    description:
      "Elaboración de Evaluaciones de Impacto Ambiental (EsIA), líneas de base ambiental, auditorías técnicas especializadas y planes de rescate de fauna bajo lineamientos ISO 14001.",
    details: [
      "Estudios de Impacto Ambiental (EsIA) para presas, minería e industrias",
      "Planes de Gestión Ambiental basados en lineamientos ISO 14001",
      "Monitoreos de vegetación acuática, flora y rescate de fauna silvestre",
      "Emisión de dictámenes técnicos y peritajes ante organismos de control",
    ],
    image: "/images/services/servicio1.jpg",
    imageAlt: "Dos integrantes del equipo en una lancha, con un instrumento topográfico, relevando un embalse",
  },
  {
    id: "ictiofauna",
    title: "Estudios ictícolas y relevamiento de peces",
    category: "Ictiología y biodiversidad",
    description:
      "Relevamiento de comunidades ícticas silvestres, dinámicas reproductivas, ictiología aplicada, censos poblacionales y programas de rescate de fauna y marcado científico en sistemas fluviales y lacustres.",
    details: [
      "Pesca eléctrica portátil de investigación SAMUS Mod. 725 MP",
      "Baterías de redes estandarizadas y muestreos de selectividad",
      "Seguimiento de madurez sexual, ictiómetros y lectura de escamas",
      "Pistolas marcadoras Floy Tag para estudios de desplazamiento y migración",
    ],
    image: "/images/services/servicio4.jpg",
    imageAlt: "Trucha con marca de seguimiento sostenida a flor de agua",
  },
  {
    id: "batimetria",
    title: "Estudios batimétricos e hidrografía",
    category: "Hidrografía y embalses",
    description:
      "Estudios de colmatación, curvas cota-volumen y relevamientos batimétricos de alta resolución con tecnología acústica y posicionamiento satelital de precisión para proyectos de alta complejidad.",
    details: [
      "Ecosondas de precisión hidrográfica Raytheon, Apelco y Garmin",
      "Relevamientos con georreferenciación GPS diferencial milimétrica",
      "Modelado de curvas de colmatación y capacidad de embalses",
      "Determinación de sedimentación y dinámica hidrodinámica",
    ],
    image: "/images/services/servicio3.jpg",
    imageAlt: "Ecosonda Garmin Fishfinder y GPS instalados en el tablero de una embarcación",
  },
];

/** Nómina completa de servicios (se muestra en el diálogo «Ver nómina completa»). */
export const SERVICES_ROSTER: string[] = [
  "Estudios de Colmatación, Volumétricos y Batimetrías en Ríos, Lagos y Embalses",
  "Monitoreos de Calidad de Agua en Ríos, Lagos y Embalses",
  "Monitoreos de Fauna Íctica en Ríos, Lagos y Embalses",
  "Monitoreos de Vectores de Enfermedades de Origen Hídrico",
  "Monitoreos de Vegetación Acuática en Ríos, Lagos y Embalses",
  "Estudios de Limnología en Ríos, Lagos y Embalses",
  "Campañas de Capturas de Reproductores Silvestres de Pejerrey, su desove, incubación y siembras",
  "Campañas de Incubación y Repoblamientos de Truchas Arco Iris",
  "Seguimiento de madurez sexual de peces de la fauna silvestre",
  "Estudios de flora y fauna terrestre",
  "Manejos integrales en Piscifactoría Intensiva de Truchas en Jaulas Flotantes",
  "Análisis de información y emisión de dictámenes sobre ecosistemas",
  "Desarrollo y coordinación o dirección de equipos profesionales de estudio o investigación en materia ambiental",
  "Planificación, organización, administración y/o evaluación de proyectos de gestión ambiental (auditorías ambientales, evaluaciones de impacto ambiental, otras)",
  "Modificación o creación de estrategias para optimizar la gestión de actividades de conservación, recuperación y mejoramiento de los recursos naturales",
];

/**
 * Opciones del selector del formulario de contacto.
 * Los cuatro primeros coinciden con los servicios publicados. «Piscicultura y
 * repoblación» NO es una de las cuatro tarjetas, pero sí figura en la nómina
 * completa (incubación y repoblamiento de truchas, piscifactoría en jaulas
 * flotantes y siembras de pejerrey), por eso se mantiene y se remite a la nómina.
 */
export const CONTACT_SERVICE_OPTIONS = [
  { value: "Estudios Batimétricos", label: "Estudios batimétricos e hidrografía" },
  { value: "Estudios de Calidad de Agua", label: "Estudios de calidad de agua y fauna acuática" },
  { value: "Estudios de Impacto Ambiental", label: "Estudios de impacto ambiental y líneas de base (EsIA)" },
  { value: "Estudios de Ictiofauna", label: "Estudios ictícolas y relevamiento de peces" },
  { value: "Piscicultura y Repoblación de Peces", label: "Piscicultura y repoblación de peces (ver nómina completa)" },
  { value: "Otro Requerimiento Especial", label: "Otro requerimiento especial" },
] as const;
