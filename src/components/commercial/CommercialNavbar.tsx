"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, MessageCircle, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { SITE_CONFIG } from "@/data/site-config";

const COMMERCIAL_LINKS = [
  { label: "Modalidades", href: "#modalidades" },
  { label: "Catálogo", href: "#catalogo" },
  { label: "Cómo funciona", href: "#como-funciona" },
  { label: "Paquetes", href: "#paquetes" },
  { label: "Solicitar", href: "#solicitud" },
];

export function CommercialNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-carbon/10 bg-marfil/90 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-8">
        <a
          href="#inicio"
          className="group flex min-w-0 items-center gap-3 focus:outline-none"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-champagne/65 bg-blanco font-serif text-sm font-semibold tracking-wider text-gold-deep transition-colors group-hover:bg-carbon group-hover:text-champagne">
            ID
          </span>
          <div className="min-w-0 leading-none">
            <span className="block truncate font-serif text-lg font-medium tracking-tight text-carbon sm:text-xl">
              {SITE_CONFIG.marca}
            </span>
            <span className="block truncate text-[10px] uppercase tracking-[0.24em] text-ink-muted">
              Estudio Editorial · {SITE_CONFIG.mercadoInicial}
            </span>
          </div>
        </a>

        <nav
          aria-label="Navegación comercial"
          className="hidden items-center gap-7 lg:flex"
        >
          {COMMERCIAL_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-medium uppercase tracking-[0.18em] text-ink-secondary transition-colors hover:text-gold-deep"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2.5">
          <Link
            href="/vista-previa"
            className="hidden items-center gap-1.5 rounded-full border border-carbon/18 bg-blanco px-4 py-2 text-[11px] font-medium uppercase tracking-[0.16em] text-carbon transition-colors hover:border-champagne sm:inline-flex"
          >
            Vistas Previas
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>

          <a
            href="#solicitud"
            className="hidden items-center gap-1.5 rounded-full bg-carbon px-4 py-2 text-[11px] font-medium uppercase tracking-[0.16em] text-marfil transition-colors hover:bg-borgona sm:inline-flex"
          >
            <MessageCircle className="h-3.5 w-3.5 text-gold-soft" />
            Cotizar
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-carbon/15 bg-blanco text-carbon lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="overflow-hidden border-t border-carbon/10 bg-marfil lg:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-5">
              {COMMERCIAL_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-3 font-serif text-xl text-carbon transition-colors hover:bg-arena/60"
                >
                  {item.label}
                </a>
              ))}
              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                <Link
                  href="/vista-previa"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-carbon/20 bg-blanco px-5 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-carbon"
                >
                  Vistas Previas
                </Link>
                <a
                  href="#solicitud"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-carbon px-5 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-marfil"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  Solicitar ahora
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
