"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { ArrowRight, Pause, Play } from "lucide-react";
import { HERO_SLIDES } from "@/data/hero";
import { WHY_US_INTRO } from "@/data/features";
import { cn } from "@/lib/utils";

const INTERVAL_MS = 6000;

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia(REDUCED_MOTION_QUERY);
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}
function getReducedMotion() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

export function Hero() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hovering, setHovering] = useState(false);
  const reduceMotion = useSyncExternalStore(subscribeReducedMotion, getReducedMotion, () => false);

  const auto = playing && !hovering && !reduceMotion;

  useEffect(() => {
    if (!auto) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % HERO_SLIDES.length), INTERVAL_MS);
    return () => clearInterval(t);
  }, [auto]);

  const goTo = useCallback((i: number) => setIndex(i), []);
  const slide = HERO_SLIDES[index];

  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="on-dark relative isolate overflow-hidden bg-brand-950 pt-[var(--header-h)] text-white md:pt-0"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
    >
      {/* Fotografías (sólo la primera es prioritaria; el resto se carga diferido) */}
      {/* Móvil: la foto se muestra completa (proporción original) bajo el header y el texto va debajo, sobre fondo sólido.
          Escritorio (md+): foto a pantalla completa detrás del texto. */}
      <div className="relative aspect-[1024/424] w-full md:absolute md:inset-0 md:-z-10 md:aspect-auto">
        {HERO_SLIDES.map((s, i) => (
          <Image
            key={s.image}
            src={s.image}
            alt={i === index ? s.alt : ""}
            aria-hidden={i === index ? undefined : true}
            fill
            sizes="100vw"
            priority={i === 0}
            loading={i === 0 ? undefined : "lazy"}
            className={cn(
              "object-cover object-center transition-opacity duration-1000",
              i === index ? "opacity-100" : "opacity-0",
            )}
          />
        ))}
        {/* Overlay azul profundo: garantiza contraste AA del texto sobre cualquier foto */}
        <div className="absolute inset-0 bg-[rgba(8,20,35,0.25)] md:hidden" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-950/70 via-transparent to-transparent md:hidden" />
        <div className="absolute inset-0 hidden bg-[linear-gradient(to_right,rgba(8,20,35,0.88)_0%,rgba(8,20,35,0.78)_45%,rgba(8,20,35,0.35)_100%)] md:block" />
        <div className="absolute inset-0 hidden bg-gradient-to-t from-[rgba(8,20,35,0.6)] via-transparent to-transparent md:block" />
      </div>

      <div className="page-container flex flex-col justify-center pt-8 pb-12 md:min-h-[44rem] md:pt-[calc(var(--header-h)+3rem)] md:pb-16">
        <p className="eyebrow">Relevamiento de fauna acuática &amp; monitoreo de biodiversidad</p>

        <h1
          id="hero-title"
          className="mt-5 max-w-3xl font-display text-[2.5rem] text-white [text-shadow:0_2px_12px_rgba(0,0,0,0.55)] font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
        >
          ICTIOS
          <span className="mt-3 block text-[1.375rem] font-semibold leading-snug tracking-normal text-aqua-100 [text-shadow:0_1px_8px_rgba(0,0,0,0.6)] sm:text-3xl lg:text-4xl">
            Consultoría Ambiental &bull; Estudios Ictícolas
          </span>
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white [text-shadow:0_1px_6px_rgba(0,0,0,0.6)]">{WHY_US_INTRO}</p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href="#contacto" className="btn btn-primary !bg-aqua-600 hover:!bg-aqua-700 sm:min-w-[13rem]">
            Solicitar presupuesto
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <a href="#servicios" className="btn btn-secondary btn-on-dark !border-white !bg-[rgba(8,20,35,0.55)] !text-white backdrop-blur-sm hover:!bg-white hover:!text-brand-900 sm:min-w-[11rem]">
            Ver servicios
          </a>
        </div>

        {/* Mensaje de la fotografía actual */}
        <div className="mt-10 max-w-xl rounded-xl md:mt-12 border border-white/15 bg-brand-950/70 p-5 backdrop-blur-sm">
          <div aria-live={auto ? "off" : "polite"}>
            <span className="badge !border-aqua-400/40 !bg-aqua-600/20 !text-aqua-300">{slide.badge}</span>
            <p className="mt-3 font-display text-xl font-bold">&ldquo;{slide.title}&rdquo;</p>
            <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-brand-100">{slide.subtitle}</p>
          </div>

          <div className="mt-4 flex items-center justify-between gap-4">
            <div className="flex items-center" role="group" aria-label="Elegir fotografía">
              {HERO_SLIDES.map((s, i) => (
                <button
                  key={s.image}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Ver fotografía ${i + 1} de ${HERO_SLIDES.length}: ${s.title}`}
                  aria-current={i === index ? "true" : undefined}
                  className="group inline-flex h-11 w-9 items-center justify-center"
                >
                  <span
                    className={cn(
                      "h-1.5 rounded-full transition-all",
                      i === index ? "w-7 bg-aqua-300" : "w-3 bg-white/40 group-hover:bg-white/70",
                    )}
                  />
                </button>
              ))}
            </div>
            {!reduceMotion && (
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? "Pausar el cambio automático de fotografías" : "Reanudar el cambio automático de fotografías"}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full text-white/80 hover:bg-white/10 hover:text-white"
              >
                {playing ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
