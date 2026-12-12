"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Waves, X } from "lucide-react";
import { NAV_ITEMS } from "@/data/site";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("hero");

  // Estado activo por sección (sólo en la portada).
  useEffect(() => {
    if (!isHome) return;
    // También se observan «clientes» y «contacto» para que, al llegar a ellas, no quede marcada la sección anterior.
    const ids = [...(NAV_ITEMS.map((i) => i.sectionId).filter(Boolean) as string[]), "clientes", "contacto"];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveId(visible.target.id);
      },
      { rootMargin: "-96px 0px -65% 0px", threshold: [0, 0.25, 0.5, 1] },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [isHome]);

  // Cierra el menú móvil con Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (item: (typeof NAV_ITEMS)[number]) =>
    item.sectionId ? isHome && activeId === item.sectionId : pathname === item.href;

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-brand-950/95 backdrop-blur-md">
      <div className="page-container flex h-[var(--header-h)] items-center justify-between gap-4">
        <Link
          href="/#hero"
          className="flex min-h-11 items-center gap-3 whitespace-nowrap text-white"
          onClick={() => setOpen(false)}
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/20">
            <Waves className="h-5 w-5 text-aqua-300" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display text-base font-bold tracking-[0.14em]">ICTIOS</span>
            <span className="text-[0.75rem] tracking-[0.06em] text-brand-100">Consultora Ambiental</span>
          </span>
        </Link>

        <nav aria-label="Principal" className="hidden xl:block">
          <ul className="flex items-center gap-1 xl:gap-2">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item);
              return (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    aria-current={active ? "true" : undefined}
                    className={cn(
                      "relative inline-flex min-h-11 items-center whitespace-nowrap px-3 text-[0.9375rem] font-medium transition-colors",
                      active ? "text-white" : "text-brand-100 hover:text-white",
                    )}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-x-3 bottom-1.5 h-0.5 rounded bg-aqua-400 transition-opacity",
                        active ? "opacity-100" : "opacity-0",
                      )}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a href="#contacto" className="btn btn-primary hidden !min-h-11 !px-5 sm:inline-flex">
            Contacto
          </a>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-white hover:bg-white/10 xl:hidden"
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="menu-movil"
          aria-label="Principal (móvil)"
          className="max-h-[calc(100dvh-var(--header-h))] overflow-y-auto border-t border-white/10 bg-brand-950 xl:hidden"
        >
          <ul className="page-container flex flex-col py-3">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item);
              return (
                <li key={item.label} className="border-b border-white/10 last:border-0">
                  <Link
                    href={item.href}
                    aria-current={active ? "true" : undefined}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "flex min-h-12 items-center text-base font-medium",
                      active ? "text-aqua-300" : "text-white",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
            <li className="pt-4 pb-2">
              <a href="#contacto" onClick={() => setOpen(false)} className="btn btn-primary w-full">
                Contacto
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
