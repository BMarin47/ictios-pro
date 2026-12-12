import Image from "next/image";
import { Check } from "lucide-react";
import { SERVICES } from "@/data/services";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ServicesRosterDialog } from "@/components/sections/ServicesRosterDialog";

export function Services() {
  return (
    <section id="servicios" aria-labelledby="servicios-title" className="section bg-white">
      <div className="page-container">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            eyebrow="Capacidades especializadas"
            title="Servicios de consultoría ambiental"
            headingId="servicios-title"
          />
          <Reveal>
            <ServicesRosterDialog />
          </Reveal>
        </div>

        <ul className="mt-12 grid gap-6 lg:grid-cols-2">
          {SERVICES.map((service, i) => (
            <Reveal
              as="li"
              key={service.id}
              delay={(i % 2) * 90}
              className="card card-hover flex flex-col overflow-hidden sm:flex-row lg:flex-col"
            >
              <div className="relative aspect-[3/2] w-full shrink-0 bg-brand-50 sm:w-2/5 sm:min-h-[16rem] lg:w-full lg:min-h-0">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  sizes="(min-width: 1200px) 36rem, (min-width: 1024px) 45vw, (min-width: 640px) 40vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <span className="badge self-start">{service.category}</span>
                <h3 className="mt-3 font-display text-xl font-bold leading-snug text-brand-900">
                  {service.title}
                </h3>
                <p className="mt-2 leading-relaxed text-muted">{service.description}</p>
                <ul className="mt-4 space-y-2 border-t border-line pt-4">
                  {service.details.map((detail) => (
                    <li key={detail} className="flex gap-2.5 text-[0.9375rem] leading-snug">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-aqua-700" aria-hidden="true" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
