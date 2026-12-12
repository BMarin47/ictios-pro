export type CertificationLevel = "provincial" | "interjurisdiccional" | "nacional" | "norma";

export interface Certification {
  id: string;
  entity: string;
  text: string;
  level: CertificationLevel;
  /** Aval destacado: los organismos que el propio sitio cita en «Avales oficiales». */
  featured?: boolean;
}

export const CERTIFICATION_GROUPS: { level: CertificationLevel; title: string; hint: string }[] = [
  { level: "interjurisdiccional", title: "Interjurisdiccionales", hint: "Autoridades de cuenca que abarcan más de una provincia" },
  { level: "nacional", title: "Nacionales", hint: "Organismos y entes de alcance nacional" },
  { level: "provincial", title: "Provinciales", hint: "Registros y ministerios provinciales" },
  { level: "norma", title: "Norma de gestión", hint: "Sistemas de gestión ambiental" },
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: "gobierno-mendoza",
    entity: "Gobierno de Mendoza",
    text: "Inscripta en el Registro de Consultores Ambientales del Ministerio de Ambiente y Obras Públicas del Gobierno de la Provincia de Mendoza.",
    level: "provincial",
  },
  {
    id: "gobierno-chubut",
    entity: "Gobierno del Chubut",
    text: "Inscripta en el Registro de Consultores Ambientales del Ministerio de Ambiente del Gobierno de la Provincia del Chubut.",
    level: "provincial",
  },
  {
    id: "dgi",
    entity: "DGI - Río Atuel",
    text: "Empresa considerada como «Sitio de Referencia» para el envío de muestras oficiales y estudios particulares referidos al ambiente acuático. Certificado expedido por el Departamento General de Irrigación – Subdelegación de Aguas del Río Atuel.",
    level: "provincial",
    featured: true,
  },
  {
    id: "iso-14001",
    entity: "Norma ISO 14001",
    // TODO(Ictios): el texto original cita «ISO 14001/96» (versión de 1996, ya
    // reemplazada). Confirmar si corresponde actualizar la referencia.
    text: "Posee conocimientos y aplicación certificada en «Sistemas de Gestión Ambiental» (ISO 14001/96).",
    level: "norma",
  },
  {
    id: "drnr",
    entity: "DRNR Mendoza",
    text: "Asesora ad-honorem de la Dirección de Recursos Naturales Renovables de la Provincia de Mendoza.",
    level: "provincial",
  },
  {
    id: "hinisa-hidisa",
    entity: "Centrales HINISA / HIDISA",
    text: "Empresa Certificada por la Jefatura de Fauna de la Dirección de Recursos Naturales Renovables, en los trabajos realizados para las Empresas Hidroeléctricas HINISA e HIDISA.",
    level: "provincial",
  },
  {
    id: "registro-chubut",
    entity: "Registro Chubut",
    text: "Laboratorio Analítico de Aguas y Suelos Asociado, inscripta en el Registro Provincial de Laboratorios de Servicios Analíticos de la Provincia del Chubut.",
    level: "provincial",
  },
  {
    id: "aic",
    entity: "AIC Río Negro / Limay / Neuquén",
    text: "Estudios Ambientales evaluados constantemente por la Autoridad Interjurisdiccional de Cuencas del Río Negro, Limay y Neuquén (AIC).",
    level: "interjurisdiccional",
    featured: true,
  },
  {
    id: "parques-nacionales",
    entity: "Parques Nacionales",
    text: "Estudios Ambientales evaluados por la Administración de Parques Nacionales (Parque Nacional Nahuel Huapi).",
    level: "nacional",
  },
  {
    id: "salta",
    entity: "Ministerio de Salta",
    text: "Estudios Ambientales evaluados constantemente por el Ministerio de Ambiente y Desarrollo Sustentable de la Provincia de Salta.",
    level: "provincial",
  },
  {
    id: "ministerio-mendoza",
    entity: "Ministerio de Mendoza",
    text: "Estudios Ambientales evaluados constantemente por el Ministerio de Ambiente y Obra Pública de la Provincia de Mendoza.",
    level: "provincial",
  },
  {
    id: "coirco",
    entity: "COIRCO Río Colorado",
    text: "Estudios de Ictiofauna evaluados por el COIRCO (Comité Interjurisdiccional del Río Colorado).",
    level: "interjurisdiccional",
    featured: true,
  },
  {
    id: "orsep",
    entity: "ORSEP Presas",
    text: "Estudios evaluados por ORSEP (Organismo Regional de Seguridad de Presas).",
    level: "nacional",
    featured: true,
  },
  {
    id: "enre",
    entity: "ENRE",
    text: "Estudios evaluados por el Ente Nacional de Regulación Eléctrica (ENRE).",
    level: "nacional",
    featured: true,
  },
  {
    id: "san-juan",
    entity: "Ministerio de San Juan",
    text: "Estudios evaluados por el Ministerio de Ambiente y de Obra Pública de la Provincia de San Juan.",
    level: "provincial",
  },
];

export const CERTIFICATIONS_CLOSING = {
  title: "Estándar de Calidad ISO 14001 y avales técnicos",
  text: "Capacidad de dictamen avalada por organismos fiscalizadores de seguridad de presas (ORSEP) y regulación eléctrica (ENRE).",
};
