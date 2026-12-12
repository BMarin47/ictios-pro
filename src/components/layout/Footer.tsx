import { ArrowUp, Waves } from "lucide-react";
import { CONTACT_INFO } from "@/data/site";

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
      <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.3 0-3.9 1.4-3.9 4v2.2H8v3h2.5V21h3z" />
    </svg>
  );
}
function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

const SEALS = ["Matrículas Provinciales & PNA", "Normas ISO 14001", "Sitio de Referencia DGI"];

export function Footer() {
  return (
    <footer className="on-dark bg-brand-950 text-white">
      <div className="page-container pb-24 pt-12 md:pb-20">
        <div className="flex flex-col justify-between gap-8 border-b border-white/15 pb-10 md:flex-row md:items-center">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/20">
              <Waves className="h-5 w-5 text-aqua-300" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-lg font-bold tracking-[0.14em]">ICTIOS S.A.</p>
              <p className="text-sm text-brand-100">Consultora Ambiental &bull; San Rafael, Mendoza</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={CONTACT_INFO.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/25 px-4 text-[0.9375rem] font-medium transition-colors hover:bg-white hover:text-brand-900"
            >
              <FacebookIcon /> Facebook
              <span className="sr-only">(se abre en una pestaña nueva)</span>
            </a>
            <a
              href={CONTACT_INFO.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/25 px-4 text-[0.9375rem] font-medium transition-colors hover:bg-white hover:text-brand-900"
            >
              <InstagramIcon /> Instagram
              <span className="sr-only">(se abre en una pestaña nueva)</span>
            </a>
            <a
              href="#"
              aria-label="Volver arriba"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 transition-colors hover:bg-white hover:text-brand-900"
            >
              <ArrowUp className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-5 pt-8 text-sm text-brand-100 md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} Ictios S.A. Consultora Ambiental. Todos los derechos reservados.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Matrículas y normas">
            {SEALS.map((seal) => (
              <li key={seal} className="font-medium text-white">
                {seal}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
