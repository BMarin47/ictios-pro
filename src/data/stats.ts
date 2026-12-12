export interface Stat {
  id: string;
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  description: string;
}

// TODO(Ictios): confirmar que estas cifras estén vigentes. Son las que ya
// figuraban en el código del sitio; no se modificaron ni se agregaron otras.
export const STATS: Stat[] = [
  {
    id: "trayectoria",
    value: 25,
    suffix: "+",
    label: "Años de trayectoria",
    description: "Experiencia ininterrumpida liderando estudios limnológicos y ambientales en Argentina.",
  },
  {
    id: "proyectos",
    value: 180,
    prefix: "+",
    label: "Proyectos y campañas",
    description: "Evaluaciones de impacto, batimetrías y monitoreos en presas, ríos y cuencas mineras.",
  },
  {
    id: "equipos",
    value: 50,
    prefix: "+",
    label: "Equipos especializados",
    description: "Flota naval propia, unidad móvil motorhome e instrumental multiparamétrico HANNA.",
  },
  {
    id: "avales",
    value: 15,
    suffix: "+",
    label: "Avales oficiales",
    description: "Dictámenes evaluados por ORSEP, ENRE, AIC, COIRCO, DGI y ministerios provinciales.",
  },
  {
    id: "operatividad",
    value: 100,
    suffix: "%",
    label: "Operatividad en campo",
    description:
      "Capacidad de despliegue autónomo in situ en todo el territorio nacional, con laboratorio móvil.",
  },
];
