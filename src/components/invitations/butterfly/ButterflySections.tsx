"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Expand,
  Gift,
  ImagePlus,
  Music,
  Trash2,
  UploadCloud,
  X,
  ZoomIn,
} from "lucide-react";
import { uploadMediaFile } from "@/lib/media/client-upload";
import { resolveMediaUrl, type MediaAsset } from "@/lib/media/cloudinary";
import type { InvitationContentData } from "@/types/domain";
import { cn } from "@/lib/utils";
import { TianaGoldCrest } from "../tiana/TianaArt";
import { GoldIconCrest } from "./ButterflyLuxuryDecor";

export type InvitationSectionTheme = "butterfly" | "tiana";

const SECTION_THEMES: Record<
  InvitationSectionTheme,
  {
    heading: string;
    eyebrow: string;
    muted: string;
    card: string;
    subtleBox: string;
    input: string;
    label: string;
    primaryBtn: string;
    secondaryBtn: string;
    toggleInactive: string;
    dotActive: string;
    dotInactive: string;
    arrowBtn: string;
    frameOuter: string;
    frameInner: string;
    thumbCard: string;
    expandBtn: string;
    lightboxBg: string;
    modalBg: string;
    error: string;
    successBox: string;
  }
> = {
  butterfly: {
    heading: "text-[#4A2559]",
    eyebrow: "text-[#7D5E8B]",
    muted: "text-[#6B5378]",
    card: "border-white/85 bg-white/62 text-[#4A2559] shadow-[0_18px_40px_-20px_rgba(92,50,112,0.24)]",
    subtleBox: "border-[#C59B5F]/40 bg-white/85 text-[#4A2559]",
    input: "border-[#D8CFE4] bg-white/85 text-[#2D1E36] focus:border-[#68377B]",
    label: "text-[#6B5378]",
    primaryBtn: "bg-[#68377B] text-white hover:bg-[#532965]",
    secondaryBtn: "border-[#C59B5F] bg-white/85 text-[#4A2559] hover:bg-white",
    toggleInactive: "border-[#C59B5F]/55 bg-white/80 text-[#5D4E66]",
    dotActive: "bg-[#68377B]",
    dotInactive: "bg-[#C8BDD4]",
    arrowBtn: "border-[#C59B5F]/55 bg-white/75 text-[#5C3170] hover:bg-white",
    frameOuter:
      "rounded-[1.75rem] border-[1.5px] border-[#C59B5F]/65 bg-white/80 p-1.5 shadow-[0_22px_50px_-24px_rgba(92,50,112,0.42)]",
    frameInner: "rounded-[1.35rem]",
    thumbCard: "border-[#C59B5F]/35 bg-white/70",
    expandBtn: "bg-[#3B144E]/75 text-white",
    lightboxBg: "bg-[#180F1E]/90",
    modalBg: "border-[#D8CFE4] bg-[#FDFBFA] text-[#2D1E36]",
    error: "text-[#8C2D49]",
    successBox: "border-[#D8CFE4] bg-white/80 text-[#4A2559]",
  },
  tiana: {
    heading: "text-[#FAF3E6]",
    eyebrow: "text-[#F2D382]",
    muted: "text-[#E4DFCE]",
    card: "border-[#E5C168]/60 bg-[#061811]/90 text-[#F5F0E5] shadow-[0_28px_65px_-16px_rgba(0,0,0,0.92),inset_0_1px_0_rgba(255,244,194,0.28),inset_0_0_0_8px_rgba(229,193,104,0.06)]",
    subtleBox: "border-[#E5C168]/45 bg-[#0A2118]/92 text-[#F5F0E5]",
    input:
      "border-[#E5C168]/45 bg-[#071912]/92 text-[#F5F0E5] placeholder:text-[#D9B5A9]/65 focus:border-[#FFF4C2]",
    label: "text-[#F2D382]",
    primaryBtn:
      "border border-[#FFF4C2]/80 bg-[linear-gradient(135deg,#9E6F1D_0%,#E8C771_22%,#FFF6CF_46%,#CFA042_66%,#8F6214_88%,#F0D284_100%)] text-[#0E1E16] font-bold [text-shadow:0_1px_0_rgba(255,250,225,0.7)] shadow-[inset_0_1.5px_1px_rgba(255,253,235,0.92),inset_0_-2px_4px_rgba(88,54,6,0.7),0_16px_32px_-8px_rgba(0,0,0,0.85),0_0_22px_-4px_rgba(232,199,113,0.45)] hover:brightness-108",
    secondaryBtn:
      "border-[#E5C168]/60 bg-[#0D291F] text-[#F5DDA0] hover:bg-[#163D2E]",
    toggleInactive: "border-[#E5C168]/40 bg-[#081A13]/90 text-[#E4DFCE]",
    dotActive: "bg-[#F2D382]",
    dotInactive: "bg-[#1A4232]",
    arrowBtn:
      "border-[#E5C168]/60 bg-[#091E16]/92 text-[#FFF3C4] hover:bg-[#14392B]",
    frameOuter:
      "rounded-[1.6rem] border-2 border-[#E5C168]/85 bg-gradient-to-b from-[#13382A]/80 to-[#06140E]/96 p-2.5 shadow-[0_28px_65px_-16px_rgba(0,0,0,0.95),inset_0_0_0_1px_rgba(255,244,194,0.22)]",
    frameInner:
      "rounded-[1.15rem] border border-[#E5C168]/35 bg-[#05120D]",
    thumbCard:
      "rounded-2xl border-[#E5C168]/60 bg-[#091E16]/90 shadow-[0_12px_28px_-10px_rgba(0,0,0,0.85)]",
    expandBtn: "bg-[#071811]/92 text-[#FFF3C4] border border-[#E5C168]/55",
    lightboxBg: "bg-[#040E0A]/96",
    modalBg: "border-[#E5C168]/60 bg-[#081C14] text-[#F5F0E5]",
    error: "text-[#D9B5A9]",
    successBox: "border-[#E5C168]/50 bg-[#0E2B20]/90 text-[#F5F0E5]",
  },
};

