export interface TeamMember {
  name: string;
  role: string;
  description: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Bruno Alejandro Marín",
    role: "Dirección general, ejecutiva y comercial",
    description: "Técnico Universitario en Acuicultura.",
  },
  {
    name: "Lilen Marín",
    role: "Dirección general, ejecutiva y comercial",
    description: "Licenciada en Gestión Ambiental.",
  },
  {
    name: "Claudia Patricia González",
    role: "Coordinadora de asuntos legales y habilitaciones",
    description: "Apoderada. A cargo de la base de datos de normas legales industriales y ambientales.",
  },
];

export const INTERDISCIPLINARY_ROLES: string[] = [
  "Especialistas en Medio Ambiente",
  "Licenciados en Gestión Ambiental",
  "Licenciados en Biodiversidad",
  "Licenciados en Biología",
  "Doctores en Química",
  "Licenciados en Química y Bioquímica",
  "Arquitectos",
  "Profesionales en Acuicultura",
  "Antropólogos",
  "Geólogos",
  "Agrimensores",
  "Topógrafos",
  "Ingenieros en varias especialidades",
];
