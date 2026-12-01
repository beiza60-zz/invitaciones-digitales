"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Crown, MapPin, RotateCcw, Sparkles } from "lucide-react";
import { resolveMediaUrl } from "@/lib/media/cloudinary";
import type { InvitationContentData, InvitationSectionKey } from "@/types/domain";
import { cn } from "@/lib/utils";
import { InvitationAudioControl } from "../shared/InvitationAudioControl";
import { InvitationCalendarCard } from "../shared/InvitationCalendarCard";
import { InvitationGallery } from "../shared/InvitationGallery";
import { InvitationLocationActions } from "../shared/InvitationLocationActions";
import { InvitationRsvpForm } from "../shared/InvitationRsvpForm";
import { ArtDecoFiligree } from "../shared/Ornaments";
import { useInvitationCountdown } from "../shared/useInvitationCountdown";

interface Props {
  data: InvitationContentData;
}

function isSectionVisible(data: InvitationContentData, key: InvitationSectionKey): boolean {
  if (!data.seccionesVisibles || data.seccionesVisibles.length === 0) return true;
  return data.seccionesVisibles.includes(key);
}

export function RoyalGlamourExperience({ data }: Props) {
  const [opened, setOpened] = useState(false);
  const countdown = useInvitationCountdown(data.fechaIso);
  const isCrestGate = data.arquitectura === "crest-monogram-gate";

  const heroSrc = resolveMediaUrl(data.fotografias.portada, { width: 1200 });

  // Black Majesty (Obsidiana & Borgoña) vs Golden Evening (Esmeralda Nocturno & Ciruela-Oro)
  const palette = isCrestGate
    ? {
        bg: "bg-[#101A18] text-[#F5EFE6]",
        bar: "border-[#CFA458]/25 bg-[#101A18]/92",
        surface: "bg-[#15221F] border-[#CFA458]/30",
        band: "bg-[#4B1D30]/35",
        accent: "text-[#CFA458]",
        divider: "divide-[#CFA458]/20",
        btnPrimary: "bg-[#CFA458] text-[#101A18] hover:bg-[#E7DED2]",
        btnSecondary: "border-[#CFA458]/45 bg-[#15221F] text-[#F5EFE6] hover:border-[#CFA458]",
        audio: "royal" as const,
        rsvp: "royal" as const,
        calendar: "royal" as const,
      }
    : {
        bg: "bg-[#110E10] text-[#F7F2EC]",
        bar: "border-[#D4B06E]/25 bg-[#110E10]/92",
        surface: "bg-[#1B1417] border-[#D4B06E]/30",
        band: "bg-[#641F32]/30",
        accent: "text-[#D4B06E]",
        divider: "divide-[#D4B06E]/20",
        btnPrimary: "bg-[#D4B06E] text-[#110E10] hover:bg-[#E7DED2]",
        btnSecondary: "border-[#D4B06E]/45 bg-[#1B1417] text-[#F7F2EC] hover:border-[#D4B06E]",
        audio: "glamour" as const,
        rsvp: "glamour" as const,
        calendar: "glamour" as const,
      };

  const showMusic = isSectionVisible(data, "musica") && Boolean(data.audioOpcional);

  return (
    <div className={cn("@container relative min-h-[640px] w-full overflow-x-clip", palette.bg)}>
      {/* Barra nocturna compacta */}
      <div
        className={cn(
          "sticky top-0 z-30 flex items-center justify-between gap-2 border-b px-3.5 py-2.5 backdrop-blur-md sm:px-5 sm:py-3",
          palette.bar,
        )}
      >
        <span className={cn("min-w-0 truncate font-editorial text-xs uppercase tracking-[0.2em]", palette.accent)}>
          {data.monograma} · {data.estiloNombre}
        </span>
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {showMusic && data.audioOpcional && (
            <InvitationAudioControl
              tituloPista={data.audioOpcional.tituloPista}
              interprete={data.audioOpcional.interprete}
              variant={palette.audio}
            />
          )}
          {opened && (
            <button
              type="button"
              onClick={() => setOpened(false)}
              aria-label="Cerrar velada"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-current/25 text-current/80 hover:text-current"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {!opened ? (
          isCrestGate ? (
            /* GOLDEN EVENING — Portón heráldico en esmeralda & oro */
            <motion.div
              key="crest-gate-cover"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="relative flex min-h-[600px] items-center justify-center bg-[radial-gradient(circle_at_top,#4B1D30_0%,#101A18_70%)] px-4 py-12 text-center sm:px-6"
            >
              <div className="relative w-full max-w-md border border-[#CFA458]/45 bg-[#15221F]/92 p-6 sm:p-10">
                <div className="pointer-events-none absolute inset-2 border border-[#CFA458]/20" />
                <Crown className="mx-auto h-6 w-6 text-[#CFA458]" />
                <p className="mt-4 text-[10px] uppercase tracking-[0.28em] text-[#CFA458]">
                  {data.etiquetaSuperior}
                </p>

                <div className="mx-auto my-8 flex h-24 w-24 rotate-45 items-center justify-center border border-[#CFA458]/60">
                  <span className="-rotate-45 font-editorial text-xl tracking-[0.16em] text-[#CFA458]">
                    {data.monograma}
                  </span>
                </div>

                <h2 className="break-words font-editorial text-[clamp(2rem,8vw,2.9rem)] font-normal">
                  {data.tituloPrincipal}
                </h2>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.2em] opacity-70">
                  {data.fechaLegible}
                </p>

                <button
                  type="button"
                  onClick={() => setOpened(true)}
                  className={cn(
                    "relative z-10 mt-8 min-h-[48px] w-full px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] transition-colors",
                    palette.btnPrimary,
                  )}
                >
                  Acceder a la Recepción
                </button>
              </div>
            </motion.div>
          ) : (
            /* BLACK MAJESTY — Telón cinematográfico borgoña y terciopelo */
            <motion.div
              key="velvet-cinema-cover"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="relative flex min-h-[600px] flex-col items-center justify-between overflow-hidden bg-[#110E10] px-4 py-12 text-center sm:px-6"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-[#641F32]/55 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-[#641F32]/55 to-transparent"
              />

              <p className="relative z-10 text-[10px] uppercase tracking-[0.3em] text-[#D4B06E]">
                {data.etiquetaSuperior}
              </p>

              <div className="relative z-10 my-6 w-full max-w-md space-y-4">
                <div className="mx-auto flex h-22 w-22 items-center justify-center rounded-full border border-[#D4B06E]/60 bg-[#641F32]/55 shadow-[0_0_45px_rgba(212,176,110,0.22)]">
                  <span className="font-editorial text-2xl tracking-widest text-[#D4B06E]">
                    {data.monograma}
                  </span>
                </div>
                <h2 className="break-words font-editorial text-[clamp(2.1rem,8.5vw,3.2rem)] font-normal leading-tight">
                  {data.tituloPrincipal}
                </h2>
                <ArtDecoFiligree className="text-[#D4B06E]" />
                <p className="font-serif text-base italic opacity-80 sm:text-lg">
                  “{data.citaDedicatoria}”
                </p>
              </div>

              <button
                type="button"
                onClick={() => setOpened(true)}
                className="relative z-10 inline-flex min-h-[48px] w-full max-w-xs items-center justify-center gap-2 rounded-lg border border-[#D4B06E]/60 bg-[#641F32] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-[#F7F2EC] transition-colors hover:bg-[#D4B06E] hover:text-[#110E10]"
              >
                <Sparkles className="h-3.5 w-3.5 shrink-0" />
                Iniciar Velada
              </button>
            </motion.div>
          )
        ) : (
          <motion.div
            key="glamour-opened"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45 }}
            className={cn("divide-y", palette.divider)}
          >
            {/* Protagonista + Retrato */}
            {isSectionVisible(data, "protagonista") && (
              <section className="relative overflow-hidden">
                <div className="relative h-72 w-full sm:h-96">
                  <Image
                    src={heroSrc}
                    alt={data.fotografias.portada.alt || data.tituloPrincipal}
                    fill
                    sizes="100vw"
                    className="object-cover opacity-70"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
                </div>

                <div className="relative -mt-12 px-4 pb-10 text-center sm:-mt-16 sm:px-8">
                  <span className={cn("inline-block border border-current/35 bg-black/75 px-4 py-1 text-[10px] uppercase tracking-[0.26em]", palette.accent)}>
                    {data.subtituloProtagonista}
                  </span>
                  <h2 className="mt-3 break-words font-editorial text-[clamp(2.1rem,8.5vw,3.4rem)] font-normal leading-tight">
                    {data.tituloPrincipal}
                  </h2>
                  <ArtDecoFiligree className={cn("my-3", palette.accent)} />

                  {isSectionVisible(data, "mensaje") && (
                    <p className="mx-auto max-w-lg font-serif text-base italic opacity-80 sm:text-lg">
                      “{data.citaDedicatoria}”
                    </p>
                  )}

                  {isSectionVisible(data, "familiares") && (data.anfitriones || data.padrinos) && (
                    <div className="mx-auto mt-6 grid max-w-xl gap-3 @[540px]:grid-cols-2">
                      {data.anfitriones && (
                        <div className={cn("border p-4", palette.surface)}>
                          <p className={cn("text-[10px] uppercase tracking-[0.2em]", palette.accent)}>
                            {data.anfitriones.etiqueta}
                          </p>
                          <p className="mt-1 font-serif text-base">
                            {data.anfitriones.nombres.join(" & ")}
                          </p>
                        </div>
                      )}
                      {data.padrinos && (
                        <div className={cn("border p-4", palette.surface)}>
                          <p className={cn("text-[10px] uppercase tracking-[0.2em]", palette.accent)}>
                            {data.padrinos.etiqueta}
                          </p>
                          <p className="mt-1 font-serif text-base">
                            {data.padrinos.nombres.join(" & ")}
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </section>
            )}

            {/* Calendario y Cuenta regresiva */}
            {(isSectionVisible(data, "calendario") || isSectionVisible(data, "cuenta_regresiva")) && (
              <section className={cn("px-4 py-10 text-center sm:px-8", palette.band)}>
                <div className="mx-auto grid max-w-3xl items-center gap-7 @[680px]:grid-cols-2">
                  {isSectionVisible(data, "calendario") && (
                    <InvitationCalendarCard
                      fechaIso={data.fechaIso}
                      fechaLegible={data.fechaLegible}
                      variant={palette.calendar}
                    />
                  )}

                  {isSectionVisible(data, "cuenta_regresiva") && (
                    <div>
                      <p className={cn("font-mono text-[11px] uppercase tracking-[0.24em]", palette.accent)}>
                        {data.horaPrincipal}
                      </p>
                      <div className="mx-auto mt-4 grid max-w-sm grid-cols-4 divide-x divide-current/20 border border-current/25 bg-black/35">
                        {[
                          { label: "Días", val: countdown.days },
                          { label: "Hrs", val: countdown.hours },
                          { label: "Min", val: countdown.minutes },
                          { label: "Seg", val: countdown.seconds },
                        ].map((unit) => (
                          <div key={unit.label} className="py-3.5">
                            <p className={cn("font-editorial text-xl sm:text-3xl", palette.accent)}>
                              {countdown.mounted ? String(unit.val).padStart(2, "0") : "--"}
                            </p>
                            <p className="mt-1 text-[9px] uppercase tracking-[0.16em] opacity-60">
                              {unit.label}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </section>
            )}

            {/* Programa de Actos */}
            {isSectionVisible(data, "itinerario") && (
              <section className="px-4 py-10 sm:px-8">
                <p className={cn("text-center text-[10px] uppercase tracking-[0.28em]", palette.accent)}>
                  {isCrestGate ? "Programa de Recepción" : "Actos de la Velada"}
                </p>
                <div className="mx-auto mt-6 max-w-2xl space-y-3.5">
                  {data.itinerario.map((step, i) => (
                    <div
                      key={step.titulo}
                      className={cn(
                        "flex flex-col justify-between gap-2 border-l-2 border-current p-4 @[540px]:flex-row @[540px]:items-center @[540px]:p-5",
                        palette.surface,
                      )}
                    >
                      <div className="min-w-0">
                        <span className={cn("font-mono text-[10px] uppercase tracking-[0.2em]", palette.accent)}>
                          Acto 0{i + 1} · {step.hora}
                        </span>
                        <h3 className="mt-1 font-editorial text-xl">{step.titulo}</h3>
                        <p className="text-xs opacity-75">{step.lugar}</p>
                      </div>
                      {step.detalle && (
                        <span className="text-xs italic opacity-75">{step.detalle}</span>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Ubicación (Maps + Waze) y Vestimenta */}
            {(isSectionVisible(data, "ubicacion") || isSectionVisible(data, "vestimenta")) && (
              <section className="grid gap-6 px-4 py-10 @[560px]:px-8 @[680px]:grid-cols-2">
                {isSectionVisible(data, "ubicacion") && (
                  <div className={cn("flex flex-col justify-between border p-5 sm:p-6", palette.surface)}>
                    <div>
                      <p className={cn("text-[10px] uppercase tracking-[0.24em]", palette.accent)}>
                        Sede de Gala
                      </p>
                      <h3 className="mt-2 font-editorial text-2xl">{data.ubicacion.recinto}</h3>
                      <p className="mt-2 flex items-start gap-2 text-sm opacity-80">
                        <MapPin className={cn("mt-0.5 h-4 w-4 shrink-0", palette.accent)} />
                        <span>
                          {data.ubicacion.direccion}, {data.ubicacion.ciudad}
                        </span>
                      </p>
                    </div>
                    <div className="mt-6">
                      <InvitationLocationActions
                        mapsUrl={data.ubicacion.mapsUrl}
                        wazeUrl={data.ubicacion.wazeUrl}
                        primaryClass={palette.btnPrimary}
                        secondaryClass={palette.btnSecondary}
                      />
                    </div>
                  </div>
                )}

                {isSectionVisible(data, "vestimenta") && (
                  <div className={cn("border p-5 sm:p-6", palette.surface)}>
                    <p className={cn("text-[10px] uppercase tracking-[0.24em]", palette.accent)}>
                      Protocolo de Vestimenta
                    </p>
                    <h3 className="mt-2 font-editorial text-2xl">{data.vestimenta.etiqueta}</h3>
                    <p className="mt-2 text-xs leading-relaxed opacity-75">
                      {data.vestimenta.indicacion}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-3">
                      {data.vestimenta.paletaSugerida.map((c) => (
                        <div key={c.nombre} className="flex flex-col items-center gap-1">
                          <span
                            className="h-6 w-6 rounded-full border border-white/30"
                            style={{ backgroundColor: c.hex }}
                          />
                          <span className="text-[10px] opacity-70">{c.nombre}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </section>
            )}

            {/* Galería */}
            {isSectionVisible(data, "galeria") && (
              <section className="px-4 py-10 sm:px-8">
                <p className={cn("mb-4 text-center text-[10px] uppercase tracking-[0.28em]", palette.accent)}>
                  Galería Nocturna
                </p>
                <div className="mx-auto max-w-3xl">
                  <InvitationGallery
                    images={data.fotografias.galeria}
                    fallbackTitle={data.tituloPrincipal}
                    frameClass={palette.surface}
                  />
                </div>
              </section>
            )}

            {/* RSVP */}
            {isSectionVisible(data, "rsvp") && (
              <section className="px-4 py-10 sm:px-8">
                <div className="mx-auto max-w-lg">
                  <h3 className="mb-5 text-center font-editorial text-3xl">
                    Confirmar Presencia
                  </h3>
                  <InvitationRsvpForm
                    rsvpConfig={data.rsvpConfig}
                    protagonista={data.tituloPrincipal}
                    variant={palette.rsvp}
                  />
                </div>
              </section>
            )}

            {/* Agradecimiento Final */}
            {isSectionVisible(data, "agradecimiento") && data.agradecimientoFinal && (
              <section className="px-5 py-12 text-center sm:px-8">
                <ArtDecoFiligree className={cn("mb-4", palette.accent)} />
                <h3 className="font-editorial text-2xl sm:text-3xl">
                  {data.agradecimientoFinal.titulo}
                </h3>
                <p className="mx-auto mt-2 max-w-md text-sm opacity-75">
                  {data.agradecimientoFinal.mensaje}
                </p>
                <p className={cn("mt-4 font-serif text-xl italic", palette.accent)}>
                  {data.agradecimientoFinal.firma}
                </p>
              </section>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
