import { ArrowUpRight, Check } from "lucide-react";
import { CONFIGURABLE_PACKAGES, HOW_IT_WORKS_STEPS } from "@/data/packages";
import { cn } from "@/lib/utils";

export function CommercialProcessAndPackages() {
  return (
    <>
      {/* SECCIÓN — CÓMO FUNCIONA */}
      <section
        id="como-funciona"
        aria-labelledby="como-funciona-heading"
        className="border-t border-carbon/10 bg-blanco py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-gold-deep">
              Proceso simple · Sin fricción técnica
            </p>
            <h2
              id="como-funciona-heading"
              className="mt-2 font-serif text-3xl font-normal text-carbon sm:text-5xl"
            >
              ¿Cómo funciona tu pedido?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
              En seis pasos acompañados nuestro estudio se encarga del diseño, carga de fotografías,
              validación en móvil y entrega final.
            </p>
          </div>

          <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {HOW_IT_WORKS_STEPS.map((step) => (
              <li
                key={step.numero}
                className="flex flex-col justify-between rounded-3xl border border-carbon/10 bg-marfil p-6"
              >
                <div>
                  <span className="font-mono text-xs font-semibold tracking-[0.22em] text-gold-deep">
                    PASO {step.numero}
                  </span>
                  <h3 className="mt-2.5 font-serif text-2xl leading-snug text-carbon">
                    {step.titulo}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {step.descripcion}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* SECCIÓN — PAQUETES CONFIGURABLES */}
      <section
        id="paquetes"
        aria-labelledby="paquetes-heading"
        className="border-t border-carbon/10 bg-marfil py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-gold-deep">
                Paquetes e inversión configurable
              </p>
              <h2
                id="paquetes-heading"
                className="mt-2 font-serif text-3xl font-normal text-carbon sm:text-5xl"
              >
                Ediciones adaptadas a tu evento
              </h2>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-ink-muted">
              Los precios finales son editables desde la configuración comercial de la
              administradora y se cotizan de manera transparente por WhatsApp antes de confirmar.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {CONFIGURABLE_PACKAGES.map((pkg) => {
              const highlighted = Boolean(pkg.destacado);
              return (
                <article
                  key={pkg.id}
                  className={cn(
                    "flex flex-col justify-between rounded-[2rem] border p-6 sm:p-8",
                    highlighted
                      ? "border-champagne/60 bg-obsidian text-ink-light shadow-[0_24px_60px_-28px_rgba(26,23,21,0.55)]"
                      : "border-carbon/12 bg-blanco text-carbon",
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3
                        className={cn(
                          "font-serif text-3xl",
                          highlighted ? "text-marfil" : "text-carbon",
                        )}
                      >
                        {pkg.nombre}
                      </h3>
                      {highlighted && (
                        <span className="rounded-full bg-champagne px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-carbon">
                          Recomendado
                        </span>
                      )}
                    </div>

                    <p
                      className={cn(
                        "mt-1 text-xs",
                        highlighted ? "text-arena/80" : "text-ink-secondary",
                      )}
                    >
                      {pkg.subtitulo}
                    </p>

                    <div
                      className={cn(
                        "mt-5 rounded-2xl border px-4 py-3.5",
                        highlighted
                          ? "border-white/12 bg-white/5"
                          : "border-arena bg-marfil/80",
                      )}
                    >
                      <p
                        className={cn(
                          "font-serif text-xl",
                          highlighted ? "text-gold-soft" : "text-carbon",
                        )}
                      >
                        {pkg.precioProvisional}
                      </p>
                      <p
                        className={cn(
                          "mt-0.5 text-[11px]",
                          highlighted ? "text-arena/70" : "text-ink-muted",
                        )}
                      >
                        {pkg.notaConfiguracion}
                      </p>
                    </div>

                    <ul className="mt-6 space-y-2.5">
                      {pkg.entregables.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm">
                          <Check
                            className={cn(
                              "mt-0.5 h-4 w-4 shrink-0",
                              highlighted ? "text-champagne" : "text-gold-deep",
                            )}
                          />
                          <span className={highlighted ? "text-marfil/90" : "text-ink-secondary"}>
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href="#solicitud"
                    className={cn(
                      "mt-8 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-medium uppercase tracking-[0.18em] transition-colors",
                      highlighted
                        ? "bg-champagne font-semibold text-carbon hover:bg-gold-soft"
                        : "bg-carbon text-marfil hover:bg-borgona",
                    )}
                  >
                    Cotizar {pkg.nombre}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
