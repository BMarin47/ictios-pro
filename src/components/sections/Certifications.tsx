import { BadgeCheck, Star } from "lucide-react";
import {
  CERTIFICATIONS,
  CERTIFICATIONS_CLOSING,
  CERTIFICATION_GROUPS,
} from "@/data/certifications";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function Certifications() {
  return (
    <section id="antecedentes" aria-labelledby="antecedentes-title" className="section bg-white">
      <div className="page-container">
        <SectionHeader
          eyebrow="Validez y rigor institucional"
          title="Antecedentes y certificaciones"
          headingId="antecedentes-title"
          lead="Estudios y dictámenes evaluados continuamente por autoridades interjurisdiccionales, organismos reguladores y ministerios de cuenca en todo el país."
        />

        <div className="mt-12 space-y-12">
          {CERTIFICATION_GROUPS.map((group) => {
            const items = CERTIFICATIONS.filter((c) => c.level === group.level).sort(
              (a, b) => Number(!!b.featured) - Number(!!a.featured),
            );
            if (!items.length) return null;
            return (
              <div key={group.level} aria-labelledby={`grupo-${group.level}`}>
                <Reveal className="mb-5 flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-line pb-3">
                  <h3 id={`grupo-${group.level}`} className="font-display text-xl font-bold text-brand-900">
                    {group.title}{" "}
                    <span className="text-base font-semibold text-muted">({items.length})</span>
                  </h3>
                  <p className="text-[0.9375rem] text-muted">{group.hint}</p>
                </Reveal>

                <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((item) => (
                    <li
                      key={item.id}
                      className={
                        "card flex flex-col p-5 " +
                        (item.featured ? "border-aqua-600 bg-aqua-50/60 ring-1 ring-aqua-600/30" : "")
                      }
                    >
                      <div className="flex items-start justify-between gap-3">
                        <h4 className="font-display text-base font-bold uppercase leading-snug tracking-wide text-brand-900">
                          {item.entity}
                        </h4>
                        {item.featured && (
                          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-aqua-700 px-2.5 py-1 text-xs font-semibold text-white">
                            <Star className="h-3 w-3" aria-hidden="true" />
                            Aval clave
                          </span>
                        )}
                      </div>
                      <p className="mt-2 flex-1 text-[0.9375rem] leading-relaxed text-muted">{item.text}</p>
                      <p className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-ok">
                        <BadgeCheck className="h-4 w-4" aria-hidden="true" />
                        Registro oficial &middot; Verificado
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <Reveal className="on-dark mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl bg-brand-900 p-7 text-white sm:p-10 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <h3 className="font-display text-xl font-bold sm:text-2xl">{CERTIFICATIONS_CLOSING.title}</h3>
            <p className="mt-2 leading-relaxed text-brand-100">{CERTIFICATIONS_CLOSING.text}</p>
          </div>
          <a href="#contacto" className="btn btn-light shrink-0">
            Solicitar antecedentes
          </a>
        </Reveal>
      </div>
    </section>
  );
}
