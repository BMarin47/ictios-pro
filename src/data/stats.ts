export interface Stat {
  id: string;
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  description: string;
}

// Cifras y textos idénticos a los del sitio original (sin cambios).
export const STATS: Stat[] = [
  {
    id: "trayectoria",
    value: 25,
    suffix: "+",
    label: "Años de Trayectoria",
    description: "Experiencia ininterrumpida liderando estudios limnológicos y ambientales en Argentina.",
  },
  {
    id: "proyectos",
    value: 180,
    prefix: "+",
    label: "Proyectos y Campañas",
    description: "Evaluaciones de impacto, batimetrías y monitoreos en presas, ríos y cuencas mineras.",
  },
  {
    id: "equipos",
    value: 50,
    prefix: "+",
    label: "Equipos Especializados",
    description: "Flota naval propia, unidad móvil motorhome e instrumental multiparamétrico HANNA.",
  },
  {
    id: "avales",
    value: 15,
    suffix: "+",
    label: "Avales Oficiales",
    description: "Dictámenes evaluados por ORSEP, ENRE, AIC, COIRCO, DGI y ministerios provinciales.",
  },
  {
    id: "operatividad",
    value: 100,
    suffix: "%",
    label: "Operatividad en Campo",
    description:
      "Despliegue autónomo in situ en todo el territorio nacional con laboratorio móvil.",
  },
];