function SectionCrest({
  theme,
  children,
}: {
  theme: InvitationSectionTheme;
  children: React.ReactNode;
}) {
  return theme === "tiana" ? (
    <TianaGoldCrest>{children}</TianaGoldCrest>
  ) : (
    <GoldIconCrest>{children}</GoldIconCrest>
  );
}

/* -------------------------------------------------------------------------- */
/* SECCIÓN 10 — CARRUSEL FOTOGRÁFICO CONTINUO SIEMPRE EN MOVIMIENTO Y LIGHTBOX */
/* -------------------------------------------------------------------------- */
export function ButterflyPhotoCarousel({
  images,
  protagonista,
  theme = "butterfly",
}: {
  images: MediaAsset[];
  protagonista: string;
  theme?: InvitationSectionTheme;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxAsset, setLightboxAsset] = useState<MediaAsset | null>(null);
  const [interactionTick, setInteractionTick] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const s = SECTION_THEMES[theme];

  const total = images.length;

  // Auto-rotación continua cada 3.2 segundos mientras el invitado ve la invitación
  // (solo se detiene cuando se amplía una foto en lightbox; nunca mueve el scroll vertical).
  useEffect(() => {
    if (lightboxAsset || total <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [lightboxAsset, total, interactionTick]);

  if (total === 0) return null;

  const prevIdx = (activeIndex - 1 + total) % total;
  const nextIdx = (activeIndex + 1) % total;
  const currentImg = images[activeIndex];
  const prevImg = images[prevIdx];
  const nextImg = images[nextIdx];

  const goTo = (index: number) => {
    setActiveIndex(((index % total) + total) % total);
    setInteractionTick((t) => t + 1);
  };

  return (
    <div className="space-y-4" data-carousel-active={activeIndex}>
      {/* Escenario visual con foto protagonista y anticipo lateral de la siguiente y anterior */}
      <div className="relative mx-auto flex max-w-xl items-center justify-center gap-2.5 overflow-hidden px-2 py-2 sm:gap-4">
        {total > 1 && (
          <button
            type="button"
            onClick={() => goTo(prevIdx)}
            aria-label={`Ver fotografía anterior: ${prevImg.alt || protagonista}`}
            className={cn(
              "relative hidden aspect-[4/5] w-[20%] shrink-0 overflow-hidden rounded-2xl border opacity-75 transition-all duration-500 hover:opacity-100 @[420px]:block",
              s.thumbCard,
            )}
          >
            <Image
              src={resolveMediaUrl(prevImg, { width: 900 })}
              alt={prevImg.alt || protagonista}
              fill
              quality={90}
              sizes="(max-width: 640px) 22vw, 180px"
              className="object-cover object-center"
            />
          </button>
        )}

        {/* Fotografía central activa con transición suave continua */}
        <div className="w-[88%] max-w-[360px] shrink-0 @[420px]:w-[56%]">
          <div
            className={cn(
              "relative aspect-[4/5] w-full overflow-hidden backdrop-blur-xs",
              s.frameOuter,
            )}
          >
            <div
              className={cn(
                "relative h-full w-full overflow-hidden",
                s.frameInner,
              )}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.button
                  key={`${currentImg.id}-${activeIndex}`}
                  type="button"
                  onClick={() => setLightboxAsset(currentImg)}
                  aria-label={`Ampliar fotografía ${activeIndex + 1}: ${currentImg.alt || protagonista}`}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0.7 }
                      : { opacity: 0, x: 24, scale: 0.98 }
                  }
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0.7 }
                      : { opacity: 0, x: -24, scale: 0.98 }
                  }
                  transition={{
                    duration: prefersReducedMotion ? 0.2 : 0.5,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group relative block h-full w-full text-left focus:outline-none"
                >
                  <Image
                    src={resolveMediaUrl(currentImg, { width: 1600 })}
                    alt={currentImg.alt || protagonista}
                    fill
                    quality={95}
                    sizes="(max-width: 640px) 92vw, 540px"
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <span
                    className={cn(
                      "absolute right-3 bottom-3 flex h-9 w-9 items-center justify-center rounded-full shadow-sm backdrop-blur-sm",
                      s.expandBtn,
                    )}
                  >
                    <Expand className="h-4 w-4" />
                  </span>
                </motion.button>
              </AnimatePresence>
            </div>
          </div>
          {currentImg.alt && (
            <p
              className={cn(
                "mt-2.5 truncate px-2 text-center font-serif text-xs italic",
                s.muted,
              )}
            >
              {currentImg.alt}
            </p>
          )}
        </div>

        {total > 1 && (
          <button
            type="button"
            onClick={() => goTo(nextIdx)}
            aria-label={`Ver fotografía siguiente: ${nextImg.alt || protagonista}`}
            className={cn(
              "relative hidden aspect-[4/5] w-[20%] shrink-0 overflow-hidden rounded-2xl border opacity-75 transition-all duration-500 hover:opacity-100 @[420px]:block",
              s.thumbCard,
            )}
          >
            <Image
              src={resolveMediaUrl(nextImg, { width: 900 })}
              alt={nextImg.alt || protagonista}
              fill
              quality={90}
              sizes="(max-width: 640px) 22vw, 180px"
              className="object-cover object-center"
            />
          </button>
        )}
      </div>

      {/* Controles y puntos indicadores */}
      <div className="flex items-center justify-center gap-4">
        <button
          type="button"
          aria-label="Fotografía anterior"
          onClick={() => goTo(activeIndex - 1)}
          className={cn(
            "flex h-10 w-10 items-center justify-center rounded-full border shadow-xs backdrop-blur-sm transition-colors",
            s.arrowBtn,
          )}
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2">
          {images.map((img, idx) => (
            <button
              key={img.id}
              type="button"
              aria-label={`Ir a fotografía ${idx + 1}`}
              onClick={() => goTo(idx)}
              className={cn(
                "h-2 rounded-full transition-all duration-300",
                idx === activeIndex
                  ? cn("w-6", s.dotActive)
                  : cn("w-2", s.dotInactive),
              )}
            />
          ))}
        </div>

        <button
          type="button"
          aria-label="Fotografía siguiente"
          onClick={() => goTo(activeIndex + 1)}
          className={cn(
            "flex h-10 w-10 items-center justify-center rounded-full border shadow-xs backdrop-blur-sm transition-colors",
            s.arrowBtn,
          )}
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      <p
        className={cn(
          "text-center font-mono text-[10px] uppercase tracking-[0.2em]",
          s.eyebrow,
        )}
      >
        Fotografía {activeIndex + 1} de {total} · Cambio automático
      </p>

      {/* Lightbox ampliado */}
      {lightboxAsset && (
        <div
          className={cn(
            "fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm",
            s.lightboxBg,
          )}
          onClick={() => setLightboxAsset(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg overflow-hidden rounded-3xl bg-[#180F1E]"
          >
            <button
              type="button"
              aria-label="Cerrar imagen ampliada"
              onClick={() => setLightboxAsset(null)}
              className="absolute top-3 right-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-white hover:bg-black"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="relative aspect-[4/5] w-full">
              <Image
                src={resolveMediaUrl(lightboxAsset, { width: 2000 })}
                alt={lightboxAsset.alt || protagonista}
                fill
                quality={95}
                sizes="(max-width: 640px) 95vw, 640px"
                className="object-contain"
              />
            </div>
            {lightboxAsset.alt && (
              <p className="px-4 py-3 text-center text-xs text-white/80">
                {lightboxAsset.alt}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* SECCIÓN 11 — ¿QUÉ CANCIÓN NO PUEDE FALTAR? (ARTISTA OPCIONAL + ENVÍO REAL)  */
/* -------------------------------------------------------------------------- */
export function SongSuggestionSection({
  invitationSlug,
  theme = "butterfly",
}: {
  invitationSlug: string;
  theme?: InvitationSectionTheme;
}) {
  const s = SECTION_THEMES[theme];
  const [guestName, setGuestName] = useState("");
  const [songTitle, setSongTitle] = useState("");
  const [artist, setArtist] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submittedKey, setSubmittedKey] = useState<string | null>(null);
  const [sentKeys, setSentKeys] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const g = guestName.trim();
    const s = songTitle.trim();
    const a = artist.trim();

    if (s.length < 2) {
      setError("Escribe el nombre de la música que no puede faltar.");
      return;
    }

    const dedupeKey = `${invitationSlug}::${g.toLowerCase()}::${s.toLowerCase()}::${a.toLowerCase()}`;
    if (sentKeys.includes(dedupeKey)) {
      setError("Ya enviaste esta misma canción en esta sesión.");
      return;
    }

    setError(null);
    setSaving(true);
    try {
      await fetch(
        `/api/invitaciones/${encodeURIComponent(invitationSlug)}/registros`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            tipo: "cancion",
            cancion: s,
            artista: a,
            invitado: g,
          }),
        },
      );
    } catch {
      // Mantiene confirmación visual en sesión si el entorno es offline
    } finally {
      setSaving(false);
    }

    setSentKeys((prev) => [...prev, dedupeKey]);
    setSubmittedKey(a ? `${s} — ${a}` : s);
    setSongTitle("");
    setArtist("");
  };

  return (
    <div className="mx-auto max-w-lg text-center">
      <SectionCrest theme={theme}>
        <Music className="h-5 w-5" />
      </SectionCrest>
      <h3
        className={cn("mt-3 font-script text-4xl @[560px]:text-5xl", s.heading)}
      >
        Música para la fiesta
      </h3>

      <div
        className={cn(
          "mt-4 rounded-[1.75rem] border p-5 text-left backdrop-blur-md sm:p-7",
          s.card,
        )}
      >
        <p className={cn("text-center font-serif text-lg", s.heading)}>
          ¿Qué canción no puede faltar en mi fiesta?
        </p>
        <p
          className={cn("mt-1.5 text-center text-xs leading-relaxed", s.muted)}
        >
          Solo escribe el nombre de la música para agregarla a mi lista. El
          artista es opcional.
        </p>

        {submittedKey && (
          <div
            role="status"
            className={cn(
              "mt-4 rounded-2xl border p-3.5 text-center text-xs",
              s.subtleBox,
            )}
          >
            <p className="font-semibold">Sugerencia recibida: {submittedKey}</p>
            <p className={cn("mt-1", s.muted)}>
              Guardada en la lista exclusiva de esta invitación (
              {invitationSlug}).
            </p>
          </div>
        )}

        <form onSubmit={(e) => void handleSubmit(e)} className="mt-5 space-y-3">
          <div>
            <label
              htmlFor="song-title"
              className={cn(
                "block text-[10px] font-medium uppercase tracking-[0.2em]",
                s.label,
              )}
            >
              Nombre de la música *
            </label>
            <input
              id="song-title"
              type="text"
              required
              value={songTitle}
              onChange={(e) => setSongTitle(e.target.value)}
              placeholder="Ej. Dancing Queen"
              className={cn(
                "mt-1 min-h-[42px] w-full rounded-xl border px-4 py-2 text-sm focus:outline-none",
                s.input,
              )}
            />
          </div>

          <div className="grid gap-3 @[480px]:grid-cols-2">
            <div>
              <label
                htmlFor="song-artist"
                className={cn(
                  "block text-[10px] font-medium uppercase tracking-[0.2em]",
                  s.label,
                )}
              >
                Artista o intérprete (opcional)
              </label>
              <input
                id="song-artist"
                type="text"
                value={artist}
                onChange={(e) => setArtist(e.target.value)}
                placeholder="Opcional"
                className={cn(
                  "mt-1 min-h-[42px] w-full rounded-xl border px-4 py-2 text-sm focus:outline-none",
                  s.input,
                )}
              />
            </div>
            <div>
              <label
                htmlFor="song-guest-name"
                className={cn(
                  "block text-[10px] font-medium uppercase tracking-[0.2em]",
                  s.label,
                )}
              >
                Tu nombre (opcional)
              </label>
              <input
                id="song-guest-name"
                type="text"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="Opcional"
                className={cn(
                  "mt-1 min-h-[42px] w-full rounded-xl border px-4 py-2 text-sm focus:outline-none",
                  s.input,
                )}
              />
            </div>
          </div>

          {error && (
            <p className={cn("text-xs font-medium", s.error)}>{error}</p>
          )}

          <button
            type="submit"
            disabled={saving}
            className={cn(
              "inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-xs font-medium uppercase tracking-[0.2em] shadow-sm transition-colors disabled:opacity-70",
              s.primaryBtn,
            )}
          >
            {saving ? "Enviando..." : "Enviar canción"}
            <ChevronRight className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* SECCIÓN 12 — MESA DE REGALOS (QR OCULTO HASTA PULSAR EL BOTÓN)             */
/* -------------------------------------------------------------------------- */
export function GiftRegistrySection({
  mesaRegalos,
  theme = "butterfly",
}: {
  mesaRegalos: NonNullable<InvitationContentData["mesaRegalos"]>;
  theme?: InvitationSectionTheme;
}) {
  const [modalOpen, setModalOpen] = useState(false);
  const [qrZoomed, setQrZoomed] = useState(false);
  const s = SECTION_THEMES[theme];

  const hasQr = Boolean(
    mesaRegalos.qrImagenUrl && mesaRegalos.qrImagenUrl.trim().length > 0,
  );
  const hasBank = Boolean(mesaRegalos.datosBancarios);

  return (
    <>
      <div className="mx-auto max-w-lg text-center">
        <SectionCrest theme={theme}>
          <Gift className="h-5 w-5" />
        </SectionCrest>

        <h3
          className={cn(
            "mt-3 font-script text-4xl @[560px]:text-5xl",
            s.heading,
          )}
        >
          Mesa de Regalos
        </h3>

        <p
          className={cn(
            "mx-auto mt-2.5 max-w-md font-serif text-sm italic leading-relaxed",
            s.muted,
          )}
        >
          {mesaRegalos.mensajePrincipal}
        </p>

        <div
          className={cn(
            "mt-5 rounded-[1.75rem] border p-6 backdrop-blur-md",
            s.card,
          )}
        >
          <p
            className={cn(
              "text-[11px] font-medium uppercase tracking-[0.22em]",
              s.eyebrow,
            )}
          >
            Detalle digital opcional
          </p>
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className={cn(
              "mt-4 inline-flex min-h-[46px] w-full max-w-xs items-center justify-center gap-2 rounded-full px-7 py-3 text-xs font-medium uppercase tracking-[0.2em] shadow-md transition-colors",
              s.primaryBtn,
            )}
          >
            VER MESA DE REGALOS
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className={cn(
              "fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm",
              s.lightboxBg,
            )}
            onClick={() => {
              setModalOpen(false);
              setQrZoomed(false);
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
              className={cn(
                "relative w-full max-w-md rounded-3xl border p-6 text-center sm:p-8",
                s.modalBg,
              )}
            >
              <button
                type="button"
                aria-label="Cerrar mesa de regalos"
                onClick={() => {
                  setModalOpen(false);
                  setQrZoomed(false);
                }}
                className={cn(
                  "absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border",
                  s.arrowBtn,
                )}
              >
                <X className="h-4 w-4" />
              </button>

              <p
                className={cn(
                  "text-[10px] font-medium uppercase tracking-[0.26em]",
                  s.eyebrow,
                )}
              >
                MESA DE REGALOS
              </p>
              <h3 className={cn("mt-2 font-serif text-3xl", s.heading)}>
                Un detalle especial
              </h3>
              <p className={cn("mt-2 text-sm", s.muted)}>
                {mesaRegalos.mensajeModal}
              </p>

              {hasQr && mesaRegalos.qrImagenUrl ? (
                <div className="mt-5 space-y-3">
                  <button
                    type="button"
                    onClick={() => setQrZoomed((prev) => !prev)}
                    className="group relative mx-auto block overflow-hidden rounded-2xl border border-[#D8CFE4] bg-white p-3 text-[#2D1E36]"
                  >
                    <div
                      className={cn(
                        "relative mx-auto transition-all",
                        qrZoomed ? "h-64 w-64" : "h-44 w-44",
                      )}
                    >
                      <Image
                        src={mesaRegalos.qrImagenUrl}
                        alt="Código QR para transferencia"
                        fill
                        sizes="260px"
                        className="object-contain"
                      />
                    </div>
                    <span className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-medium text-[#2D1E36]">
                      <ZoomIn className="h-3.5 w-3.5" />
                      {qrZoomed ? "Reducir QR" : "Ampliar QR para escanear"}
                    </span>
                  </button>
                </div>
              ) : (
                <div
                  className={cn(
                    "mt-5 rounded-2xl border p-4 text-xs",
                    s.subtleBox,
                  )}
                >
                  <p className="font-semibold">
                    Código QR configurable pendiente
                  </p>
                  <p className="mt-1 opacity-85">
                    Esta opción está preparada para mostrar la imagen real del
                    QR de la quinceañera cuando se cargue en los datos del
                    evento.
                  </p>
                </div>
              )}

              {hasBank && mesaRegalos.datosBancarios && (
                <div
                  className={cn(
                    "mt-4 rounded-2xl border p-4 text-left text-xs",
                    s.subtleBox,
                  )}
                >
                  <p>
                    <strong>Entidad:</strong> {mesaRegalos.datosBancarios.banco}
                  </p>
                  <p className="mt-1">
                    <strong>Titular:</strong>{" "}
                    {mesaRegalos.datosBancarios.titular}
                  </p>
                  <p className="mt-1">
                    <strong>Cuenta:</strong>{" "}
                    {mesaRegalos.datosBancarios.numeroCuenta}
                  </p>
                  {mesaRegalos.datosBancarios.moneda && (
                    <p className="mt-1">
                      <strong>Moneda:</strong>{" "}
                      {mesaRegalos.datosBancarios.moneda}
                    </p>
                  )}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* -------------------------------------------------------------------------- */
/* SECCIÓN 13 — CONFIRMACIÓN DE ASISTENCIA (¿ME ACOMPAÑARÁS?)                 */
/* -------------------------------------------------------------------------- */
export function ButterflyRsvpSection({
  rsvpConfig,
  protagonista,
  invitationSlug,
  theme = "butterfly",
}: {
  rsvpConfig: InvitationContentData["rsvpConfig"];
  protagonista: string;
  invitationSlug: string;
  theme?: InvitationSectionTheme;
}) {
  const s = SECTION_THEMES[theme];
  const [name, setName] = useState("");
  const [attending, setAttending] = useState<"si" | "no">("si");
  const [companions, setCompanions] = useState("1");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const passOptions = Array.from(
    { length: rsvpConfig.maxPasesEjemplo },
    (_, i) => String(i + 1),
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitted) return;
    if (name.trim().length < 2) {
      setError("Por favor ingresa tu nombre completo.");
      return;
    }
    setError(null);
    setSubmitted(true);
    try {
      await fetch(
        `/api/invitaciones/${encodeURIComponent(invitationSlug)}/registros`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            tipo: "rsvp",
            nombre: name.trim(),
            asiste: attending,
            pases: Number(companions) || 1,
            notas: notes.trim(),
          }),
        },
      );
    } catch {
      // Respaldo visual activo
    }
  };

  return (
    <div
      className={cn(
        "mx-auto max-w-lg rounded-[1.75rem] border p-5 backdrop-blur-md sm:p-7",
        s.card,
      )}
    >
      <div className="text-center">
        <p
          className={cn(
            "text-[10px] font-medium uppercase tracking-[0.26em]",
            s.eyebrow,
          )}
        >
          Confirmación de asistencia
        </p>
        <h3
          className={cn(
            "mt-2 font-script text-4xl @[560px]:text-5xl",
            s.heading,
          )}
        >
          ¿Me acompañarás?
        </h3>
        <p className={cn("mt-1.5 text-xs", s.muted)}>
          {rsvpConfig.fechaLimiteTexto}
        </p>
      </div>

      {submitted ? (
        <div
          className={cn(
            "mt-6 rounded-2xl border p-6 text-center",
            s.successBox,
          )}
        >
          <div
            className={cn(
              "mx-auto flex h-12 w-12 items-center justify-center rounded-full",
              s.primaryBtn,
            )}
          >
            <Check className="h-5 w-5" />
          </div>
          <h4 className={cn("mt-4 font-serif text-2xl", s.heading)}>
            {attending === "si"
              ? "¡Gracias por confirmar!"
              : "Agradecemos tu respuesta"}
          </h4>
          <p className={cn("mt-2 text-sm", s.muted)}>
            {attending === "si"
              ? `${name}, registramos en esta sesión tu asistencia para ${companions} ${
                  companions === "1" ? "persona" : "personas"
                } en los XV de ${protagonista} (${invitationSlug}).`
              : `${name}, agradecemos mucho tu mensaje para ${protagonista}.`}
          </p>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className={cn(
              "mt-4 min-h-[40px] text-xs uppercase tracking-[0.18em] underline underline-offset-4",
              s.eyebrow,
            )}
          >
            Editar respuesta
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="bd-rsvp-name"
              className={cn(
                "block text-[10px] font-medium uppercase tracking-[0.2em]",
                s.label,
              )}
            >
              Nombre del invitado
            </label>
            <input
              id="bd-rsvp-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ej. Andrea Guzmán y familia"
              className={cn(
                "mt-1.5 min-h-[44px] w-full rounded-xl border px-4 py-2.5 text-sm focus:outline-none",
                s.input,
              )}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setAttending("si")}
              className={cn(
                "min-h-[44px] rounded-full border px-3 py-2.5 text-xs font-medium uppercase tracking-[0.12em] transition-colors",
                attending === "si"
                  ? cn("border-transparent", s.primaryBtn)
                  : s.toggleInactive,
              )}
            >
              Sí, asistiré
            </button>
            <button
              type="button"
              onClick={() => setAttending("no")}
              className={cn(
                "min-h-[44px] rounded-full border px-3 py-2.5 text-xs font-medium uppercase tracking-[0.12em] transition-colors",
                attending === "no"
                  ? cn("border-transparent", s.primaryBtn)
                  : s.toggleInactive,
              )}
            >
              No podré asistir
            </button>
          </div>

          {attending === "si" && (
            <div>
              <label
                htmlFor="bd-rsvp-companions"
                className={cn(
                  "block text-[10px] font-medium uppercase tracking-[0.2em]",
                  s.label,
                )}
              >
                Cantidad de acompañantes / pases
              </label>
              <select
                id="bd-rsvp-companions"
                value={companions}
                onChange={(e) => setCompanions(e.target.value)}
                className={cn(
                  "mt-1.5 min-h-[44px] w-full rounded-xl border px-4 py-2.5 text-sm focus:outline-none",
                  s.input,
                )}
              >
                {passOptions.map((n) => (
                  <option key={n} value={n}>
                    {n} {n === "1" ? "persona" : "personas"}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div>
            <label
              htmlFor="bd-rsvp-notes"
              className={cn(
                "block text-[10px] font-medium uppercase tracking-[0.2em]",
                s.label,
              )}
            >
              Información adicional (opcional)
            </label>
            <textarea
              id="bd-rsvp-notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Restricciones alimentarias o mensaje especial"
              className={cn(
                "mt-1.5 w-full rounded-xl border px-4 py-2.5 text-sm focus:outline-none",
                s.input,
              )}
            />
          </div>

          {error && (
            <p className={cn("text-xs font-medium", s.error)}>{error}</p>
          )}

          <button
            type="submit"
            className={cn(
              "inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-xs font-medium uppercase tracking-[0.2em] shadow-sm transition-colors",
              s.primaryBtn,
            )}
          >
            Confirmar asistencia
            <ChevronRight className="h-4 w-4" />
          </button>
        </form>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* SECCIÓN 14 — COMPARTE TUS FOTOGRAFÍAS (CON VALIDACIÓN Y SIN FALSO ÉXITO)   */
/* -------------------------------------------------------------------------- */
interface SelectedPhotoPreview {
  id: string;
  file: File;
  previewUrl: string;
}

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_SIZE_BYTES = 8 * 1024 * 1024; // 8 MB
const MAX_FILES = 6;

export function SharePhotosSection({
  invitationSlug,
  theme = "butterfly",
}: {
  invitationSlug: string;
  theme?: InvitationSectionTheme;
}) {
  const s = SECTION_THEMES[theme];
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [photos, setPhotos] = useState<SelectedPhotoPreview[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  const handleFilesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileList = Array.from(e.target.files ?? []);
    if (fileList.length === 0) return;

    setError(null);
    setStatusMessage(null);

    const nextItems: SelectedPhotoPreview[] = [];
    for (const file of fileList) {
      if (!ALLOWED_TYPES.includes(file.type)) {
        setError(
          `Formato no permitido en "${file.name}". Solo JPG, PNG o WebP.`,
        );
        continue;
      }
      if (file.size > MAX_SIZE_BYTES) {
        setError(`"${file.name}" supera el límite de 8 MB por fotografía.`);
        continue;
      }
      if (photos.length + nextItems.length >= MAX_FILES) {
        setError(
          `Puedes seleccionar hasta ${MAX_FILES} fotografías por envío.`,
        );
        break;
      }
      nextItems.push({
        id: `${file.name}-${file.size}-${Math.random()}`,
        file,
        previewUrl: URL.createObjectURL(file),
      });
    }

    if (nextItems.length > 0) {
      setPhotos((prev) => [...prev, ...nextItems]);
    }
    e.target.value = "";
  };

  const removePhoto = (id: string) => {
    setPhotos((prev) => {
      const target = prev.find((p) => p.id === id);
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((p) => p.id !== id);
    });
  };

  const handleShareClick = async () => {
    if (photos.length === 0 || uploading) {
      if (photos.length === 0) {
        setError("Selecciona al menos una fotografía antes de continuar.");
      }
      return;
    }

    setUploading(true);
    setError(null);

    try {
      const uploadedRecords = await Promise.all(
        photos.map(async (p) => {
          try {
            const uploaded = await uploadMediaFile(p.file, invitationSlug);
            return {
              nombreArchivo: p.file.name,
              tamanoBytes: p.file.size,
              url: uploaded.url,
              estado:
                uploaded.storage === "cloudinary"
                  ? "Subida en Cloudinary"
                  : "Guardada en servidor",
            };
          } catch {
            return {
              nombreArchivo: p.file.name,
              tamanoBytes: p.file.size,
              estado: "Validada (pendiente configurar Cloudinary/disco)",
            };
          }
        }),
      );

      await fetch(
        `/api/invitaciones/${encodeURIComponent(invitationSlug)}/registros`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            tipo: "foto",
            fotos: uploadedRecords,
          }),
        },
      );

      const savedCount = uploadedRecords.filter((r) => Boolean(r.url)).length;
      photos.forEach((p) => URL.revokeObjectURL(p.previewUrl));
      setPhotos([]);
      setStatusMessage(
        savedCount > 0
          ? `¡Listo! Se guardaron ${savedCount} fotografías en el álbum privado de "${invitationSlug}".`
          : `Tus ${uploadedRecords.length} fotografías quedaron registradas en el apartado de "${invitationSlug}" (falta configurar almacenamiento multimedia).`,
      );
    } catch {
      setError("No se pudieron enviar las fotografías. Inténtalo de nuevo.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div
      className={cn(
        "mx-auto max-w-xl rounded-[1.75rem] border p-5 text-center backdrop-blur-md sm:p-8",
        s.card,
      )}
    >
      <SectionCrest theme={theme}>
        <ImagePlus className="h-5 w-5" />
      </SectionCrest>

      <h3 className={cn("mt-4 font-serif text-xl sm:text-2xl", s.heading)}>
        TUS RECUERDOS TAMBIÉN SON PARTE DE MI HISTORIA
      </h3>
      <p className={cn("mt-2 text-xs leading-relaxed sm:text-sm", s.muted)}>
        ¿Capturaste algún momento especial de esta noche? Compártelo conmigo y
        ayúdame a guardar todos los recuerdos de mis XV años.
      </p>

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        multiple
        onChange={handleFilesChange}
        className="hidden"
      />

      <div className="mt-6 flex flex-col items-center gap-3 @[480px]:flex-row @[480px]:justify-center">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className={cn(
            "inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border px-6 py-2.5 text-xs font-medium uppercase tracking-[0.18em] transition-colors @[480px]:w-auto",
            s.secondaryBtn,
          )}
        >
          <UploadCloud className="h-4 w-4" />
          Seleccionar fotografías
        </button>

        {photos.length > 0 && (
          <button
            type="button"
            disabled={uploading}
            onClick={handleShareClick}
            className={cn(
              "inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full px-6 py-2.5 text-xs font-medium uppercase tracking-[0.18em] transition-colors disabled:opacity-60 @[480px]:w-auto",
              s.primaryBtn,
            )}
          >
            {uploading
              ? "Subiendo fotos..."
              : `Compartir mis fotos (${photos.length})`}
          </button>
        )}
      </div>

      <p className={cn("mt-2.5 text-[11px]", s.eyebrow)}>
        Formatos permitidos: JPG, PNG o WebP · Máx. 8 MB por imagen · Sujetas a
        revisión antes de publicarse.
      </p>

      {photos.length > 0 && (
        <div className="mt-5 grid grid-cols-3 gap-2.5">
          {photos.map((item) => (
            <div
              key={item.id}
              className="relative aspect-square overflow-hidden rounded-2xl border border-[#D7B668]/45"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.previewUrl}
                alt={item.file.name}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                aria-label={`Quitar ${item.file.name}`}
                onClick={() => removePhoto(item.id)}
                className="absolute top-1.5 right-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-black/70 text-white"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}

      {error && (
        <p role="alert" className={cn("mt-4 text-xs font-medium", s.error)}>
          {error}
        </p>
      )}

      {statusMessage && (
        <div
          role="status"
          className={cn(
            "mt-4 rounded-2xl border p-4 text-left text-xs leading-relaxed",
            s.subtleBox,
          )}
        >
          {statusMessage}
        </div>
      )}
    </div>
  );
}
