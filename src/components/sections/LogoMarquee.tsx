"use client";

import { useState } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";
import type { ClientLogo } from "@/data/clients";
import { cn } from "@/lib/utils";

function LogoCard({ client }: { client: ClientLogo }) {
  return (
    <li className="mx-3 flex h-24 w-48 shrink-0 items-center justify-center rounded-xl border border-line bg-white p-4 shadow-[var(--shadow-card)]">
      <div className="relative h-full w-full">
        <Image
          src={client.logo}
          alt={client.name}
          fill
          sizes="12rem"
          className="object-contain opacity-80 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0"
        />
      </div>
    </li>
  );
}

export function LogoMarquee({ logos }: { logos: ClientLogo[] }) {
  const [paused, setPaused] = useState(false);

  return (
    <div>
      <div className="logo-marquee overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]">
        <div className={cn("logo-track", paused && "[animation-play-state:paused]")}>
          <ul className="flex" aria-label="Logos de clientes destacados">
            {logos.map((c) => (
              <LogoCard key={c.name} client={c} />
            ))}
          </ul>
          {/* Copia para el bucle continuo: oculta a tecnologías asistivas y sin movimiento reducido */}
          <ul className="logo-dup flex" aria-hidden="true">
            {logos.map((c) => (
              <LogoCard key={c.name} client={{ ...c, name: "" }} />
            ))}
          </ul>
        </div>
      </div>
      <div className="mt-4 flex items-center justify-center gap-2 text-sm text-muted">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          className="inline-flex min-h-11 items-center gap-2 rounded-full px-4 font-medium hover:bg-brand-50"
        >
          {paused ? <Play className="h-4 w-4" aria-hidden="true" /> : <Pause className="h-4 w-4" aria-hidden="true" />}
          {paused ? "Reanudar desplazamiento" : "Pausar desplazamiento"}
        </button>
      </div>
    </div>
  );
}
