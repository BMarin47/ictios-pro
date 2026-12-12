export const SITE_URL = "https://ictios-pro.vercel.app";

export const CONTACT_INFO = {
  company: "Ictios S.A. Consultora Ambiental",
  shortName: "Ictios S.A.",
  email: "ictios.sa@gmail.com",
  /** `display` es lo que ve la persona; `tel` es el valor del enlace tel: */
  phones: [
    { display: "+54 260 465-4299", tel: "+5492604654299" },
    // TODO(Ictios): confirmar si este número es celular. Si lo es, el enlace
    // debe llevar el 9 (+549260...), como el WhatsApp del primer teléfono.
    { display: "+54 260 465-4134", tel: "+542604654134" },
  ],
  location: "San Rafael, Mendoza, Argentina",
  locality: "San Rafael",
  region: "Mendoza",
  whatsappNumber: "5492604654299",
  whatsappMessage:
    "Hola, me comunico desde la web para solicitar presupuesto de consultoría ambiental",
  social: {
    facebook: "https://www.facebook.com/Ictios-SA-Consultora-Ambiental-1914314725528633/",
    instagram: "https://www.instagram.com/ictios.consultora/",
  },
} as const;

export const WHATSAPP_URL = `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(
  CONTACT_INFO.whatsappMessage,
)}`;

export interface NavItem {
  label: string;
  href: string;
  /** id de la sección a observar para marcar el estado activo */
  sectionId?: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Inicio", href: "/#hero", sectionId: "hero" },
  { label: "Números", href: "/#nuestros-numeros", sectionId: "nuestros-numeros" },
  { label: "Por qué elegirnos", href: "/#porque-elegirnos", sectionId: "porque-elegirnos" },
  { label: "Servicios", href: "/#servicios", sectionId: "servicios" },
  { label: "Equipo", href: "/#equipo", sectionId: "equipo" },
  { label: "Antecedentes", href: "/#antecedentes", sectionId: "antecedentes" },
  { label: "Clientes", href: "/clientes" },
];
