"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, RotateCcw } from "lucide-react";
import { resolveMediaUrl } from "@/lib/media/cloudinary";
import type { InvitationContentData, InvitationSectionKey } from "@/types/domain";
import { cn } from "@/lib/utils";
import { InvitationAudioControl } from "../shared/InvitationAudioControl";
import { InvitationCalendarCard } from "../shared/InvitationCalendarCard";
import { InvitationGallery } from "../shared/InvitationGallery";
import { InvitationLocationActions } from "../shared/InvitationLocationActions";
import { InvitationRsvpForm } from "../shared/InvitationRsvpForm";
import { useInvitationCountdown } from "../shared/useInvitationCountdown";

interface Props {
  data: InvitationContentData;
}

function isSectionVisible(data: InvitationContentData, key: InvitationSectionKey): boolean {
  if (!data.seccionesVisibles || data.seccionesVisibles.length === 0) return true;
  return data.seccionesVisibles.includes(key);
}

export function EditorialMuseExperience({ data }: Props) {
  const [opened, setOpened] = useState(false);
  const countdown = useInvitationCountdown(data.fechaIso);
  const isLookbook = data.arquitectura === "asymmetric-lookbook";

  const heroSrc = resolveMediaUrl(data.fotografias.portada, { width: 1200 });
  const secSrc = resolveMediaUrl(data.fotografias.secundaria, { width: 900 });

  // The Editorial Bride (Blanco/Tinta) vs The Birthday Issue (Cobalto/Papel/Terracota)
  const palette = isLookbook
    ? {
        bg: "bg-white text-[#141414]",
        bar: "border-[#141414] bg-white/95",
        accent: "text-[#6F6A64]",
        softBg: "bg-[#F4F1EC]",
        border: "border-[#141414]",
        btnPrimary: "bg-[#141414] text-white hover:bg-[#333333]",
        btnSecondary: "border-[#141414] bg-white text-[#141414] hover:bg-[#141414] hover:text-white",
        audio: "editorial" as const,
        rsvp: "editorial" as const,
        calendar: "editorial" as const,
      }
    : {
        bg: "bg-[#F9F8F5] text-[#17223B]",
        bar: "border-[#17223B] bg-[#F9F8F5]/95",
        accent: "text-[#C05A46]",
        softBg: "bg-[#ECEAE3]",
        border: "border-[#17223B]",
        btnPrimary: "bg-[#C05A46] text-white hover:bg-[#17223B]",
        btnSecondary: "border-[#17223B] bg-white text-[#17223B] hover:bg-[#17223B] hover:text-white",
        audio: "cobalt" as const,
        rsvp: "cobalt" as const,
        calendar: "cobalt" as const,
      };

  const showMusic = isSectionVisible(data, "musica") && Boolean(data.audioOpcional);

  return (
    <div className={cn("@container relative min-h-[640px] w-full overflow-x-clip", palette.bg)}>
      {/* Cabecera tipográfica sharp */}
      <div
        className={cn(
          "sticky top-0 z-30 flex items-center justify-between gap-2 border-b px-3.5 py-2.5 backdrop-blur-sm sm:px-5 sm:py-3",
          palette.bar,
        )}
      >
        <span className="min-w-0 truncate font-mono text-[10px] uppercase tracking-[0.2em]">
          {data.monograma} {"//"} {data.estiloNombre}
        </span>
        <div className="flex shrink-0 items-center gap-2">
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
              className="inline-flex min-h-[36px] items-center gap-1.5 border border-current px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] hover:bg-black/5"
            >
              <RotateCcw className="h-3 w-3" />
              Portada
            </button>
          )}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {!opened ? (
          isLookbook ? (
            /* THE EDITORIAL BRIDE — Portada Split Lookbook */
            <motion.div
              key="lookbook-cover"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid min-h-[600px] bg-white @[680px]:grid-cols-12"
            >
              <div className="flex flex-col justify-between border-b border-[#141414] p-5 @[560px]:p-10 @[680px]:col-span-6 @[680px]:border-r @[680px]:border-b-0">
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-[#6F6A64]">
                  <span>{data.etiquetaSuperior}</span>
                  <span>NO. {data.edicionNumero ?? "01"}</span>
                </div>

                <div className="my-8">
                  <h2 className="break-words font-editorial text-[clamp(2.4rem,9vw,3.75rem)] leading-[0.94] font-normal tracking-tight text-[#141414]">
                    {data.tituloPrincipal}
                  </h2>
                  <p className="mt-4 font-mono text-xs uppercase tracking-[0.2em] text-[#6F6A64]">
                    {data.subtituloProtagonista} · {data.fechaLegible}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setOpened(true)}
                  className="inline-flex min-h-[48px] w-full items-center justify-between border border-[#141414] bg-[#141414] px-5 py-3.5 font-mono text-xs uppercase tracking-[0.2em] text-white transition-colors hover:bg-white hover:text-[#141414]"
                >
                  <span>Abrir Lookbook</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>

              <div className="relative min-h-[320px] bg-[#F4F1EC] @[680px]:col-span-6">
                <Image
                  src={heroSrc}
                  alt={data.fotografias.portada.alt || data.tituloPrincipal}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-top"
                />
              </div>
            </motion.div>
          ) : (
            /* THE BIRTHDAY ISSUE — Portada de revista Cobalto & Terracota */
            <motion.div
              key="magazine-cover"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="relative flex min-h-[600px] flex-col justify-between overflow-hidden bg-[#17223B] text-[#F9F8F5]"
            >
              <Image
                src={heroSrc}
                alt={data.fotografias.portada.alt || data.tituloPrincipal}
                fill
                sizes="100vw"
                className="object-cover opacity-50"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#17223B] via-[#17223B]/35 to-[#17223B]/65" />

              <div className="relative z-10 flex items-start justify-between gap-3 border-b border-white/25 px-5 py-5 sm:px-8">
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#E7DED2]">
                    {data.etiquetaSuperior}
                  </p>
                  <p className="mt-1 font-editorial text-xl tracking-wide sm:text-2xl">
                    {data.subtituloProtagonista}
                  </p>
                </div>
                <span className="shrink-0 font-editorial text-5xl leading-none text-[#C05A46] sm:text-8xl">
                  {data.edicionNumero ?? "30"}
                </span>
              </div>

              <div className="relative z-10 px-5 pb-8 sm:px-8">
                <h2 className="break-words font-editorial text-[clamp(2.4rem,9vw,4.25rem)] leading-[0.95] font-normal">
                  {data.tituloPrincipal}
                </h2>
                <div className="mt-5 flex flex-col gap-4 border-t border-white/30 pt-4 @[540px]:flex-row @[540px]:items-center @[540px]:justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E7DED2]">
                    {data.fechaLegible}
                  </span>
                  <button
                    type="button"
                    onClick={() => setOpened(true)}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#C05A46] px-6 py-3 font-mono text-xs font-medium uppercase tracking-[0.2em] text-white transition-colors hover:bg-white hover:text-[#17223B]"
                  >
                    Leer Edición
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          )
        ) : (
          <motion.div
            key="editorial-opened"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className={cn("divide-y", palette.border)}
          >
            {/* 01 Manifiesto */}
            {isSectionVisible(data, "protagonista") && (
              <section className="grid gap-7 px-4 py-10 @[560px]:px-8 @[680px]:grid-cols-12">
                <div className="min-w-0 @[680px]:col-span-7">
                  <span className={cn("font-mono text-[10px] uppercase tracking-[0.24em]", palette.accent)}>
                    01 / MANIFIESTO
                  </span>
                  <h2 className="mt-3 break-words font-editorial text-[clamp(2.2rem,8.5vw,3.75rem)] leading-[0.96] font-normal">
                    {data.tituloPrincipal}
                  </h2>
                  {isSectionVisible(data, "mensaje") && (
                    <p className="mt-5 border-l-2 border-current pl-4 font-serif text-lg italic opacity-85 sm:text-2xl">
                      “{data.citaDedicatoria}”
                    </p>
                  )}
                  {isSectionVisible(data, "familiares") && data.anfitriones && (
                    <p className="mt-5 font-mono text-xs uppercase tracking-[0.16em] opacity-70">
                      {data.anfitriones.etiqueta}: {data.anfitriones.nombres.join(" · ")}
                    </p>
                  )}
                </div>

                <div className="relative aspect-[4/5] bg-[#EAE6DF] @[680px]:col-span-5">
                  <Image
                    src={isLookbook ? secSrc : heroSrc}
                    alt={data.tituloPrincipal}
                    fill
                    sizes="(max-width: 768px) 100vw, 380px"
                    className="object-cover"
                  />
                </div>
              </section>
            )}

            {/* Tabla 1px de cuenta regresiva + Calendario */}
            {(isSectionVisible(data, "cuenta_regresiva") || isSectionVisible(data, "calendario")) && (
              <section className={cn("px-4 py-10 sm:px-8", palette.softBg)}>
                <div className="grid items-center gap-7 @[680px]:grid-cols-12">
                  {isSectionVisible(data, "calendario") && (
                    <div className="@[680px]:col-span-5">
                      <InvitationCalendarCard
                        fechaIso={data.fechaIso}
                        fechaLegible={data.fechaLegible}
                        variant={palette.calendar}
                      />
                    </div>
                  )}

                  {isSectionVisible(data, "cuenta_regresiva") && (
                    <div className={cn(isSectionVisible(data, "calendario") ? "@[680px]:col-span-7" : "@[680px]:col-span-12")}>
                      <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.22em] opacity-70">
                        CUENTA REGRESIVA · {data.horaPrincipal}
                      </p>
                      <div className={cn("grid grid-cols-4 divide-x border bg-white", palette.border)}>
                        {[
                          { label: "DÍAS", val: countdown.days },
                          { label: "HRS", val: countdown.hours },
                          { label: "MIN", val: countdown.minutes },
                          { label: "SEG", val: countdown.seconds },
                        ].map((item) => (
                          <div key={item.label} className="px-1.5 py-5 text-center">
                            <p className="font-editorial text-2xl sm:text-4xl">
                              {countdown.mounted ? String(item.val).padStart(2, "0") : "--"}
                            </p>
                            <p className="mt-1 font-mono text-[9px] tracking-[0.16em] opacity-65">
                              {item.label}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </section>
            )}

            {/* Cronograma + Coordenadas */}
            {(isSectionVisible(data, "itinerario") || isSectionVisible(data, "ubicacion")) && (
              <section className="grid divide-y divide-current @[680px]:grid-cols-12 @[680px]:divide-x @[680px]:divide-y-0">
                {isSectionVisible(data, "itinerario") && (
                  <div className="p-5 @[560px]:p-8 @[680px]:col-span-7">
                    <span className={cn("font-mono text-[10px] uppercase tracking-[0.24em]", palette.accent)}>
                      02 / CRONOGRAMA
                    </span>
                    <div className="mt-5 divide-y divide-current/15">
                      {data.itinerario.map((step, i) => (
                        <div key={step.titulo} className="flex flex-col gap-1 py-4 @[540px]:grid @[540px]:grid-cols-12 @[540px]:gap-3">
                          <span className="font-mono text-xs @[540px]:col-span-3">{step.hora}</span>
                          <div className="@[540px]:col-span-9">
                            <p className="font-editorial text-xl">
                              0{i + 1}. {step.titulo}
                            </p>
                            <p className="mt-0.5 text-xs opacity-75">{step.lugar}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {isSectionVisible(data, "ubicacion") && (
                  <div className={cn("flex flex-col justify-between p-5 @[560px]:p-8 @[680px]:col-span-5", palette.softBg)}>
                    <div>
                      <span className={cn("font-mono text-[10px] uppercase tracking-[0.24em]", palette.accent)}>
                        03 / COORDENADAS
                      </span>
                      <h3 className="mt-3 font-editorial text-2xl sm:text-3xl">
                        {data.ubicacion.recinto}
                      </h3>
                      <p className="mt-2 text-sm opacity-80">{data.ubicacion.direccion}</p>
                      <p className="font-mono text-xs opacity-65">{data.ubicacion.ciudad}</p>
                    </div>

                    <div className="mt-6">
                      <InvitationLocationActions
                        mapsUrl={data.ubicacion.mapsUrl}
                        wazeUrl={data.ubicacion.wazeUrl}
                        primaryClass={palette.btnPrimary}
                        secondaryClass={palette.btnSecondary}
                        square
                      />
                    </div>
                  </div>
                )}
              </section>
            )}

            {/* Galería & Dress Code */}
            {(isSectionVisible(data, "galeria") || isSectionVisible(data, "vestimenta")) && (
              <section className="grid gap-7 px-4 py-10 @[560px]:px-8 @[680px]:grid-cols-12">
                {isSectionVisible(data, "galeria") && (
                  <div className="@[680px]:col-span-7">
                    <InvitationGallery
                      images={data.fotografias.galeria}
                      fallbackTitle={data.tituloPrincipal}
                      frameClass="border border-current/25"
                      square
                    />
                  </div>
                )}

                {isSectionVisible(data, "vestimenta") && (
                  <div className="flex flex-col justify-center @[680px]:col-span-5">
                    <span className={cn("font-mono text-[10px] uppercase tracking-[0.24em]", palette.accent)}>
                      04 / DRESS CODE
                    </span>
                    <h3 className="mt-2 font-editorial text-2xl sm:text-3xl">
                      {data.vestimenta.etiqueta}
                    </h3>
                    <p className="mt-2 text-sm opacity-80">{data.vestimenta.indicacion}</p>
                    <div className="mt-4 grid grid-cols-4 gap-2">
                      {data.vestimenta.paletaSugerida.map((c) => (
                        <div key={c.nombre}>
                          <div
                            className="h-7 border border-black/20"
                            style={{ backgroundColor: c.hex }}
                          />
                          <span className="mt-1 block truncate font-mono text-[9px] uppercase opacity-70">
                            {c.nombre}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </section>
            )}

            {/* RSVP */}
            {isSectionVisible(data, "rsvp") && (
              <section className={cn("px-4 py-10 sm:px-8", palette.softBg)}>
                <div className="mx-auto max-w-lg">
                  <p className={cn("mb-2 text-center font-mono text-[10px] uppercase tracking-[0.24em]", palette.accent)}>
                    05 / CONFIRMACIÓN
                  </p>
                  <h3 className="mb-5 text-center font-editorial text-3xl">
                    RSVP · {data.tituloPrincipal}
                  </h3>
                  <InvitationRsvpForm
                    rsvpConfig={data.rsvpConfig}
                    protagonista={data.tituloPrincipal}
                    variant={palette.rsvp}
                  />
                </div>
              </section>
            )}

            {/* Colofón / Agradecimiento */}
            {isSectionVisible(data, "agradecimiento") && data.agradecimientoFinal && (
              <section className="px-5 py-10 text-center sm:px-8">
                <p className={cn("font-mono text-[10px] uppercase tracking-[0.26em]", palette.accent)}>
                  {data.agradecimientoFinal.titulo}
                </p>
                <p className="mx-auto mt-2 max-w-md text-sm opacity-80">
                  {data.agradecimientoFinal.mensaje}
                </p>
                <p className="mt-3 font-editorial text-2xl">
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
