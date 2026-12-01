"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const NAV_ITEMS = [
  { label: "Categorías", href: "#categorias" },
  { label: "Plantillas", href: "#plantillas" },
  { label: "XV Años", href: "#experiencia-xv" },
  { label: "Experiencia Móvil", href: "#vista-movil" },
];

export function EditorialNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-ink/8 bg-ivory/85 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a
          href="#inicio"
          className="group flex items-center gap-3 focus:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/50 bg-alabaster font-serif text-sm font-semibold tracking-wider text-gold-deep transition-colors group-hover:bg-obsidian group-hover:text-gold-soft">
            ID
          </span>
          <div className="leading-none">
            <span className="block font-serif text-lg font-medium tracking-tight text-ink sm:text-xl">
              Invitaciones Digitales
            </span>
            <span className="block text-[10px] uppercase tracking-[0.26em] text-ink-muted">
              Atelier Editorial
            </span>
          </div>
        </a>

        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-medium uppercase tracking-[0.18em] text-ink-secondary transition-colors hover:text-gold-deep"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/vista-previa"
            className="hidden rounded-full border border-ink/20 bg-obsidian px-5 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-ink-light transition-all hover:border-gold hover:bg-charcoal sm:inline-flex"
          >
            Catálogo &amp; Vistas Previas
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/12 bg-alabaster text-ink md:hidden"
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
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="overflow-hidden border-t border-ink/8 bg-ivory md:hidden"
          >
            <div className="flex flex-col gap-1 px-5 py-5">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-3 font-serif text-xl text-ink transition-colors hover:bg-cream"
                >
                  {item.label}
                </a>
              ))}
              <Link
                href="/vista-previa"
                onClick={() => setMobileOpen(false)}
                className="mt-3 inline-flex items-center justify-center rounded-full bg-obsidian px-5 py-3 text-xs font-medium uppercase tracking-[0.18em] text-ink-light"
              >
                Catálogo &amp; Vistas Previas
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
