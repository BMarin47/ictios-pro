import { Award, CheckCircle2, ShieldCheck, Users2, type LucideIcon } from "lucide-react";

export interface Feature {
  id: string;
  title: string;
  description: string;
  highlight: string;
  icon: LucideIcon;
}

export const WHY_US_INTRO =
  "Somos una empresa con una extensa trayectoria y una vasta experiencia en estudios acuáticos, limnológicos y gestión ambiental.";

export const FEATURES: Feature[] = [
  {
    id: "equipo-pro",
    title: "Equipo de profesionales",
    description:
      "Contamos con un equipo interdisciplinario integrado por profesionales idóneos de primer nivel: biólogos, acuicultores, químicos, ingenieros, geólogos y especialistas ambientales que realizan sus tareas con máxima solvencia y rigor analítico.",
    highlight: "13+ especialidades científicas",
    icon: Users2,
  },
  {
    id: "confianza",
    title: "Confianza y trayectoria",
    description:
      "Nos respaldan años de trabajo ininterrumpido, seriedad y esmero en las cuencas y embalses más exigentes del territorio argentino.",
    highlight: "Auditado por entes nacionales",
    icon: ShieldCheck,
  },
  {
    id: "compromiso",
    title: "Compromiso firme",
    description:
      "Nuestra mayor obligación es que cada cliente cuente con dictámenes certeros, mediciones de altísima precisión y total conformidad con la normativa ambiental vigente.",
    highlight: "100% conformidad técnica",
    icon: Award,
  },
  {
    id: "referencia",
    title: "Sitio de referencia oficial",
    description:
      "Empresa considerada como «Sitio de Referencia» para el envío de muestras oficiales y estudios acuáticos según la Subdelegación de Aguas del Río Atuel (DGI) y registros ministeriales de Mendoza y Chubut.",
    highlight: "Certificación DGI y DRNR",
    icon: CheckCircle2,
  },
];
