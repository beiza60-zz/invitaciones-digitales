"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Calendar,
  Camera,
  Church,
  Clock,
  Crown,
  Heart,
  MapPin,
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
  TianaGoldCrest,
  TianaIvoryLotusCluster,
  TianaLotusCluster,
  TianaMonogramMedallion,
  TianaRoyalTiara,
  TianaVictorianPortrait,
} from "../tiana/TianaArt";
import {
  GOLD_LUXURY_BUTTON_CLASS,
  TianaEnvelopeCover,
} from "../tiana/TianaEnvelopeCover";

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
    <div className="@container relative min-h-[680px] w-full overflow-x-clip bg-[#061610] text-[#F5F0E5]">
      {hasAudioSource && (
        <audio
          ref={audioRef}
          src={audioUrl}
          loop
          preload="auto"
          className="hidden"
        />
      )}

      {/* Barra superior oscura elegante en terciopelo esmeralda y oro 24K */}
      <div className="sticky top-0 z-30 flex items-center justify-between gap-2 border-b border-[#E5C168]/30 bg-[#061610]/92 px-3.5 py-2.5 backdrop-blur-md @[560px]:px-6">
        <span className="inline-flex min-w-0 items-center gap-1.5 font-serif text-xs italic text-[#F5F0E5] @[560px]:text-sm">
          <Crown className="h-3.5 w-3.5 shrink-0 text-[#F2D382]" />
          <span className="truncate">{data.monograma} · Encanto del Bayou</span>
        </span>

        {opened && (
          <nav
            aria-label="Secciones de la invitación"
            className="hidden items-center gap-4 text-[11px] text-[#F5F0E5]/85 @[540px]:flex"
          >
            <a href="#tiana-inicio" className="hover:text-[#F2D382]">
              Mi Invitación
            </a>
            <a href="#tiana-detalles" className="hover:text-[#F2D382]">
              Detalles
            </a>
            <a href="#tiana-galeria" className="hover:text-[#F2D382]">
              Galería
            </a>
            <a href="#tiana-rsvp" className="hover:text-[#F2D382]">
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
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E5C168]/55 bg-[#0D291F] text-[#F5DDA0] hover:bg-[#163D2E]"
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
              className="inline-flex min-h-[34px] items-center gap-1 rounded-full border border-[#E5C168]/55 bg-[#0D291F] px-3 py-1 text-[11px] font-medium text-[#F5DDA0] hover:bg-[#163D2E]"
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
            {/* Fondo continuo oscuro y texturizado en terciopelo bosque real */}
            <div
              aria-hidden="true"
              className="pointer-events-none fixed inset-0 -z-20 bg-[#05140E]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none fixed inset-0 -z-10 opacity-85"
              style={{
                backgroundImage: "url(/images/tiana/emerald-textured-bg.jpg)",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />

            {/* 01 — HERO CON CASTILLO NOCTURNO, MARCO VICTORIANO 4K Y FLORES DE LOTO REALES */}
            {isSectionVisible(data, "protagonista") && (
              <section
                id="tiana-inicio"
                className="relative overflow-hidden px-4 pt-6 pb-12 text-center @[560px]:px-8"
              >
                <Image
                  src="/images/tiana/bayou-castle-hero.jpg"
                  alt=""
                  fill
                  priority
                  sizes="100vw"
                  className="pointer-events-none object-cover object-center opacity-78"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#061610]/55 via-[#071A13]/25 to-[#061610]"
                />

                <BayouFireflyField animated={!prefersReducedMotion} />

                <div className="relative z-10 mx-auto max-w-lg pt-2">
                  <TianaRoyalTiara />
                  <p className="mt-2 font-mono text-[11px] font-semibold uppercase tracking-[0.28em] text-[#F2D382]">
                    {data.etiquetaSuperior || "Mis XV Años"}
                  </p>
                  <h2 className="mt-1 break-words font-script text-[clamp(3.1rem,11vw,4.6rem)] leading-[1.02] text-[#FAF3E6] drop-shadow-[0_6px_26px_rgba(0,0,0,0.94)]">
                    {data.tituloPrincipal}
                  </h2>
                  <TianaDivider variant="fleur" className="my-2.5" />

                  <motion.div
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }
                    }
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6 }}
                    className="relative mt-4 pb-6"
                  >
                    <TianaVictorianPortrait
                      src={heroSrc}
                      alt={data.fotografias.portada.alt || data.tituloPrincipal}
                      priority
                    />

                    {/* Lotos reales nítidos 1024px en marfil (#F5F0E5) y rosa loto (#D9B5A9) */}
                    <div className="pointer-events-none absolute -bottom-3 -left-4 z-20 @[560px]:left-0">
                      <TianaIvoryLotusCluster className="w-32 @[560px]:w-40" />
                    </div>
                    <div className="pointer-events-none absolute -right-4 -bottom-3 z-20 @[560px]:right-0">
                      <TianaLotusCluster flipX className="w-32 @[560px]:w-40" />
                    </div>
                  </motion.div>

                  <p className="relative z-10 mx-auto mt-3 max-w-md rounded-2xl border border-[#E5C168]/45 bg-[#092018]/80 px-5 py-3.5 font-serif text-xs italic leading-relaxed text-[#F5F0E5] shadow-[0_18px_40px_-14px_rgba(0,0,0,0.85)] backdrop-blur-md @[560px]:text-sm">
                    “{data.citaDedicatoria}”
                  </p>
                </div>
              </section>
            )}

            {/* 02, 03, 04 — DALE PLAY, MIS PADRES (MEDALLONES) Y PADRINOS, FECHA Y CALENDARIO */}
            <section className="relative overflow-hidden border-t border-[#E5C168]/22 px-4 py-11 text-center @[560px]:px-8">
              <BayouFireflyField animated={!prefersReducedMotion} />

              <div className="pointer-events-none absolute -bottom-4 -left-4 z-0 opacity-90">
                <TianaLotusCluster className="w-28 @[560px]:w-36" />
              </div>
              <div className="pointer-events-none absolute -right-4 -bottom-4 z-0 opacity-90">
                <TianaIvoryLotusCluster flipX className="w-28 @[560px]:w-36" />
              </div>

              <div className="relative z-10 mx-auto max-w-lg space-y-10">
                {/* 02 — Música */}
                {isSectionVisible(data, "musica") && data.audioOpcional && (
                  <motion.div {...revealProps} className="space-y-3">
                    <TianaDivider variant="lotus" />
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.28em] text-[#F2D382]">
                      Dale Play
                    </p>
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

                {/* 03 — Mis Padres & Padrinos */}
                {(isSectionVisible(data, "mensaje") ||
                  isSectionVisible(data, "familiares")) && (
                  <motion.div {...revealProps} className="space-y-6 pt-1">
                    {isSectionVisible(data, "mensaje") && (
                      <div className="space-y-2">
                        <TianaDivider variant="fleur" />
                        <h3 className="font-script text-4xl text-[#FAF3E6] @[560px]:text-5xl">
                          Mis Padres
                        </h3>
                        <p className="mx-auto max-w-sm text-xs leading-relaxed text-[#E4DFCE]">
                          Con todo mi amor y gratitud, quiero compartir este
                          gran momento junto a las personas más importantes en
                          mi vida.
                        </p>
                      </div>
                    )}

                    {isSectionVisible(data, "familiares") &&
                      (data.anfitriones || data.padrinos) && (
                        <div className="space-y-6 rounded-[1.85rem] border border-[#E5C168]/50 bg-gradient-to-br from-[#0F2D21]/90 via-[#091E16]/94 to-[#06140E]/96 px-5 py-7 shadow-[0_26px_60px_-18px_rgba(0,0,0,0.9)] backdrop-blur-md">
                          {data.anfitriones && (
                            <div className="grid grid-cols-1 gap-6 @[420px]:grid-cols-2">
                              {data.anfitriones.nombres.map((nombre, idx) => (
                                <div
                                  key={`${nombre}-${idx}`}
                                  className="space-y-2"
                                >
                                  <TianaMonogramMedallion
                                    initial={nombre.trim().charAt(0) || "P"}
                                  />
                                  <p className="font-serif text-xl text-[#FAF3E6]">
                                    {nombre}
                                  </p>
                                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#F2D382]">
                                    {data.anfitriones?.nombres.length === 2
                                      ? idx === 0
                                        ? "Mi Padre"
                                        : "Mi Madre"
                                      : data.anfitriones?.etiqueta}
                                  </p>
                                </div>
                              ))}
                            </div>
                          )}

                          {data.anfitriones && data.padrinos && (
                            <TianaDivider variant="lotus" />
                          )}

                          {data.padrinos && (
                            <div>
                              <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#F2D382]">
                                {data.padrinos.etiqueta}
                              </p>
                              <p className="mt-1.5 font-script text-3xl text-[#FAF3E6] @[560px]:text-4xl">
                                {data.padrinos.nombres.join(" & ")}
                              </p>
                            </div>
                          )}
                        </div>
                      )}
                  </motion.div>
                )}

                {/* 04 — Fecha, Cuenta Regresiva y Calendario */}
                <motion.div {...revealProps} className="space-y-6 pt-1">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#F2D382]">
                      A festejar mis XV años
                    </p>
                    <p className="mt-1.5 font-script text-3xl capitalize text-[#FAF3E6]">
                      {monthLabel}
                    </p>
                    <div className="mx-auto mt-1 flex max-w-xs items-center justify-center gap-4">
                      <span className="flex-1 border-y border-[#E5C168]/65 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-[#F5F0E5]">
                        {weekdayLabel}
                      </span>
                      <span className="font-editorial text-5xl leading-none text-[#FAF3E6]">
                        {dayNumber}
                      </span>
                      <span className="flex-1 border-y border-[#E5C168]/65 py-1 font-mono text-[10px] font-medium tracking-[0.2em] text-[#F5F0E5]">
                        {yearNumber}
                      </span>
                    </div>
                  </div>

                  {isSectionVisible(data, "cuenta_regresiva") &&
                    (isExpired ? (
                      <div className="rounded-2xl border border-[#E5C168]/50 bg-[#0A2118]/90 p-5 backdrop-blur-md">
                        <p className="font-serif text-2xl text-[#FAF3E6]">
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
                            className="rounded-2xl border border-[#E5C168]/50 bg-gradient-to-b from-[#0E2B20]/92 to-[#071811]/96 py-3 shadow-[0_16px_34px_-14px_rgba(0,0,0,0.9)] backdrop-blur-md"
                          >
                            <p className="font-editorial text-2xl text-[#FAF3E6] @[560px]:text-3xl">
                              {countdown.mounted
                                ? String(item.val).padStart(2, "0")
                                : "--"}
                            </p>
                            <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#F2D382]">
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

            {/* 05 — DETALLES + PALACIO ESMERALDA DIFUMINADO + CEREMONIA Y RECEPCIÓN */}
            {isSectionVisible(data, "ceremonia_recepcion") && (
              <motion.section
                id="tiana-detalles"
                {...revealProps}
                className="relative overflow-hidden border-t border-[#E5C168]/22 px-4 py-11 text-center @[560px]:px-8"
              >
                <div className="pointer-events-none absolute -bottom-3 -left-4 z-0 opacity-90">
                  <TianaIvoryLotusCluster className="w-28 @[560px]:w-34" />
                </div>
                <div className="pointer-events-none absolute -right-4 -bottom-3 z-0 opacity-90">
                  <TianaLotusCluster flipX className="w-28 @[560px]:w-34" />
                </div>

                <div className="relative z-10 mx-auto max-w-lg space-y-8">
                  <div className="space-y-4">
                    <TianaDivider variant="fleur" />
                    <h3 className="font-script text-4xl text-[#FAF3E6] @[560px]:text-5xl">
                      Detalles del Evento
                    </h3>

                    {/* Viñeta arqueada estilo princesa en 768x1376 HD con bordes difuminados */}
                    <div className="relative mx-auto aspect-[1.45/1] w-full max-w-[360px] overflow-hidden rounded-t-[6rem] rounded-b-3xl border border-[#E5C168]/45 shadow-[0_24px_55px_-16px_rgba(0,0,0,0.9)] [mask-image:radial-gradient(ellipse_96%_94%_at_50%_48%,black_66%,transparent_100%)]">
                      <Image
                        src="/images/tiana/bayou-castle-emerald-lit.jpg"
                        alt={data.ubicacion.recinto}
                        fill
                        sizes="(max-width: 680px) 92vw, 360px"
                        className="object-cover object-center"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061610]/85 via-transparent to-[#061610]/25"
                      />
                      <p className="absolute inset-x-4 bottom-3 font-serif text-xs italic text-[#FAF3E6] drop-shadow-xs">
                        {data.ubicacion.recinto}
                      </p>
                    </div>

                    <div className="grid divide-y divide-[#E5C168]/28 rounded-[1.7rem] border border-[#E5C168]/50 bg-gradient-to-br from-[#0F2D21]/90 via-[#091E16]/94 to-[#06140E]/96 p-5 shadow-[0_22px_52px_-18px_rgba(0,0,0,0.9)] backdrop-blur-md @[480px]:grid-cols-3 @[480px]:divide-x @[480px]:divide-y-0">
                      <div className="space-y-1.5 py-3 @[480px]:px-3 @[480px]:py-1">
                        <Calendar className="mx-auto h-5 w-5 text-[#F2D382]" />
                        <p className="font-serif text-base capitalize text-[#FAF3E6]">
                          {weekdayLabel}
                        </p>
                        <p className="text-xs text-[#E4DFCE]">
                          {dayNumber} de{" "}
                          <span className="capitalize">{monthLabel}</span>
                        </p>
                      </div>
                      <div className="space-y-1.5 py-3 @[480px]:px-3 @[480px]:py-1">
                        <Clock className="mx-auto h-5 w-5 text-[#F2D382]" />
                        <p className="font-serif text-base text-[#FAF3E6]">
                          {data.horaPrincipal}
                        </p>
                        <p className="text-xs text-[#E4DFCE]">{yearNumber}</p>
                      </div>
                      <div className="space-y-1.5 py-3 @[480px]:px-3 @[480px]:py-1">
                        <MapPin className="mx-auto h-5 w-5 text-[#F2D382]" />
                        <p className="font-serif text-sm font-medium text-[#FAF3E6]">
                          {data.ubicacion.recinto}
                        </p>
                        <p className="text-[11px] text-[#E4DFCE]">
                          {data.ubicacion.direccion}
                        </p>
                      </div>
                    </div>
                  </div>

                  {data.ceremonia && (
                    <div className="space-y-3">
                      <TianaGoldCrest>
                        <Church className="h-5 w-5" />
                      </TianaGoldCrest>
                      <h4 className="font-script text-4xl text-[#FAF3E6]">
                        Misa de Acción de Gracias
                      </h4>
                      <div className="rounded-[1.7rem] border border-[#E5C168]/50 bg-gradient-to-br from-[#0F2D21]/90 via-[#091E16]/94 to-[#06140E]/96 p-5 shadow-[0_22px_52px_-18px_rgba(0,0,0,0.9)] backdrop-blur-md sm:p-6">
                        <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#F2D382]">
                          {data.ceremonia.hora}
                        </p>
                        <p className="mt-1.5 font-serif text-xl uppercase tracking-wide text-[#FAF3E6]">
                          {data.ceremonia.lugar}
                        </p>
                        <p className="mt-1 text-xs italic text-[#E4DFCE]">
                          {data.ceremonia.direccion}
                        </p>
                        <div className="mt-4">
                          <InvitationLocationActions
                            mapsUrl={data.ceremonia.mapsUrl}
                            wazeUrl={data.ceremonia.wazeUrl}
                            primaryClass={GOLD_LUXURY_BUTTON_CLASS}
                            secondaryClass="border-[#E5C168]/60 bg-[#0D291F] text-[#F5DDA0] hover:bg-[#163D2E]"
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
                      <h4 className="font-script text-4xl text-[#FAF3E6]">
                        Recepción de Gala
                      </h4>
                      <div className="rounded-[1.7rem] border border-[#E5C168]/50 bg-gradient-to-br from-[#0F2D21]/90 via-[#091E16]/94 to-[#06140E]/96 p-5 shadow-[0_22px_52px_-18px_rgba(0,0,0,0.9)] backdrop-blur-md sm:p-6">
                        <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#F2D382]">
                          {data.recepcion.hora}
                        </p>
                        <p className="mt-1.5 font-serif text-xl uppercase tracking-wide text-[#FAF3E6]">
                          {data.recepcion.lugar}
                        </p>
                        <p className="mt-1 text-xs italic text-[#E4DFCE]">
                          {data.recepcion.direccion}
                        </p>
                        <div className="mt-4">
                          <InvitationLocationActions
                            mapsUrl={data.recepcion.mapsUrl}
                            wazeUrl={data.recepcion.wazeUrl}
                            primaryClass={GOLD_LUXURY_BUTTON_CLASS}
                            secondaryClass="border-[#E5C168]/60 bg-[#0D291F] text-[#F5DDA0] hover:bg-[#163D2E]"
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
                className="relative overflow-hidden border-t border-[#E5C168]/22 px-4 py-11 @[560px]:px-8"
              >
                <BayouFireflyField animated={!prefersReducedMotion} />

                <div className="relative z-10 mx-auto max-w-lg text-center">
                  {isSectionVisible(data, "itinerario") && (
                    <div>
                      <TianaRoyalTiara />
                      <h3 className="mt-2 px-4 font-script text-4xl text-[#FAF3E6] @[560px]:text-5xl">
                        Programa de la velada
                      </h3>
                      <TianaDivider variant="lotus" className="mt-2" />

                      <div className="relative mt-8">
                        <div
                          aria-hidden="true"
                          className="absolute top-0 bottom-0 left-1/2 w-px -translate-x-1/2 bg-[#E5C168]/55"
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
                                  className="absolute top-1/2 left-1/2 z-10 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px] border-[#E5C168] bg-[#0B2219]"
                                />

                                {textOnLeft ? (
                                  <>
                                    <div className="pr-3 text-right">
                                      <p className="font-mono text-[10px] font-semibold text-[#F2D382]">
                                        {act.hora}
                                      </p>
                                      <p className="mt-0.5 font-serif text-sm font-semibold leading-snug text-[#FAF3E6] @[560px]:text-base">
                                        {act.titulo}
                                      </p>
                                      <p className="text-[10px] italic text-[#D9B5A9]">
                                        {act.lugar}
                                      </p>
                                    </div>
                                    <div className="flex justify-start pl-3">
                                      <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#E5C168]/70 bg-gradient-to-b from-[#164131] to-[#081A13] text-[#FFF3C4] shadow-[0_10px_22px_-8px_rgba(0,0,0,0.85)] backdrop-blur-sm">
                                        <Icon className="h-5 w-5" />
                                      </span>
                                    </div>
                                  </>
                                ) : (
                                  <>
                                    <div className="flex justify-end pr-3">
                                      <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#E5C168]/70 bg-gradient-to-b from-[#164131] to-[#081A13] text-[#FFF3C4] shadow-[0_10px_22px_-8px_rgba(0,0,0,0.85)] backdrop-blur-sm">
                                        <Icon className="h-5 w-5" />
                                      </span>
                                    </div>
                                    <div className="pl-3 text-left">
                                      <p className="font-mono text-[10px] font-semibold text-[#F2D382]">
                                        {act.hora}
                                      </p>
                                      <p className="mt-0.5 font-serif text-sm font-semibold leading-snug text-[#FAF3E6] @[560px]:text-base">
                                        {act.titulo}
                                      </p>
                                      <p className="text-[10px] italic text-[#D9B5A9]">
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
                      <TianaDivider variant="fleur" />
                      <p className="font-script text-4xl text-[#FAF3E6] @[560px]:text-5xl">
                        Código de Vestimenta
                      </p>

                      <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#F2D382]">
                        DRESS CODE: {data.vestimenta.etiqueta}
                      </p>

                      <div className="flex flex-wrap items-center justify-center gap-4 pt-1">
                        <TianaDressCodeLines />
                        {data.vestimenta.paletaSugerida.length > 0 && (
                          <>
                            <span
                              aria-hidden="true"
                              className="hidden h-12 w-px bg-[#E5C168]/45 @[420px]:block"
                            />
                            <div className="flex flex-wrap justify-center gap-2.5">
                              {data.vestimenta.paletaSugerida.map((color) => (
                                <div
                                  key={color.nombre}
                                  className="flex flex-col items-center gap-1"
                                >
                                  <span
                                    className="h-6 w-6 rounded-full border border-[#FFF5D2] shadow-xs"
                                    style={{ backgroundColor: color.hex }}
                                  />
                                  <span className="text-[9px] text-[#E4DFCE]">
                                    {color.nombre}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </>
                        )}
                      </div>

                      <p className="mx-auto max-w-sm text-xs leading-relaxed text-[#E4DFCE]">
                        {data.vestimenta.indicacion}
                      </p>

                      {data.vestimenta.restricciones && (
                        <div className="flex flex-col items-center gap-1.5">
                          <p className="inline-block rounded-full border border-[#E5C168]/50 bg-[#0A2118]/85 px-5 py-2 text-[11px] font-medium text-[#FAF3E6] backdrop-blur-xs">
                            {data.vestimenta.restricciones}
                          </p>
                          <Heart className="h-3.5 w-3.5 fill-[#D9B5A9] text-[#D9B5A9]" />
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </motion.section>
            )}

            {/* 08 — GALERÍA CONTINUA EN ARCOS PRINCIPESCA + LOTOS HD */}
            {isSectionVisible(data, "galeria") && (
              <motion.section
                id="tiana-galeria"
                {...revealProps}
                className="relative overflow-hidden border-t border-[#E5C168]/22 px-4 py-11 @[560px]:px-8"
              >
                <div className="pointer-events-none absolute right-0 bottom-0 z-0 opacity-90">
                  <TianaLotusCluster flipX className="w-28 @[560px]:w-36" />
                </div>

                <div className="relative z-10 mx-auto max-w-3xl">
                  <div className="mb-5 text-center">
                    <TianaDivider variant="fleur" />
                    <h3 className="mt-2 font-script text-4xl text-[#FAF3E6] @[560px]:text-5xl">
                      Galería Real
                    </h3>
                    <p className="mt-1 text-xs text-[#D9B5A9]">
                      Revive los mejores momentos
                    </p>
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
                className="relative overflow-hidden border-t border-[#E5C168]/22 px-4 py-11 @[560px]:px-8"
              >
                <BayouFireflyField animated={!prefersReducedMotion} />
                <div className="pointer-events-none absolute -bottom-3 -left-3 z-0 opacity-90">
                  <TianaIvoryLotusCluster className="w-28 @[560px]:w-36" />
                </div>
                <div className="pointer-events-none absolute -right-3 -bottom-3 z-0 opacity-90">
                  <TianaLotusCluster flipX className="w-28 @[560px]:w-36" />
                </div>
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

            {/* 13 — CIERRE "GRACIAS" CON CASTILLO NOCTURNO Y LOTOS REALES */}
            {isSectionVisible(data, "agradecimiento") &&
              data.agradecimientoFinal && (
                <motion.footer
                  {...revealProps}
                  className="relative overflow-hidden border-t border-[#E5C168]/25 px-5 pt-12 pb-14 text-center"
                >
                  <Image
                    src="/images/tiana/bayou-castle-hero.jpg"
                    alt=""
                    fill
                    sizes="100vw"
                    className="pointer-events-none object-cover object-center opacity-82"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#061610]/70 via-[#081D15]/30 to-[#040F0A]/92"
                  />

                  <BayouFireflyField animated={!prefersReducedMotion} />

                  <div className="relative z-20 mx-auto max-w-md space-y-3 pt-4">
                    <TianaRoyalTiara />
                    <p className="font-script text-[clamp(3.3rem,12vw,4.9rem)] leading-none text-[#FAF3E6] drop-shadow-[0_6px_24px_rgba(0,0,0,0.92)]">
                      Gracias
                    </p>
                    <p className="font-serif text-sm italic text-[#F5F0E5] drop-shadow-xs">
                      “{data.agradecimientoFinal.titulo}”
                    </p>
                    <p className="text-xs text-[#E4DFCE]">
                      {data.agradecimientoFinal.mensaje}
                    </p>

                    <TianaDivider variant="lotus" className="py-1" />

                    <p className="font-script text-4xl text-[#FAF3E6]">
                      {data.agradecimientoFinal.firma}
                    </p>
                    <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#F2D382]">
                      {data.etiquetaSuperior || "Mis XV Años"}
                    </p>

                    <div className="flex items-end justify-center gap-3 pt-3">
                      <TianaIvoryLotusCluster className="w-28 @[560px]:w-36" />
                      <TianaLotusCluster flipX className="w-28 @[560px]:w-36" />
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
