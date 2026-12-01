"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Calendar, Clock, Gift, Hotel, MapPin, RotateCcw } from "lucide-react";
import { resolveMediaUrl } from "@/lib/media/cloudinary";
import type { InvitationContentData, InvitationSectionKey } from "@/types/domain";
import { cn } from "@/lib/utils";
import { InvitationAudioControl } from "../shared/InvitationAudioControl";
import { InvitationCalendarCard } from "../shared/InvitationCalendarCard";
import { InvitationGallery } from "../shared/InvitationGallery";
import { InvitationLocationActions } from "../shared/InvitationLocationActions";
import { InvitationRsvpForm } from "../shared/InvitationRsvpForm";
import { BotanicalVineDivider } from "../shared/Ornaments";
import { useInvitationCountdown } from "../shared/useInvitationCountdown";

interface Props {
  data: InvitationContentData;
}

function isSectionVisible(data: InvitationContentData, key: InvitationSectionKey): boolean {
  if (!data.seccionesVisibles || data.seccionesVisibles.length === 0) return true;
  return data.seccionesVisibles.includes(key);
}

export function RomanticAtelierExperience({ data }: Props) {
  const [opened, setOpened] = useState(false);
  const countdown = useInvitationCountdown(data.fechaIso);
  const isSplitWedding = data.arquitectura === "pearl-ribbon-split";

  const heroSrc = resolveMediaUrl(data.fotografias.portada, { width: 1200 });
  const secSrc = resolveMediaUrl(data.fotografias.secundaria, { width: 900 });

  // Rose Ceremony (Floral) vs Pearl Bow (Romántico)
  const palette = isSplitWedding
    ? {
        bg: "bg-[#FAF7F2] text-[#2D2724]",
        bar: "border-[#B99A78]/25 bg-[#FAF7F2]/92",
        tag: "text-[#73826D]",
        accent: "text-[#B99A78]",
        divider: "divide-[#B99A78]/20",
        surface: "bg-white border-[#B99A78]/30",
        softBg: "bg-[#EFE8DC]/55",
        btnPrimary: "bg-[#2D2724] text-[#FAF7F2] hover:bg-[#73826D]",
        btnSecondary: "border-[#B99A78]/45 bg-white text-[#2D2724] hover:border-[#2D2724]",
        audio: "romantic" as const,
        rsvp: "romantic" as const,
        calendar: "romantic" as const,
      }
    : {
        bg: "bg-[#FDF6F7] text-[#4E1E2B]",
        bar: "border-[#C97A88]/25 bg-[#FDF6F7]/92",
        tag: "text-[#6B7F6E]",
        accent: "text-[#C97A88]",
        divider: "divide-[#C97A88]/20",
        surface: "bg-white border-[#C97A88]/30",
        softBg: "bg-[#F8E9EC]/60",
        btnPrimary: "bg-[#4E1E2B] text-white hover:bg-[#6B7F6E]",
        btnSecondary: "border-[#C97A88]/45 bg-white text-[#4E1E2B] hover:border-[#4E1E2B]",
        audio: "floral" as const,
        rsvp: "floral" as const,
        calendar: "floral" as const,
      };

  const showMusic = isSectionVisible(data, "musica") && Boolean(data.audioOpcional);

  return (
    <div className={cn("@container relative min-h-[640px] w-full overflow-x-clip", palette.bg)}>
      {/* Barra superior adaptable desde 320px */}
      <div
        className={cn(
          "sticky top-0 z-30 flex items-center justify-between gap-2 border-b px-3.5 py-2.5 backdrop-blur-md sm:px-5 sm:py-3",
          palette.bar,
        )}
      >
        <span className="min-w-0 truncate font-serif text-xs italic sm:text-sm">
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
              aria-label="Volver a la portada"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-current/20 bg-white text-current/80 hover:text-current"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {!opened ? (
          isSplitWedding ? (
            /* PEARL BOW — Puertas de lino con broche de perlas */
            <motion.div
              key="pearl-split-cover"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="relative flex min-h-[600px] items-center justify-center bg-[#EFE8DC]/70 px-4 py-12 sm:px-6"
            >
              <div className="pointer-events-none absolute inset-y-0 left-0 w-1/2 border-r border-[#B99A78]/25 bg-[#FAF7F2]/85" />
              <div className="pointer-events-none absolute inset-y-0 right-0 w-1/2 bg-[#FAF7F2]/70" />

              <div className="relative z-10 w-full max-w-md rounded-3xl border border-[#B99A78]/40 bg-white/95 px-5 py-10 text-center shadow-xl sm:px-8 sm:py-12">
                <div className="flex items-center justify-center gap-1.5">
                  <span className="h-2 w-2 rounded-full border border-[#B99A78]/60 bg-[#FAF7F2]" />
                  <span className="h-3 w-3 rounded-full border border-[#B99A78]/70 bg-white" />
                  <span className="h-4 w-4 rounded-full border border-[#B99A78] bg-[#FAF7F2]" />
                  <span className="h-3 w-3 rounded-full border border-[#B99A78]/70 bg-white" />
                  <span className="h-2 w-2 rounded-full border border-[#B99A78]/60 bg-[#FAF7F2]" />
                </div>

                <p className="mt-5 text-[10px] uppercase tracking-[0.28em] text-[#73826D]">
                  {data.etiquetaSuperior}
                </p>
                <h2 className="mt-3 break-words font-serif text-[clamp(2rem,8vw,3rem)] leading-tight font-normal">
                  {data.tituloPrincipal}
                </h2>
                <p className="mt-2 font-script text-3xl text-[#B99A78]">
                  {data.subtituloProtagonista}
                </p>
                <p className="mt-4 font-mono text-[11px] tracking-widest opacity-70">
                  {data.fechaLegible}
                </p>

                <button
                  type="button"
                  onClick={() => setOpened(true)}
                  className={cn(
                    "mt-8 min-h-[48px] w-full rounded-full px-6 py-3.5 text-xs font-medium uppercase tracking-[0.2em] transition-colors",
                    palette.btnPrimary,
                  )}
                >
                  Desatar cinta nupcial
                </button>
              </div>
            </motion.div>
          ) : (
            /* ROSE CEREMONY — Sobre floral con sello de cera y lazo */
            <motion.div
              key="satin-envelope-cover"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="relative flex min-h-[600px] items-center justify-center bg-gradient-to-b from-[#FDF6F7] via-[#F7E5E8] to-[#FDF6F7] px-4 py-12 sm:px-6"
            >
              <div className="relative w-full max-w-md overflow-hidden rounded-3xl border border-[#C97A88]/40 bg-white px-5 py-10 text-center shadow-[0_25px_60px_-25px_rgba(78,30,43,0.22)] sm:px-8 sm:py-12">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 right-0 left-0 h-24 bg-gradient-to-b from-[#C97A88]/20 to-transparent [clip-path:polygon(0_0,100%_0,50%_100%)]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-20 right-0 left-0 h-2.5 bg-gradient-to-r from-[#C97A88]/30 via-[#6B7F6E]/25 to-[#C97A88]/30"
                />

                <div className="relative z-10 mx-auto mt-5 flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#C97A88]/60 bg-[#FDF6F7] sm:h-24 sm:w-24">
                  <div className="flex h-15 w-15 items-center justify-center rounded-full border border-[#6B7F6E]/45 bg-white sm:h-18 sm:w-18">
                    <span className="font-script text-3xl text-[#4E1E2B] sm:text-4xl">
                      {data.monograma}
                    </span>
                  </div>
                </div>

                <p className="mt-7 text-[10px] uppercase tracking-[0.28em] text-[#6B7F6E]">
                  {data.etiquetaSuperior}
                </p>
                <h2 className="mt-2 break-words font-script text-[clamp(2.25rem,9.5vw,3.4rem)] leading-tight text-[#4E1E2B]">
                  {data.tituloPrincipal}
                </h2>
                <BotanicalVineDivider className="my-3 text-[#6B7F6E]" />
                <p className="font-serif text-base italic opacity-85 sm:text-lg">
                  “{data.citaDedicatoria}”
                </p>
                <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.18em] opacity-65">
                  {data.fechaLegible}
                </p>

                <button
                  type="button"
                  onClick={() => setOpened(true)}
                  className={cn(
                    "mt-7 min-h-[48px] w-full rounded-full px-6 py-3.5 text-xs font-medium uppercase tracking-[0.2em] transition-colors",
                    palette.btnPrimary,
                  )}
                >
                  Desatar lazo y abrir sobre
                </button>
              </div>
            </motion.div>
          )
        ) : (
          <motion.div
            key="romantic-opened"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className={palette.divider + " divide-y"}
          >
            {/* Protagonista y Fotografía */}
            {isSectionVisible(data, "protagonista") &&
              (isSplitWedding ? (
                <section className="grid items-center gap-8 px-4 py-10 @[560px]:px-8 @[680px]:grid-cols-12">
                  <div className="min-w-0 @[680px]:col-span-6">
                    <p className={cn("text-[10px] uppercase tracking-[0.26em]", palette.tag)}>
                      {data.etiquetaSuperior}
                    </p>
                    <h2 className="mt-3 break-words font-serif text-[clamp(2.1rem,8vw,3.2rem)] leading-tight font-normal">
                      {data.tituloPrincipal}
                    </h2>
                    <p className={cn("mt-1.5 font-script text-3xl", palette.accent)}>
                      {data.subtituloProtagonista}
                    </p>
                    {isSectionVisible(data, "mensaje") && (
                      <p className="mt-4 text-sm leading-relaxed opacity-85">
                        “{data.citaDedicatoria}”
                      </p>
                    )}
                    {isSectionVisible(data, "familiares") && data.anfitriones && (
                      <div className="mt-5 border-l-2 border-[#B99A78] pl-4">
                        <p className="text-[10px] uppercase tracking-[0.2em] opacity-65">
                          {data.anfitriones.etiqueta}
                        </p>
                        <p className="mt-1 font-serif text-lg">
                          {data.anfitriones.nombres.join(" · ")}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-3 @[680px]:col-span-6">
                    <div className="relative aspect-[3/4] overflow-hidden rounded-t-full border border-[#B99A78]/40 bg-white">
                      <Image
                        src={heroSrc}
                        alt={data.fotografias.portada.alt || data.tituloPrincipal}
                        fill
                        sizes="(max-width: 768px) 44vw, 280px"
                        className="object-cover"
                      />
                    </div>
                    <div className="relative mt-6 aspect-[3/4] overflow-hidden rounded-b-full border border-[#73826D]/35 bg-white">
                      <Image
                        src={secSrc}
                        alt={data.fotografias.secundaria.alt || data.tituloPrincipal}
                        fill
                        sizes="(max-width: 768px) 44vw, 280px"
                        className="object-cover"
                      />
                    </div>
                  </div>
                </section>
              ) : (
                <section className="px-4 py-10 text-center sm:px-8">
                  <p className={cn("text-[10px] uppercase tracking-[0.28em]", palette.tag)}>
                    {data.subtituloProtagonista}
                  </p>
                  <h2 className="mt-2 break-words font-script text-[clamp(2.4rem,10vw,3.75rem)] leading-tight">
                    {data.tituloPrincipal}
                  </h2>
                  <BotanicalVineDivider className="my-3 text-[#6B7F6E]" />

                  <div className="mx-auto mt-5 w-full max-w-[280px] overflow-hidden rounded-t-[9rem] rounded-b-3xl border-4 border-white shadow-lg sm:max-w-xs">
                    <div className="relative aspect-[4/5] bg-white">
                      <Image
                        src={heroSrc}
                        alt={data.fotografias.portada.alt || data.tituloPrincipal}
                        fill
                        sizes="320px"
                        className="object-cover object-top"
                      />
                    </div>
                  </div>

                  {isSectionVisible(data, "mensaje") && (
                    <p className="mx-auto mt-6 max-w-lg font-serif text-lg italic opacity-90 sm:text-xl">
                      “{data.citaDedicatoria}”
                    </p>
                  )}

                  {isSectionVisible(data, "familiares") && (data.anfitriones || data.padrinos) && (
                    <div className="mx-auto mt-7 grid max-w-xl gap-3.5 @[540px]:grid-cols-2">
                      {data.anfitriones && (
                        <div className={cn("rounded-2xl border p-4", palette.surface)}>
                          <p className={cn("text-[10px] uppercase tracking-[0.2em]", palette.tag)}>
                            {data.anfitriones.etiqueta}
                          </p>
                          <p className="mt-1.5 font-serif text-base sm:text-lg">
                            {data.anfitriones.nombres.join(" & ")}
                          </p>
                        </div>
                      )}
                      {data.padrinos && (
                        <div className={cn("rounded-2xl border p-4", palette.surface)}>
                          <p className={cn("text-[10px] uppercase tracking-[0.2em]", palette.tag)}>
                            {data.padrinos.etiqueta}
                          </p>
                          <p className="mt-1.5 font-serif text-base sm:text-lg">
                            {data.padrinos.nombres.join(" & ")}
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </section>
              ))}

            {/* Fecha, Calendario y Cuenta Regresiva */}
            {(isSectionVisible(data, "calendario") || isSectionVisible(data, "cuenta_regresiva")) && (
              <section className={cn("px-4 py-10 text-center sm:px-8", palette.softBg)}>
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
                      <div className="inline-flex items-center gap-2 rounded-full border border-current/15 bg-white px-4 py-1.5 text-xs">
                        <Calendar className={cn("h-3.5 w-3.5", palette.accent)} />
                        {data.horaPrincipal}
                      </div>
                      <p className={cn("mt-4 text-[10px] uppercase tracking-[0.24em]", palette.tag)}>
                        Faltan tan solo
                      </p>
                      <div className="mx-auto mt-3 grid max-w-sm grid-cols-4 gap-1.5 sm:gap-2.5">
                        {[
                          { label: "Días", val: countdown.days },
                          { label: "Horas", val: countdown.hours },
                          { label: "Min", val: countdown.minutes },
                          { label: "Seg", val: countdown.seconds },
                        ].map((unit) => (
                          <div
                            key={unit.label}
                            className={cn(
                              "flex flex-col items-center justify-center rounded-2xl border py-3",
                              palette.surface,
                            )}
                          >
                            <span className="font-serif text-xl font-medium sm:text-3xl">
                              {countdown.mounted ? String(unit.val).padStart(2, "0") : "--"}
                            </span>
                            <span className="mt-0.5 text-[9px] uppercase tracking-[0.14em] opacity-65">
                              {unit.label}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </section>
            )}

            {/* Itinerario y Ubicación (Maps + Waze) */}
            {(isSectionVisible(data, "itinerario") || isSectionVisible(data, "ubicacion")) && (
              <section className="grid gap-7 px-4 py-10 @[560px]:px-8 @[680px]:grid-cols-2">
                {isSectionVisible(data, "itinerario") && (
                  <div className="min-w-0 space-y-3.5">
                    <p className={cn("text-[10px] uppercase tracking-[0.26em]", palette.tag)}>
                      Itinerario
                    </p>
                    {data.itinerario.map((item) => (
                      <div key={item.titulo} className={cn("rounded-2xl border p-4", palette.surface)}>
                        <div className={cn("flex items-center gap-2 font-mono text-[11px]", palette.accent)}>
                          <Clock className="h-3.5 w-3.5 shrink-0" />
                          {item.hora}
                        </div>
                        <h3 className="mt-1 font-serif text-xl">{item.titulo}</h3>
                        <p className="text-xs opacity-80">{item.lugar}</p>
                        {item.detalle && <p className="mt-1 text-[11px] opacity-65">{item.detalle}</p>}
                      </div>
                    ))}
                  </div>
                )}

                {isSectionVisible(data, "ubicacion") && (
                  <div className={cn("flex min-w-0 flex-col justify-between rounded-3xl border p-5 sm:p-6", palette.surface)}>
                    <div>
                      <p className={cn("text-[10px] uppercase tracking-[0.26em]", palette.tag)}>
                        Ubicación &amp; Llegada
                      </p>
                      <h3 className="mt-2 font-serif text-2xl">{data.ubicacion.recinto}</h3>
                      <p className="mt-1.5 flex items-start gap-2 text-sm opacity-85">
                        <MapPin className={cn("mt-0.5 h-4 w-4 shrink-0", palette.accent)} />
                        <span>
                          {data.ubicacion.direccion} · {data.ubicacion.ciudad}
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

            {/* Secciones opcionales nupciales */}
            {data.seccionesOpcionales && (
              <section className={cn("grid gap-4 px-4 py-8 @[540px]:grid-cols-2 @[540px]:px-8", palette.softBg)}>
                {data.seccionesOpcionales.mesaRegalosNota && (
                  <div className={cn("rounded-2xl border p-5", palette.surface)}>
                    <div className={cn("flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em]", palette.tag)}>
                      <Gift className="h-4 w-4 shrink-0" />
                      Mesa de Regalos
                    </div>
                    <p className="mt-2 text-sm opacity-85">
                      {data.seccionesOpcionales.mesaRegalosNota}
                    </p>
                  </div>
                )}
                {data.seccionesOpcionales.hospedajeNota && (
                  <div className={cn("rounded-2xl border p-5", palette.surface)}>
                    <div className={cn("flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em]", palette.tag)}>
                      <Hotel className="h-4 w-4 shrink-0" />
                      Hospedaje Sugerido
                    </div>
                    <p className="mt-2 text-sm opacity-85">
                      {data.seccionesOpcionales.hospedajeNota}
                    </p>
                  </div>
                )}
              </section>
            )}

            {/* Galería & Vestimenta */}
            {(isSectionVisible(data, "galeria") || isSectionVisible(data, "vestimenta")) && (
              <section className="grid gap-7 px-4 py-10 @[560px]:px-8 @[680px]:grid-cols-12">
                {isSectionVisible(data, "galeria") && (
                  <div className="min-w-0 @[680px]:col-span-7">
                    <p className={cn("mb-3 text-[10px] uppercase tracking-[0.26em]", palette.tag)}>
                      Galería de Recuerdos
                    </p>
                    <InvitationGallery
                      images={data.fotografias.galeria}
                      fallbackTitle={data.tituloPrincipal}
                      frameClass={palette.surface}
                    />
                  </div>
                )}

                {isSectionVisible(data, "vestimenta") && (
                  <div className={cn("rounded-3xl border p-5 @[560px]:p-6 @[680px]:col-span-5", palette.surface)}>
                    <p className={cn("text-[10px] uppercase tracking-[0.26em]", palette.tag)}>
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
                            className="h-6 w-6 rounded-full border border-black/15"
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

            {/* Confirmación RSVP */}
            {isSectionVisible(data, "rsvp") && (
              <section className={cn("px-4 py-10 sm:px-8", palette.softBg)}>
                <div className="mx-auto max-w-lg">
                  <h3 className="mb-5 text-center font-serif text-3xl">
                    Confirmar Asistencia
                  </h3>
                  <InvitationRsvpForm
                    rsvpConfig={data.rsvpConfig}
                    protagonista={data.tituloPrincipal}
                    variant={palette.rsvp}
                  />
                </div>
              </section>
            )}

            {/* Mensaje final de agradecimiento */}
            {isSectionVisible(data, "agradecimiento") && data.agradecimientoFinal && (
              <section className="px-5 py-12 text-center sm:px-8">
                <BotanicalVineDivider className="mb-4 text-[#6B7F6E]" />
                <h3 className="font-serif text-2xl sm:text-3xl">
                  {data.agradecimientoFinal.titulo}
                </h3>
                <p className="mx-auto mt-2 max-w-md text-sm opacity-80">
                  {data.agradecimientoFinal.mensaje}
                </p>
                <p className="mt-4 font-script text-3xl opacity-90">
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
