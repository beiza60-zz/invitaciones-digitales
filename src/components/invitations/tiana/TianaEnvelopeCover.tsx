"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import {
  BayouFireflyField,
  BloomingLotusLily,
  CrownedFrogPrince,
  EnchantedCastleSilhouette,
  PrincessTiaraSvg,
} from "./TianaArt";

interface TianaEnvelopeCoverProps {
  etiquetaSuperior: string;
  tituloPrincipal: string;
  monograma: string;
  fechaLegible: string;
  isOpening: boolean;
  prefersReducedMotion: boolean;
  onOpen: () => void;
}

const FIREFLY_BURST = [
  { x: -130, y: -225, size: 15, delay: 0.25 },
  { x: 125, y: -235, size: 14, delay: 0.28 },
  { x: -55, y: -285, size: 16, delay: 0.32 },
  { x: 48, y: -295, size: 15, delay: 0.35 },
  { x: 0, y: -210, size: 18, delay: 0.22 },
  { x: -165, y: -135, size: 12, delay: 0.38 },
  { x: 165, y: -140, size: 13, delay: 0.4 },
  { x: -95, y: -165, size: 11, delay: 0.43 },
  { x: 96, y: -170, size: 12, delay: 0.45 },
  { x: -24, y: -135, size: 13, delay: 0.48 },
  { x: 32, y: -125, size: 11, delay: 0.5 },
  { x: -125, y: -70, size: 10, delay: 0.54 },
  { x: 122, y: -75, size: 10, delay: 0.56 },
];

/**
 * Portada nocturna de gala estilo "La Princesa y el Sapo":
 * Fondo verde esmeralda profundo, silueta de castillo iluminado, sobre aterciopelado
 * con filigrana dorada Art Nouveau, sello dorado real, sapito coronado y flores de loto.
 */
