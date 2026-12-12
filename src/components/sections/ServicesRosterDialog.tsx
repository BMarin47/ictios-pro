"use client";

import { useRef } from "react";
import { CheckCircle2, Layers, X } from "lucide-react";
import { SERVICES_ROSTER } from "@/data/services";

export function ServicesRosterDialog() {
  const ref = useRef<HTMLDialogElement>(null);

  const open = () => {
    document.body.style.overflow = "hidden";
    ref.current?.showModal();
  };
  const close = () => ref.current?.close();

  return (
    <>
      <button type="button" onClick={open} className="btn btn-secondary shrink-0">
        <Layers className="h-4 w-4" aria-hidden="true" />
        Ver nómina completa ({SERVICES_ROSTER.length} servicios)
      </button>

      <dialog
        ref={ref}
        aria-labelledby="nomina-title"
        onClose={() => {
          document.body.style.overflow = "";
        }}
        onClick={(e) => {
          // clic sobre el fondo (backdrop) cierra el diálogo
          if (e.target === ref.current) close();
        }}
        className="m-auto max-h-[88dvh] w-[min(56rem,calc(100%-1.5rem))] overflow-hidden rounded-2xl border border-line bg-white p-0 text-ink shadow-[var(--shadow-pop)] backdrop:bg-brand-950/70 backdrop:backdrop-blur-sm"
      >
        <div className="flex max-h-[88dvh] flex-col">
          <div className="flex items-start justify-between gap-4 border-b border-line p-5 sm:p-7">
            <div>
              <h3 id="nomina-title" className="font-display text-xl font-bold text-brand-900 sm:text-2xl">
                Nómina completa de servicios
              </h3>
              <p className="mt-1 text-muted">
                Catálogo integral de {SERVICES_ROSTER.length} capacidades técnicas certificadas
              </p>
            </div>
            <button
              type="button"
              onClick={close}
              aria-label="Cerrar nómina de servicios"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-brand-800 hover:bg-brand-50"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <ul className="grid gap-3 overflow-y-auto p-5 sm:grid-cols-2 sm:p-7">
            {SERVICES_ROSTER.map((service) => (
              <li key={service} className="flex gap-3 rounded-xl border border-line bg-canvas p-4">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-aqua-700" aria-hidden="true" />
                <span className="text-[0.9375rem] leading-relaxed">{service}</span>
              </li>
            ))}
          </ul>

          <div className="flex justify-end border-t border-line p-4 sm:px-7">
            <button type="button" onClick={close} className="btn btn-primary">
              Cerrar nómina
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
