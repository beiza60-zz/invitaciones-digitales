"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Check, Copy, ExternalLink, MessageCircle } from "lucide-react";
import { OFFICIAL_CATALOG } from "@/data/catalog";
import { OFFICIAL_CATEGORIES } from "@/data/categories";
import { CONFIGURABLE_PACKAGES, SERVICE_MODALITIES } from "@/data/packages";
import { resolveWhatsAppOrder, SITE_CONFIG } from "@/data/site-config";

export function CommercialContactAndFooter() {
  const [modality, setModality] = useState(SERVICE_MODALITIES[0].titulo);
  const [eventName, setEventName] = useState(OFFICIAL_CATEGORIES[0].nombre);
  const [designOrPkg, setDesignOrPkg] = useState(
    OFFICIAL_CATALOG.find((p) => p.slug === "butterfly-dreams")?.nombre ??
      OFFICIAL_CATALOG[0].nombre,
  );
  const [clientName, setClientName] = useState("");
  const [eventDateNote, setEventDateNote] = useState("");
  const [copied, setCopied] = useState(false);

  const composedMessage = useMemo(() => {
    const parts = [
      `Hola ${SITE_CONFIG.marca}, me interesa solicitar una invitación bajo la modalidad "${modality}".`,
      `Celebración: ${eventName}.`,
      `Referencia: ${designOrPkg}.`,
    ];
    if (clientName.trim()) parts.push(`Mi nombre: ${clientName.trim()}.`);
    if (eventDateNote.trim()) parts.push(`Fecha o ciudad estimada: ${eventDateNote.trim()}.`);
    return parts.join(" ");
  }, [clientName, designOrPkg, eventDateNote, eventName, modality]);

  const whatsappResolution = resolveWhatsAppOrder(composedMessage);

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(whatsappResolution.mensajePreparado);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <section
        id="solicitud"
        aria-labelledby="solicitud-heading"
        className="border-t border-carbon/10 bg-blanco py-16 sm:py-24"
      >
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-8 lg:grid-cols-12">
          {/* Información del canal comercial */}
          <div className="space-y-6 lg:col-span-5">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-gold-deep">
                Atención directa · Bolivia
              </p>
              <h2
                id="solicitud-heading"
                className="mt-2 font-serif text-3xl font-normal text-carbon sm:text-5xl"
              >
                Solicita o cotiza tu invitación
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                Completa tu selección de referencia para preparar el mensaje exacto hacia WhatsApp.
                No necesitas registrarte ni crear una cuenta para iniciar tu pedido.
              </p>
            </div>

            <div className="rounded-3xl border border-champagne/45 bg-marfil p-5 text-xs">
              <p className="font-semibold uppercase tracking-[0.2em] text-gold-deep">
                Estado de canales comerciales
              </p>
              <p className="mt-2 leading-relaxed text-carbon">
                {whatsappResolution.etiquetaEstado}
              </p>
              {!whatsappResolution.configurado && (
                <p className="mt-2 leading-relaxed text-ink-muted">
                  Aún no se ingresó un número comercial definitivo. Cuando esté listo, se configura
                  una sola vez en <code className="font-mono">src/data/site-config.ts</code> y
                  todos los botones abrirán WhatsApp real.
                </p>
              )}
            </div>

            <div className="space-y-2.5">
              <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-ink-muted">
                Redes sociales configurables
              </p>
              <div className="grid gap-2.5 sm:grid-cols-3 lg:grid-cols-1">
                {SITE_CONFIG.redesSociales.map((red) => (
                  <div
                    key={red.nombre}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-carbon/10 bg-marfil px-4 py-3 text-xs"
                  >
                    <span className="font-medium text-carbon">{red.nombre}</span>
                    <span className="truncate text-ink-muted">{red.handleProvisional}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Constructor de solicitud */}
          <div className="lg:col-span-7">
            <div className="rounded-[2rem] border border-carbon/12 bg-marfil p-6 sm:p-8">
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-gold-deep">
                Preparar solicitud personalizada
              </p>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="req-modality"
                    className="block text-[10px] font-medium uppercase tracking-[0.2em] text-ink-muted"
                  >
                    Modalidad
                  </label>
                  <select
                    id="req-modality"
                    value={modality}
                    onChange={(e) => setModality(e.target.value)}
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-carbon/15 bg-blanco px-3.5 py-2 text-sm text-carbon focus:border-carbon focus:outline-none"
                  >
                    {SERVICE_MODALITIES.map((m) => (
                      <option key={m.id} value={m.titulo}>
                        {m.codigo}: {m.titulo}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="req-event"
                    className="block text-[10px] font-medium uppercase tracking-[0.2em] text-ink-muted"
                  >
                    Tipo de celebración
                  </label>
                  <select
                    id="req-event"
                    value={eventName}
                    onChange={(e) => setEventName(e.target.value)}
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-carbon/15 bg-blanco px-3.5 py-2 text-sm text-carbon focus:border-carbon focus:outline-none"
                  >
                    {OFFICIAL_CATEGORIES.map((cat) => (
                      <option key={cat.slug} value={cat.nombre}>
                        {cat.nombre}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="req-design"
                    className="block text-[10px] font-medium uppercase tracking-[0.2em] text-ink-muted"
                  >
                    Diseño o edición de interés
                  </label>
                  <select
                    id="req-design"
                    value={designOrPkg}
                    onChange={(e) => setDesignOrPkg(e.target.value)}
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-carbon/15 bg-blanco px-3.5 py-2 text-sm text-carbon focus:border-carbon focus:outline-none"
                  >
                    <optgroup label="Diseños del catálogo">
                      {OFFICIAL_CATALOG.map((item) => (
                        <option key={item.id} value={item.nombre}>
                          {item.nombre} ({item.eventoNombre} · {item.estilo})
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="Ediciones / Paquetes">
                      {CONFIGURABLE_PACKAGES.map((pkg) => (
                        <option key={pkg.id} value={pkg.nombre}>
                          {pkg.nombre}
                        </option>
                      ))}
                    </optgroup>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="req-client-name"
                    className="block text-[10px] font-medium uppercase tracking-[0.2em] text-ink-muted"
                  >
                    Tu nombre (opcional)
                  </label>
                  <input
                    id="req-client-name"
                    type="text"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="Ej. Valeria Rojas"
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-carbon/15 bg-blanco px-3.5 py-2 text-sm text-carbon focus:border-carbon focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="req-date-note"
                  className="block text-[10px] font-medium uppercase tracking-[0.2em] text-ink-muted"
                >
                  Fecha o ciudad en Bolivia (opcional)
                </label>
                <input
                  id="req-date-note"
                  type="text"
                  value={eventDateNote}
                  onChange={(e) => setEventDateNote(e.target.value)}
                  placeholder="Ej. Septiembre 2027 · Cochabamba"
                  className="mt-1.5 min-h-[44px] w-full rounded-xl border border-carbon/15 bg-blanco px-3.5 py-2 text-sm text-carbon focus:border-carbon focus:outline-none"
                />
              </div>

              {/* Vista previa del mensaje preparado */}
              <div className="mt-5 rounded-2xl border border-arena bg-blanco p-4 text-xs">
                <p className="font-semibold uppercase tracking-[0.18em] text-gold-deep">
                  Mensaje preparado para WhatsApp
                </p>
                <p className="mt-2 leading-relaxed text-carbon italic">
                  “{whatsappResolution.mensajePreparado}”
                </p>
              </div>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                {whatsappResolution.configurado && whatsappResolution.url ? (
                  <a
                    href={whatsappResolution.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full bg-carbon px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] text-marfil hover:bg-borgona"
                  >
                    <MessageCircle className="h-4 w-4 text-gold-soft" />
                    Abrir WhatsApp
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    aria-disabled="true"
                    className="inline-flex min-h-[48px] flex-1 cursor-not-allowed items-center justify-center gap-2 rounded-full border border-carbon/20 bg-arena/80 px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-ink-secondary"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp provisional (pendiente de número)
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-carbon/20 bg-blanco px-5 py-3 text-xs font-medium uppercase tracking-[0.16em] text-carbon transition-colors hover:border-carbon"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-gold-deep" />
                      Copiado
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      Copiar mensaje
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER COMERCIAL */}
      <footer className="border-t border-carbon/10 bg-obsidian py-12 text-ink-light">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-8 lg:flex-row lg:items-center">
          <div>
            <p className="font-serif text-2xl text-marfil">{SITE_CONFIG.marca}</p>
            <p className="mt-1 text-xs uppercase tracking-[0.2em] text-arena/70">
              Catálogo Personalizado &amp; Diseño Exclusivo · {SITE_CONFIG.mercadoInicial}
            </p>
            <p className="mt-2 max-w-md text-[11px] leading-relaxed text-arena/55">
              Todas las invitaciones públicas mostradas en vistas previas utilizan datos ficticios de
              demostración y configuraciones comerciales editables.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs uppercase tracking-[0.18em] text-arena/85">
            <a href="#modalidades" className="hover:text-champagne">
              Modalidades
            </a>
            <a href="#catalogo" className="hover:text-champagne">
              Catálogo
            </a>
            <a href="#paquetes" className="hover:text-champagne">
              Paquetes
            </a>
            <Link href="/vista-previa" className="hover:text-champagne">
              Vistas previas
            </Link>
            <Link href="/sistema" className="hover:text-champagne">
              Sistema
            </Link>
          </div>
        </div>
      </footer>
    </>
  );
}
