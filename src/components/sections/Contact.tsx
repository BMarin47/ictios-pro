import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { CONTACT_INFO, WHATSAPP_URL } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ContactForm } from "@/components/sections/ContactForm";

export function Contact() {
  return (
    <section id="contacto" aria-labelledby="contacto-title" className="section on-dark bg-brand-900 text-white">
      <div className="page-container">
        <SectionHeader
          eyebrow="Atención directa y presupuestos"
          title="Contacto inmediato"
          headingId="contacto-title"
          lead="Comuníquese directamente con nuestro equipo directivo para coordinar campañas de campo, batimetrías o monitoreos ambientales en cualquier punto del país."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-10">
          <Reveal className="space-y-4 lg:col-span-5">
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="group flex items-center gap-4 rounded-xl border border-white/15 bg-white/5 p-5 transition-colors hover:bg-white/10"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-aqua-600/25 text-aqua-300">
                <Mail className="h-6 w-6" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm text-brand-100">Correo electrónico</span>
                <span className="block break-all font-semibold">{CONTACT_INFO.email}</span>
              </span>
              <ArrowUpRight className="h-5 w-5 shrink-0 text-brand-100 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </a>

            <div className="rounded-xl border border-white/15 bg-white/5 p-5">
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-aqua-600/25 text-aqua-300">
                  <Phone className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm text-brand-100">Teléfonos de campaña</p>
                  <p className="font-semibold">Líneas directas</p>
                </div>
              </div>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {CONTACT_INFO.phones.map((phone) => (
                  <li key={phone.tel}>
                    <a
                      href={`tel:${phone.tel}`}
                      className="flex min-h-12 items-center justify-center rounded-lg border border-white/20 px-3 font-semibold tabular-nums transition-colors hover:bg-white hover:text-brand-900"
                    >
                      {phone.display}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center gap-4 rounded-xl border border-white/15 bg-white/5 p-5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-aqua-600/25 text-aqua-300">
                <MapPin className="h-6 w-6" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm text-brand-100">Sede operativa principal</p>
                <p className="font-semibold">{CONTACT_INFO.location}</p>
                <p className="mt-0.5 text-[0.9375rem] text-brand-100">
                  Operatividad federal con unidad móvil para campañas en todo el país.
                </p>
              </div>
            </div>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-xl bg-white p-5 text-brand-900 transition-colors hover:bg-aqua-100"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-aqua-700 text-white">
                <MessageCircle className="h-6 w-6" aria-hidden="true" />
              </span>
              <span className="flex-1">
                <span className="block font-bold">Contacto inmediato por WhatsApp</span>
                <span className="block text-[0.9375rem] text-muted">Respuesta en horario de operaciones</span>
              </span>
              <ArrowUpRight className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span className="sr-only">(se abre en una pestaña nueva)</span>
            </a>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-7">
            <div className="rounded-2xl bg-white p-6 text-ink shadow-[var(--shadow-pop)] sm:p-9">
              <h3 className="mb-6 font-display text-2xl font-bold text-brand-900">Solicitar presupuesto</h3>
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
