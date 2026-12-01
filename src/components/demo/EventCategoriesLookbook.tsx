"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { DEMO_CATEGORIES } from "@/data/demo-showcase";
import { cn } from "@/lib/utils";

export function EventCategoriesLookbook() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = DEMO_CATEGORIES[activeIndex];

  return (
    <section
      id="categorias"
      className="border-t border-ink/8 bg-cream/55 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-gold-deep">
              Catálogo Editorial
            </p>
            <h2 className="mt-3 font-serif text-3xl font-normal tracking-tight text-ink sm:text-5xl">
              Ocho celebraciones,{" "}
              <span className="italic text-gold-deep">un mismo estándar de detalle</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-ink-secondary">
            Cada categoría cuenta con su propia arquitectura narrativa, ritmo tipográfico y
            módulos interactivos adaptados al tono del encuentro.
          </p>
        </div>

        {/* Selector horizontal rápido en móvil */}
        <div className="mt-8 flex gap-2 overflow-x-auto pb-2 lg:hidden">
          {DEMO_CATEGORIES.map((category, idx) => (
            <button
              key={category.slug}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={cn(
                "shrink-0 rounded-full border px-4 py-2 text-xs font-medium tracking-wide transition-all",
                idx === activeIndex
                  ? "border-obsidian bg-obsidian text-ink-light"
                  : "border-ink/12 bg-alabaster text-ink-secondary hover:border-gold",
              )}
            >
              {category.index} · {category.nombre}
            </button>
          ))}
        </div>

        <div className="mt-10 grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Índice tipográfico interactivo en escritorio */}
          <div className="hidden lg:col-span-6 lg:block">
            <ul className="divide-y divide-ink/10 border-y border-ink/10">
              {DEMO_CATEGORIES.map((category, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <li key={category.slug}>
                    <button
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      onMouseEnter={() => setActiveIndex(idx)}
                      className="group flex w-full items-center justify-between py-4 text-left transition-colors focus:outline-none"
                    >
                      <div className="flex items-baseline gap-5">
                        <span
                          className={cn(
                            "font-mono text-xs transition-colors",
                            isActive ? "text-gold-deep" : "text-ink-muted",
                          )}
                        >
                          {category.index}
                        </span>
                        <div>
                          <span
                            className={cn(
                              "font-serif text-2xl transition-all",
                              isActive
                                ? "translate-x-1 text-ink italic"
                                : "text-ink-secondary group-hover:text-ink",
                            )}
                          >
                            {category.nombre}
                          </span>
                          <p
                            className={cn(
                              "mt-0.5 text-xs transition-colors",
                              isActive ? "text-ink-secondary" : "text-ink-muted",
                            )}
                          >
                            {category.subtitulo}
                          </p>
                        </div>
                      </div>

                      <ArrowUpRight
                        className={cn(
                          "h-4 w-4 transition-all",
                          isActive
                            ? "translate-x-0 text-gold-deep opacity-100"
                            : "-translate-x-1 text-ink-muted opacity-0 group-hover:translate-x-0 group-hover:opacity-60",
                        )}
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Lámina visual editorial del evento seleccionado */}
          <div className="lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.slug}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden rounded-[2rem] border border-ink/10 bg-alabaster p-4 shadow-[0_24px_60px_-28px_rgba(21,19,17,0.18)] sm:p-6"
              >
                <div className="relative aspect-[16/10] overflow-hidden rounded-[1.35rem] bg-cream">
                  <Image
                    src={active.imagen}
                    alt={active.imagenAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/50 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 flex items-center gap-2">
                    <span className="rounded-full bg-ivory/90 px-3 py-1 font-mono text-[11px] font-medium text-ink backdrop-blur-sm">
                      {active.index} · {active.nombre}
                    </span>
                  </div>
                </div>

                <div className="mt-6 space-y-5 px-1">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <h3 className="font-serif text-3xl font-normal text-ink">
                        {active.nombre}
                      </h3>
                      <p className="text-xs uppercase tracking-[0.2em] text-gold-deep">
                        {active.subtitulo}
                      </p>
                    </div>

                    <div
                      aria-label="Paleta cromática sugerida"
                      className="flex items-center gap-1.5"
                    >
                      {active.paleta.map((hex) => (
                        <span
                          key={hex}
                          className="h-4 w-4 rounded-full border border-ink/15"
                          style={{ backgroundColor: hex }}
                          title={hex}
                        />
                      ))}
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-ink-secondary">
                    {active.descripcion}
                  </p>

                  <div className="flex flex-wrap gap-2 border-t border-ink/8 pt-4">
                    {active.modulosClave.map((mod) => (
                      <span
                        key={mod}
                        className="rounded-full border border-ink/10 bg-ivory px-3 py-1 text-[11px] font-medium text-ink-secondary"
                      >
                        {mod}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
