"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { MapPin, RotateCcw, Sparkles } from "lucide-react";
import { resolveMediaUrl } from "@/lib/media/cloudinary";
import type { InvitationContentData, InvitationSectionKey } from "@/types/domain";
import { cn } from "@/lib/utils";
import { InvitationAudioControl } from "../shared/InvitationAudioControl";
import { InvitationCalendarCard } from "../shared/InvitationCalendarCard";
import { InvitationGallery } from "../shared/InvitationGallery";
import { InvitationLocationActions } from "../shared/InvitationLocationActions";
import { InvitationRsvpForm } from "../shared/InvitationRsvpForm";
import {
  CelestialOrbitDivider,
  FairytaleCastleSilhouette,
  FairytaleTiaraCrest,
} from "../shared/Ornaments";
import { useInvitationCountdown } from "../shared/useInvitationCountdown";

interface Props {
  data: InvitationContentData;
}

function isSectionVisible(data: InvitationContentData, key: InvitationSectionKey): boolean {
  if (!data.seccionesVisibles || data.seccionesVisibles.length === 0) return true;
  return data.seccionesVisibles.includes(key);
}

export function PearlDreamsExperience({ data }: Props) {
  const [opened, setOpened] = useState(false);
  const countdown = useInvitationCountdown(data.fechaIso);
  const isCelestial = data.arquitectura === "celestial-halo-frames";

  const heroSrc = resolveMediaUrl(data.fotografias.portada, { width: 1200 });

  // Opal Princess (Azul cielo, lila real, blanco perlado) vs Starlight Celebration (Índigo crepuscular, lavanda, rosa estelar)
  const palette = isCelestial
    ? {
        bg: "bg-gradient-to-b from-[#191830] via-[#232145] to-[#191830] text-[#F8F7FC]",
        bar: "border-[#C8BEE8]/25 bg-[#191830]/90",
        surface: "bg-[#232242]/85 border-[#C8BEE8]/30 text-[#F8F7FC]",
        accent: "text-[#E8B7C8]",
        tag: "text-[#C8BEE8]",
        btnPrimary: "bg-[#C8BEE8] text-[#191830] hover:bg-[#E8B7C8]",
        btnSecondary: "border-[#C8BEE8]/45 bg-[#191830] text-[#F8F7FC] hover:border-[#E8B7C8]",
        audio: "starlight" as const,
        rsvp: "starlight" as const,
        calendar: "starlight" as const,
      }
    : {
        bg: "bg-gradient-to-br from-[#F4F6FC] via-[#ECE8F7] to-[#DCE8F8] text-[#4A4668]",
        bar: "border-white/80 bg-white/75",
        surface: "bg-white/75 border-white text-[#4A4668] backdrop-blur-xl",
        accent: "text-[#8D7AB8]",
        tag: "text-[#6B7E9E]",
        btnPrimary: "bg-[#8D7AB8] text-white hover:bg-[#4A4668]",
        btnSecondary: "border-[#8D7AB8]/45 bg-white/85 text-[#4A4668] hover:border-[#4A4668]",
        audio: "princess" as const,
        rsvp: "princess" as const,
        calendar: "princess" as const,
      };

  const showMusic = isSectionVisible(data, "musica") && Boolean(data.audioOpcional);

  return (
    <div className={cn("@container relative min-h-[640px] w-full overflow-x-clip", palette.bg)}>
      {/* Halos ambientales suaves */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -left-20 h-72 w-72 rounded-full bg-[#B8CCE8]/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-72 w-72 rounded-full bg-[#D9D5E9]/35 blur-3xl"
      />

      {/* Barra superior */}
      <div
        className={cn(
          "sticky top-0 z-30 flex items-center justify-between gap-2 border-b px-3.5 py-2.5 backdrop-blur-xl sm:px-5 sm:py-3",
          palette.bar,
        )}
      >
        <span className="min-w-0 truncate font-serif text-xs tracking-wide sm:text-sm">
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
              aria-label="Cerrar portada"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-current/25 bg-white/15 text-current"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {!opened ? (
          isCelestial ? (
            /* STARLIGHT CELEBRATION — Órbita celestial índigo y lavanda */
            <motion.div
              key="celestial-cover"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="relative flex min-h-[600px] flex-col items-center justify-center px-4 py-12 text-center sm:px-6"
            >
              <div className="relative flex h-56 w-56 items-center justify-center sm:h-64 sm:w-64">
                <div className="absolute inset-0 animate-[spin_28s_linear_infinite] rounded-full border border-dashed border-[#C8BEE8]/45" />
                <div className="absolute inset-4 rounded-full border border-[#E8B7C8]/45 bg-[#232242]/80 shadow-[0_0_55px_rgba(200,190,232,0.28)] backdrop-blur-xl" />
                <div className="relative z-10 px-5">
                  <Sparkles className="mx-auto h-5 w-5 text-[#E8B7C8]" />
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.24em] text-[#C8BEE8]">
                    {data.monograma}
                  </p>
                  <h2 className="mt-1 break-words font-serif text-2xl text-[#F8F7FC] sm:text-3xl">
                    {data.tituloPrincipal}
                  </h2>
                </div>
              </div>

              <CelestialOrbitDivider className="mt-5 text-[#E8B7C8]" />
              <p className="mt-3 text-xs uppercase tracking-[0.22em] text-[#C8BEE8]">
                {data.subtituloProtagonista} · {data.fechaLegible}
              </p>

              <button
                type="button"
                onClick={() => setOpened(true)}
                className={cn(
                  "mt-7 min-h-[48px] w-full max-w-xs rounded-full px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] transition-colors",
                  palette.btnPrimary,
                )}
              >
                Entrar bajo las estrellas
              </button>
            </motion.div>
          ) : (
            /* OPAL PRINCESS — Velo de cuento con corona y castillo original */
            <motion.div
              key="glass-veil-cover"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="relative flex min-h-[600px] items-center justify-center px-4 py-12 text-center sm:px-6"
            >
              <div className="relative w-full max-w-md rounded-3xl border border-white bg-white/70 px-5 py-10 shadow-[0_28px_70px_-28px_rgba(141,122,184,0.45)] backdrop-blur-2xl sm:px-8">
                <FairytaleTiaraCrest className="text-[#8D7AB8]" />

                <p className="mt-4 text-[10px] uppercase tracking-[0.28em] text-[#6B7E9E]">
                  {data.etiquetaSuperior}
                </p>
                <h2 className="mt-2 break-words font-serif text-[clamp(2.1rem,8.5vw,3rem)] font-normal text-[#4A4668]">
                  {data.tituloPrincipal}
                </h2>
                <p className="mt-3 font-serif text-base italic text-[#4A4668]/85">
                  “{data.citaDedicatoria}”
                </p>

                <FairytaleCastleSilhouette className="my-5 text-[#8D7AB8]" />

                <p className="font-mono text-[11px] text-[#6B7E9E]">{data.fechaLegible}</p>

                <button
                  type="button"
                  onClick={() => setOpened(true)}
                  className={cn(
                    "mt-7 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-xs font-medium uppercase tracking-[0.2em] shadow-md transition-colors",
                    palette.btnPrimary,
                  )}
                >
                  <Sparkles className="h-3.5 w-3.5 shrink-0" />
                  Revelar Invitación
                </button>
              </div>
            </motion.div>
          )
        ) : (
          <motion.div
            key="pearl-opened"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45 }}
            className="space-y-6 px-4 py-8 sm:space-y-8 sm:px-8 sm:py-10"
          >
            {/* Protagonista */}
            {isSectionVisible(data, "protagonista") && (
              <section className={cn("rounded-3xl border p-5 @[560px]:p-8", palette.surface)}>
                <div className="grid items-center gap-7 @[680px]:grid-cols-12">
                  <div className="min-w-0 @[680px]:col-span-6">
                    {!isCelestial && (
                      <FairytaleTiaraCrest className="mx-0 mb-3 h-9 w-16 text-[#8D7AB8]" />
                    )}
                    <span className={cn("inline-block rounded-full border border-current/20 px-3.5 py-1 text-[10px] uppercase tracking-[0.22em]", palette.tag)}>
                      {data.subtituloProtagonista}
                    </span>
                    <h2 className="mt-3 break-words font-serif text-[clamp(2.1rem,8.5vw,3.1rem)] leading-tight font-normal">
                      {data.tituloPrincipal}
                    </h2>
                    {isSectionVisible(data, "mensaje") && (
                      <p className="mt-3 text-sm leading-relaxed opacity-85">
                        “{data.citaDedicatoria}”
                      </p>
                    )}

                    {isSectionVisible(data, "familiares") && (data.anfitriones || data.padrinos) && (
                      <div className="mt-5 space-y-2 border-t border-current/15 pt-4 text-xs">
                        {data.anfitriones && (
                          <p>
                            <span className="opacity-70">{data.anfitriones.etiqueta}: </span>
                            <strong className="font-medium">
                              {data.anfitriones.nombres.join(" & ")}
                            </strong>
                          </p>
                        )}
                        {data.padrinos && (
                          <p>
                            <span className="opacity-70">{data.padrinos.etiqueta}: </span>
                            <strong className="font-medium">
                              {data.padrinos.nombres.join(" & ")}
                            </strong>
                          </p>
                        )}
                      </div>
                    )}
                  </div>

                  <div
                    className={cn(
                      "relative aspect-[4/5] w-full overflow-hidden border-4 border-white/80 shadow-lg @[680px]:col-span-6",
                      isCelestial ? "rounded-3xl" : "rounded-[9rem]",
                    )}
                  >
                    <Image
                      src={heroSrc}
                      alt={data.fotografias.portada.alt || data.tituloPrincipal}
                      fill
                      sizes="(max-width: 768px) 92vw, 380px"
                      className="object-cover object-top"
                    />
                  </div>
                </div>
              </section>
            )}

            {/* Calendario y Cuenta regresiva */}
            {(isSectionVisible(data, "calendario") || isSectionVisible(data, "cuenta_regresiva")) && (
              <section className={cn("rounded-3xl border p-5 text-center sm:p-8", palette.surface)}>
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
                      <p className={cn("text-[10px] uppercase tracking-[0.26em]", palette.tag)}>
                        Cuenta Regresiva · {data.horaPrincipal}
                      </p>
                      <div className="mx-auto mt-4 grid max-w-sm grid-cols-4 gap-1.5 sm:gap-2.5">
                        {[
                          { label: "Días", val: countdown.days },
                          { label: "Hrs", val: countdown.hours },
                          { label: "Min", val: countdown.minutes },
                          { label: "Seg", val: countdown.seconds },
                        ].map((unit) => (
                          <div
                            key={unit.label}
                            className="rounded-2xl border border-current/20 bg-white/10 py-3"
                          >
                            <p className="font-serif text-xl sm:text-3xl">
                              {countdown.mounted ? String(unit.val).padStart(2, "0") : "--"}
                            </p>
                            <p className="text-[9px] uppercase tracking-[0.14em] opacity-70">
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

            {/* Itinerario & Ubicación (Maps + Waze) */}
            {(isSectionVisible(data, "itinerario") || isSectionVisible(data, "ubicacion")) && (
              <section className="grid gap-6 @[680px]:grid-cols-2">
                {isSectionVisible(data, "itinerario") && (
                  <div className="space-y-3">
                    {data.itinerario.map((step) => (
                      <div key={step.titulo} className={cn("rounded-3xl border p-5", palette.surface)}>
                        <span className={cn("font-mono text-[10px]", palette.accent)}>
                          {step.hora}
                        </span>
                        <h3 className="mt-1 font-serif text-xl">{step.titulo}</h3>
                        <p className="text-xs opacity-80">{step.lugar}</p>
                        {step.detalle && <p className="mt-1 text-[11px] opacity-65">{step.detalle}</p>}
                      </div>
                    ))}
                  </div>
                )}

                {isSectionVisible(data, "ubicacion") && (
                  <div className={cn("flex flex-col justify-between rounded-3xl border p-5 sm:p-6", palette.surface)}>
                    <div>
                      <p className={cn("text-[10px] uppercase tracking-[0.24em]", palette.tag)}>
                        Ubicación &amp; Llegada
                      </p>
                      <h3 className="mt-2 font-serif text-2xl">{data.ubicacion.recinto}</h3>
                      <p className="mt-1.5 flex items-start gap-2 text-sm opacity-85">
                        <MapPin className={cn("mt-0.5 h-4 w-4 shrink-0", palette.accent)} />
                        <span>
                          {data.ubicacion.direccion}, {data.ubicacion.ciudad}
                        </span>
                      </p>
                      <p className="mt-2 text-xs opacity-65">{data.ubicacion.referencia}</p>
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
              </section>
            )}

            {/* Galería & Dress Code */}
            {(isSectionVisible(data, "galeria") || isSectionVisible(data, "vestimenta")) && (
              <section className="grid gap-6 @[680px]:grid-cols-12">
                {isSectionVisible(data, "galeria") && (
                  <div className="@[680px]:col-span-7">
                    <InvitationGallery
                      images={data.fotografias.galeria}
                      fallbackTitle={data.tituloPrincipal}
                      frameClass="border-2 border-white/80"
                    />
                  </div>
                )}

                {isSectionVisible(data, "vestimenta") && (
                  <div className={cn("rounded-3xl border p-5 @[560px]:p-6 @[680px]:col-span-5", palette.surface)}>
                    <p className={cn("text-[10px] uppercase tracking-[0.24em]", palette.tag)}>
                      Código de Vestimenta
                    </p>
                    <h3 className="mt-2 font-serif text-2xl">{data.vestimenta.etiqueta}</h3>
                    <p className="mt-2 text-xs leading-relaxed opacity-80">
                      {data.vestimenta.indicacion}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-3">
                      {data.vestimenta.paletaSugerida.map((c) => (
                        <div key={c.nombre} className="flex flex-col items-center gap-1">
                          <span
                            className="h-6 w-6 rounded-full border border-white shadow-xs"
                            style={{ backgroundColor: c.hex }}
                          />
                          <span className="text-[10px] opacity-75">{c.nombre}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </section>
            )}

            {/* RSVP */}
            {isSectionVisible(data, "rsvp") && (
              <section className="mx-auto max-w-lg">
                <h3 className="mb-4 text-center font-serif text-3xl">
                  Confirmar Asistencia
                </h3>
                <InvitationRsvpForm
                  rsvpConfig={data.rsvpConfig}
                  protagonista={data.tituloPrincipal}
                  variant={palette.rsvp}
                />
              </section>
            )}

            {/* Agradecimiento final */}
            {isSectionVisible(data, "agradecimiento") && data.agradecimientoFinal && (
              <section className={cn("rounded-3xl border p-6 text-center sm:p-8", palette.surface)}>
                {isCelestial ? (
                  <CelestialOrbitDivider className="mb-3 text-[#E8B7C8]" />
                ) : (
                  <FairytaleCastleSilhouette className="mb-3 text-[#8D7AB8]" />
                )}
                <h3 className="font-serif text-2xl sm:text-3xl">
                  {data.agradecimientoFinal.titulo}
                </h3>
                <p className="mx-auto mt-2 max-w-md text-sm opacity-80">
                  {data.agradecimientoFinal.mensaje}
                </p>
                <p className={cn("mt-3 font-serif text-xl italic", palette.accent)}>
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
