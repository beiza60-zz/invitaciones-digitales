"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { RealisticButterfly } from "./ButterflyArt";
import { SideFloralCluster } from "./ButterflyLuxuryDecor";

interface ButterflyEnvelopeCoverProps {
  etiquetaSuperior: string;
  tituloPrincipal: string;
  monograma: string;
  fechaLegible: string;
  heroSrc: string;
  isOpening: boolean;
  prefersReducedMotion: boolean;
  onOpen: () => void;
}

const BUTTERFLY_FLOCK = [
  { x: -135, y: -230, size: 70, variant: "lilac" as const, angle: -22, delay: 0.35, rot: -15 },
  { x: 130, y: -245, size: 64, variant: "pearl" as const, angle: 24, delay: 0.4, rot: 18 },
  { x: -55, y: -290, size: 58, variant: "rose" as const, angle: -8, delay: 0.44, rot: -6 },
  { x: 52, y: -305, size: 62, variant: "lilac" as const, angle: 12, delay: 0.48, rot: 10 },
  { x: 0, y: -215, size: 76, variant: "lilac" as const, angle: 2, delay: 0.32, rot: 0 },
  { x: -165, y: -135, size: 52, variant: "pearl" as const, angle: -28, delay: 0.5, rot: -24 },
  { x: 165, y: -140, size: 54, variant: "rose" as const, angle: 28, delay: 0.52, rot: 22 },
  { x: -95, y: -155, size: 46, variant: "rose" as const, angle: -14, delay: 0.56, rot: -12 },
  { x: 96, y: -165, size: 48, variant: "lilac" as const, angle: 16, delay: 0.58, rot: 14 },
  { x: -24, y: -130, size: 42, variant: "pearl" as const, angle: -6, delay: 0.62, rot: -8 },
  { x: 34, y: -120, size: 40, variant: "lilac" as const, angle: 9, delay: 0.65, rot: 10 },
  { x: -125, y: -65, size: 38, variant: "lilac" as const, angle: -20, delay: 0.7, rot: -18 },
  { x: 122, y: -70, size: 36, variant: "pearl" as const, angle: 20, delay: 0.72, rot: 16 },
];

/**
 * Portada en forma de sobre editorial floral con sello de lacre.
 * Permanece serena hasta que el invitado toca la carta; al tocarla, se abre
 * la solapa en 3D, sale la tarjeta y emerge una bandada de mariposas luminosas.
 */
