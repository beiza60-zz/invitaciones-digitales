import Link from "next/link";
import { ArrowRight, Check, Layers, Sparkles } from "lucide-react";
import { SERVICE_MODALITIES } from "@/data/packages";

export function CommercialModalitiesSection() {
  return (
    <section
      id="modalidades"
      aria-labelledby="modalidades-heading"
      className="border-t border-carbon/10 bg-blanco py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-arena pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-gold-deep">
              Dos formas de crear tu pieza digital
            </p>
            <h2
              id="modalidades-heading"
              className="mt-2 font-serif text-3xl font-normal text-carbon sm:text-5xl"
            >
              Catálogo curado o diseño exclusivo
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-ink-secondary">
            Nuestro estudio personaliza cada detalle para ti: nombres, fotografías, música, mapas y
            confirmación. Tú no necesitas crear cuentas ni configurar herramientas técnicas; al
            aprobar la vista previa recibes tu enlace único y código QR.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {SERVICE_MODALITIES.map((mod, idx) => {
            const isCatalog = idx === 0;
            return (
              <article
                key={mod.id}
                className={
                  isCatalog
                    ? "flex flex-col justify-between rounded-[2rem] border border-carbon/10 bg-marfil p-6 sm:p-9"
                    : "flex flex-col justify-between rounded-[2rem] border border-champagne/40 bg-obsidian p-6 text-ink-light sm:p-9"
                }
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={
                        isCatalog
                          ? "rounded-full border border-champagne/60 bg-blanco px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-deep"
                          : "rounded-full border border-champagne/40 bg-white/5 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-soft"
                      }
                    >
                      {mod.codigo}
                    </span>
                    <span
                      className={
                        isCatalog
                          ? "flex h-10 w-10 items-center justify-center rounded-full bg-arena text-carbon"
                          : "flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-gold-soft"
                      }
                    >
                      {isCatalog ? (
                        <Layers className="h-4 w-4" />
                      ) : (
                        <Sparkles className="h-4 w-4" />
                      )}
                    </span>
                  </div>

                  <h3
                    className={
                      isCatalog
                        ? "mt-5 font-serif text-3xl text-carbon sm:text-4xl"
                        : "mt-5 font-serif text-3xl text-marfil sm:text-4xl"
                    }
                  >
                    {mod.titulo}
                  </h3>
                  <p
                    className={
                      isCatalog
                        ? "mt-1 text-xs font-medium uppercase tracking-[0.2em] text-gold-deep"
                        : "mt-1 text-xs font-medium uppercase tracking-[0.2em] text-champagne"
                    }
                  >
                    {mod.subtitulo}
                  </p>

                  <p
                    className={
                      isCatalog
                        ? "mt-4 text-sm leading-relaxed text-ink-secondary"
                        : "mt-4 text-sm leading-relaxed text-arena/85"
                    }
                  >
                    {mod.descripcion}
                  </p>

                  <ul className="mt-6 space-y-2.5">
                    {mod.incluye.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm">
                        <Check
                          className={
                            isCatalog
                              ? "mt-0.5 h-4 w-4 shrink-0 text-gold-deep"
                              : "mt-0.5 h-4 w-4 shrink-0 text-champagne"
                          }
                        />
                        <span className={isCatalog ? "text-carbon" : "text-marfil/90"}>
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className={
                    isCatalog
                      ? "mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-arena pt-5"
                      : "mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5"
                  }
                >
                  <p
                    className={
                      isCatalog
                        ? "text-xs italic text-ink-muted"
                        : "text-xs italic text-arena/70"
                    }
                  >
                    Ideal: {mod.idealPara}
                  </p>
                  {isCatalog ? (
                    <a
                      href="#catalogo"
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-carbon px-5 py-2 text-[11px] font-medium uppercase tracking-[0.16em] text-marfil transition-colors hover:bg-borgona"
                    >
                      Explorar diseños
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <a
                      href="#solicitud"
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-champagne/70 bg-champagne px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-carbon transition-colors hover:bg-gold-soft"
                    >
                      Solicitar propuesta
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Enlace rápido para probar demos reales sin registro */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-3xl border border-arena bg-marfil px-6 py-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-deep">
              Experiencia para tus invitados desde WhatsApp
            </p>
            <p className="mt-1 text-sm text-ink-secondary">
              Tus invitados abren un enlace único optimizado para celulares sin descargar aplicaciones ni iniciar sesión.
            </p>
          </div>
          <Link
            href="/vista-previa/butterfly-dreams"
            className="inline-flex min-h-[42px] shrink-0 items-center gap-2 rounded-full border border-carbon/20 bg-blanco px-5 py-2 text-[11px] font-medium uppercase tracking-[0.16em] text-carbon hover:border-carbon"
          >
            Probar Butterfly Dreams
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
