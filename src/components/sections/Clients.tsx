import { CLIENTS_LIST, FEATURED_CLIENT_LOGOS } from "@/data/clients";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { LogoMarquee } from "@/components/sections/LogoMarquee";

export function Clients({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  // Los subtítulos bajan un nivel respecto del título de la sección (sin saltar niveles).
  const Sub = headingLevel === "h1" ? "h2" : "h3";
  return (
    <section id="clientes" aria-labelledby="clientes-title" className="section">
      <div className="page-container">
        <SectionHeader
          eyebrow="Confianza corporativa y gubernamental"
          title="Algunos de nuestros clientes"
          headingId="clientes-title"
          as={headingLevel}
          lead="Los clientes son nuestra prioridad. Lo demostramos con la actitud de servicio, rigor analítico y compromiso técnico que caracteriza a todo el equipo de ICTIOS S.A."
        />

        <Reveal className="mt-12">
          <Sub className="mb-5 font-display text-lg font-bold text-brand-900">Clientes destacados</Sub>
          <LogoMarquee logos={FEATURED_CLIENT_LOGOS} />
        </Reveal>

        <Reveal className="mt-16">
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-line pb-4">
            <div>
              <Sub className="font-display text-xl font-bold text-brand-900">Listado completo de clientes</Sub>
              <p className="mt-1 text-muted">
                Nómina oficial de empresas energéticas, organismos públicos y consultoras.
              </p>
            </div>
            <p className="badge">{CLIENTS_LIST.length} clientes</p>
          </div>

          <ol className="mt-6 gap-x-10 md:columns-2 lg:columns-3">
            {CLIENTS_LIST.map((client, i) => (
              <li
                key={client}
                className="flex break-inside-avoid gap-3 border-b border-line py-3 text-[0.9375rem] leading-snug"
              >
                <span aria-hidden="true" className="w-7 shrink-0 font-display font-bold text-aqua-700">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>{client}</span>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal className="card mt-14 flex flex-col items-start justify-between gap-5 p-7 sm:p-9 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <Sub className="font-display text-xl font-bold text-brand-900">
              ¿Desea incorporar a su empresa a nuestra cartera de proyectos?
            </Sub>
            <p className="mt-2 leading-relaxed text-muted">
              Realizamos propuestas técnicas y presupuestarias a medida para monitoreos en ríos, lagos, embalses y
              evaluaciones de impacto ambiental en toda la República Argentina.
            </p>
          </div>
          <a href="#contacto" className="btn btn-primary shrink-0">
            Solicitar monitoreo técnico
          </a>
        </Reveal>
      </div>
    </section>
  );
}
