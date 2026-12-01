"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Eye, X } from "lucide-react";
import { DEMO_TEMPLATES, type DemoTemplateItem } from "@/data/demo-showcase";
import { cn } from "@/lib/utils";

const FILTERS = [
  { id: "todas", label: "Todas" },
  { id: "quinceaneros", label: "Quinceañeros" },
  { id: "matrimonios", label: "Matrimonios" },
  { id: "cumpleanos", label: "Celebraciones" },
  { id: "empresariales", label: "Empresariales" },
] as const;

type FilterId = (typeof FILTERS)[number]["id"];

export function PremiumTemplatesGallery() {
  const [filter, setFilter] = useState<FilterId>("todas");
  const [selectedTemplate, setSelectedTemplate] = useState<DemoTemplateItem | null>(
    null,
  );

  const visibleTemplates = DEMO_TEMPLATES.filter((item) => {
    if (filter === "todas") return true;
    if (filter === "cumpleanos") {
      return item.categoriaSlug === "cumpleanos" || item.categoriaSlug === "bautizos";
    }
    return item.categoriaSlug === filter;
  });

  return (
    <section id="plantillas" className="bg-ivory py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-gold-deep">
              Colección de Plantillas
            </p>
            <h2 className="mt-3 font-serif text-3xl font-normal tracking-tight text-ink sm:text-5xl">
              Diseños con identidad{" "}
              <span className="italic text-gold-deep">propia e independiente</span>
            </h2>
          </div>

          {/* Filtros tipográficos con indicador animado */}
          <div className="flex flex-wrap gap-5 border-b border-ink/10 pb-2">
            {FILTERS.map((item) => {
              const active = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFilter(item.id)}
                  className={cn(
                    "relative pb-2 text-xs font-medium uppercase tracking-[0.18em] transition-colors",
                    active ? "text-ink" : "text-ink-muted hover:text-ink",
                  )}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="template-filter-underline"
                      className="absolute right-0 -bottom-[9px] left-0 h-[1.5px] bg-gold-deep"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grilla curada */}
        <motion.div
          layout
          className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence>
            {visibleTemplates.map((tpl) => (
              <motion.article
                layout
                key={tpl.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                className="group flex flex-col"
              >
                <div className="relative aspect-[3/4] overflow-hidden rounded-[1.75rem] border border-ink/10 bg-cream">
                  <Image
                    src={tpl.imagen}
                    alt={`${tpl.titulo} - ${tpl.subtitulo}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/75 via-obsidian/15 to-transparent" />

                  {/* Cabecera discreta */}
                  <div className="absolute top-4 right-4 left-4 flex items-center justify-between">
                    <span className="rounded-full bg-ivory/85 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-ink backdrop-blur-md">
                      {tpl.categoriaLabel}
                    </span>
                    {tpl.destacada && (
                      <span className="rounded-full border border-gold-soft/60 bg-obsidian/70 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-gold-soft backdrop-blur-md">
                        Insignia
                      </span>
                    )}
                  </div>

                  {/* Composición tipográfica sobre lámina */}
                  <div className="absolute right-6 bottom-6 left-6 text-ink-light">
                    <p className="font-mono text-[11px] tracking-[0.24em] text-gold-soft">
                      {tpl.monograma}
                    </p>
                    <h3 className="mt-1 font-serif text-3xl font-normal">
                      {tpl.titulo}
                    </h3>
                    <p className="mt-0.5 text-sm text-ink-light/85">
                      {tpl.subtitulo}
                    </p>

                    <div className="mt-5 flex items-center justify-between border-t border-white/15 pt-4">
                      <div className="flex items-center gap-1.5">
                        {tpl.paleta.map((hex) => (
                          <span
                            key={hex}
                            className="h-3 w-3 rounded-full border border-white/30"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </div>

                      {tpl.slug === "valentina-xv-villa-serena" ? (
                        <a
                          href="#experiencia-xv"
                          className="inline-flex items-center gap-1.5 rounded-full bg-ivory px-4 py-2 text-[11px] font-medium uppercase tracking-[0.16em] text-ink transition-colors hover:bg-gold-soft"
                        >
                          Probar en vivo
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setSelectedTemplate(tpl)}
                          className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-obsidian/55 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.16em] text-ink-light backdrop-blur-md transition-colors hover:border-gold-soft hover:text-gold-soft"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          Vista editorial
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                <div className="mt-3.5 flex items-center justify-between px-1">
                  <span className="text-xs uppercase tracking-[0.18em] text-ink-muted">
                    {tpl.estilo}
                  </span>
                  <span className="font-serif text-sm italic text-gold-deep">
                    Edición personalizable
                  </span>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Modal limpio de vista editorial para plantillas secundarias */}
      <AnimatePresence>
        {selectedTemplate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/75 p-4 backdrop-blur-sm"
            onClick={() => setSelectedTemplate(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid w-full max-w-3xl overflow-hidden rounded-[2rem] border border-gold/25 bg-ivory md:grid-cols-2"
            >
              <button
                type="button"
                aria-label="Cerrar vista editorial"
                onClick={() => setSelectedTemplate(null)}
                className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-obsidian/80 text-ink-light transition-colors hover:bg-obsidian"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative aspect-[4/5] bg-cream">
                <Image
                  src={selectedTemplate.imagen}
                  alt={selectedTemplate.titulo}
                  fill
                  sizes="(max-width: 768px) 100vw, 380px"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-col justify-between p-7 sm:p-9">
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.26em] text-gold-deep">
                    {selectedTemplate.categoriaLabel} · {selectedTemplate.estilo}
                  </p>
                  <h3 className="mt-3 font-serif text-4xl font-normal text-ink">
                    {selectedTemplate.titulo}
                  </h3>
                  <p className="mt-1 font-serif text-lg italic text-ink-secondary">
                    {selectedTemplate.subtitulo}
                  </p>
                  <div className="editorial-hairline my-6" />
                  <p className="text-sm leading-relaxed text-ink-secondary">
                    Plantilla independiente diseñada para móvil y escritorio con portada
                    animada, galería fotográfica, itinerario, ubicación GPS y módulo de
                    confirmación de asistencia.
                  </p>

                  <div className="mt-6 flex items-center gap-2">
                    <span className="text-xs uppercase tracking-[0.16em] text-ink-muted">
                      Paleta:
                    </span>
                    {selectedTemplate.paleta.map((hex) => (
                      <span
                        key={hex}
                        className="h-4 w-4 rounded-full border border-ink/15"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href="#experiencia-xv"
                    onClick={() => setSelectedTemplate(null)}
                    className="inline-flex items-center gap-2 rounded-full bg-obsidian px-5 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-ink-light hover:bg-charcoal"
                  >
                    Ver flujo interactivo completo
                    <ArrowUpRight className="h-3.5 w-3.5 text-gold-soft" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
