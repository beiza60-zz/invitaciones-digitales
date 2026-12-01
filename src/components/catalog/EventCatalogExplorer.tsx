"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink, MessageCircle, Sparkles, X } from "lucide-react";
import { OFFICIAL_CATALOG } from "@/data/catalog";
import { OFFICIAL_CATEGORIES } from "@/data/categories";
import { resolveWhatsAppOrder } from "@/data/site-config";
import { resolveMediaUrl } from "@/lib/media/cloudinary";
import type { EventCategorySlug } from "@/types/domain";
import { cn } from "@/lib/utils";

export function EventCatalogExplorer() {
  const [selectedCategory, setSelectedCategory] = useState<EventCategorySlug | "todas">(
    "quinceaneros",
  );
  const [selectedStyleSlug, setSelectedStyleSlug] = useState<string>("todos");
  const [customRequestLabel, setCustomRequestLabel] = useState<string | null>(null);

  const activeCategoryObj = useMemo(
    () =>
      selectedCategory === "todas"
        ? null
        : OFFICIAL_CATEGORIES.find((c) => c.slug === selectedCategory) ?? null,
    [selectedCategory],
  );

  const filteredProducts = useMemo(() => {
    return OFFICIAL_CATALOG.filter((item) => {
      if (selectedCategory !== "todas" && item.eventoSlug !== selectedCategory) {
        return false;
      }
      if (selectedStyleSlug !== "todos" && item.estiloSlug !== selectedStyleSlug) {
        return false;
      }
      return true;
    });
  }, [selectedCategory, selectedStyleSlug]);

  const handleSelectCategory = (slug: EventCategorySlug | "todas") => {
    setSelectedCategory(slug);
    setSelectedStyleSlug("todos");
  };

  const selectedStyleObj = activeCategoryObj?.estilosDisponibles.find(
    (st) => st.slug === selectedStyleSlug,
  );

  const whatsappAction = resolveWhatsAppOrder(
    customRequestLabel
      ? `Hola, me gustaría solicitar una invitación personalizada para: ${customRequestLabel}.`
      : undefined,
  );

  return (
    <div className="space-y-10">
      {/* Paso 1: Selección de Categoría (9 eventos oficiales) */}
      <section aria-labelledby="step-categories">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="step-categories" className="text-xs font-medium uppercase tracking-[0.22em] text-gold-deep">
            1. Elige el tipo de celebración
          </h2>
          <button
            type="button"
            onClick={() => handleSelectCategory("todas")}
            className={cn(
              "text-xs underline underline-offset-4 transition-colors",
              selectedCategory === "todas"
                ? "font-semibold text-carbon"
                : "text-ink-muted hover:text-carbon",
            )}
          >
            Ver los {OFFICIAL_CATALOG.length} diseños juntos
          </button>
        </div>

        <div className="mt-4 flex gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:overflow-visible">
          <button
            type="button"
            onClick={() => handleSelectCategory("todas")}
            className={cn(
              "min-h-[42px] shrink-0 rounded-full border px-4 py-2 text-xs font-medium transition-colors",
              selectedCategory === "todas"
                ? "border-carbon bg-carbon text-marfil"
                : "border-carbon/15 bg-blanco text-ink-secondary hover:border-champagne",
            )}
          >
            Todos los eventos ({OFFICIAL_CATALOG.length})
          </button>
          {OFFICIAL_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.slug;
            const count = OFFICIAL_CATALOG.filter((p) => p.eventoSlug === cat.slug).length;
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => handleSelectCategory(cat.slug)}
                className={cn(
                  "min-h-[42px] shrink-0 rounded-full border px-4 py-2 text-xs font-medium transition-colors",
                  active
                    ? "border-carbon bg-carbon text-marfil"
                    : "border-carbon/15 bg-blanco text-ink-secondary hover:border-champagne",
                )}
              >
                {cat.indice} · {cat.nombre}
                {count > 0 && (
                  <span
                    className={cn(
                      "ml-1.5 rounded-full px-1.5 py-0.5 text-[10px]",
                      active ? "bg-champagne text-carbon" : "bg-arena text-carbon",
                    )}
                  >
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Paso 2: Estilos propios de la categoría seleccionada */}
      {activeCategoryObj && (
        <section
          aria-labelledby="step-styles"
          className="rounded-3xl border border-carbon/10 bg-blanco p-5 sm:p-7"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-arena pb-5 md:flex-row md:items-end">
            <div>
              <p className="text-[10px] uppercase tracking-[0.24em] text-gold-deep">
                2. Estilos visuales para {activeCategoryObj.nombre}
              </p>
              <h3 id="step-styles" className="mt-1 font-serif text-3xl text-carbon">
                {activeCategoryObj.subtitulo}
              </h3>
              <p className="mt-1.5 max-w-2xl text-sm text-ink-secondary">
                {activeCategoryObj.descripcion}
              </p>
            </div>
          </div>

          <div className="mt-5 flex gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:overflow-visible">
            <button
              type="button"
              onClick={() => setSelectedStyleSlug("todos")}
              className={cn(
                "min-h-[40px] shrink-0 rounded-full border px-4 py-1.5 text-xs transition-colors",
                selectedStyleSlug === "todos"
                  ? "border-champagne bg-arena font-semibold text-carbon"
                  : "border-carbon/15 bg-marfil text-ink-secondary hover:border-champagne",
              )}
            >
              Todos los estilos ({activeCategoryObj.estilosDisponibles.length})
            </button>

            {activeCategoryObj.estilosDisponibles.map((style) => {
              const active = selectedStyleSlug === style.slug;
              const designCount = OFFICIAL_CATALOG.filter(
                (p) =>
                  p.eventoSlug === activeCategoryObj.slug && p.estiloSlug === style.slug,
              ).length;

              return (
                <button
                  key={style.slug}
                  type="button"
                  onClick={() => setSelectedStyleSlug(style.slug)}
                  className={cn(
                    "inline-flex min-h-[40px] shrink-0 items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs transition-colors",
                    active
                      ? "border-carbon bg-carbon text-marfil"
                      : "border-carbon/15 bg-marfil text-ink-secondary hover:border-champagne",
                  )}
                >
                  <span className="flex items-center gap-1">
                    {style.paletaReferencia.map((hex) => (
                      <span
                        key={hex}
                        className="h-2.5 w-2.5 rounded-full border border-black/15"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </span>
                  <span>{style.nombre}</span>
                  {designCount > 0 && (
                    <span className="rounded-full bg-champagne px-1.5 py-0.5 text-[10px] font-semibold text-carbon">
                      Demo
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {selectedStyleObj && (
            <div className="mt-4 rounded-2xl border border-arena bg-marfil/70 p-4 text-xs text-ink-secondary">
              <strong className="text-carbon">Estilo {selectedStyleObj.nombre}:</strong>{" "}
              {selectedStyleObj.descripcion}
            </div>
          )}
        </section>
      )}

      {/* Paso 3: Diseños individuales disponibles */}
      <section aria-labelledby="step-designs">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="step-designs" className="text-xs font-medium uppercase tracking-[0.22em] text-gold-deep">
            3. Diseños individuales ({filteredProducts.length})
          </h2>
          <p className="text-xs text-ink-muted">
            Las colecciones creativas figuran como etiqueta artística complementaria.
          </p>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                className="flex flex-col overflow-hidden rounded-3xl border border-carbon/10 bg-blanco shadow-xs"
              >
                <div className="relative aspect-[4/5] bg-arena">
                  <Image
                    src={resolveMediaUrl(product.portada, { width: 700 })}
                    alt={product.nombre}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                  <div className="absolute top-3 right-3 left-3 flex flex-wrap items-center justify-between gap-1.5">
                    <span className="rounded-full bg-marfil/95 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-carbon">
                      {product.eventoNombre} · {product.estilo}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                        Col. {product.coleccionNombre}
                      </span>
                      <div className="flex items-center gap-1">
                        {product.paleta.map((hex) => (
                          <span
                            key={hex}
                            className="h-3 w-3 rounded-full border border-black/15"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </div>
                    </div>

                    <h3 className="mt-2 font-serif text-2xl text-carbon">{product.nombre}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                      {product.descripcionCorta}
                    </p>
                    <p className="mt-3 text-[11px] font-medium text-gold-deep">
                      {product.precioConfigurable.etiqueta}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-col gap-2 border-t border-arena pt-4">
                    <Link
                      href={product.rutaDemo}
                      className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-carbon px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.16em] text-marfil hover:bg-borgona"
                    >
                      Abrir vista previa
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>

                    <div className="grid grid-cols-2 gap-2">
                      <Link
                        href={product.rutaInvitacionEjemplo}
                        className="inline-flex min-h-[40px] items-center justify-center gap-1 rounded-full border border-carbon/15 px-3 py-2 text-[10px] uppercase tracking-[0.14em] text-ink-secondary hover:border-carbon hover:text-carbon"
                      >
                        Pública
                        <ExternalLink className="h-3 w-3" />
                      </Link>
                      <button
                        type="button"
                        onClick={() =>
                          setCustomRequestLabel(
                            `${product.nombre} (${product.eventoNombre} · Estilo ${product.estilo})`,
                          )
                        }
                        className="inline-flex min-h-[40px] items-center justify-center gap-1 rounded-full border border-champagne/60 bg-marfil px-3 py-2 text-[10px] font-medium uppercase tracking-[0.14em] text-carbon hover:bg-arena"
                      >
                        Solicitar
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-3xl border border-dashed border-champagne/60 bg-blanco p-8 text-center">
            <Sparkles className="mx-auto h-6 w-6 text-champagne" />
            <h3 className="mt-3 font-serif text-2xl text-carbon">
              Diseño a medida disponible para{" "}
              {activeCategoryObj?.nombre ?? "esta celebración"}
              {selectedStyleObj ? ` · Estilo ${selectedStyleObj.nombre}` : ""}
            </h3>
            <p className="mx-auto mt-2 max-w-lg text-sm text-ink-secondary">
              Esta colección inicial incluye {OFFICIAL_CATALOG.length} diseños de demostración
              listos para personalizar. Podemos diseñar a medida cualquier estilo de esta categoría
              bajo pedido directo.
            </p>
            <button
              type="button"
              onClick={() =>
                setCustomRequestLabel(
                  `${activeCategoryObj?.nombre ?? "Evento"}${
                    selectedStyleObj ? ` — Estilo ${selectedStyleObj.nombre}` : ""
                  }`,
                )
              }
              className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-carbon px-6 py-2.5 text-xs uppercase tracking-[0.18em] text-marfil hover:bg-borgona"
            >
              <MessageCircle className="h-4 w-4" />
              Solicitar personalización de este estilo
            </button>
          </div>
        )}
      </section>

      {/* Modal de solicitud provisional */}
      {customRequestLabel && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setCustomRequestLabel(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-3xl border border-champagne/35 bg-marfil p-6 text-carbon"
          >
            <button
              type="button"
              aria-label="Cerrar"
              onClick={() => setCustomRequestLabel(null)}
              className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-carbon/15"
            >
              <X className="h-4 w-4" />
            </button>
            <p className="text-[10px] uppercase tracking-[0.24em] text-gold-deep">
              Solicitud de Personalización
            </p>
            <h3 className="mt-2 font-serif text-2xl text-carbon">{customRequestLabel}</h3>

            <div className="mt-4 rounded-2xl border border-arena bg-blanco p-4 text-xs text-ink-secondary">
              <p className="font-medium text-carbon">Mensaje preparado para WhatsApp:</p>
              <p className="mt-1 italic">“{whatsappAction.mensajePreparado}”</p>
            </div>

            {whatsappAction.configurado && whatsappAction.url ? (
              <a
                href={whatsappAction.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-carbon px-5 py-3 text-xs uppercase tracking-[0.18em] text-marfil"
              >
                <MessageCircle className="h-4 w-4" />
                Abrir WhatsApp
              </a>
            ) : (
              <p className="mt-4 rounded-2xl border border-champagne/40 bg-arena/60 p-3.5 text-xs text-carbon">
                {whatsappAction.etiquetaEstado}. Configura tu número en{" "}
                <code className="font-mono">src/data/site-config.ts</code> para activar el
                envío directo.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
