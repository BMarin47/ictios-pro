import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFab } from "@/components/layout/WhatsAppFab";
import { Clients } from "@/components/sections/Clients";
import { Contact } from "@/components/sections/Contact";
import { SITE_URL } from "@/data/site";

export const metadata: Metadata = {
  title: "Nuestros clientes",
  description:
    "Clientes de Ictios: Pampa Energía, AES Argentina, Barrick, Arcor, Central Puerto, UNCUYO e Irrigación. Consultoría ambiental y estudios ictícolas auditados en todo el país.",
  alternates: { canonical: `${SITE_URL}/clientes` },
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
