"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Camera,
  Church,
  Clock,
  Heart,
  Music,
  RotateCcw,
  Utensils,
  Wine,
} from "lucide-react";
import { resolveMediaUrl } from "@/lib/media/cloudinary";
import type { InvitationContentData, InvitationSectionKey } from "@/types/domain";
import { InvitationCalendarCard } from "../shared/InvitationCalendarCard";
import { InvitationLocationActions } from "../shared/InvitationLocationActions";
import { useInvitationCountdown } from "../shared/useInvitationCountdown";
import { RealisticButterfly } from "../butterfly/ButterflyArt";
import { ButterflyEnvelopeCover } from "../butterfly/ButterflyEnvelopeCover";
import {
  ButterflyDivider,
  DressCodeAttireIllustration,
  FloralCornerGarland,
  GoldIconCrest,
  HeroFloralArchCanopy,
  HeroOvalWireframeSvg,
  SectionAmbientAccents,
  SideFloralCluster,
  TornPaperEdge,
} from "../butterfly/ButterflyLuxuryDecor";
import {
  ButterflyPhotoCarousel,
  ButterflyRsvpSection,
  GiftRegistrySection,
  SharePhotosSection,
  SongSuggestionSection,
} from "../butterfly/ButterflySections";
import { SpotifyStylePlayer } from "../butterfly/SpotifyStylePlayer";

interface Props {
  data: InvitationContentData;
}

function isSectionVisible(data: InvitationContentData, key: InvitationSectionKey): boolean {
  if (!data.seccionesVisibles || data.seccionesVisibles.length === 0) return true;
  return data.seccionesVisibles.includes(key);
}

const ITINERARY_ICONS = {
  ceremonia: Church,
  recepcion: Wine,
  fotos: Camera,
  cena: Utensils,
  brindis: Wine,
  fiesta: Music,
  cierre: Heart,
};

