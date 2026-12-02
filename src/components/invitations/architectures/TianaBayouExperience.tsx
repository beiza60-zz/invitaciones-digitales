"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Camera,
  Church,
  Clock,
  Crown,
  Heart,
  Music,
  Pause,
  RotateCcw,
  Utensils,
  Wine,
} from "lucide-react";
import { resolveMediaUrl } from "@/lib/media/cloudinary";
import type {
  InvitationContentData,
  InvitationSectionKey,
} from "@/types/domain";
import { InvitationCalendarCard } from "../shared/InvitationCalendarCard";
import { InvitationLocationActions } from "../shared/InvitationLocationActions";
import { useInvitationCountdown } from "../shared/useInvitationCountdown";
import { TornPaperEdge } from "../butterfly/ButterflyLuxuryDecor";
import {
  ButterflyPhotoCarousel,
  ButterflyRsvpSection,
  GiftRegistrySection,
  SharePhotosSection,
  SongSuggestionSection,
} from "../butterfly/ButterflySections";
import { SpotifyStylePlayer } from "../butterfly/SpotifyStylePlayer";
import {
  BayouFireflyField,
  TianaDivider,
  TianaDressCodeLines,
  TianaFloralCluster,
  TianaFloralCorner,
  TianaGoldCrest,
  TianaOvalFiligreeFrame,
  TianaTiaraLineCrest,
} from "../tiana/TianaArt";
import { TianaEnvelopeCover } from "../tiana/TianaEnvelopeCover";

interface Props {
  data: InvitationContentData;
}

function isSectionVisible(
  data: InvitationContentData,
  key: InvitationSectionKey,
): boolean {
  if (!data.seccionesVisibles || data.seccionesVisibles.length === 0) {
    return true;
  }
  return data.seccionesVisibles.includes(key);
}

const ITINERARY_ICONS = {
  ceremonia: Church,
  recepcion: Wine,
  fotos: Camera,
  cena: Utensils,
  brindis: Crown,
  fiesta: Music,
  cierre: Heart,
};

