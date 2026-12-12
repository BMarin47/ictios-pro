export interface HeroSlide {
  image: string;
  alt: string;
  badge: string;
  title: string;
  subtitle: string;
}

/** Cada diapositiva une una fotografía con su mensaje (textos originales del sitio). */
export const HERO_SLIDES: HeroSlide[] = [
  {
    image: "/images/hero-1-motorhome.jpg",
    alt: "Motorhome blanco y embarcación semirrígida sobre su acoplado, junto a un embalse rodeado de montañas",
    badge: "Operatividad segura",
    title: "Nos reinventamos en pandemia",
    subtitle:
      "Contamos con unidad móvil motorhome totalmente equipada para no tener contacto durante las campañas laborales.",
  },
  {
    image: "/images/hero-2-equipo.jpg",
    alt: "Dos integrantes del equipo preparando una embarcación semirrígida sobre un embalse durante una campaña de campo",
    badge: "Rigor científico",
    title: "Equipo de Expertos",
    subtitle:
      "Profesionales interdisciplinarios comprometidos con la excelencia científica y la precisión en cada proyecto.",
  },
  {
    image: "/images/hero-3-bote-verde.jpg",
    alt: "Bote inflable verde con ecosonda, notebook y motor fuera de borda sobre un lago, con la cordillera nevada al fondo",
    badge: "Compromiso total",
    title: "Profesionalismo",
    subtitle:
      "Responsabilidad, transparencia y eficiencia al servicio de los ecosistemas acuáticos e industriales.",
  },
  {
    image: "/images/hero-4-atardecer.jpg",
    alt: "Motor fuera de borda con el nombre Ictios, sobre el agua al atardecer",
    badge: "Trayectoria comprobable",
    title: "Ictios S.A. Consultora Ambiental",
    subtitle:
      "Años de experiencia comprobable liderando monitoreos ambientales, limnología y batimetrías en Argentina.",
  },
];
