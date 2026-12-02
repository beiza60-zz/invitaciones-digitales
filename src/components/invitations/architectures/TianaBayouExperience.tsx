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
  TianaBronzeFrog,
  TianaDivider,
  TianaDressCodeLines,
  TianaGoldCrest,
  TianaGoldLanterns,
  TianaGoldenCarriage,
  TianaLilypads,
  TianaLotusCluster,
  TianaLotusSingle,
  TianaMagnoliaBlossom,
  TianaMagnoliaSpray,
  TianaMonogramMedallion,
  TianaRoyalTiara,
  TianaVictorianPortrait,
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
    <div className="@container relative min-h-[680px] w-full overflow-x-clip bg-[#183D30] text-[#F5F0E5]">
      {hasAudioSource && (
        <audio
          ref={audioRef}
          src={audioUrl}
          loop
          preload="auto"
          className="hidden"
        />
      )}

      {/* Barra superior translúcida en verde bosque (#183D30) y champagne (#C5A46D) */}
      <div className="sticky top-0 z-30 flex items-center justify-between gap-2 border-b border-[#C5A46D]/35 bg-[#183D30]/90 px-3.5 py-2.5 backdrop-blur-md @[560px]:px-6">
        <span className="inline-flex min-w-0 items-center gap-1.5 font-serif text-xs italic text-[#F5F0E5] @[560px]:text-sm">
          <Crown className="h-3.5 w-3.5 shrink-0 text-[#C5A46D]" />
          <span className="truncate">{data.monograma} · Encanto del Bayou</span>
        </span>

        {opened && (
          <nav
            aria-label="Secciones de la invitación"
            className="hidden items-center gap-4 text-[11px] text-[#F5F0E5]/85 @[540px]:flex"
          >
            <a href="#tiana-inicio" className="hover:text-[#C5A46D]">
              Mi Invitación
            </a>
            <a href="#tiana-detalles" className="hover:text-[#C5A46D]">
              Detalles
            </a>
            <a href="#tiana-galeria" className="hover:text-[#C5A46D]">
              Galería
            </a>
            <a href="#tiana-rsvp" className="hover:text-[#C5A46D]">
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
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#C5A46D]/55 bg-[#245B43]/75 text-[#F5F0E5] hover:bg-[#245B43]"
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
              className="inline-flex min-h-[34px] items-center gap-1 rounded-full border border-[#C5A46D]/55 bg-[#245B43]/75 px-3 py-1 text-[11px] font-medium text-[#F5F0E5] hover:bg-[#245B43]"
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
            {/* Fondo continuo luminoso verde bosque (#183D30) y esmeralda (#245B43) */}
            <div
              aria-hidden="true"
              className="pointer-events-none fixed inset-0 -z-20 bg-radial-[at_50%_22%] from-[#245B43] via-[#183D30] to-[#122F25]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none fixed inset-0 -z-10 opacity-68"
              style={{
                backgroundImage:
                  "url(/images/tiana/bayou-emerald-backdrop.jpg)",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />

            {/* 01 — HERO CON CASTILLO ESMERALDA, MARCO VICTORIANO REAL, MAGNOLIAS Y LOTO */}
            {isSectionVisible(data, "protagonista") && (
              <section
                id="tiana-inicio"
                className="relative overflow-hidden px-4 pt-6 pb-12 text-center @[560px]:px-8"
              >
                {/* Escena real del castillo iluminado sobre el estanque esmeralda */}
                <Image
                  src="/images/tiana/bayou-castle-emerald.jpg"
                  alt=""
                  fill
                  priority
                  sizes="100vw"
                  className="pointer-events-none object-cover object-center opacity-84"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#183D30]/42 via-[#245B43]/15 to-[#183D30]"
                />

                <BayouFireflyField animated={!prefersReducedMotion} />

                {/* Magnolia natural y farol antiguo dorado en esquinas superiores */}
                <div className="pointer-events-none absolute -top-2 -left-6 z-0 opacity-92 @[560px]:left-0">
                  <TianaMagnoliaBlossom className="w-34 @[560px]:w-42" />
                </div>
                <div className="pointer-events-none absolute -top-1 -right-4 z-0 opacity-95 @[560px]:right-1">
                  <TianaGoldLanterns className="w-24 @[560px]:w-32" />
                </div>

                <div className="relative z-10 mx-auto max-w-lg pt-2">
                  <TianaRoyalTiara className="w-24 @[560px]:w-28" />
                  <p className="mt-2 font-mono text-[11px] font-medium uppercase tracking-[0.28em] text-[#C5A46D]">
                    {data.etiquetaSuperior || "Mis XV Años"}
                  </p>
                  <h2 className="mt-1 break-words font-script text-[clamp(3rem,10.5vw,4.5rem)] leading-[1.02] text-[#F5F0E5] drop-shadow-[0_6px_24px_rgba(8,22,17,0.88)]">
                    {data.tituloPrincipal}
                  </h2>
                  <TianaDivider variant="fleur" className="my-2.5" />

                  {/* Retrato en camafeo ovalado victoriano dorado con difuminado translúcido */}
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

                    {/* Magnolia blanca abajo-izquierda y flores de loto rosa (#D9B5A9) abajo-derecha */}
                    <div className="pointer-events-none absolute -bottom-2 -left-4 z-20 @[560px]:left-0">
                      <TianaMagnoliaSpray className="w-40 @[560px]:w-48" />
                    </div>
                    <div className="pointer-events-none absolute -right-4 -bottom-3 z-20 @[560px]:right-2">
                      <TianaLotusCluster className="w-30 @[560px]:w-38" />
                    </div>
                  </motion.div>

                  <p className="relative z-10 mx-auto mt-3 max-w-md rounded-2xl border border-[#C5A46D]/45 bg-[#245B43]/48 px-5 py-3.5 font-serif text-xs italic leading-relaxed text-[#F5F0E5] shadow-[0_14px_34px_-12px_rgba(6,20,15,0.65)] backdrop-blur-md @[560px]:text-sm">
                    “{data.citaDedicatoria}”
                  </p>
                </div>
              </section>
            )}

            {/* 02, 03, 04 — DALE PLAY, MIS PADRES (MEDALLONES), GRAN FECHA Y CALENDARIO */}
            <section className="relative overflow-hidden border-t border-[#C5A46D]/25 px-4 py-11 text-center @[560px]:px-8">
              <BayouFireflyField animated={!prefersReducedMotion} />

              <div className="pointer-events-none absolute -bottom-3 left-2 z-0 opacity-90">
                <TianaLotusSingle className="w-28 @[560px]:w-36" />
              </div>
              <div className="pointer-events-none absolute right-2 -bottom-2 z-0 opacity-90">
                <TianaLilypads flipX className="w-28 @[560px]:w-34" />
              </div>

              <div className="relative z-10 mx-auto max-w-lg space-y-10">
                {/* 02 — Música */}
                {isSectionVisible(data, "musica") && data.audioOpcional && (
                  <motion.div {...revealProps} className="space-y-3">
                    <TianaDivider variant="lotus" />
                    <p className="font-mono text-[11px] font-medium uppercase tracking-[0.28em] text-[#C5A46D]">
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

                {/* 03 — Mis Padres (Medallones Esmeralda y Champagne) + Padrinos */}
                {(isSectionVisible(data, "mensaje") ||
                  isSectionVisible(data, "familiares")) && (
                  <motion.div {...revealProps} className="space-y-6 pt-1">
                    {isSectionVisible(data, "mensaje") && (
                      <div className="space-y-2">
                        <TianaDivider variant="fleur" />
                        <h3 className="font-script text-4xl text-[#F5F0E5] @[560px]:text-5xl">
                          Mis Padres
                        </h3>
                        <p className="mx-auto max-w-sm text-xs leading-relaxed text-[#F5F0E5]/82">
                          Con todo mi amor y gratitud, quiero compartir este
                          gran momento junto a las personas más importantes en
                          mi vida.
                        </p>
                      </div>
                    )}

                    {isSectionVisible(data, "familiares") &&
                      (data.anfitriones || data.padrinos) && (
                        <div className="space-y-6 rounded-[1.85rem] border border-[#C5A46D]/55 bg-gradient-to-br from-[#245B43]/55 via-[#183D30]/82 to-[#122F25]/90 px-5 py-7 shadow-[0_24px_55px_-20px_rgba(6,20,15,0.82)] backdrop-blur-md">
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
                                  <p className="font-serif text-xl text-[#F5F0E5]">
                                    {nombre}
                                  </p>
                                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#C5A46D]">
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
                              <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#C5A46D]">
                                {data.padrinos.etiqueta}
                              </p>
                              <p className="mt-1.5 font-script text-3xl text-[#F5F0E5] @[560px]:text-4xl">
                                {data.padrinos.nombres.join(" & ")}
                              </p>
                            </div>
                          )}
                        </div>
                      )}
                  </motion.div>
                )}

                {/* 04 — Gran Fecha, Cuenta Regresiva y Calendario */}
                <motion.div {...revealProps} className="space-y-6 pt-1">
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#C5A46D]">
                      A festejar mis XV años
                    </p>
                    <p className="mt-1.5 font-script text-3xl capitalize text-[#F5F0E5]">
                      {monthLabel}
                    </p>
                    <div className="mx-auto mt-1 flex max-w-xs items-center justify-center gap-4">
                      <span className="flex-1 border-y border-[#C5A46D]/65 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-[#F5F0E5]/90">
                        {weekdayLabel}
                      </span>
                      <span className="font-editorial text-5xl leading-none text-[#F5F0E5]">
                        {dayNumber}
                      </span>
                      <span className="flex-1 border-y border-[#C5A46D]/65 py-1 font-mono text-[10px] font-medium tracking-[0.2em] text-[#F5F0E5]/90">
                        {yearNumber}
                      </span>
                    </div>
                  </div>

                  {isSectionVisible(data, "cuenta_regresiva") &&
                    (isExpired ? (
                      <div className="rounded-2xl border border-[#C5A46D]/55 bg-[#245B43]/55 p-5 backdrop-blur-md">
                        <p className="font-serif text-2xl text-[#F5F0E5]">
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
                            className="rounded-2xl border border-[#C5A46D]/55 bg-gradient-to-b from-[#245B43]/65 to-[#183D30]/88 py-3 shadow-[0_14px_30px_-14px_rgba(6,20,15,0.8)] backdrop-blur-md"
                          >
                            <p className="font-editorial text-2xl text-[#F5F0E5] @[560px]:text-3xl">
                              {countdown.mounted
                                ? String(item.val).padStart(2, "0")
                                : "--"}
                            </p>
                            <p className="mt-1 text-[9px] font-medium uppercase tracking-[0.16em] text-[#C5A46D]">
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

            {/* 05 — DETALLES + VIÑETA DIFUMINADA MANSIÓN SUREÑA + CEREMONIA Y RECEPCIÓN */}
            {isSectionVisible(data, "ceremonia_recepcion") && (
              <motion.section
                id="tiana-detalles"
                {...revealProps}
                className="relative overflow-hidden border-t border-[#C5A46D]/25 px-4 py-11 text-center @[560px]:px-8"
              >
                <div className="pointer-events-none absolute -bottom-2 left-2 z-0 opacity-90">
                  <TianaLotusCluster className="w-28 @[560px]:w-34" />
                </div>
                <div className="pointer-events-none absolute right-2 -bottom-2 z-0 opacity-90">
                  <TianaLotusSingle flipX className="w-28 @[560px]:w-34" />
                </div>

                <div className="relative z-10 mx-auto max-w-lg space-y-8">
                  <div className="space-y-3">
                    <TianaDivider variant="fleur" />
                    <h3 className="font-script text-4xl text-[#F5F0E5] @[560px]:text-5xl">
                      Detalles del Evento
                    </h3>

                    {/* Viñeta arquitectónica arqueada de mansión sureña con bordes difuminados */}
                    <div className="relative mx-auto aspect-[1.58/1] w-full max-w-[360px] overflow-hidden rounded-t-[6rem] rounded-b-3xl border border-[#C5A46D]/45 shadow-[0_24px_55px_-20px_rgba(6,20,15,0.85)] [mask-image:radial-gradient(ellipse_96%_94%_at_50%_48%,black_68%,transparent_100%)]">
                      <Image
                        src="/images/tiana/southern-mansion.jpg"
                        alt={data.ubicacion.recinto}
                        fill
                        sizes="(max-width: 680px) 92vw, 360px"
                        className="object-cover"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#183D30]/80 via-transparent to-[#183D30]/20"
                      />
                      <p className="absolute inset-x-4 bottom-3 font-serif text-xs italic text-[#F5F0E5] drop-shadow-xs">
                        {data.ubicacion.recinto}
                      </p>
                    </div>

                    {/* Resumen 3 columnas */}
                    <div className="grid divide-y divide-[#C5A46D]/30 rounded-[1.7rem] border border-[#C5A46D]/55 bg-gradient-to-br from-[#245B43]/55 via-[#183D30]/82 to-[#122F25]/90 p-5 shadow-[0_20px_48px_-18px_rgba(6,20,15,0.82)] backdrop-blur-md @[480px]:grid-cols-3 @[480px]:divide-x @[480px]:divide-y-0">
                      <div className="space-y-1.5 py-3 @[480px]:px-3 @[480px]:py-1">
                        <Calendar className="mx-auto h-5 w-5 text-[#C5A46D]" />
                        <p className="font-serif text-base capitalize text-[#F5F0E5]">
                          {weekdayLabel}
                        </p>
                        <p className="text-xs text-[#F5F0E5]/82">
                          {dayNumber} de{" "}
                          <span className="capitalize">{monthLabel}</span>
                        </p>
                      </div>
                      <div className="space-y-1.5 py-3 @[480px]:px-3 @[480px]:py-1">
                        <Clock className="mx-auto h-5 w-5 text-[#C5A46D]" />
                        <p className="font-serif text-base text-[#F5F0E5]">
                          {data.horaPrincipal}
                        </p>
                        <p className="text-xs text-[#F5F0E5]/82">
                          {yearNumber}
                        </p>
                      </div>
                      <div className="space-y-1.5 py-3 @[480px]:px-3 @[480px]:py-1">
                        <MapPin className="mx-auto h-5 w-5 text-[#C5A46D]" />
                        <p className="font-serif text-sm font-medium text-[#F5F0E5]">
                          {data.ubicacion.recinto}
                        </p>
                        <p className="text-[11px] text-[#F5F0E5]/80">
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
                      <h4 className="font-script text-4xl text-[#F5F0E5]">
                        Misa de Acción de Gracias
                      </h4>
                      <div className="rounded-[1.7rem] border border-[#C5A46D]/55 bg-gradient-to-br from-[#245B43]/55 via-[#183D30]/82 to-[#122F25]/90 p-5 shadow-[0_20px_48px_-18px_rgba(6,20,15,0.82)] backdrop-blur-md sm:p-6">
                        <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A46D]">
                          {data.ceremonia.hora}
                        </p>
                        <p className="mt-1.5 font-serif text-xl uppercase tracking-wide text-[#F5F0E5]">
                          {data.ceremonia.lugar}
                        </p>
                        <p className="mt-1 text-xs italic text-[#F5F0E5]/82">
                          {data.ceremonia.direccion}
                        </p>
                        <div className="mt-4">
                          <InvitationLocationActions
                            mapsUrl={data.ceremonia.mapsUrl}
                            wazeUrl={data.ceremonia.wazeUrl}
                            primaryClass="bg-gradient-to-r from-[#E6CDA0] via-[#C5A46D] to-[#A8844A] text-[#183D30] font-semibold hover:brightness-105"
                            secondaryClass="border-[#C5A46D]/60 bg-[#245B43]/60 text-[#F5F0E5] hover:bg-[#245B43]/85"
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
                      <h4 className="font-script text-4xl text-[#F5F0E5]">
                        Recepción de Gala
                      </h4>
                      <div className="rounded-[1.7rem] border border-[#C5A46D]/55 bg-gradient-to-br from-[#245B43]/55 via-[#183D30]/82 to-[#122F25]/90 p-5 shadow-[0_20px_48px_-18px_rgba(6,20,15,0.82)] backdrop-blur-md sm:p-6">
                        <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A46D]">
                          {data.recepcion.hora}
                        </p>
                        <p className="mt-1.5 font-serif text-xl uppercase tracking-wide text-[#F5F0E5]">
                          {data.recepcion.lugar}
                        </p>
                        <p className="mt-1 text-xs italic text-[#F5F0E5]/82">
                          {data.recepcion.direccion}
                        </p>
                        <div className="mt-4">
                          <InvitationLocationActions
                            mapsUrl={data.recepcion.mapsUrl}
                            wazeUrl={data.recepcion.wazeUrl}
                            primaryClass="bg-gradient-to-r from-[#E6CDA0] via-[#C5A46D] to-[#A8844A] text-[#183D30] font-semibold hover:brightness-105"
                            secondaryClass="border-[#C5A46D]/60 bg-[#245B43]/60 text-[#F5F0E5] hover:bg-[#245B43]/85"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </motion.section>
            )}

            {/* 06 & 07 — CARRUAJE DORADO + PROGRAMA + CÓDIGO DE VESTIMENTA */}
            {(isSectionVisible(data, "itinerario") ||
              isSectionVisible(data, "vestimenta")) && (
              <motion.section
                {...revealProps}
                className="relative overflow-hidden border-t border-[#C5A46D]/25 px-4 py-11 @[560px]:px-8"
              >
                <BayouFireflyField animated={!prefersReducedMotion} />

                <div className="relative z-10 mx-auto max-w-lg text-center">
                  {isSectionVisible(data, "itinerario") && (
                    <div>
                      <TianaGoldenCarriage className="w-32 @[560px]:w-40" />
                      <h3 className="mt-2 px-4 font-script text-4xl text-[#F5F0E5] @[560px]:text-5xl">
                        Programa de la velada
                      </h3>
                      <TianaDivider variant="lotus" className="mt-2" />

                      <div className="relative mt-8">
                        <div
                          aria-hidden="true"
                          className="absolute top-0 bottom-0 left-1/2 w-px -translate-x-1/2 bg-[#C5A46D]/60"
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
                                  className="absolute top-1/2 left-1/2 z-10 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px] border-[#C5A46D] bg-[#245B43]"
                                />

                                {textOnLeft ? (
                                  <>
                                    <div className="pr-3 text-right">
                                      <p className="font-mono text-[10px] font-semibold text-[#C5A46D]">
                                        {act.hora}
                                      </p>
                                      <p className="mt-0.5 font-serif text-sm font-semibold leading-snug text-[#F5F0E5] @[560px]:text-base">
                                        {act.titulo}
                                      </p>
                                      <p className="text-[10px] italic text-[#D9B5A9]">
                                        {act.lugar}
                                      </p>
                                    </div>
                                    <div className="flex justify-start pl-3">
                                      <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#C5A46D]/70 bg-[#245B43]/75 text-[#F5F0E5] shadow-[0_10px_22px_-8px_rgba(6,20,15,0.7)] backdrop-blur-sm">
                                        <Icon className="h-5 w-5" />
                                      </span>
                                    </div>
                                  </>
                                ) : (
                                  <>
                                    <div className="flex justify-end pr-3">
                                      <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#C5A46D]/70 bg-[#245B43]/75 text-[#F5F0E5] shadow-[0_10px_22px_-8px_rgba(6,20,15,0.7)] backdrop-blur-sm">
                                        <Icon className="h-5 w-5" />
                                      </span>
                                    </div>
                                    <div className="pl-3 text-left">
                                      <p className="font-mono text-[10px] font-semibold text-[#C5A46D]">
                                        {act.hora}
                                      </p>
                                      <p className="mt-0.5 font-serif text-sm font-semibold leading-snug text-[#F5F0E5] @[560px]:text-base">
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
                      <p className="font-script text-4xl text-[#F5F0E5] @[560px]:text-5xl">
                        Código de Vestimenta
                      </p>

                      <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#C5A46D]">
                        DRESS CODE: {data.vestimenta.etiqueta}
                      </p>

                      <div className="flex flex-wrap items-center justify-center gap-4 pt-1">
                        <TianaDressCodeLines />
                        {data.vestimenta.paletaSugerida.length > 0 && (
                          <>
                            <span
                              aria-hidden="true"
                              className="hidden h-12 w-px bg-[#C5A46D]/50 @[420px]:block"
                            />
                            <div className="flex flex-wrap justify-center gap-2.5">
                              {data.vestimenta.paletaSugerida.map((color) => (
                                <div
                                  key={color.nombre}
                                  className="flex flex-col items-center gap-1"
                                >
                                  <span
                                    className="h-6 w-6 rounded-full border border-[#F5F0E5] shadow-xs"
                                    style={{ backgroundColor: color.hex }}
                                  />
                                  <span className="text-[9px] text-[#F5F0E5]/82">
                                    {color.nombre}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </>
                        )}
                      </div>

                      <p className="mx-auto max-w-sm text-xs leading-relaxed text-[#F5F0E5]/85">
                        {data.vestimenta.indicacion}
                      </p>

                      {data.vestimenta.restricciones && (
                        <div className="flex flex-col items-center gap-1.5">
                          <p className="inline-block rounded-full border border-[#C5A46D]/55 bg-[#245B43]/60 px-5 py-2 text-[11px] font-medium text-[#F5F0E5] backdrop-blur-xs">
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

            {/* 08 — GALERÍA CONTINUA EN ARCOS PRINCIPESCA + LOTO Y MAGNOLIA */}
            {isSectionVisible(data, "galeria") && (
              <motion.section
                id="tiana-galeria"
                {...revealProps}
                className="relative overflow-hidden border-t border-[#C5A46D]/25 px-4 py-11 @[560px]:px-8"
              >
                <div className="pointer-events-none absolute -top-2 -left-4 z-0 opacity-85 @[560px]:left-2">
                  <TianaMagnoliaBlossom className="w-28 @[560px]:w-34" />
                </div>
                <div className="pointer-events-none absolute right-2 bottom-2 z-0 opacity-90">
                  <TianaLotusSingle flipX className="w-28 @[560px]:w-36" />
                </div>

                <div className="relative z-10 mx-auto max-w-3xl">
                  <div className="mb-5 text-center">
                    <TianaDivider variant="fleur" />
                    <h3 className="mt-2 font-script text-4xl text-[#F5F0E5] @[560px]:text-5xl">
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

            {/* 11 — CONFIRMACIÓN DE ASISTENCIA CON ESCULTURA DE RANA EN BRONCE REAL */}
            {isSectionVisible(data, "rsvp") && (
              <motion.section
                id="tiana-rsvp"
                {...revealProps}
                className="relative overflow-hidden border-t border-[#C5A46D]/25 px-4 py-11 @[560px]:px-8"
              >
                <BayouFireflyField animated={!prefersReducedMotion} />
                <div className="pointer-events-none absolute -bottom-2 -left-2 z-0 opacity-95 @[560px]:left-4">
                  <TianaBronzeFrog className="w-24 @[560px]:w-30" />
                </div>
                <div className="pointer-events-none absolute -right-2 -bottom-2 z-0 opacity-92 @[560px]:right-4">
                  <TianaLotusSingle flipX className="w-28 @[560px]:w-36" />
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

            {/* 13 — CIERRE "GRACIAS" CON CASTILLO ESMERALDA, MAGNOLIA Y LOTO REAL */}
            {isSectionVisible(data, "agradecimiento") &&
              data.agradecimientoFinal && (
                <motion.footer
                  {...revealProps}
                  className="relative overflow-hidden border-t border-[#C5A46D]/25 px-5 pt-12 pb-14 text-center"
                >
                  <Image
                    src="/images/tiana/bayou-castle-emerald.jpg"
                    alt=""
                    fill
                    sizes="100vw"
                    className="pointer-events-none object-cover object-center opacity-88"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#183D30]/70 via-[#245B43]/25 to-[#183D30]/90"
                  />

                  <BayouFireflyField animated={!prefersReducedMotion} />

                  <div className="pointer-events-none absolute top-2 -left-4 z-10 opacity-85 @[560px]:left-2">
                    <TianaGoldLanterns flipX className="w-22 @[560px]:w-28" />
                  </div>
                  <div className="pointer-events-none absolute top-2 -right-4 z-10 opacity-85 @[560px]:right-2">
                    <TianaGoldLanterns className="w-22 @[560px]:w-28" />
                  </div>

                  <div className="relative z-20 mx-auto max-w-md space-y-3 pt-4">
                    <TianaRoyalTiara className="w-20 @[560px]:w-24" />
                    <p className="font-script text-[clamp(3.3rem,12vw,4.9rem)] leading-none text-[#F5F0E5] drop-shadow-[0_6px_24px_rgba(6,20,15,0.88)]">
                      Gracias
                    </p>
                    <p className="font-serif text-sm italic text-[#F5F0E5] drop-shadow-xs">
                      “{data.agradecimientoFinal.titulo}”
                    </p>
                    <p className="text-xs text-[#F5F0E5]/85">
                      {data.agradecimientoFinal.mensaje}
                    </p>

                    <TianaDivider variant="lotus" className="py-1" />

                    <p className="font-script text-4xl text-[#F5F0E5]">
                      {data.agradecimientoFinal.firma}
                    </p>
                    <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#C5A46D]">
                      {data.etiquetaSuperior || "Mis XV Años"}
                    </p>

                    <div className="flex items-end justify-center gap-2 pt-3">
                      <TianaMagnoliaSpray className="w-36 @[560px]:w-44" />
                      <TianaLotusCluster className="w-28 @[560px]:w-36" />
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