export function ButterflyEnvelopeCover({
  etiquetaSuperior,
  tituloPrincipal,
  monograma,
  fechaLegible,
  heroSrc,
  isOpening,
  prefersReducedMotion,
  onOpen,
}: ButterflyEnvelopeCoverProps) {
  const initialLetter = monograma.trim().charAt(0) || tituloPrincipal.trim().charAt(0) || "C";

  return (
    <motion.div
      key="butterfly-envelope-cover"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={
        prefersReducedMotion
          ? { opacity: 0 }
          : { opacity: 0, scale: 1.04, filter: "blur(5px)" }
      }
      transition={{ duration: 0.45 }}
      className="relative flex min-h-[680px] flex-col items-center justify-between overflow-hidden px-4 pt-6 pb-10 text-center @[560px]:px-8"
    >
      {/* Fondo muy sutil de la foto con velo nacarado lavanda */}
      <Image
        src={heroSrc}
        alt=""
        fill
        priority
        sizes="100vw"
        className="pointer-events-none object-cover object-top opacity-14"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#FAF3F8]/88 via-[#F6ECF4]/78 to-[#FAF3F8]/95"
      />

      {/* Destellos dorados y marco fino superior */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 rounded-[2rem] border border-[#C59B5F]/35"
      />

      {/* Cabecera ornamental "Mis XV años" */}
      <motion.div
        animate={isOpening && !prefersReducedMotion ? { y: -12, opacity: 0.45 } : { y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 mt-2 space-y-2"
      >
        <div className="flex items-center justify-center gap-2 text-[#C59B5F]">
          <Sparkles className="h-3.5 w-3.5" />
          <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#7D5E8B]">
            Invitación Digital
          </span>
          <Sparkles className="h-3.5 w-3.5" />
        </div>

        <p className="font-script text-[clamp(2.8rem,11vw,4.3rem)] leading-[0.95] text-[#68377B] drop-shadow-[0_2px_12px_rgba(197,155,95,0.28)]">
          {etiquetaSuperior || "Mis XV años"}
        </p>

        <p className="font-serif text-lg tracking-wide text-[#4A2559] @[560px]:text-xl">
          {tituloPrincipal}
        </p>
      </motion.div>

      {/* Sobre central interactivo */}
      <div className="relative z-20 my-6 w-full max-w-[340px] @[560px]:max-w-[380px]">
        {/* Bandada de mariposas que SOLO emerge al tocar la carta */}
        {isOpening && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-40 flex items-center justify-center"
          >
            {BUTTERFLY_FLOCK.map((b, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 0, y: 12, scale: 0.25, rotate: 0 }}
                animate={
                  prefersReducedMotion
                    ? { opacity: [0, 1, 0], scale: 0.9 }
                    : {
                        opacity: [0, 1, 1, 0.9, 0],
                        x: [0, b.x * 0.45, b.x * 0.85, b.x * 1.05],
                        y: [16, b.y * 0.45, b.y * 0.9, b.y * 1.15],
                        scale: [0.3, 1.12, 1, 0.85],
                        rotate: [0, b.rot, b.rot * 1.3],
                      }
                }
                transition={{
                  duration: 1.45,
                  delay: b.delay,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute"
              >
                <RealisticButterfly
                  size={b.size}
                  variant={b.variant}
                  angle={b.angle}
                  flutter={false}
                />
              </motion.div>
            ))}
          </div>
        )}

        <button
          type="button"
          onClick={onOpen}
          disabled={isOpening}
          aria-label="Abrir invitación"
          className="group relative block w-full cursor-pointer text-left focus:outline-none disabled:cursor-wait"
          style={{ perspective: "1100px" }}
        >
          {/* Sombra del sobre */}
          <div
            aria-hidden="true"
            className="relative aspect-[1.42/1] w-full rounded-2xl shadow-[0_28px_60px_-22px_rgba(74,37,89,0.45)] transition-transform duration-500 group-hover:-translate-y-1"
          >
            {/* Interior del sobre visible cuando sube la solapa */}
            <div className="absolute inset-0 overflow-hidden rounded-2xl border border-[#C59B5F]/65 bg-gradient-to-b from-[#EDE0F2] via-[#E5D3EC] to-[#F7EFF6]" />

            {/* Tarjeta interior que sale asomándose al abrir el sobre */}
            <motion.div
              animate={
                isOpening
                  ? { y: prefersReducedMotion ? -20 : -88, scale: 1.02 }
                  : { y: 0, scale: 0.96 }
              }
              transition={{ duration: 0.95, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-4 top-3 bottom-3 z-10 flex flex-col items-center justify-center rounded-xl border border-[#C59B5F]/75 bg-[#FCF8FB] px-4 py-3 text-center shadow-md"
            >
              <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-[#8B5C9E]">
                Estás invitado
              </p>
              <p className="mt-1 font-script text-3xl text-[#4A2559]">
                {tituloPrincipal}
              </p>
              <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.18em] text-[#7D5E8B]">
                {fechaLegible}
              </p>
            </motion.div>

            {/* Pliegues laterales e inferior del cuerpo frontal del sobre */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-2xl"
            >
              <svg viewBox="0 0 400 280" preserveAspectRatio="none" className="h-full w-full">
                {/* Triángulo izquierdo */}
                <polygon
                  points="0,0 200,145 0,280"
                  fill="#FBF5F9"
                  stroke="#D9C3B0"
                  strokeWidth="1"
                />
                {/* Triángulo derecho */}
                <polygon
                  points="400,0 200,145 400,280"
                  fill="#F7EEF5"
                  stroke="#D9C3B0"
                  strokeWidth="1"
                />
                {/* Triángulo inferior frontal */}
                <polygon
                  points="0,280 200,132 400,280"
                  fill="#FDF8FC"
                  stroke="#C59B5F"
                  strokeOpacity="0.45"
                  strokeWidth="1.2"
                />
              </svg>

              {/* Arreglo floral izquierdo & derecho decorando el frente del sobre */}
              <div className="pointer-events-none absolute -top-3 -left-4 w-32 opacity-95 @[560px]:w-36">
                <SideFloralCluster className="w-full" />
              </div>
              <div className="pointer-events-none absolute -right-4 -bottom-4 w-28 opacity-95 @[560px]:w-32">
                <SideFloralCluster flipX className="w-full" />
              </div>
            </div>

            {/* Solapa triangular superior abatible en 3D */}
            <motion.div
              animate={
                isOpening
                  ? { rotateX: prefersReducedMotion ? -20 : -168, zIndex: 5 }
                  : { rotateX: 0, zIndex: 30 }
              }
              transition={{ duration: 0.78, delay: 0.14, ease: [0.4, 0, 0.2, 1] }}
              style={{ transformOrigin: "top center", transformStyle: "preserve-3d" }}
              className="pointer-events-none absolute inset-x-0 top-0 h-[62%]"
            >
              <svg viewBox="0 0 400 174" preserveAspectRatio="none" className="h-full w-full drop-shadow-[0_8px_14px_rgba(74,37,89,0.16)]">
                <polygon
                  points="0,0 400,0 200,168"
                  fill="url(#flapSilk)"
                  stroke="#C59B5F"
                  strokeOpacity="0.65"
                  strokeWidth="1.4"
                />
                <defs>
                  <linearGradient id="flapSilk" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#F5EAF5" />
                    <stop offset="65%" stopColor="#FBF6FA" />
                    <stop offset="100%" stopColor="#EFE1F2" />
                  </linearGradient>
                </defs>
              </svg>
            </motion.div>

            {/* Sello de lacre artesanal con monograma "C" en el centro del sobre */}
            <motion.div
              animate={
                isOpening
                  ? { scale: 0.4, opacity: 0 }
                  : { scale: 1, opacity: 1 }
              }
              transition={{ duration: 0.35 }}
              className="pointer-events-none absolute top-[54%] left-1/2 z-35 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#E6CA9B] bg-radial from-[#8B52A0] via-[#68377B] to-[#4A2559] shadow-[0_10px_22px_rgba(74,37,89,0.45)] ring-4 ring-[#68377B]/20 transition-transform duration-300 group-hover:scale-105"
            >
              <span className="font-script text-3xl text-[#F7E5C4] drop-shadow-xs">
                {initialLetter}
              </span>
            </motion.div>

            {/* Mariposas decorativas quietas posadas cerca del sobre antes de tocarlo */}
            {!isOpening && (
              <>
                <div className="pointer-events-none absolute -top-7 right-2 z-35">
                  <RealisticButterfly size={44} variant="lilac" angle={-16} flutter={false} />
                </div>
                <div className="pointer-events-none absolute -bottom-4 left-6 z-35">
                  <RealisticButterfly size={32} variant="pearl" angle={14} flutter={false} />
                </div>
              </>
            )}
          </div>
        </button>
      </div>

      {/* Indicación clara inferior */}
      <div className="relative z-10 space-y-2">
        <button
          type="button"
          onClick={onOpen}
          disabled={isOpening}
          className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[#C59B5F]/65 bg-white/80 px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#4A2559] shadow-sm backdrop-blur-sm transition-all hover:bg-[#68377B] hover:text-white disabled:opacity-70"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#B98D4E]" />
          {isOpening ? "Abriendo invitación..." : "Toca la carta para abrir"}
        </button>
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#7D5E8B]">
          {fechaLegible}
        </p>
      </div>
    </motion.div>
  );
}