export function TianaEnvelopeCover({
  etiquetaSuperior,
  tituloPrincipal,
  monograma,
  fechaLegible,
  isOpening,
  prefersReducedMotion,
  onOpen,
}: TianaEnvelopeCoverProps) {
  const initialLetter =
    monograma.trim().charAt(0) || tituloPrincipal.trim().charAt(0) || "S";

  return (
    <motion.div
      key="tiana-envelope-cover"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={
        prefersReducedMotion
          ? { opacity: 0 }
          : { opacity: 0, scale: 1.04, filter: "blur(5px)" }
      }
      transition={{ duration: 0.45 }}
      className="relative flex min-h-[680px] flex-col items-center justify-between overflow-hidden bg-[#09100B] px-4 pt-7 pb-10 text-center @[560px]:px-8"
    >
      {/* Fondo acuarela esmeralda nocturno */}
      <Image
        src="/images/tiana/bayou-backdrop.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="pointer-events-none object-cover opacity-38"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#09100B]/80 via-[#0E1A11]/68 to-[#070D09]/92"
      />

      {/* Silueta de castillo iluminado en la parte superior */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-4 left-1/2 z-0 w-72 -translate-x-1/2 opacity-65"
      >
        <EnchantedCastleSilhouette className="w-full" />
      </div>

      <BayouFireflyField animated={!prefersReducedMotion} />

      {/* Marco dorado delicado */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 rounded-[2rem] border border-[#E5C277]/30"
      />

      {/* Cabecera caligráfica dorada */}
      <motion.div
        animate={
          isOpening && !prefersReducedMotion
            ? { y: -12, opacity: 0.45 }
            : { y: 0, opacity: 1 }
        }
        transition={{ duration: 0.6 }}
        className="relative z-10 mt-2 space-y-2"
      >
        <PrincessTiaraSvg className="h-8 w-20" />

        <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#E5C277]">
          {etiquetaSuperior || "Mis XV años"}
        </p>

        <p className="font-script text-[clamp(2.8rem,10.5vw,4.2rem)] leading-[0.98] text-[#F5DC9B] drop-shadow-[0_4px_20px_rgba(229,194,119,0.35)]">
          {tituloPrincipal}
        </p>
      </motion.div>

      {/* Sobre central esmeralda aterciopelado con filigrana dorada */}
      <div className="relative z-20 my-5 w-full max-w-[345px] @[560px]:max-w-[390px]">
        {isOpening && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-40 flex items-center justify-center"
          >
            {FIREFLY_BURST.map((f, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 0, y: 12, scale: 0.25 }}
                animate={
                  prefersReducedMotion
                    ? { opacity: [0, 1, 0], scale: 1 }
                    : {
                        opacity: [0, 1, 1, 0.9, 0],
                        x: [0, f.x * 0.45, f.x * 0.88, f.x * 1.1],
                        y: [16, f.y * 0.45, f.y * 0.9, f.y * 1.18],
                        scale: [0.3, 1.35, 1, 0.6],
                      }
                }
                transition={{
                  duration: 1.5,
                  delay: f.delay,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ width: f.size, height: f.size }}
                className="absolute rounded-full bg-radial from-[#FFFDE3] via-[#F7DF7E] to-[#C89D3D] shadow-[0_0_22px_6px_rgba(247,223,126,0.9)]"
              />
            ))}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.4 }}
              animate={{ opacity: [0, 1, 0], y: -175, scale: 1.05 }}
              transition={{ duration: 1.4, delay: 0.3 }}
              className="absolute"
            >
              <BloomingLotusLily size={78} />
            </motion.div>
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
          <div
            aria-hidden="true"
            className="relative aspect-[1.42/1] w-full rounded-2xl shadow-[0_32px_70px_-18px_rgba(0,0,0,0.9)] transition-transform duration-500 group-hover:-translate-y-1"
          >
            {/* Interior esmeralda nocturno */}
            <div className="absolute inset-0 overflow-hidden rounded-2xl border border-[#E5C277]/70 bg-gradient-to-b from-[#172B1D] via-[#112116] to-[#0B150E]" />

            {/* Tarjeta interior oscura-dorada que emerge al abrir */}
            <motion.div
              animate={
                isOpening
                  ? { y: prefersReducedMotion ? -20 : -88, scale: 1.02 }
                  : { y: 0, scale: 0.96 }
              }
              transition={{
                duration: 0.95,
                delay: 0.42,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="absolute inset-x-4 top-3 bottom-3 z-10 flex flex-col items-center justify-center rounded-xl border border-[#E5C277]/85 bg-gradient-to-b from-[#FAF3E0] to-[#EFE1BE] px-4 py-3 text-center shadow-lg"
            >
              <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-[#283F2B]">
                Mis XV Años
              </p>
              <p className="mt-1 font-script text-3xl text-[#132216]">
                {tituloPrincipal}
              </p>
              <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.18em] text-[#6A5120]">
                {fechaLegible}
              </p>
            </motion.div>

            {/* Cuerpo frontal verde esmeralda oscuro del sobre */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-2xl"
            >
              <svg
                viewBox="0 0 400 280"
                preserveAspectRatio="none"
                className="h-full w-full"
              >
                <defs>
                  <linearGradient
                    id="tianaNightEnvLeft"
                    x1="0"
                    y1="0"
                    x2="1"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#1D3422" />
                    <stop offset="100%" stopColor="#0F1E13" />
                  </linearGradient>
                  <linearGradient
                    id="tianaNightEnvRight"
                    x1="1"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#1A2E1F" />
                    <stop offset="100%" stopColor="#0D1A11" />
                  </linearGradient>
                  <linearGradient
                    id="tianaNightEnvBottom"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#223C27" />
                    <stop offset="100%" stopColor="#112116" />
                  </linearGradient>
                </defs>
                <polygon
                  points="0,0 200,145 0,280"
                  fill="url(#tianaNightEnvLeft)"
                  stroke="#E5C277"
                  strokeOpacity="0.55"
                  strokeWidth="1.2"
                />
                <polygon
                  points="400,0 200,145 400,280"
                  fill="url(#tianaNightEnvRight)"
                  stroke="#E5C277"
                  strokeOpacity="0.55"
                  strokeWidth="1.2"
                />
                <polygon
                  points="0,280 200,132 400,280"
                  fill="url(#tianaNightEnvBottom)"
                  stroke="#E5C277"
                  strokeOpacity="0.72"
                  strokeWidth="1.4"
                />
                <path
                  d="M188,162 L182,248 L194,236 L200,248 L200,162 Z"
                  fill="#15261A"
                  stroke="#E5C277"
                  strokeWidth="0.9"
                />
                <path
                  d="M200,162 L200,248 L206,236 L218,248 L212,162 Z"
                  fill="#1C3222"
                  stroke="#E5C277"
                  strokeWidth="0.9"
                />
              </svg>
            </div>

            {/* Solapa triangular 3D */}
            <motion.div
              animate={
                isOpening
                  ? { rotateX: prefersReducedMotion ? -20 : -168, zIndex: 5 }
                  : { rotateX: 0, zIndex: 30 }
              }
              transition={{
                duration: 0.78,
                delay: 0.14,
                ease: [0.4, 0, 0.2, 1],
              }}
              style={{
                transformOrigin: "top center",
                transformStyle: "preserve-3d",
              }}
              className="pointer-events-none absolute inset-x-0 top-0 h-[62%]"
            >
              <svg
                viewBox="0 0 400 174"
                preserveAspectRatio="none"
                className="h-full w-full drop-shadow-[0_12px_20px_rgba(0,0,0,0.65)]"
              >
                <defs>
                  <linearGradient
                    id="tianaNightFlapGrad"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#27442D" />
                    <stop offset="65%" stopColor="#1B3120" />
                    <stop offset="100%" stopColor="#122216" />
                  </linearGradient>
                </defs>
                <polygon
                  points="0,0 400,0 200,168"
                  fill="url(#tianaNightFlapGrad)"
                  stroke="#E5C277"
                  strokeOpacity="0.85"
                  strokeWidth="1.5"
                />
                <path
                  d="M28,16 C82,20 120,44 152,78 M372,16 C318,20 280,44 248,78"
                  stroke="#F3DC96"
                  strokeOpacity="0.72"
                  strokeWidth="1.4"
                  fill="none"
                />
                <path
                  d="M200,86 C182,78 168,58 175,38 C186,42 195,56 200,86 Z M200,86 C218,78 232,58 225,38 C214,42 205,56 200,86 Z M200,88 C190,74 190,46 200,26 C210,46 210,74 200,88 Z"
                  fill="#F3DC96"
                  fillOpacity="0.76"
                  stroke="#B8903D"
                  strokeWidth="1"
                />
                <circle
                  cx="200"
                  cy="96"
                  r="4"
                  fill="#2E6434"
                  stroke="#FAF0CA"
                  strokeWidth="1"
                />
              </svg>
            </motion.div>

            {/* Sello de lacre dorado antiguo */}
            <motion.div
              animate={
                isOpening
                  ? { scale: 0.4, opacity: 0 }
                  : { scale: 1, opacity: 1 }
              }
              transition={{ duration: 0.35 }}
              className="pointer-events-none absolute top-[55%] left-1/2 z-35 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border-2 border-[#FFF0B8] bg-radial from-[#F0D17B] via-[#C69B3D] to-[#7D5D19] shadow-[0_12px_26px_rgba(0,0,0,0.75)] ring-4 ring-[#E5C277]/25 transition-transform duration-300 group-hover:scale-105"
            >
              <span className="font-script text-3xl leading-none text-[#162417] drop-shadow-xs">
                {initialLetter}
              </span>
            </motion.div>

            {!isOpening && (
              <>
                <div className="pointer-events-none absolute -bottom-5 -left-4 z-35">
                  <CrownedFrogPrince size={82} />
                </div>
                <div className="pointer-events-none absolute -right-4 -bottom-4 z-35">
                  <BloomingLotusLily size={74} />
                </div>
              </>
            )}
          </div>
        </button>
      </div>

      {/* Botón dorado metálico inferior */}
      <div className="relative z-10 space-y-2">
        <button
          type="button"
          onClick={onOpen}
          disabled={isOpening}
          className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[#FFF0BE]/65 bg-gradient-to-r from-[#EDD187] via-[#D8B25D] to-[#C2963E] px-7 py-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0E1810] shadow-[0_12px_28px_-8px_rgba(229,194,119,0.5)] transition-all hover:brightness-105 disabled:opacity-70"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#132115]" />
          {isOpening ? "Abriendo invitación..." : "Toca el sobre para abrir"}
        </button>
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#E5C277]">
          {fechaLegible}
        </p>
      </div>
    </motion.div>
  );
}
