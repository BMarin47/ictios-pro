import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { CONTACT_INFO, SITE_URL } from "@/data/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const TITLE = "Ictios | Consultoría Ambiental y Estudios Ictícolas";
const DESCRIPTION =
  "Consultora ambiental de San Rafael, Mendoza, especializada en relevamiento de fauna acuática, estudios ictícolas, líneas de base, monitoreo de biodiversidad y batimetrías para proyectos de alta complejidad.";
const OG_IMAGE = "/images/hero-1-motorhome.jpg";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s | Ictios",
  },
  description: DESCRIPTION,
  keywords: [
    "consultoría ambiental",
    "estudios ictícolas",
    "ictiología",
    "relevamiento de peces",
    "fauna acuática",
    "impacto ambiental",
    "rescate de fauna",
    "monitoreo de biodiversidad",
    "líneas de base",
    "limnología",
    "estudios batimétricos",
    "San Rafael Mendoza",
    "ictios consultora ambiental",
  ],
  authors: [{ name: CONTACT_INFO.shortName }],
  creator: CONTACT_INFO.shortName,
  publisher: CONTACT_INFO.shortName,
  formatDetection: { email: false, address: false, telephone: false },
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: SITE_URL,
    siteName: "Ictios S.A. Consultora Ambiental",
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: OG_IMAGE,
        width: 1024,
        height: 424,
        alt: "Motorhome y embarcación de Ictios junto a un embalse",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: { canonical: SITE_URL },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b2a45",
};

/** Datos estructurados (schema.org). No incluye coordenadas ni datos no publicados. */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "ProfessionalService"],
  "@id": `${SITE_URL}/#organization`,
  name: CONTACT_INFO.company,
  legalName: "Ictios S.A.",
  url: SITE_URL,
  image: `${SITE_URL}${OG_IMAGE}`,
  description: DESCRIPTION,
  email: CONTACT_INFO.email,
  telephone: CONTACT_INFO.phones.map((p) => p.tel),
  address: {
    "@type": "PostalAddress",
    addressLocality: CONTACT_INFO.locality,
    addressRegion: CONTACT_INFO.region,
    addressCountry: "AR",
  },
  areaServed: { "@type": "Country", name: "Argentina" },
  sameAs: [CONTACT_INFO.social.facebook, CONTACT_INFO.social.instagram],
  knowsAbout: [
    "Consultoría ambiental",
    "Estudios ictícolas",
    "Relevamiento de fauna acuática",
    "Estudios de impacto ambiental",
    "Líneas de base ambiental",
    "Monitoreo de biodiversidad",
    "Limnología",
    "Estudios batimétricos",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="es-AR"
      className={`${inter.variable} ${jakarta.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Habilita las animaciones de entrada sólo si hay JavaScript: sin JS todo el contenido es visible. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('js');",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen antialiased">
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-3 focus:font-semibold focus:text-brand-900 focus:shadow-lg"
        >
          Saltar al contenido
        </a>
        {children}
      </body>
    </html>
  );
}
