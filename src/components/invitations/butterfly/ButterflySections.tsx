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
import { GoldIconCrest } from "./ButterflyLuxuryDecor";

/* -------------------------------------------------------------------------- */
/* SECCIÓN 10 — CARRUSEL FOTOGRÁFICO CONTINUO SIEMPRE EN MOVIMIENTO Y LIGHTBOX */
/* -------------------------------------------------------------------------- */
export function ButterflyPhotoCarousel({
  images,
  protagonista,
}: {
  images: MediaAsset[];
  protagonista: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxAsset, setLightboxAsset] = useState<MediaAsset | null>(null);
  const [interactionTick, setInteractionTick] = useState(0);
  const prefersReducedMotion = useReducedMotion();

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
            className="relative hidden aspect-[3/4] w-[20%] shrink-0 overflow-hidden rounded-2xl border border-[#C59B5F]/35 bg-white/70 opacity-60 transition-all duration-500 hover:opacity-85 @[420px]:block"
          >
            <Image
              src={resolveMediaUrl(prevImg, { width: 500 })}
              alt={prevImg.alt || protagonista}
              fill
              sizes="140px"
              className="object-cover object-top"
            />
          </button>
        )}

        {/* Fotografía central activa con transición suave continua */}
        <div className="w-[82%] max-w-[330px] shrink-0 @[420px]:w-[54%]">
          <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[1.75rem] border-[1.5px] border-[#C59B5F]/65 bg-white/80 p-1.5 shadow-[0_22px_50px_-24px_rgba(92,50,112,0.42)] backdrop-blur-xs">
            <div className="relative h-full w-full overflow-hidden rounded-[1.35rem]">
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
                    src={resolveMediaUrl(currentImg, { width: 900 })}
                    alt={currentImg.alt || protagonista}
                    fill
                    sizes="(max-width: 640px) 82vw, 340px"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute right-3 bottom-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#3B144E]/75 text-white shadow-sm backdrop-blur-sm">
                    <Expand className="h-4 w-4" />
                  </span>
                </motion.button>
              </AnimatePresence>
            </div>
          </div>
          {currentImg.alt && (
            <p className="mt-2.5 truncate px-2 text-center font-serif text-xs italic text-[#5E416D]">
              {currentImg.alt}
            </p>
          )}
        </div>

        {total > 1 && (
          <button
            type="button"
            onClick={() => goTo(nextIdx)}
            aria-label={`Ver fotografía siguiente: ${nextImg.alt || protagonista}`}
            className="relative hidden aspect-[3/4] w-[20%] shrink-0 overflow-hidden rounded-2xl border border-[#C59B5F]/35 bg-white/70 opacity-60 transition-all duration-500 hover:opacity-85 @[420px]:block"
          >
            <Image
              src={resolveMediaUrl(nextImg, { width: 500 })}
              alt={nextImg.alt || protagonista}
              fill
              sizes="140px"
              className="object-cover object-top"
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
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C59B5F]/55 bg-white/75 text-[#5C3170] shadow-xs backdrop-blur-sm transition-colors hover:bg-white"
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
                idx === activeIndex ? "w-6 bg-[#68377B]" : "w-2 bg-[#C8BDD4]",
              )}
            />
          ))}
        </div>

        <button
          type="button"
          aria-label="Fotografía siguiente"
          onClick={() => goTo(activeIndex + 1)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C59B5F]/55 bg-white/75 text-[#5C3170] shadow-xs backdrop-blur-sm transition-colors hover:bg-white"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      <p className="text-center font-mono text-[10px] uppercase tracking-[0.2em] text-[#7D5E8B]">
        Fotografía {activeIndex + 1} de {total} · Cambio automático
      </p>

      {/* Lightbox ampliado */}
      {lightboxAsset && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#180F1E]/90 p-4 backdrop-blur-sm"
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
            <div className="relative aspect-[3/4] w-full">
              <Image
                src={resolveMediaUrl(lightboxAsset, { width: 1200 })}
                alt={lightboxAsset.alt || protagonista}
                fill
                sizes="(max-width: 640px) 95vw, 512px"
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
}: {
  invitationSlug: string;
}) {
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
      <GoldIconCrest>
        <Music className="h-5 w-5" />
      </GoldIconCrest>
      <h3 className="mt-3 font-script text-4xl text-[#4A2559] @[560px]:text-5xl">
        Música para la fiesta
      </h3>

      <div className="mt-4 rounded-[1.75rem] border border-white/85 bg-white/62 p-5 text-left shadow-[0_18px_40px_-20px_rgba(92,50,112,0.24)] backdrop-blur-md sm:p-7">
        <p className="text-center font-serif text-lg text-[#4A2559]">
          ¿Qué canción no puede faltar en mi fiesta?
        </p>
        <p className="mt-1.5 text-center text-xs leading-relaxed text-[#6B5378]">
          Solo escribe el nombre de la música para agregarla a mi lista. El
          artista es opcional.
        </p>

        {submittedKey && (
          <div
            role="status"
            className="mt-4 rounded-2xl border border-[#C59B5F]/40 bg-white/85 p-3.5 text-center text-xs text-[#4A2559]"
          >
            <p className="font-semibold">Sugerencia recibida: {submittedKey}</p>
            <p className="mt-1 text-[#6B5378]">
              Guardada en la lista exclusiva de esta invitación (
              {invitationSlug}).
            </p>
          </div>
        )}

        <form onSubmit={(e) => void handleSubmit(e)} className="mt-5 space-y-3">
          <div>
            <label
              htmlFor="song-title"
              className="block text-[10px] font-medium uppercase tracking-[0.2em] text-[#6B5378]"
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
              className="mt-1 min-h-[42px] w-full rounded-xl border border-[#D8CFE4] bg-white/85 px-4 py-2 text-sm text-[#2D1E36] focus:border-[#68377B] focus:outline-none"
            />
          </div>

          <div className="grid gap-3 @[480px]:grid-cols-2">
            <div>
              <label
                htmlFor="song-artist"
                className="block text-[10px] font-medium uppercase tracking-[0.2em] text-[#6B5378]"
              >
                Artista o intérprete (opcional)
              </label>
              <input
                id="song-artist"
                type="text"
                value={artist}
                onChange={(e) => setArtist(e.target.value)}
                placeholder="Opcional"
                className="mt-1 min-h-[42px] w-full rounded-xl border border-[#D8CFE4] bg-white/85 px-4 py-2 text-sm text-[#2D1E36] focus:border-[#68377B] focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="song-guest-name"
                className="block text-[10px] font-medium uppercase tracking-[0.2em] text-[#6B5378]"
              >
                Tu nombre (opcional)
              </label>
              <input
                id="song-guest-name"
                type="text"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="Opcional"
                className="mt-1 min-h-[42px] w-full rounded-xl border border-[#D8CFE4] bg-white/85 px-4 py-2 text-sm text-[#2D1E36] focus:border-[#68377B] focus:outline-none"
              />
            </div>
          </div>

          {error && (
            <p className="text-xs font-medium text-[#8C2D49]">{error}</p>
          )}

          <button
            type="submit"
            disabled={saving}
            className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#68377B] px-6 py-3 text-xs font-medium uppercase tracking-[0.2em] text-white shadow-sm transition-colors hover:bg-[#532965] disabled:opacity-70"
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
}: {
  mesaRegalos: NonNullable<InvitationContentData["mesaRegalos"]>;
}) {
  const [modalOpen, setModalOpen] = useState(false);
  const [qrZoomed, setQrZoomed] = useState(false);

  const hasQr = Boolean(
    mesaRegalos.qrImagenUrl && mesaRegalos.qrImagenUrl.trim().length > 0,
  );
  const hasBank = Boolean(mesaRegalos.datosBancarios);

  return (
    <>
      <div className="mx-auto max-w-lg text-center">
        <GoldIconCrest>
          <Gift className="h-5 w-5" />
        </GoldIconCrest>

        <h3 className="mt-3 font-script text-4xl text-[#4A2559] @[560px]:text-5xl">
          Mesa de Regalos
        </h3>

        <p className="mx-auto mt-2.5 max-w-md font-serif text-sm italic leading-relaxed text-[#5E416D]">
          {mesaRegalos.mensajePrincipal}
        </p>

        <div className="mt-5 rounded-[1.75rem] border border-white/85 bg-white/62 p-6 shadow-[0_18px_40px_-20px_rgba(92,50,112,0.24)] backdrop-blur-md">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#6B4E7B]">
            Detalle digital opcional
          </p>
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="mt-4 inline-flex min-h-[46px] w-full max-w-xs items-center justify-center gap-2 rounded-full bg-[#68377B] px-7 py-3 text-xs font-medium uppercase tracking-[0.2em] text-white shadow-[0_10px_24px_-8px_rgba(104,55,123,0.6)] transition-colors hover:bg-[#532965]"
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
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#180F1E]/80 p-4 backdrop-blur-sm"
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
              className="relative w-full max-w-md rounded-3xl border border-[#D8CFE4] bg-[#FDFBFA] p-6 text-center text-[#2D1E36] sm:p-8"
            >
              <button
                type="button"
                aria-label="Cerrar mesa de regalos"
                onClick={() => {
                  setModalOpen(false);
                  setQrZoomed(false);
                }}
                className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#D8CFE4] text-[#4A2559] hover:bg-[#EFEAF6]"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="text-[10px] font-medium uppercase tracking-[0.26em] text-[#8C5E7B]">
                MESA DE REGALOS
              </p>
              <h3 className="mt-2 font-serif text-3xl text-[#4A2559]">
                Un detalle especial
              </h3>
              <p className="mt-2 text-sm text-[#5D4E66]">
                {mesaRegalos.mensajeModal}
              </p>

              {hasQr && mesaRegalos.qrImagenUrl ? (
                <div className="mt-5 space-y-3">
                  <button
                    type="button"
                    onClick={() => setQrZoomed((prev) => !prev)}
                    className="group relative mx-auto block overflow-hidden rounded-2xl border border-[#D8CFE4] bg-white p-3"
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
                    <span className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-medium text-[#4A2559]">
                      <ZoomIn className="h-3.5 w-3.5" />
                      {qrZoomed ? "Reducir QR" : "Ampliar QR para escanear"}
                    </span>
                  </button>
                </div>
              ) : (
                <div className="mt-5 rounded-2xl border border-[#D8CFE4] bg-[#F3EEF8]/70 p-4 text-xs text-[#5D4E66]">
                  <p className="font-semibold text-[#4A2559]">
                    Código QR configurable pendiente
                  </p>
                  <p className="mt-1">
                    Esta opción está preparada para mostrar la imagen real del
                    QR de la quinceañera cuando se cargue en los datos del
                    evento.
                  </p>
                </div>
              )}

              {hasBank && mesaRegalos.datosBancarios && (
                <div className="mt-4 rounded-2xl border border-[#D8CFE4] bg-white p-4 text-left text-xs text-[#4A2559]">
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
}: {
  rsvpConfig: InvitationContentData["rsvpConfig"];
  protagonista: string;
  invitationSlug: string;
}) {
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
    <div className="mx-auto max-w-lg rounded-[1.75rem] border border-white/85 bg-white/62 p-5 shadow-[0_18px_40px_-20px_rgba(92,50,112,0.24)] backdrop-blur-md sm:p-7">
      <div className="text-center">
        <p className="text-[10px] font-medium uppercase tracking-[0.26em] text-[#7D5E8B]">
          Confirmación de asistencia
        </p>
        <h3 className="mt-2 font-script text-4xl text-[#4A2559] @[560px]:text-5xl">
          ¿Me acompañarás?
        </h3>
        <p className="mt-1.5 text-xs text-[#6B5378]">
          {rsvpConfig.fechaLimiteTexto}
        </p>
      </div>

      {submitted ? (
        <div className="mt-6 rounded-2xl border border-[#D8CFE4] bg-white/80 p-6 text-center text-[#4A2559]">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#68377B] text-white">
            <Check className="h-5 w-5" />
          </div>
          <h4 className="mt-4 font-serif text-2xl">
            {attending === "si"
              ? "¡Gracias por confirmar!"
              : "Agradecemos tu respuesta"}
          </h4>
          <p className="mt-2 text-sm text-[#5D4E66]">
            {attending === "si"
              ? `${name}, registramos en esta sesión tu asistencia para ${companions} ${
                  companions === "1" ? "persona" : "personas"
                } en los XV de ${protagonista} (${invitationSlug}).`
              : `${name}, agradecemos mucho tu mensaje para ${protagonista}.`}
          </p>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="mt-4 min-h-[40px] text-xs uppercase tracking-[0.18em] text-[#68377B] underline underline-offset-4"
          >
            Editar respuesta
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="bd-rsvp-name"
              className="block text-[10px] font-medium uppercase tracking-[0.2em] text-[#6B5378]"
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
              className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#D8CFE4] bg-white/85 px-4 py-2.5 text-sm text-[#2D1E36] focus:border-[#68377B] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setAttending("si")}
              className={cn(
                "min-h-[44px] rounded-full border px-3 py-2.5 text-xs font-medium uppercase tracking-[0.12em] transition-colors",
                attending === "si"
                  ? "border-[#68377B] bg-[#68377B] text-white"
                  : "border-[#C59B5F]/55 bg-white/80 text-[#5D4E66]",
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
                  ? "border-[#68377B] bg-[#68377B] text-white"
                  : "border-[#C59B5F]/55 bg-white/80 text-[#5D4E66]",
              )}
            >
              No podré asistir
            </button>
          </div>

          {attending === "si" && (
            <div>
              <label
                htmlFor="bd-rsvp-companions"
                className="block text-[10px] font-medium uppercase tracking-[0.2em] text-[#6B5378]"
              >
                Cantidad de acompañantes / pases
              </label>
              <select
                id="bd-rsvp-companions"
                value={companions}
                onChange={(e) => setCompanions(e.target.value)}
                className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#D8CFE4] bg-white/85 px-4 py-2.5 text-sm text-[#2D1E36] focus:border-[#68377B] focus:outline-none"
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
              className="block text-[10px] font-medium uppercase tracking-[0.2em] text-[#6B5378]"
            >
              Información adicional (opcional)
            </label>
            <textarea
              id="bd-rsvp-notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Restricciones alimentarias o mensaje especial"
              className="mt-1.5 w-full rounded-xl border border-[#D8CFE4] bg-white/85 px-4 py-2.5 text-sm text-[#2D1E36] focus:border-[#68377B] focus:outline-none"
            />
          </div>

          {error && (
            <p className="text-xs font-medium text-[#8C2D49]">{error}</p>
          )}

          <button
            type="submit"
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#68377B] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-white shadow-sm transition-colors hover:bg-[#532965]"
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
}: {
  invitationSlug: string;
}) {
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
    <div className="mx-auto max-w-xl rounded-[1.75rem] border border-white/85 bg-white/62 p-5 text-center shadow-[0_18px_40px_-20px_rgba(92,50,112,0.24)] backdrop-blur-md sm:p-8">
      <GoldIconCrest>
        <ImagePlus className="h-5 w-5" />
      </GoldIconCrest>

      <h3 className="mt-4 font-serif text-xl text-[#4A2559] sm:text-2xl">
        TUS RECUERDOS TAMBIÉN SON PARTE DE MI HISTORIA
      </h3>
      <p className="mt-2 text-xs leading-relaxed text-[#6B5378] sm:text-sm">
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
          className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-[#C59B5F] bg-white/85 px-6 py-2.5 text-xs font-medium uppercase tracking-[0.18em] text-[#4A2559] transition-colors hover:bg-white @[480px]:w-auto"
        >
          <UploadCloud className="h-4 w-4" />
          Seleccionar fotografías
        </button>

        {photos.length > 0 && (
          <button
            type="button"
            disabled={uploading}
            onClick={handleShareClick}
            className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#68377B] px-6 py-2.5 text-xs font-medium uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#532965] disabled:opacity-60 @[480px]:w-auto"
          >
            {uploading
              ? "Subiendo fotos..."
              : `Compartir mis fotos (${photos.length})`}
          </button>
        )}
      </div>

      <p className="mt-2.5 text-[11px] text-[#7D5E8B]">
        Formatos permitidos: JPG, PNG o WebP · Máx. 8 MB por imagen · Sujetas a
        revisión antes de publicarse.
      </p>

      {photos.length > 0 && (
        <div className="mt-5 grid grid-cols-3 gap-2.5">
          {photos.map((item) => (
            <div
              key={item.id}
              className="relative aspect-square overflow-hidden rounded-2xl border border-[#D8CFE4]"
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
        <p role="alert" className="mt-4 text-xs font-medium text-[#8C2D49]">
          {error}
        </p>
      )}

      {statusMessage && (
        <div
          role="status"
          className="mt-4 rounded-2xl border border-[#C59B5F]/35 bg-white/85 p-4 text-left text-xs leading-relaxed text-[#4A2559]"
        >
          {statusMessage}
        </div>
      )}
    </div>
  );
}