export function TianaBayouExperience({ data }: Props) {
  const [opened, setOpened] = useState(false);
  const [openingBurst, setOpeningBurst] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const countdown = useInvitationCountdown(data.fechaIso);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [audioNotice, setAudioNotice] = useState<string | null>(null);

  const audioUrl = data.audioOpcional?.audioUrl?.trim() ?? "";
  const hasAudioSource =
    audioUrl.length > 0 && isSectionVisible(data, "musica");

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
    if (hasAudioSource && audioRef.current) {
      audioRef.current.volume = 0.72;
      void audioRef.current.play().catch(() => {
        setAudioNotice(
          "Pulsa reproducir para escuchar la melodía de la invitación.",
        );
      });
    }

    setOpeningBurst(true);
    window.setTimeout(
      () => {
        setOpened(true);
        setOpeningBurst(false);
      },
      prefersReducedMotion ? 260 : 1800,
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
    : "Jueves";
  const monthLabel = validDate
    ? new Intl.DateTimeFormat("es-ES", { month: "long" }).format(eventDate)
    : "Noviembre";
  const dayNumber = validDate ? eventDate.getDate() : 25;
  const yearNumber = validDate ? eventDate.getFullYear() : 2027;

  return (
    <div
      className="@container relative min-h-[680px] w-full overflow-x-clip bg-[#09100B] text-[#F5EFE2]"
      style={{
        backgroundImage:
          "radial-gradient(circle at 20% 10%, rgba(28,51,34,0.58) 0%, transparent 48%), radial-gradient(circle at 82% 26%, rgba(229,194,119,0.1) 0%, transparent 42%), radial-gradient(circle at 24% 64%, rgba(20,39,24,0.55) 0%, transparent 52%), radial-gradient(circle at 80% 88%, rgba(8,14,9,0.92) 0%, transparent 50%)",
      }}
    >
      {hasAudioSource && (
        <audio
          ref={audioRef}
          src={audioUrl}
          loop
          preload="auto"
          className="hidden"
        />
      )}

      {/* Barra superior nocturna de lujo */}
      <div className="sticky top-0 z-30 flex items-center justify-between gap-2 border-b border-[#E5C277]/28 bg-[#09100B]/90 px-3.5 py-2.5 backdrop-blur-md @[560px]:px-6">
        <span className="inline-flex min-w-0 items-center gap-1.5 font-serif text-xs italic text-[#F5DC9B] @[560px]:text-sm">
          <Crown className="h-3.5 w-3.5 shrink-0 text-[#E5C277]" />
          <span className="truncate">{data.monograma} · Encanto del Bayou</span>
        </span>

        {opened && (
          <nav
            aria-label="Secciones de la invitación"
            className="hidden items-center gap-4 text-[11px] text-[#DCD3BC] @[540px]:flex"
          >
            <a href="#tiana-inicio" className="hover:text-[#F5DC9B]">
              Inicio
            </a>
            <a href="#tiana-fecha" className="hover:text-[#F5DC9B]">
              Fecha
            </a>
            <a href="#tiana-evento" className="hover:text-[#F5DC9B]">
              Lugar
            </a>
            <a href="#tiana-galeria" className="hover:text-[#F5DC9B]">
              Galería
            </a>
            <a href="#tiana-rsvp" className="hover:text-[#F5DC9B]">
              Confirmar
            </a>
          </nav>
        )}

        <div className="flex shrink-0 items-center gap-1.5">
          {opened && hasAudioSource && (
            <button
              type="button"
              onClick={() => void handleTogglePlay()}
              aria-label={isPlaying ? "Pausar música" : "Reproducir música"}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E5C277]/45 bg-[#122116] text-[#E5C277] hover:bg-[#1B3120]"
            >
              {isPlaying ? (
                <Pause className="h-3.5 w-3.5" />
              ) : (
                <Music className="h-3.5 w-3.5" />
              )}
            </button>
          )}
          {opened && (
            <button
              type="button"
              onClick={handleReturnToEnvelope}
              aria-label="Volver a la portada"
              className="inline-flex min-h-[34px] items-center gap-1 rounded-full border border-[#E5C277]/50 bg-[#122116]/90 px-3 py-1 text-[11px] font-medium text-[#F5DC9B] hover:bg-[#1B3120]"
            >
              <RotateCcw className="h-3 w-3" />
              Portada
            </button>
          )}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {!opened ? (
          <TianaEnvelopeCover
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
          <motion.div
            key="tiana-interior"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45 }}
            className="relative"
          >
            {/* Fondo acuarela esmeralda nocturno continuo */}
            <div
              aria-hidden="true"
              className="pointer-events-none fixed inset-0 -z-10 opacity-28"
              style={{
                backgroundImage: "url(/images/tiana/bayou-night-backdrop.jpg)",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />

            {/* 01 — HERO EDITORIAL CON CORONA BOTÁNICA REAL, FILIGRANA ORO Y RETRATO */}
            {isSectionVisible(data, "protagonista") && (
              <section
                id="tiana-inicio"
                className="relative overflow-hidden px-4 pt-6 pb-8 text-center @[560px]:px-8"
              >
                <BayouFireflyField animated={!prefersReducedMotion} />
                <div className="pointer-events-none absolute -top-3 -left-8 z-0 opacity-90">
                  <TianaFloralCorner position="top-left" />
                </div>
                <div className="pointer-events-none absolute -top-3 -right-8 z-0 opacity-90">
                  <TianaFloralCorner position="top-right" />
                </div>

                <div className="relative z-10 mx-auto max-w-lg pb-2">
                  <TianaOvalFiligreeFrame />

                  <div className="relative z-20 pt-2">
                    <TianaTiaraLineCrest />
                    <p className="mt-2 font-serif text-base tracking-[0.14em] text-[#E5C277] @[560px]:text-lg">
                      {data.etiquetaSuperior || "Mis XV Años"}
                    </p>
                    <h2 className="mt-1 break-words font-script text-[clamp(2.8rem,10vw,4.3rem)] leading-[1.02] text-[#FAF0CA] drop-shadow-[0_4px_20px_rgba(0,0,0,0.85)]">
                      {data.tituloPrincipal}
                    </h2>
                    <TianaDivider className="my-2.5" />
                  </div>

                  {/* Retrato arqueado dorado abrazado por ramilletes botánicos reales */}
                  <div className="relative z-10 mt-5">
                    <div className="pointer-events-none absolute top-1/3 -left-7 z-20 -translate-y-1/2 @[560px]:-left-5">
                      <TianaFloralCluster className="w-32 @[560px]:w-40" />
                    </div>
                    <div className="pointer-events-none absolute -right-6 -bottom-6 z-20 @[560px]:-right-2">
                      <TianaFloralCluster
                        flipX
                        className="w-30 @[560px]:w-38"
                      />
                    </div>

                    <motion.div
                      initial={
                        prefersReducedMotion
                          ? false
                          : { opacity: 0, scale: 0.97 }
                      }
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.6 }}
                      className="relative z-10 mx-auto w-[78%] max-w-[295px] @[560px]:max-w-[335px]"
                    >
                      <div className="rounded-t-[11rem] rounded-b-xl border-[1.5px] border-[#E5C277]/85 bg-gradient-to-b from-[#F5DC9B]/20 to-[#0B140D] p-1.5 shadow-[0_28px_65px_-20px_rgba(0,0,0,0.92)]">
                        <div className="relative aspect-[3/4] overflow-hidden rounded-t-[10.5rem] rounded-b-lg">
                          <Image
                            src={heroSrc}
                            alt={
                              data.fotografias.portada.alt ||
                              data.tituloPrincipal
                            }
                            fill
                            priority
                            sizes="(max-width: 680px) 78vw, 335px"
                            className="object-cover object-top"
                          />
                        </div>
                      </div>
                    </motion.div>
                  </div>

                  <p className="relative z-10 mx-auto mt-7 max-w-md px-4 font-serif text-xs italic leading-relaxed text-[#DCD3BC] @[560px]:text-sm">
                    “{data.citaDedicatoria}”
                  </p>
                </div>
              </section>
            )}

            {/* 02, 03, 04 — DALE PLAY, PADRES Y PADRINOS, GRAN FECHA, COUNTDOWN Y CALENDARIO */}
            <section
              id="tiana-fecha"
              className="relative overflow-hidden border-t border-[#E5C277]/15 px-4 py-8 text-center @[560px]:px-8"
            >
              <BayouFireflyField animated={!prefersReducedMotion} />
              <div className="pointer-events-none absolute -top-2 -left-10 z-0 opacity-85">
                <TianaFloralCorner position="top-left" />
              </div>
              <div className="pointer-events-none absolute top-72 -right-10 z-0 opacity-85">
                <TianaFloralCorner position="top-right" />
              </div>
              <div className="pointer-events-none absolute -bottom-4 -left-10 z-0 opacity-85">
                <TianaFloralCorner position="bottom-left" />
              </div>
              <div className="pointer-events-none absolute -right-10 -bottom-4 z-0 opacity-85">
                <TianaFloralCorner position="bottom-right" />
              </div>

              <div className="relative z-10 mx-auto max-w-lg space-y-8">
                {/* 02 — Música */}
                {isSectionVisible(data, "musica") && data.audioOpcional && (
                  <motion.div {...revealProps} className="space-y-2.5">
                    <p className="font-serif text-xs font-medium uppercase tracking-[0.26em] text-[#E5C277]">
                      Dale Play
                    </p>
                    <TianaDivider />
                    <SpotifyStylePlayer
                      theme="tiana"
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

                {/* 03 — Padres y Padrinos */}
                {(isSectionVisible(data, "mensaje") ||
                  isSectionVisible(data, "familiares")) && (
                  <motion.div {...revealProps} className="space-y-5 pt-2">
                    {isSectionVisible(data, "mensaje") && (
                      <div className="space-y-2">
                        <p className="mx-auto max-w-xs text-xs font-medium uppercase leading-relaxed tracking-[0.2em] text-[#EFE3C8]">
                          Con todo mi amor, quiero celebrar este momento junto a
                          mi familia
                        </p>
                        <TianaDivider />
                      </div>
                    )}

                    {isSectionVisible(data, "familiares") &&
                      (data.anfitriones || data.padrinos) && (
                        <div className="space-y-5 rounded-[1.75rem] border border-[#E5C277]/35 bg-[#0D1810]/72 px-5 py-6 shadow-[0_20px_48px_-18px_rgba(0,0,0,0.8)] backdrop-blur-md">
                          {data.anfitriones && (
                            <div>
                              <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#E5C277]">
                                {data.anfitriones.etiqueta}
                              </p>
                              <p className="mt-1.5 font-script text-3xl text-[#FAF0CA] @[560px]:text-4xl">
                                {data.anfitriones.nombres.join(" & ")}
                              </p>
                            </div>
                          )}

                          {data.anfitriones && data.padrinos && (
                            <TianaDivider />
                          )}

                          {data.padrinos && (
                            <div>
                              <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#E5C277]">
                                {data.padrinos.etiqueta}
                              </p>
                              <p className="mt-1.5 font-script text-3xl text-[#FAF0CA] @[560px]:text-4xl">
                                {data.padrinos.nombres.join(" & ")}
                              </p>
                            </div>
                          )}
                        </div>
                      )}
                  </motion.div>
                )}

                {/* 04 — Fecha + Cuenta regresiva + Calendario unificados */}
                <motion.div {...revealProps} className="space-y-6 pt-1">
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#E5C277]">
                      A festejar mis XV años
                    </p>
                    <p className="mt-1.5 font-script text-3xl capitalize text-[#FAF0CA]">
                      {monthLabel}
                    </p>
                    <div className="mx-auto mt-1 flex max-w-xs items-center justify-center gap-4">
                      <span className="flex-1 border-y border-[#E5C277]/65 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-[#EFE3C8]">
                        {weekdayLabel}
                      </span>
                      <span className="font-editorial text-5xl leading-none text-[#FFF8E4]">
                        {dayNumber}
                      </span>
                      <span className="flex-1 border-y border-[#E5C277]/65 py-1 font-mono text-[10px] font-medium tracking-[0.2em] text-[#EFE3C8]">
                        {yearNumber}
                      </span>
                    </div>
                  </div>

                  {isSectionVisible(data, "cuenta_regresiva") &&
                    (isExpired ? (
                      <div className="rounded-2xl border border-[#E5C277]/45 bg-[#0D1810]/78 p-5 backdrop-blur-md">
                        <p className="font-serif text-2xl text-[#FAF0CA]">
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
                            className="rounded-2xl border border-[#E5C277]/45 bg-[#0D1810]/80 py-3 shadow-[0_14px_30px_-14px_rgba(0,0,0,0.85)] backdrop-blur-md"
                          >
                            <p className="font-editorial text-2xl text-[#FFF8E4] @[560px]:text-3xl">
                              {countdown.mounted
                                ? String(item.val).padStart(2, "0")
                                : "--"}
                            </p>
                            <p className="mt-1 text-[9px] font-medium uppercase tracking-[0.16em] text-[#E5C277]">
                              {item.label}
                            </p>
                          </div>
                        ))}
                      </div>
                    ))}

                  {isSectionVisible(data, "calendario") && (
                    <InvitationCalendarCard
                      fechaIso={data.fechaIso}
                      fechaLegible={`${data.fechaLegible} · ${data.horaPrincipal}`}
                      variant="tiana"
                    />
                  )}
                </motion.div>
              </div>
            </section>

            {/* 05 — CEREMONIA Y RECEPCIÓN (HORARIOS, DIRECCIÓN, MAPS Y WAZE) */}
            {isSectionVisible(data, "ceremonia_recepcion") && (
              <motion.section
                id="tiana-evento"
                {...revealProps}
                className="relative overflow-hidden border-t border-[#E5C277]/15 px-4 py-10 text-center @[560px]:px-8"
              >
                <div className="pointer-events-none absolute -top-3 -left-8 z-0 opacity-85">
                  <TianaFloralCorner position="top-left" />
                </div>
                <div className="pointer-events-none absolute -right-8 -bottom-3 z-0 opacity-85">
                  <TianaFloralCorner position="bottom-right" />
                </div>

                <div className="relative z-10 mx-auto max-w-lg space-y-10">
                  {data.ceremonia && (
                    <div className="space-y-3">
                      <TianaGoldCrest>
                        <Church className="h-5 w-5" />
                      </TianaGoldCrest>
                      <h3 className="font-script text-4xl text-[#FAF0CA] @[560px]:text-5xl">
                        Misa de Acción de Gracias
                      </h3>
                      <div className="rounded-[1.6rem] border border-[#E5C277]/42 bg-[#0D1810]/78 p-5 shadow-[0_20px_48px_-18px_rgba(0,0,0,0.82)] backdrop-blur-md sm:p-6">
                        <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#E5C277]">
                          {data.ceremonia.hora}
                        </p>
                        <p className="mt-1.5 font-serif text-xl uppercase tracking-wide text-[#FFF8E4]">
                          {data.ceremonia.lugar}
                        </p>
                        <p className="mt-1 text-xs italic text-[#DCD3BC]">
                          {data.ceremonia.direccion}
                        </p>
                        <div className="mt-4">
                          <InvitationLocationActions
                            mapsUrl={data.ceremonia.mapsUrl}
                            wazeUrl={data.ceremonia.wazeUrl}
                            primaryClass="bg-gradient-to-r from-[#EDD187] to-[#C89F49] text-[#0E1810] font-semibold hover:brightness-105"
                            secondaryClass="border-[#E5C277]/65 bg-[#122116]/85 text-[#FAF0CA] hover:bg-[#1B3120]"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {data.recepcion && (
                    <div className="space-y-3">
                      <TianaGoldCrest>
                        <Wine className="h-5 w-5" />
                      </TianaGoldCrest>
                      <h3 className="font-script text-4xl text-[#FAF0CA] @[560px]:text-5xl">
                        Recepción
                      </h3>
                      <div className="rounded-[1.6rem] border border-[#E5C277]/42 bg-[#0D1810]/78 p-5 shadow-[0_20px_48px_-18px_rgba(0,0,0,0.82)] backdrop-blur-md sm:p-6">
                        <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#E5C277]">
                          {data.recepcion.hora}
                        </p>
                        <p className="mt-1.5 font-serif text-xl uppercase tracking-wide text-[#FFF8E4]">
                          {data.recepcion.lugar}
                        </p>
                        <p className="mt-1 text-xs italic text-[#DCD3BC]">
                          {data.recepcion.direccion}
                        </p>
                        <div className="mt-4">
                          <InvitationLocationActions
                            mapsUrl={data.recepcion.mapsUrl}
                            wazeUrl={data.recepcion.wazeUrl}
                            primaryClass="bg-gradient-to-r from-[#EDD187] to-[#C89F49] text-[#0E1810] font-semibold hover:brightness-105"
                            secondaryClass="border-[#E5C277]/65 bg-[#122116]/85 text-[#FAF0CA] hover:bg-[#1B3120]"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </motion.section>
            )}

            {/* 06 & 07 — PROGRAMA DE LA VELADA + CÓDIGO DE VESTIMENTA */}
            {(isSectionVisible(data, "itinerario") ||
              isSectionVisible(data, "vestimenta")) && (
              <motion.section
                {...revealProps}
                className="relative overflow-hidden border-t border-[#E5C277]/15 px-4 py-10 @[560px]:px-8"
              >
                <BayouFireflyField animated={!prefersReducedMotion} />
                <div className="relative z-10 mx-auto max-w-lg text-center">
                  {isSectionVisible(data, "itinerario") && (
                    <div>
                      <TianaTiaraLineCrest />
                      <h3 className="mt-2 px-4 font-script text-4xl text-[#FAF0CA] @[560px]:text-5xl">
                        Programa de la velada
                      </h3>

                      <div className="relative mt-8">
                        <div
                          aria-hidden="true"
                          className="absolute top-0 bottom-0 left-1/2 w-px -translate-x-1/2 bg-[#E5C277]/55"
                        />

                        <ol className="space-y-6">
                          {data.itinerario.map((act, idx) => {
                            const Icon = act.icono
                              ? (ITINERARY_ICONS[act.icono] ?? Clock)
                              : Clock;
                            const textOnLeft = idx % 2 === 0;

                            return (
                              <li
                                key={`${act.hora}-${act.titulo}`}
                                className="relative grid grid-cols-2 items-center gap-6"
                              >
                                <span
                                  aria-hidden="true"
                                  className="absolute top-1/2 left-1/2 z-10 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px] border-[#E5C277] bg-[#09100B]"
                                />

                                {textOnLeft ? (
                                  <>
                                    <div className="pr-3 text-right">
                                      <p className="font-mono text-[10px] font-semibold text-[#E5C277]">
                                        {act.hora}
                                      </p>
                                      <p className="mt-0.5 font-serif text-sm font-semibold leading-snug text-[#FFF8E4] @[560px]:text-base">
                                        {act.titulo}
                                      </p>
                                      <p className="text-[10px] italic text-[#DCD3BC]">
                                        {act.lugar}
                                      </p>
                                    </div>
                                    <div className="flex justify-start pl-3">
                                      <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#E5C277]/65 bg-[#0D1810]/85 text-[#FAF0CA] shadow-[0_10px_22px_-8px_rgba(0,0,0,0.85)] backdrop-blur-sm">
                                        <Icon className="h-5 w-5" />
                                      </span>
                                    </div>
                                  </>
                                ) : (
                                  <>
                                    <div className="flex justify-end pr-3">
                                      <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#E5C277]/65 bg-[#0D1810]/85 text-[#FAF0CA] shadow-[0_10px_22px_-8px_rgba(0,0,0,0.85)] backdrop-blur-sm">
                                        <Icon className="h-5 w-5" />
                                      </span>
                                    </div>
                                    <div className="pl-3 text-left">
                                      <p className="font-mono text-[10px] font-semibold text-[#E5C277]">
                                        {act.hora}
                                      </p>
                                      <p className="mt-0.5 font-serif text-sm font-semibold leading-snug text-[#FFF8E4] @[560px]:text-base">
                                        {act.titulo}
                                      </p>
                                      <p className="text-[10px] italic text-[#DCD3BC]">
                                        {act.lugar}
                                      </p>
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
                      <TianaDivider />
                      <p className="font-script text-4xl text-[#FAF0CA] @[560px]:text-5xl">
                        Código de Vestimenta
                      </p>

                      <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#E5C277]">
                        DRESS CODE: {data.vestimenta.etiqueta}
                      </p>

                      <div className="flex flex-wrap items-center justify-center gap-4 pt-1">
                        <TianaDressCodeLines />
                        {data.vestimenta.paletaSugerida.length > 0 && (
                          <>
                            <span
                              aria-hidden="true"
                              className="hidden h-12 w-px bg-[#E5C277]/45 @[420px]:block"
                            />
                            <div className="flex flex-wrap justify-center gap-2.5">
                              {data.vestimenta.paletaSugerida.map((color) => (
                                <div
                                  key={color.nombre}
                                  className="flex flex-col items-center gap-1"
                                >
                                  <span
                                    className="h-6 w-6 rounded-full border border-[#FAF0CA] shadow-xs"
                                    style={{ backgroundColor: color.hex }}
                                  />
                                  <span className="text-[9px] text-[#DCD3BC]">
                                    {color.nombre}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </>
                        )}
                      </div>

                      <p className="mx-auto max-w-sm text-xs leading-relaxed text-[#DCD3BC]">
                        {data.vestimenta.indicacion}
                      </p>

                      {data.vestimenta.restricciones && (
                        <div className="flex flex-col items-center gap-1.5">
                          <p className="inline-block rounded-full border border-[#E5C277]/45 bg-[#0D1810]/80 px-5 py-2 text-[11px] font-medium text-[#FAF0CA] backdrop-blur-xs">
                            {data.vestimenta.restricciones}
                          </p>
                          <Heart className="h-3.5 w-3.5 fill-[#E5C277] text-[#E5C277]" />
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </motion.section>
            )}

            {/* 08 — GALERÍA CONTINUA EN MARCOS DORADOS */}
            {isSectionVisible(data, "galeria") && (
              <motion.section
                id="tiana-galeria"
                {...revealProps}
                className="relative overflow-hidden border-t border-[#E5C277]/15 px-4 py-10 @[560px]:px-8"
              >
                <div className="relative z-10 mx-auto max-w-3xl">
                  <div className="mb-5 text-center">
                    <TianaDivider />
                    <p className="mt-2 text-[10px] font-medium uppercase tracking-[0.26em] text-[#E5C277]">
                      Sesión editorial
                    </p>
                    <h3 className="mt-1 font-script text-4xl text-[#FAF0CA] @[560px]:text-5xl">
                      Galería
                    </h3>
                  </div>
                  <ButterflyPhotoCarousel
                    theme="tiana"
                    images={data.fotografias.galeria}
                    protagonista={data.tituloPrincipal}
                  />
                </div>
              </motion.section>
            )}

            {/* 09 — MÚSICA SUGERIDA */}
            {isSectionVisible(data, "sugerir_cancion") && (
              <motion.section
                {...revealProps}
                className="relative overflow-hidden px-4 py-8 @[560px]:px-8"
              >
                <div className="pointer-events-none absolute -top-2 -right-8 z-0 opacity-80">
                  <TianaFloralCorner position="top-right" />
                </div>
                <div className="relative z-10">
                  <SongSuggestionSection
                    theme="tiana"
                    invitationSlug={data.slug}
                  />
                </div>
              </motion.section>
            )}

            {/* 10 — MESA DE REGALOS (QR OCULTO) */}
            {isSectionVisible(data, "mesa_regalos") &&
              data.mesaRegalos?.habilitada && (
                <motion.section
                  {...revealProps}
                  className="relative overflow-hidden px-4 py-8 @[560px]:px-8"
                >
                  <div className="pointer-events-none absolute -bottom-2 -left-8 z-0 opacity-80">
                    <TianaFloralCorner position="bottom-left" />
                  </div>
                  <div className="relative z-10">
                    <GiftRegistrySection
                      theme="tiana"
                      mesaRegalos={data.mesaRegalos}
                    />
                  </div>
                </motion.section>
              )}

            {/* 11 — CONFIRMACIÓN DE ASISTENCIA */}
            {isSectionVisible(data, "rsvp") && (
              <motion.section
                id="tiana-rsvp"
                {...revealProps}
                className="relative overflow-hidden border-t border-[#E5C277]/15 px-4 py-10 @[560px]:px-8"
              >
                <BayouFireflyField animated={!prefersReducedMotion} />
                <div className="relative z-10">
                  <ButterflyRsvpSection
                    theme="tiana"
                    rsvpConfig={data.rsvpConfig}
                    protagonista={data.tituloPrincipal}
                    invitationSlug={data.slug}
                  />
                </div>
              </motion.section>
            )}

            {/* 12 — COMPARTE TUS FOTOGRAFÍAS */}
            {isSectionVisible(data, "compartir_fotos") && (
              <motion.section
                {...revealProps}
                className="px-4 py-8 @[560px]:px-8"
              >
                <SharePhotosSection theme="tiana" invitationSlug={data.slug} />
              </motion.section>
            )}

            {/* 13 — CIERRE EDITORIAL */}
            {isSectionVisible(data, "agradecimiento") &&
              data.agradecimientoFinal && (
                <motion.footer
                  {...revealProps}
                  className="relative mt-4 text-center"
                >
                  <div className="px-5 pb-6">
                    <TianaDivider className="mb-3" />
                    <p className="font-script text-4xl text-[#FAF0CA]">
                      Gracias
                    </p>
                    <p className="mx-auto mt-2 max-w-md font-serif text-lg italic text-[#EFE3C8]">
                      “{data.agradecimientoFinal.titulo}”
                    </p>
                    <p className="mt-1 text-xs text-[#DCD3BC]">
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
                    <div className="absolute inset-0 bg-gradient-to-t from-[#09100B]/92 via-[#09100B]/25 to-transparent" />
                    <div className="absolute top-0 right-0 left-0 z-10">
                      <TornPaperEdge position="top" fill="#09100B" />
                    </div>

                    <div className="pointer-events-none absolute -top-6 right-0 z-20 opacity-90">
                      <TianaFloralCorner position="top-right" />
                    </div>
                    <div className="pointer-events-none absolute -bottom-4 -left-4 z-20 opacity-90">
                      <TianaFloralCluster className="w-32 @[560px]:w-40" />
                    </div>

                    <div className="absolute right-4 bottom-6 left-4 z-20 text-white">
                      <p className="font-script text-4xl text-[#FAF0CA]">
                        {data.agradecimientoFinal.firma}
                      </p>
                      <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.26em] text-[#E5C277]">
                        {data.etiquetaSuperior || "Mis XV Años"}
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