export function ButterflyDreamsExperience({ data }: Props) {
  const [opened, setOpened] = useState(false);
  const [openingBurst, setOpeningBurst] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const countdown = useInvitationCountdown(data.fechaIso);

  // Control centralizado de audio para reproducción automática desde que se toca la carta
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [audioNotice, setAudioNotice] = useState<string | null>(null);

  const audioUrl = data.audioOpcional?.audioUrl?.trim() ?? "";
  const hasAudioSource = audioUrl.length > 0 && isSectionVisible(data, "musica");

  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;
    const onTime = () => setCurrentTime(el.currentTime);
    const onMeta = () => setDuration(el.duration || 0);
    const onPlay = () => {
      setIsPlaying(true);
      setAudioNotice(null);
    };
    const onPause = () => setIsPlaying(false);
    const onEnded = () => setIsPlaying(false);

    el.addEventListener("timeupdate", onTime);
    el.addEventListener("loadedmetadata", onMeta);
    el.addEventListener("play", onPlay);
    el.addEventListener("pause", onPause);
    el.addEventListener("ended", onEnded);
    return () => {
      el.removeEventListener("timeupdate", onTime);
      el.removeEventListener("loadedmetadata", onMeta);
      el.removeEventListener("play", onPlay);
      el.removeEventListener("pause", onPause);
      el.removeEventListener("ended", onEnded);
    };
  }, [audioUrl]);

  const handleTogglePlay = async () => {
    if (!hasAudioSource) {
      setAudioNotice(
        "Audio configurable: sube un MP3 en 'Editar datos → Música' o carga una URL de audio real.",
      );
      return;
    }
    const el = audioRef.current;
    if (!el) return;
    try {
      if (isPlaying) {
        el.pause();
      } else {
        await el.play();
      }
    } catch {
      setAudioNotice("Toca el botón de reproducción para iniciar la melodía.");
      setIsPlaying(false);
    }
  };

  const handleSeek = (value: number) => {
    const el = audioRef.current;
    if (!el || !hasAudioSource) return;
    el.currentTime = value;
    setCurrentTime(value);
  };

  const heroSrc = resolveMediaUrl(data.fotografias.portada, { width: 1200 });
  const closingSrc = resolveMediaUrl(
    data.fotografias.cierre ?? data.fotografias.portada,
    { width: 1200 },
  );

  const isExpired = countdown.mounted && countdown.expired;

  const handleOpenInvitation = () => {
    // Dispara la música automáticamente de forma síncrona dentro del clic del invitado
    if (hasAudioSource && audioRef.current) {
      audioRef.current.volume = 0.72;
      void audioRef.current.play().catch(() => {
        setAudioNotice("Pulsa reproducir para escuchar la melodía de la invitación.");
      });
    }

    setOpeningBurst(true);
    window.setTimeout(
      () => {
        setOpened(true);
        setOpeningBurst(false);
      },
      prefersReducedMotion ? 260 : 1750,
    );
  };

  const handleReturnToEnvelope = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setOpened(false);
  };

  const revealProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 18 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.12 },
        transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
      };

  const eventDate = new Date(data.fechaIso);
  const validDate = !Number.isNaN(eventDate.getTime());
  const weekdayLabel = validDate
    ? new Intl.DateTimeFormat("es-ES", { weekday: "long" }).format(eventDate)
    : "Sábado";
  const monthLabel = validDate
    ? new Intl.DateTimeFormat("es-ES", { month: "long" }).format(eventDate)
    : "Septiembre";
  const dayNumber = validDate ? eventDate.getDate() : 25;
  const yearNumber = validDate ? eventDate.getFullYear() : 2027;

  return (
    <div
      className="@container relative min-h-[680px] w-full overflow-x-clip bg-[#F7EFF6] text-[#4A2559]"
      style={{
        backgroundImage:
          "radial-gradient(circle at 14% 8%, rgba(255,255,255,0.85) 0%, transparent 42%), radial-gradient(circle at 86% 22%, rgba(219,190,232,0.52) 0%, transparent 44%), radial-gradient(circle at 15% 56%, rgba(242,223,234,0.65) 0%, transparent 46%), radial-gradient(circle at 85% 84%, rgba(219,190,232,0.48) 0%, transparent 44%)",
      }}
    >
      {hasAudioSource && (
        <audio ref={audioRef} src={audioUrl} loop preload="auto" className="hidden" />
      )}

      {/* Barra superior translúcida sutil */}
      <div className="sticky top-0 z-30 flex items-center justify-between gap-2 border-b border-[#C59B5F]/30 bg-[#FAF4F9]/90 px-3.5 py-2.5 backdrop-blur-md @[560px]:px-6">
        <span className="min-w-0 truncate font-serif text-xs italic text-[#4A2559] @[560px]:text-sm">
          {data.monograma} · Butterfly Dreams
        </span>
        {opened && (
          <button
            type="button"
            onClick={handleReturnToEnvelope}
            aria-label="Volver a la portada"
            className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-full border border-[#C59B5F]/60 bg-white/90 px-3 py-1 text-[11px] font-medium text-[#4A2559] hover:bg-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Portada
          </button>
        )}
      </div>

      <AnimatePresence mode="wait">
        {!opened ? (
          <ButterflyEnvelopeCover
            etiquetaSuperior={data.etiquetaSuperior}
            tituloPrincipal={data.tituloPrincipal}
            monograma={data.monograma}
            fechaLegible={data.fechaLegible}
            heroSrc={heroSrc}
            isOpening={openingBurst}
            prefersReducedMotion={Boolean(prefersReducedMotion)}
            onOpen={handleOpenInvitation}
          />
        ) : (
          /* ================================================================ */
          /* RECORRIDO EDITORIAL COMPLETO EN ESTILO NÁCARADO LAVANDA-DORADO   */
          /* ================================================================ */
          <motion.div
            key="butterfly-interior"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45 }}
            className="relative"
          >
            {/* 01 — HERO CON ÓVALO DORADO, CORONA LAVANDA, CALIGRAFÍA Y RETRATO */}
            {isSectionVisible(data, "protagonista") && (
              <section className="relative overflow-hidden px-3 pt-1 pb-8 text-center @[560px]:px-8">
                <SectionAmbientAccents />

                <div className="relative mx-auto max-w-lg pb-2">
                  <HeroOvalWireframeSvg />

                  {/* Corona floral ovalada superior */}
                  <div className="relative z-10">
                    <HeroFloralArchCanopy />
                    <div className="pointer-events-none absolute top-4 right-4 z-20">
                      <RealisticButterfly size={54} variant="lilac" angle={14} delay={0.1} flutter={!prefersReducedMotion} />
                    </div>
                  </div>

                  {/* Título anidado dentro del hueco superior del óvalo */}
                  <div className="relative z-20 -mt-12 px-4 @[420px]:-mt-14 @[560px]:-mt-16">
                    <p className="font-serif text-lg tracking-[0.06em] text-[#5E416D] @[560px]:text-xl">
                      Mis <span className="text-4xl font-normal text-[#4A2559]">XV</span> Años
                    </p>

                    <ButterflyDivider className="my-2" />

                    <h2 className="break-words font-script text-[clamp(2.5rem,9.2vw,4rem)] leading-[1.06] text-[#68377B] drop-shadow-[0_2px_10px_rgba(255,255,255,0.8)]">
                      {data.tituloPrincipal}
                    </h2>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 220 14"
                      fill="none"
                      className="mx-auto mt-0.5 h-3 w-44 text-[#9A74AE]"
                    >
                      <path
                        d="M8,4 C68,12 152,12 212,4"
                        stroke="currentColor"
                        strokeWidth="1.2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>

                  {/* Retrato arqueado dorado flanqueado por ramilletes laterales en las curvas */}
                  <div className="relative z-10 mt-4">
                    {/* Ramillete izquierdo montado al costado del retrato sobre la curva ovalada */}
                    <div className="pointer-events-none absolute top-1/3 -left-6 z-20 -translate-y-1/2 @[560px]:-left-4">
                      <SideFloralCluster className="w-32 @[560px]:w-40" />
                    </div>
                    {/* Ramillete inferior derecho abrazando la esquina baja del retrato */}
                    <div className="pointer-events-none absolute -right-5 -bottom-5 z-20 @[560px]:right-0">
                      <SideFloralCluster flipX className="w-30 @[560px]:w-38" />
                    </div>

                    <motion.div
                      initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.6 }}
                      className="relative z-10 mx-auto w-[78%] max-w-[295px] @[560px]:max-w-[335px]"
                    >
                      <div className="rounded-t-[11rem] rounded-b-xl border-[1.5px] border-[#C59B5F]/85 bg-white/85 p-1.5 shadow-[0_24px_55px_-24px_rgba(92,50,112,0.4)]">
                        <div className="relative aspect-[3/4] overflow-hidden rounded-t-[10.5rem] rounded-b-lg">
                          <Image
                            src={heroSrc}
                            alt={data.fotografias.portada.alt || data.tituloPrincipal}
                            fill
                            priority
                            sizes="(max-width: 680px) 78vw, 335px"
                            className="object-cover object-top"
                          />
                        </div>
                      </div>

                      {/* Mariposas luminosas equilibradas a izquierda superior y derecha */}
                      <div className="pointer-events-none absolute top-4 -left-6 z-30">
                        <RealisticButterfly size={42} variant="pearl" angle={-18} delay={0.15} flutter={!prefersReducedMotion} />
                      </div>
                      <div className="pointer-events-none absolute top-14 -right-6 z-30">
                        <RealisticButterfly size={38} variant="lilac" angle={16} delay={0.28} flutter={!prefersReducedMotion} />
                      </div>
                      <div className="pointer-events-none absolute right-1 bottom-14 z-30">
                        <RealisticButterfly size={56} variant="pearl" angle={-14} delay={0.4} flutter={!prefersReducedMotion} />
                      </div>
                    </motion.div>
                  </div>

                  {/* Cita dedicatoria y divisor inferior */}
                  <p className="relative z-10 mx-auto mt-6 max-w-md px-4 font-serif text-xs italic leading-relaxed text-[#5E416D] @[560px]:text-sm">
                    “{data.citaDedicatoria}”
                  </p>
                  <ButterflyDivider className="relative z-10 mt-4" />
                </div>
              </section>
            )}

            {/* 02, 03, 04, 05, 06 — DALE PLAY, FAMILIA, FECHA, COUNTDOWN CUADRADO Y CALENDARIO */}
            <section className="relative overflow-hidden px-4 py-6 text-center @[560px]:px-8">
              <SectionAmbientAccents />

              {/* Arreglos laterales pegados al borde */}
              <div className="pointer-events-none absolute -top-2 -left-10 z-0 opacity-95">
                <FloralCornerGarland position="top-left" />
              </div>
              <div className="pointer-events-none absolute top-56 -right-10 z-0 opacity-95">
                <FloralCornerGarland position="top-right" className="rotate-6" />
              </div>
              <div className="pointer-events-none absolute -bottom-4 -left-10 z-0 opacity-95">
                <FloralCornerGarland position="bottom-left" />
              </div>
              <div className="pointer-events-none absolute -right-10 -bottom-4 z-0 opacity-95">
                <FloralCornerGarland position="bottom-right" />
              </div>

              <div className="relative z-10 mx-auto max-w-lg space-y-6">
                {/* Dale Play + Player frosted */}
                {isSectionVisible(data, "musica") && data.audioOpcional && (
                  <motion.div {...revealProps} className="relative space-y-2.5">
                    <div className="pointer-events-none absolute -top-3 right-0 z-20">
                      <RealisticButterfly size={48} variant="lilac" angle={-15} flutter={!prefersReducedMotion} />
                    </div>
                    <p className="font-serif text-xs font-medium uppercase tracking-[0.26em] text-[#5E416D]">
                      Dale Play
                    </p>
                    <ButterflyDivider />
                    <SpotifyStylePlayer
                      tituloPista={data.audioOpcional.tituloPista}
                      interprete={data.audioOpcional.interprete}
                      portadaUrl={data.audioOpcional.portadaUrl}
                      hasAudioSource={hasAudioSource}
                      isPlaying={isPlaying}
                      currentTime={currentTime}
                      duration={duration}
                      notice={audioNotice}
                      onTogglePlay={() => void handleTogglePlay()}
                      onSeek={handleSeek}
                    />
                  </motion.div>
                )}

                {/* Invitación familiar + Padres y Padrinos */}
                {(isSectionVisible(data, "mensaje") || isSectionVisible(data, "familiares")) && (
                  <motion.div {...revealProps} className="relative space-y-5 pt-2">
                    <div className="pointer-events-none absolute top-4 left-0 z-20">
                      <RealisticButterfly size={50} variant="pearl" angle={14} delay={0.2} flutter={!prefersReducedMotion} />
                    </div>

                    {isSectionVisible(data, "mensaje") && (
                      <div className="space-y-2">
                        <p className="mx-auto max-w-xs text-xs font-medium uppercase leading-relaxed tracking-[0.2em] text-[#5E416D]">
                          Acompáñame en este día tan especial junto a mi familia
                        </p>
                        <ButterflyDivider />
                      </div>
                    )}

                    {isSectionVisible(data, "familiares") && (data.anfitriones || data.padrinos) && (
                      <div className="space-y-4">
                        {data.anfitriones && (
                          <div>
                            <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#7D5E8B]">
                              {data.anfitriones.etiqueta}
                            </p>
                            <p className="mt-1 font-script text-3xl text-[#4A2559] @[560px]:text-4xl">
                              {data.anfitriones.nombres.join(" & ")}
                            </p>
                          </div>
                        )}

                        {data.padrinos && (
                          <div>
                            <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#7D5E8B]">
                              {data.padrinos.etiqueta}
                            </p>
                            <p className="mt-1 font-script text-3xl text-[#4A2559] @[560px]:text-4xl">
                              {data.padrinos.nombres.join(" & ")}
                            </p>
                          </div>
                        )}
                        <ButterflyDivider />
                      </div>
                    )}

                    {/* Fecha centrada */}
                    <div className="pt-1">
                      <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#5E416D]">
                        A festejar mis XV años
                      </p>
                      <p className="mt-1.5 font-script text-3xl capitalize text-[#8B5C9E]">
                        {monthLabel}
                      </p>
                      <div className="mx-auto mt-1 flex max-w-xs items-center justify-center gap-4">
                        <span className="flex-1 border-y border-[#C59B5F]/75 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-[#5E416D]">
                          {weekdayLabel}
                        </span>
                        <span className="font-editorial text-5xl leading-none text-[#4A2559]">
                          {dayNumber}
                        </span>
                        <span className="flex-1 border-y border-[#C59B5F]/75 py-1 font-mono text-[10px] font-medium tracking-[0.2em] text-[#5E416D]">
                          {yearNumber}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Cuenta regresiva en 4 tarjetas frosted cuadradas */}
                {isSectionVisible(data, "cuenta_regresiva") && (
                  <motion.div {...revealProps} className="relative pt-1">
                    <div className="pointer-events-none absolute -top-2 -left-2 z-20">
                      <RealisticButterfly size={44} variant="lilac" angle={12} delay={0.15} flutter={!prefersReducedMotion} />
                    </div>
                    <div className="pointer-events-none absolute top-2 -right-2 z-20">
                      <RealisticButterfly size={36} variant="pearl" angle={-16} delay={0.35} flutter={!prefersReducedMotion} />
                    </div>

                    {isExpired ? (
                      <div className="rounded-2xl border border-white/85 bg-white/62 p-5 backdrop-blur-md">
                        <p className="font-serif text-2xl text-[#4A2559]">
                          ¡El gran día ha llegado!
                        </p>
                      </div>
                    ) : (
                      <div className="mx-auto grid max-w-sm grid-cols-4 gap-2.5 sm:gap-3">
                        {[
                          { label: "Días", val: countdown.days },
                          { label: "Horas", val: countdown.hours },
                          { label: "Min", val: countdown.minutes },
                          { label: "Seg", val: countdown.seconds },
                        ].map((item) => (
                          <div
                            key={item.label}
                            className="rounded-2xl border border-white/85 bg-white/62 py-3 shadow-[0_12px_28px_-14px_rgba(92,50,112,0.28)] backdrop-blur-md"
                          >
                            <p className="font-editorial text-2xl text-[#4A2559] @[560px]:text-3xl">
                              {countdown.mounted ? String(item.val).padStart(2, "0") : "--"}
                            </p>
                            <p className="mt-1 text-[9px] font-medium uppercase tracking-[0.16em] text-[#7D5E8B]">
                              {item.label}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </motion.div>
                )}

                {/* Calendario */}
                {isSectionVisible(data, "calendario") && (
                  <motion.div {...revealProps} className="relative pt-2">
                    <InvitationCalendarCard
                      fechaIso={data.fechaIso}
                      fechaLegible={`${data.fechaLegible} · ${data.horaPrincipal}`}
                      variant="butterfly"
                    />
                  </motion.div>
                )}
              </div>
            </section>

            {/* 07 — CEREMONIA Y RECEPCIÓN EN TARJETAS TRANSLÚCIDAS Y EMBLÉMA DORADO */}
            {isSectionVisible(data, "ceremonia_recepcion") && (
              <motion.section
                {...revealProps}
                className="relative overflow-hidden px-4 py-10 text-center @[560px]:px-8"
              >
                <SectionAmbientAccents />
                <div className="pointer-events-none absolute -top-3 -left-8 z-0 opacity-95">
                  <FloralCornerGarland position="top-left" />
                </div>
                <div className="pointer-events-none absolute -right-8 -bottom-3 z-0 opacity-95">
                  <FloralCornerGarland position="bottom-right" />
                </div>

                <div className="pointer-events-none absolute top-16 right-4 z-10">
                  <RealisticButterfly size={44} variant="lilac" angle={-16} flutter={!prefersReducedMotion} />
                </div>
                <div className="pointer-events-none absolute top-1/2 left-3 z-10">
                  <RealisticButterfly size={54} variant="pearl" angle={14} delay={0.3} flutter={!prefersReducedMotion} />
                </div>

                <div className="relative z-10 mx-auto max-w-lg space-y-10">
                  {data.ceremonia && (
                    <div className="space-y-3">
                      <GoldIconCrest>
                        <Church className="h-5 w-5" />
                      </GoldIconCrest>
                      <h3 className="font-script text-4xl text-[#4A2559] @[560px]:text-5xl">
                        Misa de Acción de Gracias
                      </h3>
                      <div className="rounded-[1.6rem] border border-white/85 bg-white/62 p-5 shadow-[0_18px_40px_-20px_rgba(92,50,112,0.24)] backdrop-blur-md sm:p-6">
                        <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#7D5E8B]">
                          {data.ceremonia.hora}
                        </p>
                        <p className="mt-1.5 font-serif text-xl uppercase tracking-wide text-[#4A2559]">
                          {data.ceremonia.lugar}
                        </p>
                        <p className="mt-1 text-xs italic text-[#6B5378]">
                          {data.ceremonia.direccion}
                        </p>
                        <div className="mt-4">
                          <InvitationLocationActions
                            mapsUrl={data.ceremonia.mapsUrl}
                            wazeUrl={data.ceremonia.wazeUrl}
                            primaryClass="bg-[#68377B] text-white hover:bg-[#532965]"
                            secondaryClass="border-[#C59B5F]/70 bg-white/90 text-[#4A2559] hover:bg-white"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {data.recepcion && (
                    <div className="space-y-3">
                      <GoldIconCrest>
                        <Wine className="h-5 w-5" />
                      </GoldIconCrest>
                      <h3 className="font-script text-4xl text-[#4A2559] @[560px]:text-5xl">
                        Recepción
                      </h3>
                      <div className="rounded-[1.6rem] border border-white/85 bg-white/62 p-5 shadow-[0_18px_40px_-20px_rgba(92,50,112,0.24)] backdrop-blur-md sm:p-6">
                        <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#7D5E8B]">
                          {data.recepcion.hora}
                        </p>
                        <p className="mt-1.5 font-serif text-xl uppercase tracking-wide text-[#4A2559]">
                          {data.recepcion.lugar}
                        </p>
                        <p className="mt-1 text-xs italic text-[#6B5378]">
                          {data.recepcion.direccion}
                        </p>
                        <div className="mt-4">
                          <InvitationLocationActions
                            mapsUrl={data.recepcion.mapsUrl}
                            wazeUrl={data.recepcion.wazeUrl}
                            primaryClass="bg-[#68377B] text-white hover:bg-[#532965]"
                            secondaryClass="border-[#C59B5F]/70 bg-white/90 text-[#4A2559] hover:bg-white"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </motion.section>
            )}

            {/* 08 & 09 — ITINERARIO ALTERNADO Y CÓDIGO DE VESTIMENTA EN COMPOSICIÓN INTEGRADA */}
            {(isSectionVisible(data, "itinerario") || isSectionVisible(data, "vestimenta")) && (
              <motion.section
                {...revealProps}
                className="relative overflow-hidden px-4 py-10 @[560px]:px-8"
              >
                <SectionAmbientAccents />
                <div className="pointer-events-none absolute -top-3 -left-10 z-0 opacity-95">
                  <FloralCornerGarland position="top-left" />
                </div>
                <div className="pointer-events-none absolute right-2 top-8 z-10">
                  <RealisticButterfly size={54} variant="lilac" angle={-18} flutter={!prefersReducedMotion} />
                </div>
                <div className="pointer-events-none absolute top-1/2 -left-2 z-10">
                  <RealisticButterfly size={48} variant="pearl" angle={16} delay={0.2} flutter={!prefersReducedMotion} />
                </div>
                <div className="pointer-events-none absolute top-[44%] -right-2 z-10">
                  <RealisticButterfly size={52} variant="lilac" angle={-14} delay={0.35} flutter={!prefersReducedMotion} />
                </div>
                <div className="pointer-events-none absolute -bottom-4 -left-10 z-0 opacity-95">
                  <FloralCornerGarland position="bottom-left" />
                </div>
                <div className="pointer-events-none absolute right-2 bottom-10 z-10">
                  <RealisticButterfly size={42} variant="pearl" angle={-20} delay={0.45} flutter={!prefersReducedMotion} />
                </div>

                <div className="relative z-10 mx-auto max-w-lg text-center">
                  {isSectionVisible(data, "itinerario") && (
                    <div>
                      <ButterflyDivider />
                      <h3 className="mt-2 px-4 font-script text-4xl text-[#4A2559] @[560px]:text-5xl">
                        Itinerario de actividades
                      </h3>

                      <div className="relative mt-8">
                        <div
                          aria-hidden="true"
                          className="absolute top-0 bottom-0 left-1/2 w-px -translate-x-1/2 bg-[#C59B5F]/80"
                        />

                        <ol className="space-y-6">
                          {data.itinerario.map((act, idx) => {
                            const Icon = act.icono
                              ? ITINERARY_ICONS[act.icono] ?? Clock
                              : Clock;
                            const textOnLeft = idx % 2 === 0;

                            return (
                              <li
                                key={`${act.hora}-${act.titulo}`}
                                className="relative grid grid-cols-2 items-center gap-6"
                              >
                                <span
                                  aria-hidden="true"
                                  className="absolute top-1/2 left-1/2 z-10 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px] border-[#68377B] bg-[#FAF3F8]"
                                />

                                {textOnLeft ? (
                                  <>
                                    <div className="pr-3 text-right">
                                      <p className="font-mono text-[10px] font-semibold text-[#7D5E8B]">
                                        {act.hora}
                                      </p>
                                      <p className="mt-0.5 font-serif text-sm font-semibold leading-snug text-[#4A2559] @[560px]:text-base">
                                        {act.titulo}
                                      </p>
                                      <p className="text-[10px] italic text-[#6B5378]">{act.lugar}</p>
                                    </div>
                                    <div className="flex justify-start pl-3">
                                      <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/90 bg-white/72 text-[#5C3170] shadow-[0_8px_20px_-8px_rgba(92,50,112,0.26)] backdrop-blur-sm">
                                        <Icon className="h-5 w-5" />
                                      </span>
                                    </div>
                                  </>
                                ) : (
                                  <>
                                    <div className="flex justify-end pr-3">
                                      <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/90 bg-white/72 text-[#5C3170] shadow-[0_8px_20px_-8px_rgba(92,50,112,0.26)] backdrop-blur-sm">
                                        <Icon className="h-5 w-5" />
                                      </span>
                                    </div>
                                    <div className="pl-3 text-left">
                                      <p className="font-mono text-[10px] font-semibold text-[#7D5E8B]">
                                        {act.hora}
                                      </p>
                                      <p className="mt-0.5 font-serif text-sm font-semibold leading-snug text-[#4A2559] @[560px]:text-base">
                                        {act.titulo}
                                      </p>
                                      <p className="text-[10px] italic text-[#6B5378]">{act.lugar}</p>
                                    </div>
                                  </>
                                )}
                              </li>
                            );
                          })}
                        </ol>
                      </div>
                    </div>
                  )}

                  {isSectionVisible(data, "vestimenta") && (
                    <div className="mt-12 space-y-4">
                      <div className="flex items-center justify-center gap-3">
                        <span className="h-px w-10 bg-[#C59B5F]/75 sm:w-16" />
                        <p className="font-script text-4xl text-[#4A2559] @[560px]:text-5xl">
                          Código de Vestimenta
                        </p>
                        <span className="h-px w-10 bg-[#C59B5F]/75 sm:w-16" />
                      </div>

                      <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#5E416D]">
                        DRESS CODE: {data.vestimenta.etiqueta}
                      </p>

                      {/* Fila horizontal traje + paleta igual a la referencia */}
                      <div className="flex flex-wrap items-center justify-center gap-4 pt-1">
                        <DressCodeAttireIllustration />
                        {data.vestimenta.paletaSugerida.length > 0 && (
                          <>
                            <span aria-hidden="true" className="hidden h-12 w-px bg-[#C59B5F]/55 @[420px]:block" />
                            <div className="flex flex-wrap justify-center gap-2.5">
                              {data.vestimenta.paletaSugerida.map((color) => (
                                <div key={color.nombre} className="flex flex-col items-center gap-1">
                                  <span
                                    className="h-6 w-6 rounded-full border border-white shadow-xs"
                                    style={{ backgroundColor: color.hex }}
                                  />
                                  <span className="text-[9px] text-[#6B5378]">{color.nombre}</span>
                                </div>
                              ))}
                            </div>
                          </>
                        )}
                      </div>

                      <p className="mx-auto max-w-sm text-xs leading-relaxed text-[#5E416D]">
                        {data.vestimenta.indicacion}
                      </p>

                      {data.vestimenta.restricciones && (
                        <div className="flex flex-col items-center gap-1.5">
                          <p className="inline-block rounded-full border border-[#68377B]/35 bg-white/70 px-5 py-2 text-[11px] font-medium text-[#4A2559] backdrop-blur-xs">
                            {data.vestimenta.restricciones}
                          </p>
                          <Heart className="h-3.5 w-3.5 fill-[#68377B] text-[#68377B]" />
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </motion.section>
            )}

            {/* 10 — CARRUSEL FOTOGRÁFICO EDITORIAL CONTINUO */}
            {isSectionVisible(data, "galeria") && (
              <motion.section {...revealProps} className="relative overflow-hidden px-4 py-10 @[560px]:px-8">
                <SectionAmbientAccents />
                <div className="relative z-10 mx-auto max-w-3xl">
                  <div className="mb-5 text-center">
                    <ButterflyDivider />
                    <p className="mt-2 text-[10px] font-medium uppercase tracking-[0.26em] text-[#7D5E8B]">
                      Sesión editorial
                    </p>
                    <h3 className="mt-1 font-script text-4xl text-[#4A2559] @[560px]:text-5xl">
                      Mis Fotografías
                    </h3>
                  </div>
                  <ButterflyPhotoCarousel
                    images={data.fotografias.galeria}
                    protagonista={data.tituloPrincipal}
                  />
                </div>
              </motion.section>
            )}

            {/* 11 — ¿QUÉ CANCIÓN NO PUEDE FALTAR? */}
            {isSectionVisible(data, "sugerir_cancion") && (
              <motion.section {...revealProps} className="relative overflow-hidden px-4 py-8 @[560px]:px-8">
                <div className="pointer-events-none absolute -top-2 -right-8 z-0 opacity-85">
                  <FloralCornerGarland position="top-right" />
                </div>
                <div className="relative z-10">
                  <SongSuggestionSection invitationSlug={data.slug} />
                </div>
              </motion.section>
            )}

            {/* 12 — MESA DE REGALOS (QR OCULTO HASTA PULSAR EL BOTÓN) */}
            {isSectionVisible(data, "mesa_regalos") && data.mesaRegalos?.habilitada && (
              <motion.section {...revealProps} className="relative overflow-hidden px-4 py-8 @[560px]:px-8">
                <SectionAmbientAccents />
                <div className="pointer-events-none absolute -bottom-2 -left-8 z-0 opacity-85">
                  <FloralCornerGarland position="bottom-left" />
                </div>
                <div className="relative z-10">
                  <GiftRegistrySection mesaRegalos={data.mesaRegalos} />
                </div>
              </motion.section>
            )}

            {/* 13 — CONFIRMACIÓN DE ASISTENCIA */}
            {isSectionVisible(data, "rsvp") && (
              <motion.section {...revealProps} className="relative overflow-hidden px-4 py-8 @[560px]:px-8">
                <div className="pointer-events-none absolute top-4 right-2 z-0">
                  <RealisticButterfly size={44} variant="lilac" angle={-15} flutter={!prefersReducedMotion} />
                </div>
                <div className="relative z-10">
                  <ButterflyRsvpSection
                    rsvpConfig={data.rsvpConfig}
                    protagonista={data.tituloPrincipal}
                    invitationSlug={data.slug}
                  />
                </div>
              </motion.section>
            )}

            {/* 14 — COMPARTE TUS FOTOGRAFÍAS */}
            {isSectionVisible(data, "compartir_fotos") && (
              <motion.section {...revealProps} className="px-4 py-8 @[560px]:px-8">
                <SharePhotosSection invitationSlug={data.slug} />
              </motion.section>
            )}

            {/* 15 — CIERRE EDITORIAL */}
            {isSectionVisible(data, "agradecimiento") && data.agradecimientoFinal && (
              <motion.footer {...revealProps} className="relative mt-4 text-center">
                <div className="px-5 pb-6">
                  <ButterflyDivider className="mb-3" />
                  <p className="font-script text-4xl text-[#68377B]">¡Te esperamos!</p>
                  <p className="mx-auto mt-2 max-w-md font-serif text-lg italic text-[#4A2559]">
                    “{data.agradecimientoFinal.titulo}”
                  </p>
                  <p className="mt-1 text-xs text-[#6B5378]">
                    {data.agradecimientoFinal.mensaje}
                  </p>
                </div>

                <div className="relative h-80 w-full overflow-hidden @[560px]:h-[420px]">
                  <Image
                    src={closingSrc}
                    alt={data.tituloPrincipal}
                    fill
                    sizes="100vw"
                    className="object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2A1136]/85 via-transparent to-transparent" />
                  <div className="absolute top-0 right-0 left-0 z-10">
                    <TornPaperEdge position="top" fill="#F7EFF6" />
                  </div>

                  <div className="pointer-events-none absolute -top-6 right-0 z-20">
                    <FloralCornerGarland position="top-right" />
                  </div>
                  <div className="pointer-events-none absolute top-14 left-5 z-20">
                    <RealisticButterfly size={54} variant="pearl" angle={-14} flutter={!prefersReducedMotion} />
                  </div>
                  <div className="pointer-events-none absolute right-5 bottom-12 z-20">
                    <RealisticButterfly size={58} variant="lilac" angle={-10} delay={0.2} flutter={!prefersReducedMotion} />
                  </div>

                  <div className="absolute right-4 bottom-6 left-4 z-20 text-white">
                    <p className="font-script text-4xl text-[#FAF3F8]">
                      {data.agradecimientoFinal.firma}
                    </p>
                  </div>
                </div>
              </motion.footer>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
