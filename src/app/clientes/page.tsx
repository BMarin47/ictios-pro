import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFab } from "@/components/layout/WhatsAppFab";
import { Clients } from "@/components/sections/Clients";
import { Contact } from "@/components/sections/Contact";
import { SITE_URL } from "@/data/site";

const CLIENTS_TITLE = "Clientes y antecedentes de consultoría ambiental";
const CLIENTS_DESCRIPTION =
  "Empresas energéticas, organismos públicos y consultoras que confían en Ictios S.A.: Pampa Energía, AES Argentina, Barrick, Arcor, Central Puerto, UNCUYO e Irrigación, entre otros.";

export const metadata: Metadata = {
  title: CLIENTS_TITLE,
  description: CLIENTS_DESCRIPTION,
  alternates: { canonical: "/clientes" },
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: `${SITE_URL}/clientes`,
    siteName: "Ictios S.A. Consultora Ambiental",
    title: `${CLIENTS_TITLE} | Ictios S.A.`,
    description: CLIENTS_DESCRIPTION,
    images: [{ url: "/og", width: 1200, height: 630, alt: "Ictios S.A. Consultora Ambiental, San Rafael, Mendoza" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${CLIENTS_TITLE} | Ictios S.A.`,
    description: CLIENTS_DESCRIPTION,
    images: ["/og"],
  },
};

export default function ClientesPage() {
  return (
    <>
      <Navbar />
      <main id="contenido" className="pt-[var(--header-h)]">
        <div className="page-container pt-6">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-2 text-[0.9375rem] font-semibold text-brand-700 hover:text-aqua-700"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Volver a la portada principal
          </Link>
        </div>
        <Clients headingLevel="h1" />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
