"use client";

import Image from "next/image";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

export function HeroEditorial() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-ivory pt-10 pb-16 sm:pt-16 sm:pb-24"
    >
      {/* Sutil resplandor cálido editorial */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-gold-soft/20 blur-3xl"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Columna tipográfica editorial */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 xl:col-span-6"
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-gold-deep">
            Atelier Digital · Alta Papelería Web
          </p>

          <h1 className="mt-5 font-serif text-5xl leading-[1.02] font-normal tracking-tight text-ink sm:text-6xl xl:text-[4.4rem]">
            Invitaciones concebidas como{" "}
            <span className="italic text-gold-deep">piezas editoriales</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-secondary sm:text-lg">
            Diseñamos experiencias web individuales para celebraciones irrepetibles:
            narrativa visual cuidada, animación sutil y confirmación en un toque
            desde cualquier teléfono.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#experiencia-xv"
              className="group inline-flex items-center gap-2.5 rounded-full bg-obsidian px-7 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-ink-light transition-all hover:bg-charcoal"
            >
              Explorar Demo XV Años
              <ArrowUpRight className="h-4 w-4 text-gold-soft transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href="#plantillas"
              className="group inline-flex items-center gap-2 rounded-full border border-ink/18 bg-alabaster px-6 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-ink transition-colors hover:border-gold"
            >
              Ver Colección
              <ArrowDownRight className="h-4 w-4 text-ink-muted transition-transform group-hover:translate-y-0.5" />
            </a>
          </div>

          {/* Línea de curaduría minimalista (sin tarjetas SaaS) */}
          <div className="mt-12 grid grid-cols-3 gap-4 border-t border-ink/10 pt-7">
            <div>
              <p className="font-serif text-2xl font-medium text-ink sm:text-3xl">08</p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                Categorías curadas
              </p>
            </div>
            <div>
              <p className="font-serif text-2xl font-medium text-ink sm:text-3xl">100%</p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                Mobile-first real
              </p>
            </div>
            <div>
              <p className="font-serif text-2xl font-medium text-ink sm:text-3xl">RSVP</p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                Pases y mapas vivos
              </p>
            </div>
          </div>
        </motion.div>

        {/* Columna fotográfica arquitectónica + pieza flotante */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-6 xl:col-span-6"
        >
          <div className="relative mx-auto max-w-lg lg:ml-auto">
            {/* Marco principal fotográfico */}
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-ink/10 bg-cream shadow-[0_30px_80px_-28px_rgba(21,19,17,0.22)]">
              <Image
                src="/images/demo/xv-hero.jpg"
                alt="Editorial de quinceañera en tonos marfil y champagne"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/55 via-transparent to-transparent" />

              <div className="absolute right-6 bottom-6 left-6 flex items-end justify-between text-ink-light">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.26em] text-gold-soft">
                    Edición Destacada · 01
                  </p>
                  <p className="mt-1 font-serif text-2xl italic">
                    Valentina · Villa Serena
                  </p>
                </div>
                <span className="rounded-full border border-gold-soft/45 bg-obsidian/55 px-3 py-1 font-mono text-[11px] text-gold-soft backdrop-blur-md">
                  19 · 06 · 27
                </span>
              </div>
            </div>

            {/* Detalle flotante de papelería / sello */}
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="glass-ivory absolute -bottom-6 -left-2 hidden w-56 rounded-2xl p-3.5 shadow-[0_18px_45px_-18px_rgba(21,19,17,0.25)] sm:block md:-left-10"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                <Image
                  src="/images/demo/stationery-detail.jpg"
                  alt="Detalle de papelería fina con sello de cera dorado"
                  fill
                  sizes="224px"
                  className="object-cover"
                />
              </div>
              <div className="mt-3 flex items-center justify-between">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                    Colección 2026
                  </p>
                  <p className="font-serif text-sm font-medium text-ink">
                    Sello &amp; Lino Champagne
                  </p>
                </div>
                <span className="h-2 w-2 rounded-full bg-gold" />
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
